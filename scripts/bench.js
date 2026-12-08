/**
 * The performance checks C10 and C11 (docs/architecture.md) for every ready widget (the listbox and the full listbox,
 * as the ready components run them: `indexedListbox` and `indexedFullListbox`), with a pass/fail line per criterion
 * and a summary; the exit code is 1 if any criterion fails. Slow (hours with every size and browser), so not part of
 * `bun run test`: run it on its own, in the dev shell, on a quiet machine.
 *
 *   bun scripts/bench.js [--widgets=indexedListbox,indexedFullListbox] [--sizes=100,10000,100000,1000000]
 *     [--length=1000] [--runs=30] [--warmup=5] [--large-length=200] [--large-runs=3] [--large-warmup=1]
 *     [--browsers=chrome,firefox,webkit] [--timeout=3600]
 *
 * Each widget at each size runs in a process of its own, killed after `--timeout` seconds and counted as a failure, and
 * every program or browser it starts is given the same limit; an argument it doesn't know stops it before anything
 * runs.
 *
 * Sizes above 10^4 options run the shorter script fewer times (`--large-…`): a run of a generated widget there may take
 * seconds to minutes. With three runs the interval of C10's time ratio is wide; it is still the criterion.
 *
 * It generates each widget to JavaScript and Lua as the codegen's tests do, and drives it and its handwritten
 * references (scripts/perf/listbox-reference.js and .lua for the listbox, scripts/perf/full-listbox-reference.js and
 * .lua for the full listbox) over the widget's C11 script (scripts/perf/workload.js) at each size.
 *
 * C10, for each widget in Bun and in LuaJIT: generated against the reference in the same runtime, for time (median of
 * the runs, with the 95% interval of the ratio below 1), allocation per input (in Bun, the bytes JavaScriptCore's
 * collector logs as allocated, scripts/perf/allocation.js, as its heap statistics only change at collections; in
 * LuaJIT, collectgarbage('count') with the collector stopped), size gzipped (JavaScript minified by Bun; Lua without
 * its comments and indentation), and behavior (the effects and readers of each over the script the same, and the
 * source's too up to 10^4 options, where the Lua runs too).
 *
 * C11, for each widget: the generated JavaScript in Bun, Node and the browsers (V8, SpiderMonkey, JavaScriptCore
 * through Playwright) against the LuaJIT baseline, the faster of the generated Lua and the reference, at most 2× its
 * time: step throughput over the script, the latency from an input to its view (not compared where the runtime's clock
 * ticks too coarsely), startup (init and the first view), and memory per item (from 10^4 options). SSR throughput is
 * measured but has no LuaJIT counterpart yet, and the latency here stops at the view: no renderer runs under LuaJIT, so
 * neither is compared.
 */

import { fullGC, heapStats } from 'bun:jsc'

import { chromium, firefox, webkit } from 'playwright-core'

import { generate } from '../packages/codegen/src/index.js'
import {
  BEHAVIOR_DRIVER,
  difference,
  generatedLines,
  runsLua,
  sourceLines,
} from '../packages/codegen/src/test-behavior.js'
import { canon, toLua } from '../packages/codegen/src/test-data.js'
import { renderToString } from '../packages/dom/src/ssr.js'
import { indexedFullListbox } from '../packages/widgets/src/indexed-full-listbox.js'
import { indexedListbox } from '../packages/widgets/src/indexed-listbox.js'
import { fullListboxReference } from './perf/full-listbox-reference.js'
import { listboxReference } from './perf/listbox-reference.js'
import {
  call,
  clockStep,
  driven,
  latencies,
  median,
  quantile,
  quietHost,
  ratioOfMedians,
  startups,
  timeRuns,
} from './perf/measure.js'
import { workloadOf } from './perf/workload.js'

/** @import { ModuleRun, Read } from '../packages/codegen/src/test-behavior.js' */
/** @import { View } from '../packages/behavior/src/view.js' */
/** @import { Driven } from './perf/measure.js' */
/** @import { Measured } from './perf/run.js' */
/** @import { Workload } from './perf/workload.js' */

const ROOT = new URL('..', import.meta.url).pathname
const PERF = `${ROOT}scripts/perf`
/** C11's bound: interact's time over the LuaJIT baseline's */
const BOUND = 2
/** Above this many options the source widget isn't run for behavior, nor the Lua: it takes too long */
const SOURCE_UP_TO = 10_000
/** Below this many options, memory per item is lost in the noise of the heap */
const MEMORY_FROM = 10_000
/** Where browsers load the bundle from: answered by the harness, not the network; localhost, as isolation needs a secure context */
const PAGE = 'http://localhost/bench'
/**
 * The equivalence reads the view of a widget that draws every option after enough inputs that it reads about this
 * many options per input
 */
const VIEWED_OPTIONS = 100
/** Arrays of the options this long or longer are written to LuaJIT's script as runs of their ranks */
const RUNS_FROM = 64

/**
 * A ready widget as the checks drive it: its source, its handwritten references (each by module and export), the
 * readers that tell its behavior, the few of them read where the whole would take too long, and whether its view draws
 * every option
 * @typedef {Readonly<{
 *   name: string,
 *   source: unknown,
 *   reference: Driven,
 *   js: string,
 *   lua: string,
 *   export: string,
 *   readers: readonly string[],
 *   drawsAll: boolean,
 *   light: (module: Driven, state: unknown, script: Workload) => unknown[],
 * }>} Widget
 */

/**
 * @param {Driven} module - A widget
 * @param {string} reader - One of its readers
 * @param {readonly unknown[]} args - What it takes after the state
 * @param {unknown} state - Its state
 * @returns {unknown} What it reads
 */
function read(module, reader, args, state) {
  /** @type {unknown} */
  const fn = Reflect.get(module, reader)
  return typeof fn === 'function' ? Reflect.apply(fn, module, [state, ...args]) : undefined
}

/**
 * @param {Workload} script - A script
 * @returns {unknown[]} Options whose selection is read: the first, the middle, the last
 */
function readOptions(script) {
  const { count } = script.params
  const { items } = script.params.collection
  return [items[0], items[Math.floor(count / 2)], items[count - 1]].filter((one) => one !== undefined)
}

/** @type {readonly Widget[]} */
const ALL_WIDGETS = [
  {
    export: 'listboxReference',
    js: `${PERF}/listbox-reference.js`,
    light: (module, state, script) => {
      const selection = read(module, 'selection', [], state)
      return [
        read(module, 'active', [], state),
        Array.isArray(selection) ? selection.length : -1,
        ...readOptions(script).map((item) => read(module, 'isSelected', [item], state)),
      ]
    },
    drawsAll: true,
    lua: 'listbox-reference',
    name: 'indexedListbox',
    readers: ['active', 'failed', 'selection'],
    reference: driven(listboxReference),
    source: indexedListbox,
  },
  {
    export: 'fullListboxReference',
    js: `${PERF}/full-listbox-reference.js`,
    light: (module, state) => ['active', 'selection', 'typing'].map((reader) => read(module, reader, [], state)),
    drawsAll: false,
    lua: 'full-listbox-reference',
    name: 'indexedFullListbox',
    readers: ['active', 'drawn', 'failed', 'order', 'selection', 'typing'],
    reference: driven(fullListboxReference),
    source: indexedFullListbox,
  },
]

/**
 * @param {string} name - An option
 * @param {string} fallback - Its value when not given
 * @returns {string} `--name=value`'s value
 */
function option(name, fallback) {
  const given = process.argv.find((one) => one.startsWith(`--${name}=`))
  return given === undefined ? fallback : given.slice(name.length + 3)
}

const WIDGET_NAMES = option('widgets', ALL_WIDGETS.map((one) => one.name).join(','))
  .split(',')
  .filter((one) => one !== '')
const WIDGETS = ALL_WIDGETS.filter((one) => WIDGET_NAMES.includes(one.name))
const SIZES = option('sizes', '100,10000,100000,1000000').split(',').map(Number)
const LENGTH = Number(option('length', '1000'))
const RUNS = Number(option('runs', '30'))
const WARMUP = Number(option('warmup', '5'))
/** Above this many options, the script is shorter and run fewer times */
const LARGE = 10_000
const LARGE_LENGTH = Number(option('large-length', '200'))
const LARGE_RUNS = Number(option('large-runs', '3'))
const LARGE_WARMUP = Number(option('large-warmup', '1'))

/**
 * How one size is run: how many options, inputs, timed runs and untimed runs first
 * @typedef {Readonly<{ count: number, length: number, runs: number, warmup: number }>} Plan
 */

/**
 * @param {number} count - How many options
 * @returns {Plan} How that size is run
 */
function planOf(count) {
  return count > LARGE
    ? { count, length: LARGE_LENGTH, runs: LARGE_RUNS, warmup: LARGE_WARMUP }
    : { count, length: LENGTH, runs: RUNS, warmup: WARMUP }
}
const BROWSERS = option('browsers', 'chrome,firefox,webkit')
  .split(',')
  .filter((one) => one !== '')
/** Seconds a widget at a size, and each program or browser it starts, may take before it is killed and counts as failed */
const TIMEOUT = Number(option('timeout', '3600'))
/** Set in the process that runs one widget at one size for the process that runs them all */
const CHILD = process.argv.includes('--child')
const KNOWN =
  /^--(?:(?:widgets|sizes|length|runs|warmup|large-length|large-runs|large-warmup|browsers|timeout)=.*|child)$/u
const unknown = process.argv.slice(2).filter((one) => !KNOWN.test(one))
if (
  unknown.length > 0 ||
  !(TIMEOUT > 0) ||
  SIZES.some((one) => !Number.isInteger(one) || one < 1) ||
  WIDGETS.length !== WIDGET_NAMES.length
) {
  console.error(
    `bench.js takes --name=value arguments (see its header), ready widgets' names (${ALL_WIDGETS.map((one) => one.name).join(', ')}), and positive sizes and timeout; given: ${process.argv.slice(2).join(' ')}`,
  )
  process.exit(2)
}

/**
 * Runs a program to its end, killed once it takes longer than the timeout
 * @param {readonly string[]} cmd - The program and its arguments
 * @param {Readonly<Record<string, string | undefined>>} env - Its environment
 * @returns {Promise<Readonly<{ stdout: string, stderr: string }>>} What it wrote
 */
async function exec(cmd, env = process.env) {
  const child = Bun.spawn([...cmd], {
    env,
    killSignal: 'SIGKILL',
    stderr: 'pipe',
    stdout: 'pipe',
    timeout: TIMEOUT * 1000,
  })
  const [stdout, stderr, code] = await Promise.all([
    new Response(child.stdout).text(),
    new Response(child.stderr).text(),
    child.exited,
  ])
  if (child.signalCode !== null) {
    throw new Error(`${cmd.join(' ')}: killed after ${String(TIMEOUT)}s`)
  }
  if (code !== 0) {
    throw new Error(`${cmd.join(' ')}: exited ${String(code)}: ${stderr}`)
  }
  return { stderr, stdout }
}

/** @type {string[]} */
const summary = []

/**
 * Records a line of the summary
 * @param {'PASS' | 'FAIL' | 'INFO'} mark - Whether a criterion passed, or the line is a measurement with nothing to
 *   compare it against
 * @param {string} line - What was measured
 */
function record(mark, line) {
  summary.push(`${mark} ${line}`)
  console.log(`${mark} ${line}`)
}

/**
 * @param {boolean} passed - Whether a criterion passed
 * @param {string} line - What was measured
 */
function report(passed, line) {
  record(passed ? 'PASS' : 'FAIL', line)
}

/**
 * @param {string} line - What was measured, with nothing to compare it against
 */
function inform(line) {
  record('INFO', line)
}

/**
 * @param {number} value - Milliseconds
 * @returns {string} Them, readably
 */
function ms(value) {
  return value >= 100
    ? `${value.toFixed(0)} ms`
    : value >= 1
      ? `${value.toFixed(2)} ms`
      : `${(value * 1000).toFixed(1)} µs`
}

/**
 * @param {number} value - Bytes
 * @returns {string} Them, readably
 */
function bytes(value) {
  return value >= 10_240 ? `${(value / 1024).toFixed(1)} KB` : `${value.toFixed(0)} B`
}

/**
 * @param {unknown} value - What a widget's `view` gave
 * @returns {value is View} Whether it is a view: the checks trust the rest of its shape to the widget
 */
function isView(value) {
  return typeof value === 'object' && value !== null && 'root' in value && 'focus' in value && 'reveal' in value
}

const made = await Bun.$`mktemp -d -t interact-bench-XXXXXX`.text()
const dir = made.trim()
const generation = generate({
  header: '// generated for the performance checks',
  index: `${ROOT}packages/widgets/src/index.js`,
  root: ROOT,
  source: (module) => `${ROOT}${module}`,
  tsconfig: `${ROOT}packages/widgets/tsconfig.json`,
})
/** @type {Map<string, Readonly<{ module: Driven, lua: string }>>} */
const generatedWidgets = new Map()
for (const widget of WIDGETS) {
  const generated = generation.widgets.find((one) => one.name === widget.name)
  if (typeof generated?.lua !== 'string') {
    throw new TypeError(`${widget.name} isn't generated: ${generation.diagnostics.join('; ')}`)
  }
  // oxlint-disable-next-line no-await-in-loop -- a few files
  await Bun.write(`${dir}/${widget.name}.js`, generated.js)
  // oxlint-disable-next-line no-await-in-loop -- a few files
  await Bun.write(`${dir}/${widget.name}.lua`, generated.lua)
  /** @type {unknown} */
  // oxlint-disable-next-line no-await-in-loop -- a few modules
  const loaded = await import(`${dir}/${widget.name}.js`)
  generatedWidgets.set(widget.name, {
    lua: generated.lua,
    module: driven(typeof loaded === 'object' && loaded !== null ? Reflect.get(loaded, widget.name) : undefined),
  })
}
await Bun.write(`${dir}/driver.lua`, BEHAVIOR_DRIVER.replaceAll('canon(state)', '"-"'))

/**
 * @param {Widget} widget - A widget
 * @returns {Driven} Its generated JavaScript
 */
function generatedOf(widget) {
  const found = generatedWidgets.get(widget.name)
  if (found === undefined) {
    throw new Error(`${widget.name} isn't generated`)
  }
  return found.module
}

/**
 * A run of a widget's script for the equivalence: the readers that tell its behavior read after each input
 * @param {Widget} widget - The widget
 * @param {Workload} script - The script
 * @returns {ModuleRun} The run
 */
function runOf(widget, script) {
  /** @type {Read[]} */
  const reads = [
    ...widget.readers.map((reader) => ({ args: [], reader })),
    ...readOptions(script).map((item) => ({ args: [item], reader: 'isSelected' })),
  ]
  const viewed = [...reads, { args: [{ label: script.params.label }], reader: 'view' }]
  const every = widget.drawsAll ? Math.ceil(script.params.count / VIEWED_OPTIONS) : 1
  return {
    first: viewed,
    params: script.params,
    steps: script.inputs.map((input, at) => ({ input, reads: (at + 1) % every === 0 ? viewed : reads })),
  }
}

/**
 * Lines without the state, which each implementation keeps its own way
 * @param {readonly string[]} lines - Lines, as the codegen's equivalence makes them
 * @returns {string[]} Each line's effects and reads
 */
function behaviorOf(lines) {
  return lines.map((line) => (line === '--' ? line : line.split('\t').slice(1).join('\t')))
}

/**
 * A Lua widget's lines over runs, through the codegen's driver
 * @param {string} from - The directory of its module
 * @param {string} module - The module
 * @param {string} name - Its export
 * @param {string} data - The runs, as Lua
 * @returns {Promise<string[]>} Its lines
 */
async function luaLines(from, module, name, data) {
  const { stdout: output } = await exec(['luajit', `${dir}/driver.lua`, from, module, name, data])
  return behaviorOf(output.split('\n').slice(0, -1))
}

/**
 * A widget's behavior over the script without the codegen's equivalence helper, which clones and freezes every input
 * and the parameters, more than a million options' worth of memory: what each input makes leave the widget (each
 * effect as the record its host method stands for) and a few of its readers after it
 * @param {Widget} widget - The widget
 * @param {Driven} module - Its generated code or its reference
 * @param {Workload} script - The script
 * @returns {string[]} One line per input
 */
function trace(widget, module, script) {
  /** @type {unknown[]} */
  const out = []
  const host = recorder(module, (effect) => {
    out.push(effect)
  })
  let state = call(module, 'init', [script.params, host])
  /** @type {string[]} */
  const lines = []
  for (const input of script.inputs) {
    out.length = 0
    state = call(module, 'step', [state, input, host])
    lines.push(`${canon(out)}\t${canon(widget.light(module, state, script))}`)
  }
  return lines
}

/**
 * A host turning a widget's calls back into the effects its table says they stand for
 * @param {Driven} module - The widget
 * @param {(effect: unknown) => void} heard - Takes each effect
 * @returns {Readonly<Record<string, (...args: readonly unknown[]) => void>>} The host
 */
function recorder(module, heard) {
  /** @type {Record<string, (...args: readonly unknown[]) => void>} */
  const host = {}
  for (const [method, shape] of Object.entries(module.effects)) {
    const fields = typeof shape === 'object' && shape !== null && 'fields' in shape ? namesOf(shape.fields) : []
    /** @type {readonly (readonly [string, unknown])[]} */
    const entries = typeof shape === 'object' && shape !== null ? Object.entries(shape) : []
    const tags = entries.filter((entry) => entry[0] !== 'fields' && entry[0] !== 'tuples')
    host[method] = (...args) => {
      heard({ ...Object.fromEntries(tags), ...Object.fromEntries(fields.map((field, at) => [field, args[at]])) })
    }
  }
  return host
}

/**
 * @param {unknown} list - A host method's fields, from a widget's effects table
 * @returns {string[]} Their names
 */
function namesOf(list) {
  return Array.isArray(list) ? list.map(String) : []
}

/**
 * @param {readonly (readonly [string, string | null])[]} found - Where each of the equivalences checked first differs,
 *   by what it checks
 * @returns {string} Those that differ, to follow a criterion's line, or nothing
 */
function differences(found) {
  return found
    .flatMap(([what, at]) => (at === null ? [] : [`; ${what}: ${at}`]))
    .join('')
    .replace(/^; /u, ': ')
}

/**
 * C10's behavior: the generated widget does as the reference does over the script, in JavaScript and in Lua, and the
 * reference as the source does, in both, where the source runs fast enough
 * @param {Widget} widget - The widget
 * @param {number} count - How many options
 * @param {Workload} script - The script
 */
async function sameBehavior(widget, count, script) {
  const whole = count <= SOURCE_UP_TO
  const generated = generatedOf(widget)
  const run = runOf(widget, script)
  const inputs = script.inputs
  const ours = whole ? behaviorOf(generatedLines(generated, run)) : trace(widget, generated, script)
  const theirs = whole ? behaviorOf(generatedLines(widget.reference, run)) : trace(widget, widget.reference, script)
  const where = `${widget.name}, ${String(count)} options`
  /** @type {[string, string | null][]} */
  const found = [['generated', difference(theirs, ours, inputs)]]
  if (whole) {
    found.push([
      'reference against the source',
      difference(behaviorOf(sourceLines(widget.source, run)), theirs, inputs),
    ])
  }
  const js = differences(found)
  report(js === '', `C10 behavior, JavaScript, ${where}${whole ? ', source too' : ''}${js}`)
  if (!whole) {
    inform(`C10 behavior, Lua, ${where}: not run (the source isn't run to compare with above ${String(SOURCE_UP_TO)})`)
    return
  }
  const data = `${dir}/runs.lua`
  await Bun.write(data, runsLua([run]))
  const lua = differences([
    ['generated', difference([...theirs, '--'], await luaLines(dir, widget.name, widget.name, data), inputs)],
    ['reference', difference([...theirs, '--'], await luaLines(PERF, widget.lua, widget.export, data), inputs)],
  ])
  report(lua === '', `C10 behavior, Lua, ${where}${lua}`)
}

/**
 * Bytes a widget allocates per input over the script in Bun, counted by JavaScriptCore itself
 * (scripts/perf/allocation.js)
 * @param {Widget} widget - The widget whose script it runs
 * @param {string} path - The module
 * @param {string} name - Its export
 * @param {Plan} plan - How many options and inputs
 * @returns {Promise<number>} The bytes per input
 */
async function allocation(widget, path, name, plan) {
  const run = await exec(
    [process.execPath, `${PERF}/allocation.js`, path, name, widget.name, String(plan.count), String(plan.length)],
    { ...process.env, BUN_JSC_logGC: 'true' },
  )
  const log = run.stderr
  const between = log.slice(log.indexOf('BEGIN\n'), log.indexOf('END\n'))
  const kilobytes = [...between.matchAll(/ ca=(?<kb>[\d.]+)kb/gu)].reduce(
    (sum, one) => sum + Number(one.groups?.['kb']),
    0,
  )
  return (kilobytes * 1024) / plan.length
}

/**
 * @param {Driven} module - A widget
 * @param {Workload} script - The script
 * @returns {number} The bytes the widget holds after the script, beyond the app's collection, per option
 */
function memoryPerItem(module, script) {
  const host = quietHost(module)
  fullGC()
  const base = heapStats().heapSize
  let state = call(module, 'init', [script.params, host])
  for (const input of script.inputs) {
    state = call(module, 'step', [state, input, host])
  }
  fullGC()
  const held = heapStats().heapSize - base
  return state === undefined ? Number.NaN : held / script.params.count
}

/**
 * @param {Driven} module - A widget
 * @param {Workload} script - The script
 * @param {number} runs - How many times
 * @returns {number[]} How long the first view written as HTML took, each time, in milliseconds
 */
function serverRenders(module, script, runs) {
  const host = quietHost(module)
  /** @type {number[]} */
  const times = []
  for (let run = 0; run < runs; run += 1) {
    const started = performance.now()
    const state = call(module, 'init', [script.params, host])
    const view = call(module, 'view', [state, script.params])
    if (!isView(view)) {
      throw new TypeError('A view without root, focus and reveal')
    }
    renderToString(view, { naming: { outside: {}, prefix: 'names' }, shadow: false })
    times.push(performance.now() - started)
  }
  return times
}

/**
 * What LuaJIT measured of each module, by measurement
 * @typedef {Readonly<Record<string, readonly (readonly number[])[]>>} LuaMeasured
 */

/**
 * A value of a script as Lua, for bench.lua: the options indexed are `collection`, which bench.lua makes, and an array
 * of options a call of `ranked` with the runs of their ranks
 * @param {unknown} value - The value
 * @param {Workload} script - The script
 * @param {ReadonlyMap<unknown, number>} ranks - Each option's rank
 * @returns {string} The Lua source
 */
function luaOf(value, script, ranks) {
  if (value === script.params.collection) {
    return 'collection'
  }
  if (Array.isArray(value)) {
    if (value.length >= RUNS_FROM && value.every((item) => ranks.has(item))) {
      /** @type {number[]} */
      const runs = []
      for (const item of value) {
        const rank = ranks.get(item) ?? 0
        if (runs.at(-1) === rank) {
          runs[runs.length - 1] = rank + 1
        } else {
          runs.push(rank, rank + 1)
        }
      }
      return `ranked({${runs.join(',')}})`
    }
    return `{${value.map((one) => luaOf(one, script, ranks)).join(',')}}`
  }
  if (typeof value === 'object' && value !== null) {
    /** @type {string[]} */
    const fields = []
    for (const [name, field] of Object.entries(value)) {
      if (field !== null && field !== undefined) {
        fields.push(`[${toLua(name)}]=${luaOf(field, script, ranks)}`)
      }
    }
    return `{${fields.join(',')}}`
  }
  return toLua(value)
}

/**
 * The LuaJIT measurements of the generated widget (first) and the reference (second) over the script
 * @param {Widget} widget - The widget
 * @param {Workload} script - The script
 * @param {Plan} plan - How many runs
 * @returns {Promise<LuaMeasured>} Each measurement's values, by module
 */
async function luaMeasure(widget, script, plan) {
  const { collection, ...params } = script.params
  const ranks = new Map(collection.items.map((item, rank) => [item, rank]))
  const file = `${dir}/script.lua`
  const inputs = script.inputs.map((input) => luaOf(input, script, ranks)).join(',\n')
  await Bun.write(
    file,
    `local function script(collection)
  local items = collection.items
  local function ranked(runs)
    local out = {}
    for at = 1, #runs, 2 do
      for rank = runs[at], runs[at + 1] - 1 do out[#out + 1] = items[rank + 1] end
    end
    return out
  end
  return { params = ${luaOf(params, script, ranks)}, inputs = {\n${inputs}\n} }
end
return { count = ${String(script.params.count)}, seed = 11, script = script }
`,
  )
  const { stdout: output } = await exec([
    'luajit',
    `${PERF}/bench.lua`,
    file,
    String(plan.runs),
    String(plan.warmup),
    dir,
    widget.name,
    widget.name,
    PERF,
    widget.lua,
    widget.export,
  ])
  /** @type {Record<string, number[][]>} */
  const values = {}
  for (const line of output.split('\n')) {
    const [what, which, value] = line.split('\t')
    if (what !== undefined && which !== undefined && value !== undefined) {
      values[what] ??= [[], []]
      values[what][Number(which) - 1]?.push(Number(value))
    }
  }
  return values
}

/**
 * @param {LuaMeasured} measured - LuaJIT's measurements
 * @param {string} what - One of them
 * @param {0 | 1} which - The generated widget (0) or the reference (1)
 * @returns {readonly number[]} Its values
 */
function luaValues(measured, what, which) {
  return measured[what]?.[which] ?? []
}

/**
 * C11's measurements in Node, of the generated widget
 * @param {Widget} widget - The widget
 * @param {Plan} plan - How the size is run
 * @returns {Promise<Measured>} What Node measured
 */
async function nodeMeasure(widget, plan) {
  const entry = `${dir}/node-entry.mjs`
  const args = [JSON.stringify(widget.name), plan.count, plan.length, plan.runs, plan.warmup].map(String).join(', ')
  await Bun.write(
    entry,
    `import { ${widget.name} } from ${JSON.stringify(`${dir}/${widget.name}.js`)}\nimport { measure } from ${JSON.stringify(`${PERF}/run.js`)}\nconsole.log(JSON.stringify(measure(${widget.name}, ${args})))\n`,
  )
  const { stdout: output } = await exec(['node', entry])
  return parseMeasured(output)
}

/**
 * @param {unknown} list - A list
 * @returns {number[]} Its numbers
 */
function numbers(list) {
  return Array.isArray(list) ? list.map(Number) : []
}

/**
 * @param {unknown} text - What a runtime gave back, as JSON
 * @returns {Measured} It, checked
 */
function parseMeasured(text) {
  /** @type {unknown} */
  const value = typeof text === 'string' ? JSON.parse(text) : text
  if (typeof value !== 'object' || value === null) {
    throw new TypeError('No measurements')
  }
  return {
    clock: 'clock' in value ? Number(value.clock) : Number.NaN,
    latencies: numbers('latencies' in value ? value.latencies : []),
    startups: numbers('startups' in value ? value.startups : []),
    times: numbers('times' in value ? value.times : []),
  }
}

/**
 * @param {Widget} widget - The widget
 * @returns {Promise<string>} The bundle browsers run: the generated widget and the measuring, as one script
 */
async function browserBundle(widget) {
  const entry = `${dir}/browser-entry.js`
  await Bun.write(
    entry,
    `import { ${widget.name} } from './${widget.name}.js'\nimport { measure } from ${JSON.stringify(`${PERF}/run.js`)}\nglobalThis.measure = (count, length, runs, warmup) => measure(${widget.name}, ${JSON.stringify(widget.name)}, count, length, runs, warmup)\n`,
  )
  const built = await Bun.build({ entrypoints: [entry], format: 'iife', target: 'browser' })
  const [output] = built.outputs
  if (!built.success || output === undefined) {
    throw new Error(`The browser bundle failed: ${built.logs.map(String).join('; ')}`)
  }
  return output.text()
}

/**
 * C11's measurements in a browser, of the generated widget
 * @param {string} engine - chrome, firefox or webkit
 * @param {string} bundle - The bundle
 * @param {Plan} plan - How the size is run
 * @returns {Promise<Measured>} What the browser measured
 */
async function browserMeasure(engine, bundle, plan) {
  const browser =
    engine === 'chrome'
      ? await chromium.launch({ executablePath: Bun.env['CHROME'] ?? Bun.which('google-chrome') ?? 'chromium' })
      : engine === 'firefox'
        ? await firefox.launch()
        : await webkit.launch()
  try {
    const page = await browser.newPage()
    page.setDefaultTimeout(TIMEOUT * 1000)
    // Cross-origin isolated, so that the browser's clock isn't coarsened
    await page.route(PAGE, async (route) =>
      route.fulfill({
        body: `<!doctype html><script>${bundle.replaceAll('</script', String.raw`<\/script`)}</script>`,
        contentType: 'text/html',
        headers: { 'Cross-Origin-Embedder-Policy': 'require-corp', 'Cross-Origin-Opener-Policy': 'same-origin' },
      }),
    )
    await page.goto(PAGE)
    /** @type {unknown} */
    const value = await Promise.race([
      page.evaluate(
        `measure(${String(plan.count)}, ${String(plan.length)}, ${String(plan.runs)}, ${String(plan.warmup)})`,
      ),
      Bun.sleep(TIMEOUT * 1000).then(() => {
        throw new Error(`${engine}: the measurement took longer than ${String(TIMEOUT)}s`)
      }),
    ])
    return parseMeasured(value)
  } finally {
    await browser.close()
  }
}

/**
 * Gzipped size of a JavaScript module minified by Bun, with what it imports
 * @param {string} path - The module
 * @returns {Promise<number>} Its bytes
 */
async function jsSize(path) {
  const built = await Bun.build({ entrypoints: [path], format: 'esm', minify: true, target: 'browser' })
  const [output] = built.outputs
  if (!built.success || output === undefined) {
    throw new Error(`Bundling ${path} failed`)
  }
  return gzippedSize(await output.text())
}

/**
 * @param {string} text - Text
 * @returns {Promise<number>} Its size gzipped, in bytes
 */
async function gzippedSize(text) {
  const compressed = new Blob([text]).stream().pipeThrough(new CompressionStream('gzip'))
  const buffer = await new Response(compressed).arrayBuffer()
  return buffer.byteLength
}

/**
 * @param {string} text - Lua source
 * @returns {Promise<number>} Its gzipped size, without comment lines or indentation
 */
async function luaSize(text) {
  const stripped = text
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line !== '' && !line.startsWith('--'))
    .join('\n')
  return gzippedSize(stripped)
}

/**
 * Reports the time criterion of C10 in a runtime
 * @param {string} where - The runtime, the widget and how many options
 * @param {readonly number[]} ours - The generated widget's times
 * @param {readonly number[]} theirs - The reference's
 */
function compareTimes(where, ours, theirs) {
  const { high, low, ratio } = ratioOfMedians(ours, theirs)
  report(
    high < 1,
    `C10 time, ${where}: generated ${ms(median(ours))}, reference ${ms(median(theirs))}, ratio ${ratio.toFixed(2)} (95% CI ${low.toFixed(2)}–${high.toFixed(2)}, must be below 1)`,
  )
}

/**
 * Reports a C11 criterion: a runtime's median against the LuaJIT baseline's
 * @param {string} what - The measurement
 * @param {string} where - The runtime, the widget and how many options
 * @param {number} ours - The generated widget's median there
 * @param {number} baseline - The baseline's
 */
function againstBaseline(what, where, ours, baseline) {
  const ratio = ours / baseline
  report(
    ratio <= BOUND,
    `C11 ${what}, ${where}: ${ms(ours)} against LuaJIT's ${ms(baseline)}, ${ratio.toFixed(2)}× (at most ${String(BOUND)}×)`,
  )
}

/**
 * Every check of a widget at one size
 * @param {Widget} widget - The widget
 * @param {number} count - How many options
 * @param {string} bundle - What browsers run
 */
async function checkSize(widget, count, bundle) {
  const plan = planOf(count)
  const of = `${widget.name}, ${String(count)} options`
  console.log(`\n${widget.name}, ${String(count)} options, ${String(plan.length)} inputs, ${String(plan.runs)} runs`)
  const script = workloadOf(widget.name, count, plan.length)
  const generated = generatedOf(widget)
  await sameBehavior(widget, count, script)

  const [ours = [], theirs = []] = timeRuns([generated, widget.reference], script, plan.runs, plan.warmup)
  compareTimes(`Bun, ${of}`, ours, theirs)
  const ourAllocation = await allocation(widget, `${dir}/${widget.name}.js`, widget.name, plan)
  const theirAllocation = await allocation(widget, widget.js, widget.export, plan)
  report(
    ourAllocation <= theirAllocation,
    `C10 allocation, Bun, ${of}: generated ${bytes(ourAllocation)} per input, reference ${bytes(theirAllocation)}`,
  )

  const lua = await luaMeasure(widget, script, plan)
  compareTimes(`LuaJIT, ${of}`, luaValues(lua, 'time', 0), luaValues(lua, 'time', 1))
  const luaOurs = luaValues(lua, 'allocation', 0)[0] ?? Number.NaN
  const luaTheirs = luaValues(lua, 'allocation', 1)[0] ?? Number.NaN
  report(
    luaOurs <= luaTheirs,
    `C10 allocation, LuaJIT, ${of}: generated ${bytes(luaOurs)} per input, reference ${bytes(luaTheirs)}`,
  )

  // C11's baseline: the faster of the two in LuaJIT, for each measurement
  const luaMedian = (/** @type {string} */ what) =>
    Math.min(median(luaValues(lua, what, 0)), median(luaValues(lua, what, 1)))
  const baseline = {
    latency: luaMedian('latency'),
    latencyTail: Math.min(quantile(luaValues(lua, 'latency', 0), 0.99), quantile(luaValues(lua, 'latency', 1), 0.99)),
    memory: Math.min(luaValues(lua, 'memory', 0)[0] ?? Number.NaN, luaValues(lua, 'memory', 1)[0] ?? Number.NaN),
    startup: luaMedian('startup'),
    time: luaMedian('time'),
  }
  /** @type {[string, Measured][]} */
  const runtimes = [
    [
      'Bun',
      {
        clock: clockStep(),
        latencies: latencies(generated, script),
        startups: startups(generated, script, plan.runs),
        times: ours,
      },
    ],
  ]
  try {
    runtimes.push(['Node', await nodeMeasure(widget, plan)])
  } catch (error) {
    report(false, `C11, Node, ${of}: couldn't run: ${String(error)}`)
  }
  for (const engine of BROWSERS) {
    try {
      // oxlint-disable-next-line no-await-in-loop -- one browser at a time: measurements running together skew each other
      runtimes.push([engine, await browserMeasure(engine, bundle, plan)])
    } catch (error) {
      report(false, `C11, ${engine}, ${of}: couldn't run: ${String(error)}`)
    }
  }
  for (const [runtime, measured] of runtimes) {
    const where = `${runtime}, ${of}`
    againstBaseline('step throughput', where, median(measured.times), baseline.time)
    const latency = median(measured.latencies)
    // An input's latency is one reading of the clock: one that ticks too coarsely can't tell it
    if (measured.clock * 10 > baseline.latency) {
      inform(
        `C11 input to view, ${where}: not compared, the clock ticks every ${ms(measured.clock)} (median read ${ms(latency)}, LuaJIT's ${ms(baseline.latency)})`,
      )
    } else {
      againstBaseline('input to view (median)', where, latency, baseline.latency)
      const tail = quantile(measured.latencies, 0.99)
      againstBaseline('input to view (99th percentile)', where, tail, baseline.latencyTail)
    }
    againstBaseline('startup (init and first view)', where, median(measured.startups), baseline.startup)
  }
  if (count < MEMORY_FROM) {
    inform(`C11 memory per item, ${of}: not measured below ${String(MEMORY_FROM)} options`)
  } else {
    const memory = memoryPerItem(generated, script)
    report(
      memory <= BOUND * baseline.memory,
      `C11 memory per item, Bun, ${of}: ${bytes(memory)} against LuaJIT's ${bytes(baseline.memory)} (at most ${String(BOUND)}×)`,
    )
  }
  inform(
    `C11 SSR, Bun, ${of}: init, view and HTML in ${ms(median(serverRenders(generated, script, plan.runs)))} (no LuaJIT SSR to compare with)`,
  )
}

/**
 * Runs a widget at one size in a process of its own, passing its lines through, and records its criteria. A process
 * that outlives the timeout is killed, and the size fails
 * @param {Widget} widget - The widget
 * @param {number} count - How many options
 * @returns {Promise<void>} When it is done
 */
async function sizeInChild(widget, count) {
  const args = process.argv.slice(2).filter((one) => !one.startsWith('--sizes=') && !one.startsWith('--widgets='))
  const child = Bun.spawn(
    [process.execPath, import.meta.path, ...args, `--widgets=${widget.name}`, `--sizes=${String(count)}`, '--child'],
    { killSignal: 'SIGKILL', stderr: 'inherit', stdout: 'pipe', timeout: TIMEOUT * 1000 },
  )
  const decoder = new TextDecoder()
  let text = ''
  for await (const chunk of child.stdout) {
    const part = decoder.decode(chunk, { stream: true })
    text += part
    if (!text.includes('\nSummary\n')) {
      process.stdout.write(part)
    }
  }
  await child.exited
  const [, after] = text.split('\nSummary\n')
  for (const line of (after ?? text).split('\n')) {
    if (/^(?:PASS|FAIL|INFO) /u.test(line)) {
      summary.push(line)
    }
  }
  if (child.signalCode !== null) {
    report(false, `${widget.name}, ${String(count)} options: killed after ${String(TIMEOUT)}s`)
  } else if (child.exitCode !== 0 && after === undefined) {
    report(false, `${widget.name}, ${String(count)} options: the run stopped (exit ${String(child.exitCode)})`)
  }
}

if (CHILD) {
  for (const widget of WIDGETS) {
    // oxlint-disable-next-line no-await-in-loop -- one widget at a time: measurements running together skew each other
    const bundle = BROWSERS.length > 0 ? await browserBundle(widget) : ''
    for (const count of SIZES) {
      // oxlint-disable-next-line no-await-in-loop -- one size at a time: measurements running together skew each other
      await checkSize(widget, count, bundle)
    }
  }
} else {
  for (const widget of WIDGETS) {
    const lua = generatedWidgets.get(widget.name)?.lua ?? ''
    /* oxlint-disable no-await-in-loop -- a widget's sizes, one widget at a time */
    const sizes = {
      js: await jsSize(`${dir}/${widget.name}.js`),
      jsReference: await jsSize(widget.js),
      lua: await luaSize(lua),
      luaReference: await luaSize(await Bun.file(`${PERF}/${widget.lua}.lua`).text()),
    }
    /* oxlint-enable no-await-in-loop */
    report(
      sizes.js <= sizes.jsReference,
      `C10 size, JavaScript (minified, gzipped), ${widget.name}: generated ${bytes(sizes.js)}, reference ${bytes(sizes.jsReference)}`,
    )
    report(
      sizes.lua <= sizes.luaReference,
      `C10 size, Lua (no comments, gzipped), ${widget.name}: generated ${bytes(sizes.lua)}, reference ${bytes(sizes.luaReference)}`,
    )
  }
  for (const widget of WIDGETS) {
    for (const count of SIZES) {
      // oxlint-disable-next-line no-await-in-loop -- one at a time: measurements running together skew each other
      await sizeInChild(widget, count)
    }
  }
}

await Bun.$`rm -rf ${dir}`
console.log(`\nSummary\n${summary.join('\n')}`)
// Exits now: a browser's timeout, still pending after its measurement, would keep the process up until it fires
process.exit(summary.some((line) => line.startsWith('FAIL')) ? 1 : 0)
