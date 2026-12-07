/**
 * For the behavior modules' equivalence tests: runs of a module (its parameters, then inputs, with readers read after
 * `init` and after each input), each module's runs made at random by an environment that answers what the source
 * module asks as an implementation would (now, late, in parts, failing, or after it was canceled), and the module run
 * three ways: the source, the generated JavaScript, and the generated Lua under LuaJIT, each giving one line per point.
 */

import { canon, LUA_CANON, random, toLua } from './test-data.js'

/** @import { Random } from './test-data.js' */

/**
 * A reader read: its name, and what it is given after the state
 * @typedef {Readonly<{ reader: string, args: readonly unknown[] }>} Read
 */

/**
 * A run of a module: its parameters and the readers read after `init`, then each input with the readers read after it
 * @typedef {Readonly<{
 *   params: unknown,
 *   first: readonly Read[],
 *   steps: readonly Readonly<{ input: unknown, reads: readonly Read[] }>[],
 * }>} ModuleRun
 */

/**
 * A module as its source runs
 * @typedef {Readonly<Record<string, (...args: never[]) => unknown>>} SourceModule
 */

/**
 * @param {unknown} value - A value
 * @returns {value is Readonly<Record<string, unknown>>} Whether it is a record
 */
function isRecord(value) {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

/**
 * Calls a module's function by name
 * @param {unknown} module - The module
 * @param {string} name - The function
 * @param {readonly unknown[]} args - Its arguments
 * @returns {unknown} What it gives
 */
function call(module, name, args) {
  const fn = isRecord(module) ? module[name] : undefined
  if (typeof fn !== 'function') {
    throw new TypeError(`No function ${name}`)
  }
  return Reflect.apply(fn, module, args)
}

/**
 * A step's result as the source gives it
 * @param {unknown} result - The result
 * @returns {readonly [unknown, readonly unknown[]]} Its state and effects
 */
function resultOf(result) {
  if (!Array.isArray(result) || result.length !== 2 || !Array.isArray(result[1])) {
    throw new TypeError('A step gives [state, effects]')
  }
  return [result[0], result[1]]
}

/**
 * The readers' answers in a state, each held in a record so that `null` is a field left out, as in Lua
 * @param {(reader: string, args: readonly unknown[]) => unknown} read - Reads one
 * @param {readonly Read[]} reads - What to read
 * @returns {string} The answers, serialized
 */
function readLine(read, reads) {
  return canon(reads.map((one) => ({ value: read(one.reader, one.args) })))
}

/**
 * The source module's lines over a run: its state, its effects and the readers' answers after `init` and each input
 * @param {unknown} module - The source module
 * @param {ModuleRun} run - The run
 * @returns {string[]} One line per point
 */
function sourceLines(module, run) {
  let [state, effects] = resultOf(call(module, 'init', [structuredClone(run.params)]))
  /**
   * @param {readonly Read[]} reads - What to read
   * @returns {string} The point's line
   */
  const line = (reads) =>
    `${canon(state)}\t${canon(effects)}\t${readLine((reader, args) => call(module, reader, [state, ...args]), reads)}`
  const made = [line(run.first)]
  for (const { input, reads } of run.steps) {
    ;[state, effects] = resultOf(call(module, 'step', [state, structuredClone(input)]))
    made.push(line(reads))
  }
  return made
}

/**
 * A host for a generated module that turns its calls back into effects, as its source gives them
 * @param {unknown} module - The generated module
 * @param {unknown[]} outs - Where the effects go
 * @returns {Readonly<Record<string, (...args: unknown[]) => void>>} The host
 */
function recordingHost(module, outs) {
  const table = isRecord(module) && isRecord(module['effects']) ? module['effects'] : {}
  /** @type {Record<string, (...args: unknown[]) => void>} */
  const host = {}
  for (const [method, shape] of Object.entries(table)) {
    if (!isRecord(shape) || !Array.isArray(shape['fields'])) {
      throw new TypeError(`A host method without fields: ${method}`)
    }
    const fields = shape['fields'].map(String)
    const tuples = isRecord(shape['tuples']) ? shape['tuples'] : {}
    const tags = Object.entries(shape).filter(([field]) => field !== 'fields' && field !== 'tuples')
    host[method] = (...args) => {
      /** @type {Record<string, unknown>} */
      const effect = Object.fromEntries(tags)
      let at = 0
      for (const field of fields) {
        const length = tuples[field]
        if (typeof length === 'number') {
          effect[field] = args.slice(at, at + length)
          at += length
        } else {
          effect[field] = args[at]
          at += 1
        }
      }
      outs.push(effect)
    }
  }
  return host
}

/**
 * A value frozen all the way down, so code changing it in place throws
 * @template T
 * @param {T} value - The value
 * @returns {T} The same value
 */
function frozen(value) {
  if (typeof value === 'object' && value !== null && !Object.isFrozen(value)) {
    for (const field of Object.values(value)) {
      frozen(field)
    }
    Object.freeze(value)
  }
  return value
}

/**
 * The generated module's lines over a run, its parameters and inputs frozen so that changing one throws
 * @param {unknown} module - The generated module
 * @param {ModuleRun} run - The run
 * @returns {string[]} One line per point
 */
function generatedLines(module, run) {
  /** @type {unknown[]} */
  const outs = []
  const host = recordingHost(module, outs)
  let state = call(module, 'init', [frozen(structuredClone(run.params)), host])
  /**
   * @param {readonly Read[]} reads - What to read
   * @returns {string} The point's line
   */
  const line = (reads) =>
    `${canon(state)}\t${canon(outs)}\t${readLine((reader, args) => call(module, reader, [state, ...args]), reads)}`
  const made = [line(run.first)]
  for (const { input, reads } of run.steps) {
    outs.length = 0
    state = call(module, 'step', [state, frozen(structuredClone(input)), host])
    made.push(line(reads))
  }
  return made
}

/** The Lua driver: runs a generated module over runs, through a host turning its calls back into effects */
const BEHAVIOR_DRIVER = String.raw`${LUA_CANON}
local dir, module, name, data = arg[1], arg[2], arg[3], arg[4]
package.path = dir .. "/?.lua;" .. package.path
local made = require(module)[name]
local outs
local host = {}
for method, shape in pairs(made.effects) do
  host[method] = function(...)
    local effect = {}
    for k, v in pairs(shape) do
      if k ~= "fields" and k ~= "tuples" then effect[k] = v end
    end
    local args, at = { ... }, 1
    for i = 1, #shape.fields do
      local field = shape.fields[i]
      local length = shape.tuples[field]
      if length == nil then
        effect[field] = args[at]
        at = at + 1
      else
        local items = {}
        for k = 1, length do items[k] = args[at + k - 1] end
        effect[field] = items
        at = at + length
      end
    end
    outs[#outs + 1] = effect
  end
end
local function reads(state, list)
  local got = {}
  for i = 1, #list do
    local one = list[i]
    local args = {}
    for k = 1, one.count do args[k] = one["a" .. k] end
    got[i] = { value = made[one.reader](state, unpack(args, 1, one.count)) }
  end
  return got
end
local runs = dofile(data)
for r = 1, #runs do
  local run = runs[r]
  outs = {}
  local state = made.init(run.params, host)
  io.write(canon(state), "\t", canon(outs), "\t", canon(reads(state, run.first)), "\n")
  for i = 1, #run.steps do
    local one = run.steps[i]
    outs = {}
    state = made.step(state, one.input, host)
    io.write(canon(state), "\t", canon(outs), "\t", canon(reads(state, one.reads)), "\n")
  end
  io.write("--\n")
end
`

/**
 * Reads as Lua: each with its arguments by place, as `nil` can't be in a Lua array
 * @param {readonly Read[]} reads - The reads
 * @returns {string} The Lua source
 */
function readsLua(reads) {
  const each = reads.map(
    (one) =>
      `{ reader = ${toLua(one.reader)}, count = ${String(one.args.length)}${one.args
        .map((arg, at) => `, a${String(at + 1)} = ${toLua(arg)}`)
        .join('')} }`,
  )
  return `{${each.join(', ')}}`
}

/**
 * Runs as a Lua data file
 * @param {readonly ModuleRun[]} runs - The runs
 * @returns {string} The file's source
 */
function runsLua(runs) {
  const each = runs.map((run) => {
    const steps = run.steps.map((one) => `{ input = ${toLua(one.input)}, reads = ${readsLua(one.reads)} }`)
    return `runs[#runs + 1] = (function() return { params = ${toLua(run.params)}, first = ${readsLua(run.first)}, steps = {${steps.join(',\n')}} } end)()`
  })
  return `local runs = {}\n${each.join('\n')}\nreturn runs\n`
}

/**
 * The first line two outputs differ at, with what led to it
 * @param {readonly string[]} expected - The source's lines
 * @param {readonly string[]} actual - The generated code's
 * @param {readonly unknown[]} inputs - What each line after the first came from, in order
 * @returns {string | null} Where they differ, or `null` if they don't
 */
function difference(expected, actual, inputs) {
  const at = expected.findIndex((line, index) => line !== actual[index])
  if (at === -1) {
    return expected.length === actual.length ? null : `${String(actual.length)} lines, not ${String(expected.length)}`
  }
  const after = JSON.stringify(inputs[at - 1] ?? 'init')
  return `line ${String(at)}, after ${after}:\n  source    ${expected[at] ?? ''}\n  generated ${actual[at] ?? ''}`
}

/**
 * An environment's part in a run: the parameters, what hears each result's effects, the next input, and what to read
 * @typedef {Readonly<{
 *   params: unknown,
 *   hear: (effects: readonly unknown[]) => void,
 *   choose: () => unknown,
 *   reads: () => readonly Read[],
 * }>} Environment
 */

/**
 * A run of a source module, its inputs chosen as it goes from what the module did with the ones before
 * @param {unknown} module - The source module
 * @param {Environment} environment - The environment
 * @param {number} length - How many inputs
 * @returns {ModuleRun} The run
 */
function moduleRun(module, environment, length) {
  let [state, effects] = resultOf(call(module, 'init', [structuredClone(environment.params)]))
  environment.hear(effects)
  const first = environment.reads()
  /** @type {{ input: unknown, reads: readonly Read[] }[]} */
  const steps = []
  for (let at = 0; at < length; at += 1) {
    const input = environment.choose()
    ;[state, effects] = resultOf(call(module, 'step', [state, structuredClone(input)]))
    environment.hear(effects)
    steps.push({ input, reads: environment.reads() })
  }
  return { first, params: environment.params, steps }
}

/**
 * Items of a collection: strings or numbers, sometimes none
 * @param {Random} pick - Choices
 * @returns {(string | number)[]} The items
 */
function itemsOf(pick) {
  const count = pick.chance(10) ? 0 : pick.int(12)
  const numeric = pick.chance(30)
  return Array.from({ length: count }, (_, at) => (numeric ? at * 3 + 1 : `i${String(at)}`))
}

/**
 * @param {unknown} value - A value
 * @returns {string | number | null} It, if it is an item, or `null`
 */
function itemOrNull(value) {
  return typeof value === 'string' || typeof value === 'number' ? value : null
}

/**
 * The item `by` on from `from`, stopping at the ends, as an array Neighbor answers
 * @param {readonly (string | number)[]} items - The items
 * @param {string | number | null} from - Where from
 * @param {number} by - How far
 * @returns {string | number | null} The item
 */
function neighborIn(items, from, by) {
  const at = from === null ? -1 : items.indexOf(from)
  const start = at === -1 ? (by < 0 ? items.length : -1) : at
  return items[Math.min(Math.max(start + by, 0), items.length - 1)] ?? null
}

/**
 * The environment of a module asking `neighbor` questions: a collection that changes, and an implementation answering
 * the questions out at random times (the latest mostly), in parts, failing, ending, or after they were canceled
 * @param {Random} pick - Choices
 * @param {readonly unknown[]} moves - The module's own moves to choose among, besides answers
 * @param {unknown} params - Its parameters
 * @param {(items: readonly (string | number)[]) => readonly Read[]} reads - What to read
 * @returns {Environment} The environment
 */
function neighborEnvironment(pick, moves, params, reads) {
  let items = itemsOf(pick)
  /** @type {Readonly<Record<string, unknown>>[]} */
  let out = []
  let last = 0
  return {
    choose: () => {
      const roll = pick.int(100)
      if (out.length > 0 && roll < 45) {
        const question = pick.chance(75) ? (out.at(-1) ?? {}) : pick.pick(out)
        const id = Number(question['id'])
        const value = neighborIn(items, itemOrNull(question['from']), Number(question['by']))
        const kind = pick.int(10)
        if (kind === 0) {
          out = out.filter((one) => one !== question)
          return { error: 'unreachable', failed: id }
        }
        if (kind === 1) {
          out = out.filter((one) => one !== question)
          return { ended: id }
        }
        if (kind === 2) {
          return { answer: id, more: true, value: items.length > 0 ? pick.pick(items) : null }
        }
        out = out.filter((one) => one !== question)
        return { answer: id, more: false, value }
      }
      if (roll < 50 && last > 0) {
        return { answer: 1 + pick.int(last), more: pick.chance(20), value: items.length > 0 ? pick.pick(items) : null }
      }
      if (roll < 55) {
        items = pick.chance(50) ? itemsOf(pick) : items.filter(() => pick.chance(80))
      }
      const move = pick.pick(moves)
      if (isRecord(move) && move['type'] === 'toItem') {
        const choices = [null, 'gone', ...items]
        return { ...move, item: pick.pick(choices) }
      }
      return move
    },
    hear: (effects) => {
      for (const effect of effects) {
        if (isRecord(effect) && effect['question'] === 'neighbor') {
          out.push(effect)
          last = Math.max(last, Number(effect['id']))
        } else if (isRecord(effect) && typeof effect['cancel'] === 'number') {
          out = out.filter((one) => one['id'] !== effect['cancel'])
        }
      }
    },
    params,
    reads: () => reads(items),
  }
}

/** navigation's moves */
const NAVIGATION_MOVES = [
  { by: 1, type: 'by' },
  { by: 1, type: 'by' },
  { by: -1, type: 'by' },
  { by: 3, type: 'by' },
  { by: -2, type: 'by' },
  { by: 0, type: 'by' },
  { edge: 1, type: 'edge' },
  { edge: -1, type: 'edge' },
  { item: null, type: 'toItem' },
  { type: 'stop' },
]

/**
 * Random runs of navigation: moves of every kind, its questions answered now, late, in parts, failing or ending,
 * answers to questions it gave up, and the collection changing between answers
 * @param {unknown} module - The source module
 * @param {number} seed - The seed
 * @param {number} runs - How many runs
 * @param {number} length - Inputs per run
 * @returns {ModuleRun[]} The runs
 */
function navigationRuns(module, seed, runs, length) {
  const pick = random(seed)
  return Array.from({ length: runs }, () => {
    const params = { active: pick.chance(70) ? null : 'i0' }
    const environment = neighborEnvironment(pick, NAVIGATION_MOVES, params, () =>
      ['active', 'moving', 'failed'].map((reader) => ({ args: [], reader })),
    )
    return moduleRun(module, environment, length)
  })
}

/**
 * Random runs of optimistic: changes of several kinds of operation, confirmed, rejected and confirmed in order, by ids
 * made and ids never made
 * @param {unknown} module - The source module
 * @param {number} seed - The seed
 * @param {number} runs - How many runs
 * @param {number} length - Inputs per run
 * @returns {ModuleRun[]} The runs
 */
function optimisticRuns(module, seed, runs, length) {
  const pick = random(seed)
  return Array.from({ length: runs }, () => {
    const start = pick.chance(50) ? 0 : pick.int(100)
    /** @type {number[]} */
    const made = []
    const ops = [
      () => ({ set: pick.int(10) }),
      () => ({ set: pick.pick(['a', 'b', '']) }),
      () => ({ items: ['x', 'y'].filter(() => pick.chance(50)), type: pick.pick(['add', 'remove', 'replace']) }),
      () => [{ from: 0, insert: 'é', to: pick.int(3) }],
    ]
    /** @type {Environment} */
    const environment = {
      choose: () => {
        const roll = pick.int(100)
        const id = made.length > 0 && pick.chance(85) ? pick.pick(made) : pick.int(start + 20)
        if (roll < 45) {
          return { op: pick.pick(ops)(), type: 'change' }
        }
        if (roll < 70) {
          return { id, type: 'confirmed' }
        }
        if (roll < 90) {
          return { id, type: 'rejected' }
        }
        return { id, type: 'includes' }
      },
      hear: (effects) => {
        for (const effect of effects) {
          if (isRecord(effect) && effect['type'] === 'change') {
            made.push(Number(effect['id']))
          }
        }
      },
      params: { last: start },
      reads: () => [
        { args: [], reader: 'unsettled' },
        ...[...made.slice(-3), start + 99].map((id) => ({ args: [id], reader: 'isUnsettled' })),
      ],
    }
    return moduleRun(module, environment, length)
  })
}

export {
  BEHAVIOR_DRIVER,
  difference,
  generatedLines,
  moduleRun,
  navigationRuns,
  neighborEnvironment,
  optimisticRuns,
  runsLua,
  sourceLines,
}
