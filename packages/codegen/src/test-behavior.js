/**
 * For the behavior modules' equivalence tests: runs of a module (its parameters, then inputs, with readers read after
 * `init` and after each input), each module's runs made at random by an environment that answers what the source
 * module asks as an implementation would (now, late, in parts, failing, or after it was canceled), and the module run
 * three ways: the source, the generated JavaScript, and the generated Lua under LuaJIT, each giving one line per point.
 */

import { indexGroupedOptions, indexItems } from '@pterror/interact-behavior/indexed-items'
import { indexedMenus, menuParams } from '@pterror/interact-widgets/menu-parts'

import { canon, LUA_CANON, random, toLua } from './test-data.js'

/** @import { Random } from './test-data.js' */
/** @import { MenuProps } from '@pterror/interact-widgets/menu-parts' */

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
 *   choose: (state: unknown) => unknown,
 *   reads: (state: unknown) => readonly Read[],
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
  const first = environment.reads(state)
  /** @type {{ input: unknown, reads: readonly Read[] }[]} */
  const steps = []
  for (let at = 0; at < length; at += 1) {
    const input = environment.choose(state)
    ;[state, effects] = resultOf(call(module, 'step', [state, structuredClone(input)]))
    environment.hear(effects)
    steps.push({ input, reads: environment.reads(state) })
  }
  return { first, params: environment.params, steps }
}

/**
 * Items of a collection: strings or numbers, sometimes none
 * @param {Random} pick - Choices
 * @returns {(string | number)[]} The items
 */
function itemsOf(pick) {
  const length = pick.chance(10) ? 0 : pick.int(12)
  const numeric = pick.chance(30)
  return Array.from({ length }, (_, at) => (numeric ? at * 3 + 1 : `i${String(at)}`))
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
  {
    removals: [
      { item: 'i1', next: 'i2', previous: 'i0' },
      { item: 'i0', next: 'i1', previous: null },
    ],
    type: 'removed',
  },
  { removals: [{ item: 'i3', next: null, previous: 'i2' }], type: 'removed' },
  { removals: [{ item: 4, next: 7, previous: 1 }], type: 'removed' },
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

/**
 * A number field of a source module's state
 * @param {unknown} state - The state
 * @param {string} name - The field
 * @returns {number} Its value, or 0
 */
function count(state, name) {
  const value = isRecord(state) ? state[name] : undefined
  return typeof value === 'number' ? value : 0
}

/**
 * An array field of a source module's state
 * @param {unknown} state - The state
 * @param {string} name - The field
 * @returns {readonly unknown[]} Its value, or none
 */
function list(state, name) {
  const value = isRecord(state) ? state[name] : undefined
  return Array.isArray(value) ? value : []
}

/**
 * How a module's random runs are made: its parameters, the inputs to choose among in a state, and what to read
 * @typedef {Readonly<{
 *   params: (pick: Random) => unknown,
 *   inputs: (pick: Random, state: unknown) => readonly unknown[],
 *   reads: (state: unknown) => readonly Read[],
 * }>} Inputs
 */

/**
 * Random runs of a module, each input chosen among those its state allows: moves, and replies to the question out
 * (or to one before it) now, in parts, failing or ending
 * @param {unknown} module - The source module
 * @param {Inputs} inputs - How the runs are made
 * @param {number} seed - The seed
 * @param {number} runs - How many runs
 * @param {number} length - Inputs per run
 * @returns {ModuleRun[]} The runs
 */
function stateRuns(module, inputs, seed, runs, length) {
  const pick = random(seed)
  return Array.from({ length: runs }, () => {
    /** @type {Environment} */
    const environment = {
      choose: (state) => pick.pick(inputs.inputs(pick, state)),
      hear: () => {},
      params: inputs.params(pick),
      reads: inputs.reads,
    }
    return moduleRun(module, environment, length)
  })
}

/**
 * What an implementation over a collection answers a question of the listbox's (a `gap`'s landing, and whether a
 * `drop` moved the item, at random)
 * @param {Random} pick - Choices
 * @param {Readonly<Record<string, unknown>>} question - The question
 * @param {readonly (string | number)[]} items - The collection
 * @returns {unknown} The answer's value
 */
function answerTo(pick, question, items) {
  const indexOf = (/** @type {unknown} */ item) => items.indexOf(itemOrNull(item) ?? '')
  switch (question['question']) {
    case 'neighbor': {
      return neighborIn(items, itemOrNull(question['from']), count(question, 'by'))
    }
    case 'find': {
      return items.find((item) => String(item).startsWith(String(question['prefix']))) ?? null
    }
    case 'compare': {
      const others = list(question, 'others')
      return list(question, 'items')
        .filter((item) => indexOf(item) !== -1 && others.every((other) => indexOf(other) !== -1))
        .map((item) => ({ item, orders: others.map((other) => Math.sign(indexOf(item) - indexOf(other))), others }))
    }
    case 'itemsAt': {
      return { from: count(question, 'from'), items: items.slice(count(question, 'from'), count(question, 'to')) }
    }
    case 'locate': {
      const rank = indexOf(question['item'])
      return { rank: rank === -1 ? null : rank }
    }
    case 'drop': {
      return pick.chance(50)
    }
    default: {
      return items.length === 0 || pick.chance(20) ? null : { after: pick.chance(50), target: pick.pick(items) }
    }
  }
}

/**
 * Random runs of a listbox letting every question out: the array listbox's inputs but its replies, and replies to
 * the questions out, as an implementation over the collection answers them, now or late, in parts, failing, ending,
 * and to questions never asked
 * @param {unknown} module - The source module
 * @param {number} seed - The seed
 * @param {number} runs - How many runs
 * @param {number} length - Inputs per run
 * @returns {ModuleRun[]} The runs
 */
function lateListboxRuns(module, seed, runs, length) {
  const pick = random(seed)
  const made = INPUTS['arrayFullListbox']
  if (made === undefined) {
    throw new Error('No inputs for arrayFullListbox')
  }
  const { inputs, params, reads } = made
  return Array.from({ length: runs }, () => {
    const given = params(pick)
    let items = list(given, 'collection').flatMap((item) => itemOrNull(item) ?? [])
    /** @type {Readonly<Record<string, unknown>>[]} */
    let out = []
    let last = 0
    /** @type {Environment} */
    const environment = {
      choose: (state) => {
        const question = pick.chance(70) ? out.at(-1) : out[pick.int(out.length + 1)]
        if (question !== undefined && pick.chance(45)) {
          const id = count(question, 'id')
          const kind = pick.int(10)
          if (kind !== 2) {
            out = out.filter((one) => one !== question)
          }
          if (kind === 0) {
            return { error: 'offline', failed: id }
          }
          return kind === 1 ? { ended: id } : { answer: id, more: kind === 2, value: answerTo(pick, question, items) }
        }
        if (pick.chance(3)) {
          return { answer: last + 1 + pick.int(3), more: false, value: null }
        }
        const input = pick.pick(inputs(pick, state).filter((one) => isRecord(one) && 'type' in one))
        if (isRecord(input) && input['type'] === 'collection') {
          items = list(input, 'collection').flatMap((item) => itemOrNull(item) ?? [])
        }
        return input
      },
      hear: (effects) => {
        for (const effect of effects) {
          if (isRecord(effect) && typeof effect['question'] === 'string') {
            out.push(effect)
            last = Math.max(last, count(effect, 'id'))
          } else if (isRecord(effect) && typeof effect['cancel'] === 'number') {
            out = out.filter((one) => one['id'] !== effect['cancel'])
          }
        }
      },
      params: given,
      reads,
    }
    return moduleRun(module, environment, length)
  })
}

/**
 * The question a reply goes to: the one out, mostly, or one before it
 * @param {Random} pick - Choices
 * @param {unknown} state - The state, with `asked` and `last`
 * @returns {number} The question's id
 */
function replyTo(pick, state) {
  const asked = count(state, 'asked')
  return asked !== 0 && pick.chance(80) ? asked : 1 + pick.int(count(state, 'last') + 1)
}

/**
 * The replies to a question that aren't an answer
 * @param {number} id - The question
 * @returns {readonly unknown[]} A failure and an end
 */
function otherReplies(id) {
  return [{ error: 'offline', failed: id }, { ended: id }]
}

/**
 * @param {readonly string[]} names - Readers taking only the state
 * @returns {readonly Read[]} Their reads
 */
function plainReads(names) {
  return names.map((reader) => ({ args: [], reader }))
}

const LETTERS = ['a', 'b', 'c', 'd', 'e', 'f']

/** Every command of the listbox */
const LISTBOX_COMMANDS = [
  'next',
  'previous',
  'first',
  'last',
  'pageNext',
  'pagePrevious',
  'toggle',
  'extendNext',
  'extendPrevious',
  'extendFirst',
  'extendLast',
  'extendToActive',
  'selectAll',
  'moveNext',
  'movePrevious',
  'moveFirst',
  'moveLast',
  'type',
  'pick',
  'extendPick',
  'cancel',
  'retry',
]

/** Every command of the plain listbox */
const PLAIN_LISTBOX_COMMANDS = ['next', 'previous', 'first', 'last', 'toggle', 'selectAll', 'pick', 'cancel']

/** The groups the letters of an indexed widget's runs are in: runs of two, one group labelled and one by its name */
/** @type {Readonly<Record<string, string>>} */
const LETTER_GROUPS = { a: 'first', b: 'first', f: 'later', g: 'later' }

/** Each group's label, one left out */
/** @type {Readonly<Record<string, string>>} */
const GROUP_LABELS = { first: 'First' }

/** A listbox's parameters, those its runs don't choose: rows two units high, the view as wide as ten */
const LISTBOX_PARAMS = {
  active: null,
  collection: [],
  count: 0,
  end: 6,
  groupLabels: GROUP_LABELS,
  label: 'Letters',
  layout: { height: 2 },
  overscan: 1,
  pause: 500,
  selected: [],
  start: 0,
  threshold: 1,
  width: 10,
}

/**
 * A binding of the bindings package's tables, its command its id
 * @param {string} id - Its id
 * @param {Readonly<Record<string, unknown>>} fields - What it doesn't leave as none
 * @returns {Readonly<Record<string, unknown>>} It
 */
function binding(id, fields) {
  return {
    anyModifiers: false,
    command: id,
    id,
    keys: [],
    mouse: [],
    pad: [],
    typing: false,
    unless: [],
    when: [],
    ...fields,
  }
}

/**
 * A scope of a place an input happens
 * @param {string} name - Its name
 * @param {boolean} modal - Whether it is a modal popup
 * @param {readonly string[]} conditions - The conditions that hold in it
 * @returns {Readonly<Record<string, unknown>>} It
 */
function scopeOf(name, modal, conditions) {
  return { conditions, modal, scope: name }
}

/** Where inputs happen in the bindings' runs: the app, the app with a condition, a text field, a modal popup */
const PLACES = [
  { path: [scopeOf('app', false, [])], text: false },
  { path: [scopeOf('app', false, ['on'])], text: false },
  { path: [scopeOf('app', false, [])], text: true },
  { path: [scopeOf('pop', true, []), scopeOf('app', false, [])], text: false },
]

/** Key syntax with nothing optional */
const SYNTAX = { aliases: false, mac: false, printable: false, symbols: false }

/** The bindings' tables: presses and releases, holds and taps, a sequence, mouse buttons and scrolls, a pad button */
const TABLES = [
  {
    bindings: [
      binding('k', { keys: ['k', 'k:up'] }),
      binding('hold', { keys: ['j:hold', 'j:tap'], when: ['on'] }),
      binding('seq', { keys: ['g i'] }),
      binding('click', { mouse: ['click', 'ScrollUp'] }),
      binding('pad', { pad: ['a'] }),
    ],
    scope: 'app',
  },
]

/** rebinding's defaults */
const DEFAULTS = [
  binding('open', { keys: ['$mod+o'], mouse: ['$mod+click'] }),
  binding('save', { keys: ['$mod+s'] }),
  binding('close', { keys: ['$mod+w'] }),
]

/**
 * A scale for steppedValues: steps whole, in tenths and in odd fractions, a minimum off the steps, now and then one of
 * no length, and now and then one with no minimum or no maximum
 * @param {Random} pick - Choices
 * @returns {Readonly<{ min: number | null, max: number | null, step: number, page: number }>} The scale
 */
function steppedScale(pick) {
  const min = pick.pick([0, -5, 0.5, 1.25])
  return {
    max: pick.chance(10) ? null : pick.chance(10) ? min : min + pick.pick([10, 37.5, 1]),
    min: pick.chance(10) ? null : min,
    page: 1 + pick.int(10),
    step: pick.pick([1, 0.1, 0.25, 3, 0.07]),
  }
}

/**
 * Numbers for steppedValues: none to three, in any order, some off the scale
 * @param {Random} pick - Choices
 * @returns {number[]} The numbers
 */
function steppedNumbers(pick) {
  return Array.from({ length: pick.int(4) }, () => pick.int(600) / 11 - 15)
}

/**
 * A control's parameters, the button's and the others a press flips
 * @param {Random} pick - Choices
 * @returns {Readonly<Record<string, unknown>>} The parameters
 */
function buttonParams(pick) {
  return {
    checked: pick.pick([false, true, 'mixed']),
    disabled: pick.chance(20),
    label: pick.pick([null, 'Close']),
    triState: pick.chance(50),
  }
}

/** A spinbutton's parameters, as plain as they come */
const SPINBUTTON = {
  buttons: false,
  decreaseLabel: 'Decrease',
  disabled: false,
  increaseLabel: 'Increase',
  invalid: false,
  label: 'Quantity',
  max: 10,
  min: 0,
  page: 3,
  placeholder: null,
  readOnly: false,
  required: false,
  step: 1,
  value: 1,
}

/**
 * @param {Random} pick - Choices
 * @returns {Readonly<{ [field: string]: unknown }>} A spinbutton's parameters: bounded or not, steps whole and in
 *   quarters, now and then with no number, read-only or disabled
 */
function spinbuttonParams(pick) {
  const min = pick.chance(20) ? null : pick.pick([0, -5, 0.5])
  return {
    ...SPINBUTTON,
    buttons: pick.chance(50),
    disabled: pick.chance(10),
    max: pick.chance(20) ? null : (min ?? 0) + pick.pick([10, 3.75]),
    min,
    readOnly: pick.chance(10),
    step: pick.pick([1, 0.25, 3]),
    value: pick.chance(15) ? null : pick.pick([1, 2.5, -3, 20]),
  }
}

/** A text field's parameters, as plain as they come */
const TEXT_FIELD = {
  autocomplete: null,
  disabled: false,
  invalid: false,
  label: 'Name',
  multiline: false,
  placeholder: null,
  readOnly: false,
  required: false,
  type: 'text',
  value: '',
}

/**
 * @param {Random} pick - Choices
 * @returns {Readonly<{ [field: string]: unknown }>} A text field's parameters
 */
function textFieldParams(pick) {
  return {
    ...TEXT_FIELD,
    disabled: pick.chance(10),
    multiline: pick.chance(30),
    readOnly: pick.chance(15),
    type: pick.pick(['text', 'email']),
    value: pick.pick(['', 'Ada']),
  }
}

/**
 * An edit of a text at random, cutting it only between code points, as a platform's are: the text after, the
 * replacement made, and the caret after it
 * @param {Random} pick - Choices
 * @param {string} before - The text
 * @returns {Readonly<{ value: string, from: number, to: number, insert: string, caret: number }>} The edit
 */
function textEdit(pick, before) {
  const points = before.match(/./gsu) ?? []
  const at = pick.int(points.length + 1)
  const removed = pick.chance(40) ? pick.int(Math.min(2, points.length - at) + 1) : 0
  const insert = pick.pick(['', 'a', 'l', ' ', '\n', 'é', '😀', 'alp'])
  const head = points.slice(0, at).join('')
  const gone = points.slice(at, at + removed).join('')
  return {
    caret: head.length + insert.length,
    from: head.length,
    insert,
    to: head.length + gone.length,
    value: `${head}${insert}${points.slice(at + removed).join('')}`,
  }
}

/**
 * A place in a text at random, between code points
 * @param {Random} pick - Choices
 * @param {string} text - The text
 * @returns {number} The place, in UTF-16 units
 */
function textPlace(pick, text) {
  const points = text.match(/./gsu) ?? []
  return points.slice(0, pick.int(points.length + 1)).join('').length
}

/** A rich text field's parameters, as plain as they come, with a rule and words to suggest */
const RICH_TEXT_FIELD = {
  collection: ['alpha', 'alphabet', 'beta', 'été'],
  depth: 3,
  disabled: false,
  invalid: false,
  label: 'Note',
  multiline: true,
  // A fixed range would cut the emoji the edits put in the text, which the field's offsets never do
  overlays: [{ search: { classes: ['match'], query: 'al' } }, { search: { classes: ['lore'], query: 'b' } }],
  placeholder: 'Write',
  readOnly: false,
  required: false,
  rules: { Line: ['line'], 'Document/Line': ['top'] },
  value: '',
}

/**
 * @param {Random} pick - Choices
 * @returns {Readonly<{ [field: string]: unknown }>} A rich text field's parameters
 */
function richTextFieldParams(pick) {
  return {
    ...RICH_TEXT_FIELD,
    depth: pick.pick([1, 3]),
    disabled: pick.chance(10),
    multiline: pick.chance(70),
    overlays: RICH_TEXT_FIELD.overlays.slice(0, pick.int(3)),
    placeholder: pick.pick([null, 'Write']),
    readOnly: pick.chance(10),
    rules: pick.chance(30) ? {} : RICH_TEXT_FIELD.rules,
    value: pick.pick(['', 'al', 'a\nb', 'é😀 al']),
  }
}

/**
 * A control's entry: its inputs, its parameters, and what is read of it
 * @returns {Inputs} The entry
 */
function buttonEntry() {
  return {
    inputs: (/** @type {Random} */ pick, /** @type {unknown} */ state) => {
      const changes = isRecord(state) ? count(state['changes'], 'last') : 0
      const id = 1 + pick.int(changes + 1)
      return [
        ...['press', 'pointerPress', 'arm'].map((command) => ({
          command,
          item: null,
          now: 0,
          text: '',
          type: 'command',
        })),
        {
          button: 0,
          item: null,
          part: pick.pick(['control', null]),
          phase: pick.pick(['down', 'up', 'up', 'cancel']),
          pointer: 1,
          type: 'pointer',
        },
        { part: pick.chance(30) ? null : { item: null, part: 'control' }, type: 'focused' },
        { checked: pick.pick([false, true, 'mixed']), type: 'value' },
        { id, type: 'confirmed', value: 'checked' },
        { id, type: 'rejected', value: 'checked' },
        { params: buttonParams(pick), type: 'params' },
        { now: 0, type: 'time' },
      ]
    },
    params: buttonParams,
    reads: () => [
      ...plainReads(['checked']),
      { args: [{ checked: false, disabled: false, label: 'Close', triState: false }], reader: 'view' },
    ],
  }
}

/**
 * Parameters for the slider: steppedValues' scale and numbers, either orientation, now and then disabled
 * @param {Random} pick - Choices
 * @returns {Readonly<Record<string, unknown>>} The parameters
 */
function sliderParams(pick) {
  const { max, min, page, step } = steppedScale(pick)
  return {
    disabled: pick.chance(15),
    label: 'Volume',
    max,
    min,
    direction: pick.pick(['ltr', 'rtl']),
    orientation: pick.pick(['horizontal', 'vertical']),
    page,
    step,
    thumbLabels: pick.chance(50) ? [] : ['Least', ''],
    values: steppedNumbers(pick),
  }
}

/** How each module's runs are made, after its own purity test's inputs */
/** @type {Readonly<Record<string, Inputs>>} */
const LISTED = {
  arrayFullListbox: {
    inputs: (pick, state) => {
      const now = count(state, 'now') + pick.int(800)
      const order = isRecord(state) ? count(state['order'], 'last') : 0
      const chosen = isRecord(state) ? count(state['chosen'], 'last') : 0
      const id = 1 + pick.int(Math.max(order, chosen) + 1)
      const collection = LETTERS.filter(() => pick.chance(80))
      const asked = 1 + pick.int(count(state, 'last') + 2)
      return [
        ...LISTBOX_COMMANDS.map((command) => ({
          command,
          item: pick.pick([null, 'gone', ...LETTERS]),
          now,
          text: pick.pick(['a', 'b', 'c', 'x', '']),
          type: 'command',
        })),
        ...['next', 'previous', 'toggle', 'extendNext', 'type', 'moveNext'].map((command) => ({
          command,
          item: null,
          now,
          text: pick.pick(['a', 'b', 'd']),
          type: 'command',
        })),
        ...['down', 'move', 'move', 'move', 'move', 'up', 'cancel', 'lost'].map((phase) => ({
          button: pick.chance(10) ? 1 : 0,
          item: pick.pick([null, ...LETTERS]),
          phase,
          pointer: 1 + (pick.chance(10) ? 1 : 0),
          type: 'pointer',
          x: pick.int(10),
          y: pick.int(16) / 2,
        })),
        { part: pick.chance(30) ? null : { item: null, part: 'listbox' }, type: 'focused' },
        { byPerson: pick.chance(50), item: null, part: 'listbox', type: 'scrolled', x: 0, y: pick.int(7) / 2 },
        { byPerson: true, item: 'a', part: 'option', type: 'scrolled', x: 0, y: 1 },
        { height: 1 + pick.int(8), item: null, part: 'listbox', type: 'measured', width: 4 + pick.int(8) },
        { now, type: 'time' },
        { collection, count: collection.length, type: 'collection' },
        {
          intervals: [{ from: pick.pick(LETTERS), selected: pick.chance(80), to: pick.pick(LETTERS) }],
          type: 'selected',
        },
        { id, type: 'confirmed', value: pick.chance(50) ? 'order' : 'selection' },
        { id, type: 'rejected', value: pick.chance(50) ? 'order' : 'selection' },
        { type: 'stop' },
        { answer: asked, more: pick.chance(30), value: pick.pick([null, ...LETTERS]) },
        ...otherReplies(asked),
      ]
    },
    params: (pick) => {
      const collection = LETTERS.filter(() => pick.chance(80))
      return {
        ...LISTBOX_PARAMS,
        active: pick.chance(50) ? null : pick.pick(LETTERS),
        collection,
        count: collection.length,
        end: 2 + pick.int(5),
        overscan: pick.int(2),
        selected: pick.chance(50) ? [] : [{ from: pick.pick(LETTERS), selected: true, to: pick.pick(LETTERS) }],
        threshold: pick.int(3),
      }
    },
    reads: () => [
      ...plainReads(['active', 'drawn', 'failed', 'order', 'selection', 'typing']),
      ...LETTERS.map((item) => ({ args: [item], reader: 'isSelected' })),
      { args: [LISTBOX_PARAMS], reader: 'view' },
    ],
  },
  arrayListbox: {
    inputs: (pick, state) => {
      const chosen = isRecord(state) ? count(state['chosen'], 'last') : 0
      const id = 1 + pick.int(chosen + 1)
      const collection = LETTERS.filter(() => pick.chance(80))
      return [
        ...PLAIN_LISTBOX_COMMANDS.map((command) => ({
          command,
          item: pick.pick([null, 'gone', ...LETTERS]),
          now: 0,
          text: '',
          type: 'command',
        })),
        ...['next', 'previous', 'toggle'].map((command) => ({
          command,
          item: null,
          now: 0,
          text: '',
          type: 'command',
        })),
        { part: pick.chance(30) ? null : { item: null, part: 'listbox' }, type: 'focused' },
        { collection, count: collection.length, type: 'collection' },
        { items: LETTERS.filter(() => pick.chance(30)), type: 'selected' },
        { id, type: 'confirmed', value: 'selection' },
        { id, type: 'rejected', value: 'selection' },
        { type: 'stop' },
        { now: 0, type: 'time' },
        { answer: 1 + pick.int(3), more: false, value: pick.pick([null, ...LETTERS]) },
      ]
    },
    params: (pick) => {
      const collection = LETTERS.filter(() => pick.chance(80))
      return {
        active: pick.chance(50) ? null : pick.pick(LETTERS),
        collection,
        count: collection.length,
        groupLabels: GROUP_LABELS,
        label: 'Letters',
        multiple: pick.chance(50),
        selected: LETTERS.filter(() => pick.chance(20)),
      }
    },
    reads: () => [
      ...plainReads(['active', 'failed', 'selection']),
      ...LETTERS.map((item) => ({ args: [item], reader: 'isSelected' })),
      { args: [{ groupLabels: GROUP_LABELS, label: 'Letters', multiple: true }], reader: 'view' },
    ],
  },
  bindings: {
    inputs: (pick, state) => {
      const now = count(state, 'timer') + pick.int(700)
      const modifiers = { alt: false, ctrl: pick.chance(20), meta: false, shift: false }
      return [
        {
          input: {
            ...modifiers,
            code: '',
            key: pick.pick(['k', 'j', 'g', 'i', 'Shift', 'é']),
            now,
            repeat: pick.chance(20),
            type: pick.pick(['keyDown', 'keyUp']),
          },
          type: 'input',
          where: pick.pick(PLACES),
        },
        {
          input: {
            ...modifiers,
            button: pick.int(3),
            item: null,
            kind: 'mouse',
            now,
            part: null,
            phase: pick.pick(['down', 'up', 'lost', 'move', 'cancel']),
            pointer: 1 + pick.int(2),
            type: 'pointer',
          },
          type: 'input',
          where: pick.pick(PLACES),
        },
        {
          input: { ...modifiers, dx: 0, dy: -pick.int(80), item: null, now, part: null, type: 'wheel' },
          type: 'input',
          where: pick.pick(PLACES),
        },
        {
          input: {
            button: pick.int(3),
            now,
            pad: pick.chance(80) ? 0 : 0.5,
            pressed: pick.chance(50),
            type: 'padButton',
          },
          type: 'input',
          where: pick.pick(PLACES),
        },
        { now, type: 'time' },
        { input: { now, type: 'keyboardLost' }, type: 'input', where: pick.pick(PLACES) },
        { tables: pick.chance(80) ? TABLES : [], type: 'tables' },
      ]
    },
    params: () => ({
      holdDelay: 500,
      sequenceTimeout: 1000,
      syntax: SYNTAX,
      tables: TABLES,
      wheelIdle: 200,
      wheelStep: 50,
    }),
    reads: (state) => [
      { args: ['app', 'seq'], reader: 'errors' },
      { args: ['app', 'k'], reader: 'held' },
      { args: [0], reader: 'pendingSequence' },
      { args: [count(state, 'timer')], reader: 'pendingSequence' },
    ],
  },
  fixture: {
    inputs: (pick) => [
      { by: pick.int(5) - 2, type: 'by' },
      { by: 1, type: 'by' },
      { edge: pick.chance(50) ? 1 : -1, type: 'edge' },
      { item: pick.pick([null, 'gone', ...LETTERS]), type: 'toItem' },
      { type: 'stop' },
      { items: LETTERS.filter(() => pick.chance(70)), type: 'items' },
    ],
    params: (pick) => ({
      active: pick.chance(50) ? null : 'a',
      items: [...LETTERS.filter(() => pick.chance(80)), ...(pick.chance(30) ? [7, 0.5] : [])],
    }),
    reads: () => [...plainReads(['active', 'moving']), { args: [{ label: 'Letters' }], reader: 'view' }],
  },
  rebinding: {
    inputs: (pick) => {
      const id = pick.pick(['open', 'save', 'close', 'other'])
      const field = pick.pick(['keys', 'mouse', 'pad'])
      const written = pick.pick(['$mod+s', 'x', 'ctrl+s', 'click', 'a', ' g  i '])
      const index = pick.chance(50) ? null : pick.int(2)
      return [
        { binding: written, field, id, index, type: 'put' },
        { field, id, index: pick.int(2), type: 'remove' },
        { binding: written, field, from: pick.pick(['open', 'save']), id, index, type: 'replace' },
        { id, type: 'reset' },
        { type: 'resetAll' },
      ]
    },
    params: () => ({ defaults: DEFAULTS, overrides: [], syntax: SYNTAX }),
    reads: () => [
      ...plainReads(['bindings', 'overrides']),
      { args: ['open'], reader: 'changed' },
      { args: ['keys', 'x', ''], reader: 'conflict' },
    ],
  },
  drag: {
    inputs: (pick, state) => {
      const id = count(state, 'asked')
      return [
        ...['down', 'move', 'move', 'move', 'up', 'cancel', 'lost'].map((phase) => ({
          button: pick.chance(25) ? 1 : 0,
          item: pick.pick(['a', 'b', 'c']),
          phase,
          pointer: 1 + pick.int(2),
          type: 'pointer',
          x: pick.int(60),
          y: pick.int(10),
        })),
        { type: 'scroll' },
        { type: 'aim' },
        { type: 'stop' },
        { answer: id, more: pick.chance(30), value: { after: pick.chance(50), target: pick.pick(['a', 'b', 'c']) } },
        { answer: count(state, 'dropped'), more: false, value: pick.chance(50) },
        ...otherReplies(id),
      ]
    },
    params: (pick) => ({ threshold: pick.int(6) }),
    reads: () => plainReads(['dragged', 'failed', 'landing', 'phase', 'pointerAt', 'pressedAt']),
  },
  rangeSelection: {
    inputs: (pick, state) => {
      const id = replyTo(pick, state)
      const asked = list(state, 'askedItems')
      const item = typeof asked[0] === 'string' ? asked[0] : pick.pick(LETTERS)
      const others = list(state, 'askedOthers').length > 0 ? list(state, 'askedOthers') : [pick.pick(LETTERS)]
      const orders = others.map((other) => Math.sign(LETTERS.indexOf(item) - LETTERS.indexOf(String(other))))
      return [
        { item: pick.pick(LETTERS), type: 'toggle' },
        { item: pick.pick(LETTERS), type: 'toggle' },
        { item: pick.pick(LETTERS), type: 'choose' },
        { anchor: pick.pick(LETTERS), except: [], item: pick.pick(LETTERS), type: 'extend' },
        {
          anchor: pick.pick(LETTERS),
          except: LETTERS.filter(() => pick.chance(20)),
          item: pick.pick(LETTERS),
          type: 'extend',
        },
        { except: [], type: 'all' },
        { except: LETTERS.filter(() => pick.chance(20)), type: 'all' },
        { type: 'none' },
        { type: 'stop' },
        { items: LETTERS.filter(() => pick.chance(50)), type: 'drawn' },
        { removals: [{ item: pick.pick(LETTERS), next: null, previous: null }], type: 'removed' },
        { type: 'reordered' },
        { answer: id, more: pick.chance(30), value: [{ item, orders, others }] },
        { answer: id, more: false, value: [{ item, orders, others }] },
        ...otherReplies(id),
      ]
    },
    params: (pick) => ({
      intervals: pick.chance(50) ? [] : [{ from: pick.pick(LETTERS), selected: true, to: pick.pick(LETTERS) }],
    }),
    reads: () => [
      ...plainReads(['comparing', 'failed', 'intervals']),
      ...LETTERS.map((item) => ({ args: [item], reader: 'isSelected' })),
    ],
  },
  reorder: {
    inputs: (pick, state) => {
      const id = replyTo(pick, state)
      return [
        { by: pick.int(5) - 2, item: pick.pick(LETTERS), type: 'by' },
        { edge: pick.chance(50) ? 1 : -1, item: pick.pick(LETTERS), type: 'edge' },
        { type: 'stop' },
        { answer: id, more: pick.chance(30), value: pick.pick([...LETTERS, null]) },
        { answer: id, more: false, value: pick.pick([...LETTERS, null]) },
        ...otherReplies(id),
      ]
    },
    params: (pick) => ({ last: pick.int(5) }),
    reads: () => plainReads(['failed', 'moving']),
  },
  scrollAnchor: {
    inputs: (pick, state) => {
      const id = replyTo(pick, state)
      const start = pick.int(100)
      const shift = pick.int(6) - 3
      return [
        { end: start + 50, start, type: 'visible' },
        {
          items: LETTERS.map((item, rank) => ({ item, rank: rank + shift })).filter(() => pick.chance(80)),
          type: 'drawn',
        },
        { type: 'relaid' },
        { item: pick.chance(30) ? null : pick.pick(LETTERS), type: 'prefer' },
        { type: 'stop' },
        {
          answer: id,
          more: pick.chance(30),
          value: list(state, 'about').map((one) => ({
            rank: count(one, 'rank'),
            start: count(one, 'rank') * 10 + pick.int(5),
          })),
        },
        ...otherReplies(id),
      ]
    },
    params: (pick) => ({ end: 50 + pick.int(10), start: pick.int(10) }),
    reads: () => plainReads(['anchor', 'failed', 'start']),
  },
  button: buttonEntry(),
  checkbox: buttonEntry(),
  dialog: {
    inputs: (pick, state) => {
      const changes = isRecord(state) ? count(state['changes'], 'last') : 0
      const id = 1 + pick.int(changes + 1)
      return [
        { command: 'close', item: null, now: 0, text: '', type: 'command' },
        { part: pick.pick([null, 'dialog']), phase: pick.pick(['down', 'up']), type: 'pointer' },
        { open: pick.chance(50), type: 'value' },
        { id, type: 'confirmed', value: 'open' },
        { id, type: 'rejected', value: 'open' },
        { part: pick.pick([null, { item: null, part: 'dialog' }, { item: null, part: 'title' }]), type: 'focused' },
        { now: 0, type: 'time' },
      ]
    },
    params: (pick) => ({
      alert: pick.chance(30),
      described: pick.chance(50),
      label: 'Settings',
      open: pick.chance(70),
      titled: pick.chance(50),
    }),
    reads: () => [
      ...plainReads(['isOpen']),
      { args: [{ alert: false, described: false, label: 'Settings', open: true, titled: false }], reader: 'view' },
      { args: [{ alert: true, described: true, label: null, open: true, titled: true }], reader: 'view' },
    ],
  },
  disclosure: buttonEntry(),
  popup: {
    inputs: (pick, state) => {
      const changes = isRecord(state) ? count(state['changes'], 'last') : 0
      const id = 1 + pick.int(changes + 1)
      const parts = [null, { item: null, part: 'trigger' }, { item: null, part: 'content' }]
      return [
        ...['press', 'pointerPress', 'arm', 'close'].map((command) => ({
          command,
          item: null,
          now: 0,
          text: '',
          type: 'command',
        })),
        { part: pick.pick([null, 'trigger', 'content']), phase: pick.pick(['down', 'up']), type: 'pointer' },
        { open: pick.chance(50), type: 'value' },
        { id, type: 'confirmed', value: 'open' },
        { id, type: 'rejected', value: 'open' },
        { params: { disabled: pick.chance(20), label: 'Filters', open: false, titled: false }, type: 'params' },
        { part: pick.pick(parts), type: 'focused' },
        { now: 0, type: 'time' },
      ]
    },
    params: (pick) => ({ disabled: pick.chance(20), label: 'Filters', open: pick.chance(50), titled: pick.chance(50) }),
    reads: () => [
      ...plainReads(['isOpen']),
      { args: [{ disabled: false, label: 'Filters', open: false, titled: false }], reader: 'view' },
      { args: [{ disabled: true, label: null, open: true, titled: true }], reader: 'view' },
    ],
  },
  textField: {
    inputs: (pick, state) => {
      const changes = isRecord(state) ? count(state['changes'], 'last') : 0
      const id = 1 + pick.int(changes + 1)
      const value = pick.pick(['', 'a', 'ab', 'é😀'])
      const at = pick.int(value.length + 1)
      const field = { item: null, part: 'field' }
      return [
        { command: 'commit', item: null, now: 0, text: '', type: 'command' },
        {
          composing: pick.chance(20),
          inputType: 'insertText',
          part: field,
          selection: { direction: 'none', end: at, start: at },
          type: 'edited',
          value,
        },
        {
          part: field,
          selection: { direction: pick.pick(['none', 'forward', 'backward']), end: at, start: 0 },
          type: 'textSelected',
        },
        { composing: pick.chance(50), part: field, type: 'composing' },
        { type: 'value', value },
        { id, type: 'confirmed', value: 'value' },
        { id, type: 'rejected', value: 'value' },
        { part: pick.chance(50) ? null : field, type: 'focused' },
        { params: textFieldParams(pick), type: 'params' },
        { now: 0, type: 'time' },
      ]
    },
    params: (pick) => textFieldParams(pick),
    reads: () => [
      ...plainReads(['value']),
      { args: [{ ...TEXT_FIELD, invalid: true, required: true }], reader: 'view' },
      { args: [{ ...TEXT_FIELD, multiline: true, placeholder: 'Ada', readOnly: true }], reader: 'view' },
    ],
  },
  plainRichTextField: {
    inputs: (pick, state) => {
      const changes = isRecord(state) ? count(state['changes'], 'last') : 0
      const id = 1 + pick.int(changes + 1)
      const shown = isRecord(state) ? state['value'] : ''
      const before = typeof shown === 'string' ? shown : ''
      const edit = textEdit(pick, before)
      const { value } = edit
      const caret = pick.chance(10) ? textPlace(pick, value) : edit.caret
      const at = textPlace(pick, before)
      const field = { item: null, part: 'field' }
      const commands = ['commit', 'undo', 'redo', 'suggest', 'next', 'previous', 'accept', 'close', 'press']
      return [
        { command: pick.pick(commands), item: pick.pick([null, 0, 1, 5]), now: 0, text: '', type: 'command' },
        {
          composing: pick.chance(15),
          inputType: pick.pick(['insertText', 'insertText', 'deleteContentBackward', 'insertFromPaste', 'historyUndo']),
          part: field,
          selection: { direction: 'none', end: caret, start: caret },
          type: 'edited',
          value,
        },
        {
          part: field,
          selection: { direction: pick.pick(['none', 'forward']), end: at, start: pick.chance(70) ? at : 0 },
          type: 'textSelected',
        },
        { composing: pick.chance(50), part: field, type: 'composing' },
        { part: pick.pick([null, 'field', 'listbox', 'option']), phase: pick.pick(['down', 'up']), type: 'pointer' },
        { type: 'value', value: pick.pick(['', 'al', 'b\nal']) },
        { id, type: 'confirmed', value: 'value' },
        { id, type: 'rejected', value: 'value' },
        { overlay: pick.int(3), type: 'overlayChanged' },
        { part: pick.chance(30) ? null : field, type: 'focused' },
        { params: richTextFieldParams(pick), type: 'params' },
        { type: 'stop' },
        { answer: pick.int(4), more: false, value: null },
      ]
    },
    params: (pick) => richTextFieldParams(pick),
    reads: () => [
      ...plainReads(['value', 'nodes', 'suggestion', 'canUndo', 'canRedo']),
      { args: [{ ...RICH_TEXT_FIELD, invalid: true, required: true }], reader: 'view' },
      { args: [{ ...RICH_TEXT_FIELD, multiline: false, placeholder: 'Note', readOnly: true }], reader: 'view' },
    ],
  },
  defaultSpinbutton: {
    inputs: (pick, state) => {
      const changes = isRecord(state) ? count(state['changes'], 'last') : 0
      const id = 1 + pick.int(changes + 1)
      const commands = ['increase', 'decrease', 'increasePage', 'decreasePage', 'toMinimum', 'toMaximum', 'commit']
      const value = pick.pick(['', '3', '7.25', ' -2 ', 'x', '1e1', '0x10', '40'])
      const field = { item: null, part: 'field' }
      return [
        { command: pick.pick(commands), item: null, now: 0, text: '', type: 'command' },
        {
          composing: false,
          inputType: 'insertText',
          part: field,
          selection: { direction: 'none', end: 0, start: 0 },
          type: 'edited',
          value,
        },
        { part: field, selection: { direction: 'forward', end: 1, start: 0 }, type: 'textSelected' },
        { type: 'value', value: pick.pick([null, 2, 4.5, 11]) },
        { id, type: 'confirmed', value: 'value' },
        { id, type: 'rejected', value: 'value' },
        {
          button: pick.int(2),
          part: pick.pick(['increase', 'decrease', 'field', null]),
          phase: pick.pick(['down', 'up']),
          type: 'pointer',
        },
        { part: pick.chance(50) ? null : field, type: 'focused' },
        { params: spinbuttonParams(pick), type: 'params' },
        { now: 0, type: 'time' },
      ]
    },
    params: (pick) => spinbuttonParams(pick),
    reads: () => [
      ...plainReads(['value', 'text']),
      { args: [SPINBUTTON], reader: 'view' },
      { args: [{ ...SPINBUTTON, buttons: true, max: null, min: null, readOnly: true }], reader: 'view' },
    ],
  },
  switchWidget: buttonEntry(),
  toggleButton: buttonEntry(),
  defaultSlider: {
    inputs: (pick, state) => {
      const changes = isRecord(state) ? count(state['changes'], 'last') : 0
      const id = 1 + pick.int(changes + 1)
      const commands = ['increase', 'decrease', 'increasePage', 'decreasePage', 'toMinimum', 'toMaximum']
      return [
        ...commands.map((command) => ({ command, item: null, now: 0, text: '', type: 'command' })),
        {
          button: pick.pick([0, 0, 1]),
          item: pick.pick([null, 0, 1, 2]),
          part: pick.pick(['slider', 'thumb', 'range', null]),
          phase: pick.pick(['down', 'move', 'move', 'up', 'cancel']),
          pointer: pick.pick([1, 2]),
          type: 'pointer',
          x: pick.int(140) - 20,
          y: pick.int(40) - 10,
        },
        { part: pick.chance(30) ? null : { item: pick.int(3), part: 'thumb' }, type: 'focused' },
        { height: pick.pick([0, 20]), item: null, part: 'slider', type: 'measured', width: pick.pick([0, 100, 37]) },
        { type: 'value', values: steppedNumbers(pick) },
        { id, type: 'confirmed', value: 'value' },
        { id, type: 'rejected', value: 'value' },
        { params: sliderParams(pick), type: 'params' },
        { now: 0, type: 'time' },
      ]
    },
    params: sliderParams,
    reads: () => [
      ...plainReads(['values', 'dragging']),
      { args: [{ label: 'Volume', thumbLabels: ['Least', ''] }], reader: 'view' },
    ],
  },
  steppedValues: {
    inputs: (pick) => {
      const at = pick.int(4) - 1
      return [
        { at, by: pick.pick([-3, -1, 1, 1, 2]), type: 'by' },
        { at, by: pick.pick([-1, 1]), type: 'page' },
        { at, edge: pick.pick([-1, 1]), type: 'edge' },
        { at, type: 'toValue', value: pick.int(300) / 7 - 10 },
        { type: 'value', values: steppedNumbers(pick) },
        { scale: steppedScale(pick), type: 'scale' },
      ]
    },
    params: (pick) => ({ scale: steppedScale(pick), values: steppedNumbers(pick) }),
    reads: () => [
      ...plainReads(['values']),
      ...[-1, 0, 1, 2].flatMap((at) => [
        { args: [at], reader: 'least' },
        { args: [at], reader: 'greatest' },
      ]),
      ...[-20, 0, 0.3, 5, 17.5, 40].flatMap((value) => [
        { args: [value], reader: 'fraction' },
        { args: [value], reader: 'nearest' },
      ]),
    ],
  },
  selection: {
    inputs: (pick) => [
      { item: pick.pick(LETTERS), type: 'toggle' },
      { items: LETTERS.filter(() => pick.chance(40)), type: 'replace' },
      { type: 'clear' },
      { items: LETTERS.filter(() => pick.chance(40)), type: 'value' },
      { removals: [{ item: pick.pick(LETTERS), next: null, previous: null }], type: 'removed' },
    ],
    params: (pick) => ({ multiple: pick.chance(50), selected: pick.chance(50) ? ['a'] : [] }),
    reads: () => [...plainReads(['selected']), ...LETTERS.map((item) => ({ args: [item], reader: 'isSelected' }))],
  },
  suggestions: {
    inputs: (pick, state) => {
      const id = replyTo(pick, state)
      const text = pick.pick(['', 'al', 'é😀 al', 'a\nbe'])
      const at = textPlace(pick, text)
      const from = textPlace(pick, text.slice(0, at))
      const edit = textEdit(pick, text)
      const options = [
        { insert: 'alpha', label: 'alpha' },
        { insert: 'alphabet', label: 'Alphabet' },
      ].slice(0, pick.int(3))
      return [
        {
          at: edit.caret,
          op: [{ from: edit.from, insert: edit.insert, to: edit.to }],
          text: edit.value,
          type: 'edited',
          typed: pick.chance(60),
        },
        { at, text, type: 'ask' },
        { by: pick.pick([1, -1, 3]), type: 'by' },
        { type: 'close' },
        { answer: id, more: pick.chance(20), value: pick.chance(20) ? null : { from, options, to: at } },
        ...otherReplies(id),
      ]
    },
    params: () => ({}),
    reads: () => plainReads(['active', 'failed', 'shown']),
  },
  overlays: {
    inputs: (pick, state) => {
      const last = count(state, 'last')
      const id = 1 + pick.int(last + 1)
      const edit = textEdit(pick, pick.pick(['', 'ab', 'é😀']))
      const op = [{ from: edit.from, insert: edit.insert, to: edit.to }]
      const ranges = [
        { classes: ['mark'], from: 0, to: 1 },
        { classes: ['other', 'mark'], from: 1, to: 3 },
      ].slice(0, pick.int(3))
      return [
        {
          edits: pick.chance(30) ? [op] : [],
          nodes: [{ from: 0, name: 'Document', parent: -1, to: edit.value.length }],
          text: edit.value,
          type: 'parsed',
        },
        { op, type: 'edited' },
        { overlay: pick.int(4) - 1, type: 'changed' },
        { count: pick.int(4), type: 'count' },
        { type: 'stop' },
        { answer: id, more: pick.chance(20), value: ranges },
        ...otherReplies(id),
      ]
    },
    params: (pick) => ({ count: pick.int(3) }),
    reads: () => plainReads(['answers', 'asking']),
  },
  syntaxTree: {
    inputs: (pick, state) => {
      const id = replyTo(pick, state)
      const edit = textEdit(pick, pick.pick(['', 'a', 'a\nb', 'é😀']))
      const length = edit.value.length
      const nodes = [
        { from: 0, name: 'Document', parent: -1, to: length },
        { from: 0, name: 'Line', parent: 0, to: Math.min(length, 1) },
      ].slice(0, 1 + pick.int(2))
      return [
        { op: [{ from: edit.from, insert: edit.insert, to: edit.to }], text: edit.value, type: 'edited' },
        { type: 'stop' },
        { answer: id, more: pick.chance(20), value: nodes },
        ...otherReplies(id),
      ]
    },
    params: (pick) => ({ text: pick.pick(['', 'a\nb']) }),
    reads: () => plainReads(['answered', 'failed', 'nodes', 'parsing', 'text']),
  },
  textHistory: {
    inputs: (pick) => {
      const edit = textEdit(pick, pick.pick(['', 'ab', 'é😀']))
      const caret = { direction: 'none', end: edit.caret, start: edit.caret }
      return [
        {
          after: caret,
          before: { direction: 'none', end: edit.from, start: edit.from },
          kind: pick.pick(['insert', 'delete', 'compose', 'other']),
          op: [{ from: edit.from, insert: edit.insert, to: edit.to }],
          type: 'edit',
          undo: [{ from: edit.from, insert: '', to: edit.from + edit.insert.length }],
        },
        { type: pick.pick(['break', 'undo', 'redo']) },
        { type: pick.pick(['undo', 'redo']) },
      ]
    },
    params: (pick) => ({ depth: pick.pick([1, 3, 10]) }),
    reads: () => plainReads(['canRedo', 'canUndo']),
  },
  typeahead: {
    inputs: (pick, state) => {
      const id = replyTo(pick, state)
      const now = count(state, 'until') - 500 + pick.int(1000)
      return [
        { from: pick.pick([null, 'cut', 'paste']), now, text: pick.pick(['p', 'a', ' ', 'pi', 'é']), type: 'type' },
        { from: pick.pick([null, 'cut', 'paste']), now, text: pick.pick(['p', 'a']), type: 'type' },
        { now, type: 'time' },
        { type: 'stop' },
        { answer: id, more: pick.chance(30), value: pick.pick([null, 'cut', 'paste']) },
        ...otherReplies(id),
      ]
    },
    params: () => ({ pause: 500 }),
    reads: (state) => [
      ...plainReads(['failed', 'finding', 'found']),
      { args: [0], reader: 'typing' },
      { args: [count(state, 'until') - 1], reader: 'typing' },
    ],
  },
  visibleRanks: {
    inputs: (pick, state) => {
      const id = replyTo(pick, state)
      const start = pick.int(500)
      const from = pick.int(50)
      return [
        { end: start + 1 + pick.int(100), start, type: 'visible' },
        { count: pick.int(60), type: 'count' },
        { type: 'relaid' },
        { type: 'retry' },
        { answer: id, more: pick.chance(30), value: { from, to: from + pick.int(10) } },
        ...otherReplies(id),
      ]
    },
    params: (pick) => ({ count: pick.int(60), end: 100, start: 0 }),
    reads: () => plainReads(['asking', 'failed', 'ranks']),
  },
  windowing: {
    inputs: (pick, state) => {
      const id = replyTo(pick, state)
      const from = pick.int(8)
      return [
        { from, to: from + pick.int(4), type: 'inView' },
        { items: LETTERS.filter(() => pick.chance(30)), type: 'track' },
        { type: 'changed' },
        { type: 'retry' },
        { type: 'stop' },
        { answer: id, more: pick.chance(30), value: { from, items: LETTERS.filter(() => pick.chance(50)) } },
        { answer: id, more: pick.chance(30), value: { rank: pick.chance(20) ? null : pick.int(20) } },
        ...otherReplies(id),
      ]
    },
    params: (pick) => ({ overscan: pick.int(3) }),
    reads: () => [...plainReads(['asking', 'drawn', 'failed']), { args: ['a'], reader: 'rankOf' }],
  },
  indexed: {
    inputs: (pick, state) => {
      const held = list(isRecord(state) ? state['indexed'] : null, 'items')
      const item = () => (held.length > 0 && pick.chance(80) ? pick.pick(held) : pick.pick(INDEXED_POOL))
      if (pick.chance(1)) {
        return [
          { items: indexedItems(pick), type: 'index' },
          {
            items: [...new Set(indexedItems(pick))].map((id) => ({ id, text: String(item()) })),
            type: 'indexTexts',
          },
          {
            items: [...new Set(indexedItems(pick))].map((id) => ({
              disabled: pick.chance(30),
              id,
              label: String(item()),
            })),
            type: 'indexOptions',
          },
        ]
      }
      return [
        ...Array.from({ length: 6 }, () => ({
          op: { after: pick.chance(50), item: item(), target: item(), type: 'reorder' },
          type: 'move',
        })),
        ...Array.from({ length: 4 }, () => ({
          a: item(),
          after: pick.chance(50),
          at: pick.int(14) - 2,
          b: item(),
          by: pick.int(9) - 4,
          from: pick.chance(15) ? null : item(),
          next: pick.chance(50),
          prefix: pick.pick(['', 'a', 'B', '3', '1', 't', '_', 'é', 'z']),
          to: pick.int(14) - 2,
          type: 'ask',
        })),
      ]
    },
    params: (pick) => ({ items: indexedItems(pick) }),
    reads: () => [],
  },
  bits: {
    inputs: (pick) => [{ a: anyNumber(pick), b: anyNumber(pick), type: 'mix' }],
    params: (pick) => ({ total: pick.int(1000) }),
    reads: () => [],
  },
  nest: {
    inputs: (pick) => [
      { keep: pick.chance(25), reset: pick.chance(17), type: 'move', x: pick.int(21) - 10, y: pick.int(21) - 10 },
    ],
    params: (pick) => ({ moves: pick.int(5) }),
    reads: () => [],
  },
  stale: {
    inputs: (pick) => [{ held: pick.chance(50), relabel: pick.chance(50), type: 'bump' }],
    params: (pick) => ({ v: pick.int(10) }),
    reads: () => [],
  },
  tally: {
    inputs: (pick) => [{ by: pick.int(7) - 3, type: 'add' }],
    params: (pick) => ({ n: pick.int(10) }),
    reads: () => [],
  },
  guard: {
    inputs: (pick) => [{ at: pick.chance(40) ? null : { x: pick.int(6) }, by: pick.int(5) - 2, type: 'go' }],
    params: (pick) => ({ marks: Array.from({ length: pick.int(4) }, () => pick.int(6)) }),
    reads: () => [],
  },
  relay: {
    inputs: (pick) => [{ n: pick.int(5), type: 'say', word: pick.pick(['a', 'b', 'c']) }],
    params: () => ({}),
    reads: () => plainReads(['heard']),
  },
  keys: {
    inputs: (pick) => {
      const key = pick.chance(30) ? pick.int(4) : pick.pick(['a', 'b', '1', '__proto__', 'toString'])
      return [{ key, type: 'drop' }, { key, type: 'set', value: pick.pick(['x', 'y', 'z']) }, { type: 'keep' }]
    },
    params: (pick) => ({ first: pick.pick(['a', '2', 'constructor']) }),
    reads: () => [
      { args: [], reader: 'log' },
      ...['a', 'b', 1, '1', 3, '__proto__', 'toString', 'constructor'].flatMap((key) => [
        { args: [key], reader: 'value' },
        { args: [key], reader: 'keptHas' },
        { args: [key], reader: 'own' },
      ]),
    ],
  },
  count: {
    inputs: (pick) => [{ by: pick.int(7) - 3, type: 'add' }],
    params: () => ({}),
    reads: () => [],
  },
  route: {
    inputs: (pick) => [
      { type: 'see', value: pick.int(8) },
      { by: pick.int(5) - 2, type: 'skip' },
    ],
    params: (pick) => ({ seen: Array.from({ length: pick.int(4) }, () => pick.int(8)) }),
    reads: () => [],
  },
  search: {
    inputs: (pick, state) => {
      const end = list(state, 'tops').at(-1)
      const bottom = typeof end === 'number' ? end : 0
      return [{ type: 'move', y: pick.int(bottom + 60) - 30 + pick.int(4) / 4 }]
    },
    params: (pick) => {
      /** @type {number[]} */
      const tops = [0]
      const rows = pick.int(40)
      for (let row = 0; row < rows; row += 1) {
        tops.push((tops.at(-1) ?? 0) + 10 + pick.int(50))
      }
      return { dragged: pick.int(rows + 1), tops }
    },
    reads: () => [],
  },
}

/** The letters an indexed widget's runs disable, which moves and finds reach and choices pass over */
const DISABLED_LETTERS = new Set(['b', 'e'])

/**
 * An input or parameters with the collection indexed, as an indexed listbox takes it: each letter labelled by its
 * capital (which typeahead and filters match lowercased, as they would the letter), some disabled
 * @param {unknown} value - An input or parameters
 * @returns {unknown} The same, with `collection` indexed if it is a list
 */
function indexedCollection(value) {
  if (!isRecord(value) || !Array.isArray(value['collection'])) {
    return value
  }
  const items = value['collection'].flatMap((item) => itemOrNull(item) ?? [])
  return {
    ...value,
    collection: indexGroupedOptions(
      items.map((id) => ({
        disabled: DISABLED_LETTERS.has(String(id)),
        group: Object.hasOwn(LETTER_GROUPS, String(id)) ? (LETTER_GROUPS[String(id)] ?? '') : '',
        id,
        label: String(id).toUpperCase(),
      })),
    ),
  }
}

/**
 * The runs of a listbox wired with the indexed implementations: those of the one wired with the array ones, each
 * collection indexed
 * @param {Inputs | undefined} inputs - How the array listbox's runs are made
 * @returns {Inputs} How the indexed listbox's are
 */
function indexedRuns(inputs) {
  if (inputs === undefined) {
    throw new Error('No inputs to index')
  }
  return {
    inputs: (pick, state) => inputs.inputs(pick, state).map((input) => indexedCollection(input)),
    params: (pick) => indexedCollection(inputs.params(pick)),
    reads: inputs.reads,
  }
}

/** Every command of the select */
const SELECT_COMMANDS = [
  'open',
  'openFirst',
  'openLast',
  'next',
  'previous',
  'first',
  'last',
  'choose',
  'press',
  'close',
]

/**
 * Random runs of a select over a list of letters, as the array listbox's are made: each command, focus and presses
 * on and off the trigger, the app's values, settles and replies
 * @type {Inputs}
 */
const SELECT_RUNS = {
  inputs: (pick, state) => {
    const chosen = isRecord(state) ? count(state['chosen'], 'last') : 0
    const id = 1 + pick.int(chosen + 1)
    const collection = LETTERS.filter(() => pick.chance(80))
    return [
      ...SELECT_COMMANDS.map((command) => ({
        command,
        item: pick.pick([null, 'gone', ...LETTERS]),
        now: 0,
        text: pick.pick(['', 'a', 'c', 'e']),
        type: 'command',
      })),
      { part: pick.chance(30) ? null : { item: null, part: 'trigger' }, type: 'focused' },
      { part: pick.pick([null, 'trigger', 'option', 'listbox']), phase: pick.pick(['down', 'up']), type: 'pointer' },
      { collection, count: collection.length, type: 'collection' },
      { items: LETTERS.filter(() => pick.chance(20)).slice(0, 1), type: 'selected' },
      { id, type: 'confirmed', value: 'selection' },
      { id, type: 'rejected', value: 'selection' },
      { params: { disabled: pick.chance(20) }, type: 'params' },
      { type: 'stop' },
      { now: 0, type: 'time' },
      { answer: 1 + pick.int(3), more: false, value: pick.pick([null, ...LETTERS]) },
    ]
  },
  params: (pick) => {
    const collection = LETTERS.filter(() => pick.chance(80))
    return {
      collection,
      count: collection.length,
      disabled: pick.chance(10),
      groupLabels: GROUP_LABELS,
      label: 'Letters',
      value: pick.chance(50) ? null : pick.pick(LETTERS),
    }
  },
  reads: () => [
    ...plainReads(['active', 'isOpen', 'value']),
    { args: [{ groupLabels: GROUP_LABELS, label: 'Letters' }], reader: 'view' },
  ],
}

/**
 * The combobox's parameters the view is read with, its collection indexed as the indexed combobox's is
 * @type {Readonly<Record<string, unknown>>}
 */
const COMBOBOX_VIEW = {
  collection: indexItems(LETTERS),
  count: LETTERS.length,
  disabled: false,
  end: 4,
  groupLabels: GROUP_LABELS,
  invalid: false,
  label: 'Letters',
  layout: { height: 1 },
  overscan: 1,
  placeholder: null,
  readOnly: false,
  required: false,
  start: 0,
  value: null,
  width: 4,
}

/**
 * Random runs of a combobox over a list of letters, as the select's are made: each command, edits finding some, none
 * or all of them, focus and presses on and off its parts, measures and scrolls of its listbox, the app's values and
 * parameters, settles, and replies
 * @type {Inputs}
 */
const COMBOBOX_RUNS = {
  inputs: (pick, state) => {
    const chosen = isRecord(state) ? count(state['chosen'], 'last') : 0
    const id = 1 + pick.int(chosen + 1)
    const collection = LETTERS.filter(() => pick.chance(80))
    const text = pick.pick(['', 'a', 'b', 'a b', 'zz', ' ', 'A'])
    return [
      ...['next', 'previous', 'show', 'hide', 'accept', 'escape', 'toField', 'press'].map((command) => ({
        command,
        item: pick.pick([null, 'gone', ...LETTERS]),
        now: 0,
        text: '',
        type: 'command',
      })),
      {
        composing: false,
        inputType: 'insertText',
        part: { item: null, part: 'field' },
        selection: { direction: 'none', end: text.length, start: text.length },
        type: 'edited',
        value: text,
      },
      {
        part: { item: null, part: 'field' },
        selection: { direction: 'forward', end: 1, start: 0 },
        type: 'textSelected',
      },
      { part: pick.chance(30) ? null : { item: null, part: pick.pick(['field', 'option']) }, type: 'focused' },
      { part: pick.pick([null, 'field', 'option', 'listbox']), phase: pick.pick(['down', 'up']), type: 'pointer' },
      { byPerson: pick.chance(50), item: null, part: 'listbox', type: 'scrolled', x: 0, y: pick.int(5) },
      { height: pick.int(6), item: null, part: 'listbox', type: 'measured', width: 4 },
      { collection, count: collection.length, type: 'collection' },
      { items: LETTERS.filter(() => pick.chance(20)).slice(0, 1), type: 'selected' },
      { params: { ...COMBOBOX_VIEW, readOnly: pick.chance(30) }, type: 'params' },
      { id, type: 'confirmed', value: 'selection' },
      { id, type: 'rejected', value: 'selection' },
      { type: 'stop' },
      { now: 0, type: 'time' },
      { answer: 1 + pick.int(3), more: false, value: pick.pick([null, ...LETTERS]) },
    ]
  },
  params: (pick) => {
    const collection = LETTERS.filter(() => pick.chance(80))
    return {
      ...COMBOBOX_VIEW,
      collection,
      count: collection.length,
      end: 1 + pick.int(5),
      overscan: pick.int(2),
      value: pick.chance(50) ? null : pick.pick(collection.length === 0 ? [null] : collection),
    }
  },
  reads: () => [
    ...plainReads(['active', 'isOpen', 'text', 'value']),
    { args: [COMBOBOX_VIEW], reader: 'view' },
    { args: [{ ...COMBOBOX_VIEW, disabled: true, invalid: true, placeholder: 'Find' }], reader: 'view' },
  ],
}

/** Every command of the tabs */
const TABS_COMMANDS = [
  'next',
  'previous',
  'first',
  'last',
  'activate',
  'pick',
  'remove',
  'moveNext',
  'movePrevious',
  'moveFirst',
  'moveLast',
  'moveNextGroup',
  'movePreviousGroup',
]

/** The tablists of a shared drag the tabs' runs are among */
const TABLISTS = ['left', 'right']

/**
 * A box of a tab, as a shared drag's host measures one
 * @param {Random} pick - Choices
 * @returns {Readonly<{ x: number, y: number, width: number, height: number }>} The box
 */
function tabBox(pick) {
  return { height: 1 + pick.int(30), width: 1 + pick.int(60), x: pick.int(200) - 20, y: pick.int(60) - 10 }
}

/**
 * Random runs of tabs over a list of letters, as the select's are made
 * @type {Inputs}
 */
const TABS_RUNS = {
  inputs: (pick, state) => {
    const chosen = isRecord(state) ? count(state['chosen'], 'last') : 0
    const id = 1 + pick.int(chosen + 1)
    const ordered = isRecord(state) ? count(state['order'], 'last') : 0
    const collection = LETTERS.filter(() => pick.chance(80))
    return [
      ...TABS_COMMANDS.map((command) => ({
        command,
        item: pick.pick([null, 'gone', ...LETTERS]),
        now: 0,
        text: '',
        type: 'command',
      })),
      { part: pick.chance(30) ? null : { item: pick.pick(LETTERS), part: 'tab' }, type: 'focused' },
      { collection, count: collection.length, type: 'collection' },
      { items: LETTERS.filter(() => pick.chance(20)).slice(0, 1), type: 'selected' },
      { id, type: 'confirmed', value: 'selection' },
      { id, type: 'rejected', value: 'selection' },
      { id: 1 + pick.int(ordered + 1), type: pick.pick(['confirmed', 'rejected']), value: 'order' },
      {
        alt: false,
        button: pick.pick([0, 0, 1]),
        ctrl: false,
        item: pick.pick([null, ...LETTERS]),
        kind: 'mouse',
        meta: false,
        now: 0,
        part: pick.pick([null, 'tab', 'close']),
        phase: pick.pick(['down', 'move', 'move', 'up', 'cancel', 'lost']),
        shift: false,
        x: pick.int(200) - 100,
        y: pick.int(200) - 100,
        pointer: 1 + pick.int(2),
        type: 'pointer',
      },
      {
        height: 1 + pick.int(40),
        item: pick.pick([null, 'gone', ...LETTERS]),
        part: pick.pick(['tab', 'tablist']),
        type: 'measured',
        width: 1 + pick.int(40),
      },
      {
        params: {
          closeContent: pick.chance(50),
          container: pick.pick([null, ...TABLISTS]),
          direction: pick.pick(['ltr', 'rtl']),
          label: 'Letters',
          manual: pick.chance(50),
          reorderable: pick.chance(70),
          vertical: pick.chance(30),
        },
        type: 'params',
      },
      { type: 'stop' },
      { answer: 1 + pick.int(3), more: false, value: pick.pick([null, ...LETTERS]) },
      {
        session: pick.chance(20)
          ? null
          : {
              disabled: pick.chance(20),
              from: pick.pick(TABLISTS),
              item: pick.pick(['z', ...LETTERS]),
              label: 'Z',
              over: pick.chance(30)
                ? null
                : {
                    after: pick.chance(50),
                    container: pick.pick(TABLISTS),
                    target: pick.pick([null, 'gone', ...LETTERS]),
                  },
              size: pick.chance(30) ? null : { height: 1 + pick.int(30), width: 1 + pick.int(60) },
            },
        type: 'session',
      },
      {
        box: pick.chance(30) ? null : tabBox(pick),
        item: pick.pick([null, 'gone', ...LETTERS]),
        part: pick.pick([null, 'tab', 'close', 'tablist', 'panel']),
        type: 'dragPointer',
        x: pick.int(240) - 20,
        y: pick.int(80) - 10,
      },
      {
        transfer: {
          after: pick.chance(50),
          disabled: pick.chance(20),
          focus: pick.chance(50),
          from: pick.pick(TABLISTS),
          id: 1 + pick.int(3),
          item: pick.pick(['z', ...LETTERS]),
          label: 'Z',
          target: pick.pick([null, 'gone', ...LETTERS]),
          to: pick.pick(TABLISTS),
          type: 'transfer',
        },
        type: 'transferred',
      },
    ]
  },
  params: (pick) => {
    const collection = LETTERS.filter(() => pick.chance(80))
    return {
      collection,
      container: pick.pick([null, ...TABLISTS]),
      count: collection.length,
      direction: pick.pick(['ltr', 'rtl']),
      label: 'Letters',
      manual: pick.chance(30),
      removable: pick.chance(50),
      reorderable: pick.chance(70),
      value: pick.chance(50) ? null : pick.pick(LETTERS),
      vertical: pick.chance(50),
    }
  },
  reads: () => [
    ...plainReads(['active', 'value']),
    { args: [{ label: 'Letters', vertical: false }], reader: 'view' },
    { args: [{ label: 'Letters', removable: true, reorderable: true, vertical: true }], reader: 'view' },
    { args: [{ closeContent: true, label: 'Letters', removable: true, vertical: false }], reader: 'view' },
  ],
}

/** The items of the menus the menus' runs are over */
const MENU_ITEMS = ['f', 'e', 'h', 'n', 'o', 'r', 'a', 'b', 'u', 'd', 'x', 'c', 'k', 'l', 'm']

/**
 * Menus over the menu items, some of them left out: submenus, a nested one, checkbox and radio items in a group, a
 * separator and a disabled item
 * @param {Random} pick - Where choices come from
 * @returns {MenuProps} The menus' props
 */
function menuProps(pick) {
  const kept = new Set(MENU_ITEMS.filter(() => pick.chance(85)))
  /** @type {(items: readonly string[]) => readonly string[]} */
  const some = (items) => items.filter((item) => kept.has(item))
  return {
    defaultItems: some(['f', 'e', 'h']),
    disabledItems: some(['o', 'k']),
    groupLabels: { g: 'G' },
    itemGroups: { l: 'g', m: 'g' },
    itemKinds: { c: 'checkbox', k: 'checkbox', l: 'radio', m: 'radio', x: 'separator' },
    itemLabels: Object.fromEntries(MENU_ITEMS.map((item) => [item, item.toUpperCase()])),
    submenus: { e: some(['u', 'd', 'x', 'c', 'k', 'l', 'm']), f: some(['n', 'o', 'r']), r: some(['a', 'b']) },
  }
}

/** Every command of the menus */
const MENU_COMMANDS = [
  'next',
  'previous',
  'first',
  'last',
  'openFirst',
  'openLast',
  'press',
  'pick',
  'activate',
  'toggle',
  'into',
  'out',
  'close',
  'type',
  'arm',
]

/**
 * Random runs of menus, a menubar or a menu button: each command on any item, focus and presses on and off them, the
 * app's values, settles and replies
 * @type {Inputs}
 */
const MENU_RUNS = {
  inputs: (pick, state) => {
    const chosen = isRecord(state) ? count(state['chosen'], 'last') : 0
    const id = 1 + pick.int(chosen + 1)
    const item = pick.pick([null, ...MENU_ITEMS])
    return [
      ...MENU_COMMANDS.map((command) => ({
        command,
        item,
        now: pick.int(2000),
        text: pick.pick(['a', 'u', 'm', ' ']),
        type: 'command',
      })),
      {
        part: pick.pick([null, { item: null, part: 'trigger' }, { item: pick.pick(MENU_ITEMS), part: 'item' }]),
        type: 'focused',
      },
      { item, part: pick.pick([null, 'trigger', 'item']), phase: pick.pick(['down', 'up']), type: 'pointer' },
      { collection: menuParams(menuProps(pick), false).collection, type: 'collection' },
      { items: MENU_ITEMS.filter(() => pick.chance(20)), type: 'selected' },
      { id, type: 'confirmed', value: 'checked' },
      { id, type: 'rejected', value: 'checked' },
      { type: 'stop' },
      { now: pick.int(4000), type: 'time' },
      { answer: 1 + pick.int(3), more: false, value: pick.pick([null, ...MENU_ITEMS]) },
    ]
  },
  params: (pick) => menuParams(menuProps(pick), pick.chance(50)),
  reads: () => [
    ...plainReads(['active', 'checked', 'path', 'isOpen']),
    {
      args: [{ ...menuParams({ defaultItems: ['f', 'e'] }, false), direction: 'rtl', label: 'Menus' }],
      reader: 'view',
    },
    { args: [{ ...menuParams({ defaultItems: ['f', 'e'] }, true), namespace: 'inner-' }], reader: 'view' },
  ],
}

/**
 * The menus a toolbar's letters open, at random: `c`, `e` and `r` menu buttons, their items the menus' runs' items
 * @param {Random} pick - Choices
 * @returns {unknown} The menus indexed
 */
function toolbarMenus(pick) {
  /** @type {(items: readonly string[]) => readonly string[]} */
  const some = (items) => items.filter(() => pick.chance(80))
  return indexedMenus([], {
    ...menuProps(pick),
    submenus: { c: some(['u', 'x', 'k', 'l', 'm']), e: some(['n', 'o', 'r']), r: some(['a', 'b']) },
  })
}

/** The moves of a menu shown that a widget holding menus gives (held-menus.js) */
const HELD_MENU_COMMANDS = [
  'menuNext',
  'menuPrevious',
  'menuFirst',
  'menuLast',
  'menuPick',
  'menuActivate',
  'menuToggle',
  'menuInto',
  'menuOut',
  'menuClose',
  'menuType',
]

/**
 * Menus a grid's or a tree's items open from their actions cells, some empty or missing, keyed by identities a
 * dictionary could confuse, some shared with the menu items'
 * @param {Random} pick - Choices
 * @returns {unknown} The menus, indexed
 */
function ownerMenus(pick) {
  /** @type {(items: readonly string[]) => readonly string[]} */
  const some = (items) => items.filter(() => pick.chance(80))
  return indexedMenus([], {
    ...menuProps(pick),
    submenus: {
      3: some(['n', 'r']),
      a: some(['u', 'x', 'k', 'l', 'm']),
      b: some(['n', 'o', 'r']),
      d: [],
      r: some(['a', 'b']),
      toString: some(['c', 'e']),
    },
  })
}

/** Every command of the toolbar */
const TOOLBAR_COMMANDS = [
  'next',
  'previous',
  'first',
  'last',
  'press',
  'pick',
  'arm',
  'openFirst',
  'openLast',
  'menuNext',
  'menuPrevious',
  'menuFirst',
  'menuLast',
  'menuPick',
  'menuActivate',
  'menuToggle',
  'menuInto',
  'menuOut',
  'menuClose',
  'menuType',
]

/**
 * The toolbar's parameters at random, over letters: some toggle buttons, some disclosure buttons, and menu buttons
 * @param {Random} pick - Choices
 * @returns {Record<string, unknown>} The parameters, the collection a list of letters
 */
function toolbarParams(pick) {
  const collection = LETTERS.filter(() => pick.chance(80))
  return {
    checked: MENU_ITEMS.filter(() => pick.chance(20)),
    collection,
    controls: { a: 'panel-a', b: 'panel-b' },
    count: collection.length,
    direction: pick.pick(['ltr', 'rtl']),
    disclosures: LETTERS.filter(() => pick.chance(30)),
    expanded: LETTERS.filter(() => pick.chance(20)),
    label: 'Letters',
    menus: toolbarMenus(pick),
    pause: 500,
    pressed: LETTERS.filter(() => pick.chance(20)),
    toggles: LETTERS.filter(() => pick.chance(50)),
    vertical: pick.chance(50),
  }
}

/**
 * Random runs of a toolbar over a list of letters, as the tabs' are made, some of the letters toggle buttons, some
 * disclosure buttons and some menu buttons: each command on any button or menu item, focus and presses on and off
 * them, the app's values, settles and replies
 * @type {Inputs}
 */
const TOOLBAR_RUNS = {
  inputs: (pick, state) => {
    const last = isRecord(state) ? Math.max(count(state['chosen'], 'last'), count(state['opened'], 'last')) : 0
    const id = 1 + pick.int(last + 2)
    const collection = LETTERS.filter(() => pick.chance(80))
    const item = pick.pick([null, 'gone', ...LETTERS, ...MENU_ITEMS])
    const part = pick.pick([null, 'item', 'menus-item', 'menus-menu', 'menus-trigger', 'menus-', 'menu'])
    return [
      ...TOOLBAR_COMMANDS.map((command) => ({
        command,
        item,
        now: pick.int(2000),
        text: pick.pick(['a', 'u', 'm', ' ']),
        type: 'command',
      })),
      {
        part: pick.chance(30)
          ? null
          : { item: pick.pick([...LETTERS, ...MENU_ITEMS]), part: pick.pick(['item', 'menus-item', 'menus-trigger']) },
        type: 'focused',
      },
      { item, part, phase: pick.pick(['down', 'up']), type: 'pointer' },
      { collection, count: collection.length, type: 'collection' },
      { items: LETTERS.filter(() => pick.chance(30)), type: 'selected' },
      { items: LETTERS.filter(() => pick.chance(30)), type: 'expanded' },
      { items: MENU_ITEMS.filter(() => pick.chance(20)), type: 'checked' },
      ...['selection', 'expanded', 'checked'].flatMap((value) => [
        { id, type: 'confirmed', value },
        { id, type: 'rejected', value },
      ]),
      { params: toolbarParams(pick), type: 'params' },
      { type: 'stop' },
      { now: pick.int(4000), type: 'time' },
      { answer: 1 + pick.int(3), more: false, value: pick.pick([null, ...LETTERS, ...MENU_ITEMS]) },
    ]
  },
  params: (pick) => toolbarParams(pick),
  reads: () => [
    ...plainReads(['active', 'pressed', 'expanded', 'checked', 'menuShown']),
    {
      args: [
        {
          checked: [],
          controls: { a: 'panel-a' },
          direction: 'rtl',
          label: 'Letters',
          menus: indexedMenus([], { submenus: { c: ['u', 'x'] } }),
          pause: 500,
          vertical: false,
        },
      ],
      reader: 'view',
    },
  ],
}
/** The nodes of the tree modules' runs: identities a dictionary could confuse among them */
const TREE_NODES = ['a', 'b', 'c', 3, '3', 'toString', '__proto__', 'é']

/**
 * A node at random
 * @param {Random} pick - Choices
 * @returns {Readonly<{ item: string | number, label: string, branch: boolean, disabled: boolean }>} The node
 */
function treeNode(pick) {
  const item = pick.pick(TREE_NODES)
  return { branch: pick.chance(50), disabled: pick.chance(20), item, label: String(item) }
}

/**
 * Random runs of the cursor pages module: moves, and answers to the question out (or one before it) of pages that
 * line up or don't, now, in parts, failing or ending
 * @type {Inputs}
 */
const CURSOR_PAGES_RUNS = {
  inputs: (pick, state) => {
    const id = replyTo(pick, state)
    const from = pick.pick([null, 1, 2, 'x'])
    const pages = Array.from({ length: pick.int(3) }, (_, at) => ({
      cursor: at === 0 ? from : pick.pick([at, 'x', null]),
      items: Array.from({ length: pick.int(3) }, () => pick.pick(TREE_NODES)),
      next: pick.chance(30) ? null : pick.pick([at + 1, 'x', 2]),
    }))
    return [
      { type: 'more' },
      { type: 'more' },
      { type: 'changed' },
      { type: 'retry' },
      { type: 'stop' },
      { answer: id, more: pick.chance(30), value: pages },
      { answer: id, more: false, value: pages },
      ...otherReplies(id),
    ]
  },
  params: (pick) => ({ last: pick.int(3) }),
  reads: () => plainReads(['items', 'ended', 'reading', 'failed', 'wasRead']),
}

/**
 * Random runs of the tree cache: children read under the top level and the nodes held, the same node under two
 * branches now and then
 * @type {Inputs}
 */
const TREE_CACHE_RUNS = {
  inputs: (pick) => [
    {
      node: pick.pick([null, ...TREE_NODES]),
      nodes: Array.from({ length: pick.int(4) }, () => treeNode(pick)),
      type: 'children',
    },
  ],
  params: () => ({}),
  reads: () => [
    ...TREE_NODES.flatMap((item) => [
      { args: [item], reader: 'node' },
      { args: [item], reader: 'parent' },
      { args: [item], reader: 'children' },
    ]),
    ...TREE_NODES.slice(0, 4).flatMap((branch) =>
      TREE_NODES.slice(2).map((item) => ({ args: [branch, item], reader: 'contains' })),
    ),
  ],
}

/**
 * Random runs of the collapse module: opens and closes over the active node, and answers to Contains
 * @type {Inputs}
 */
const COLLAPSE_RUNS = {
  inputs: (pick, state) => {
    const id = replyTo(pick, state)
    const branch = pick.pick(TREE_NODES)
    return [
      { branch, type: 'open' },
      { active: pick.pick([null, branch, ...TREE_NODES]), branch, type: 'close' },
      { active: pick.pick(TREE_NODES), branch, type: 'close' },
      { type: 'stop' },
      { answer: id, more: pick.chance(20), value: pick.chance(50) },
      ...otherReplies(id),
    ]
  },
  params: (pick) => ({ last: pick.int(3) }),
  reads: () => plainReads(['closing', 'failed']),
}

/** Containers of a shared drag, a number and its text among them */
const CONTAINERS = ['left', 'right', 3, '3']

/** The runs of the shared drag: drags begun, moved over containers, dropped or ended, and items sent along */
/** @type {Inputs} */
const SHARED_DRAG_RUNS = {
  inputs: (pick) => {
    const container = pick.pick(CONTAINERS)
    const item = pick.pick(LETTERS)
    const disabled = pick.chance(20)
    const size = pick.chance(30) ? null : { height: 1 + pick.int(9), width: 1 + pick.int(40) }
    return [
      { container, disabled, item, label: item.toUpperCase(), size, type: 'start' },
      { after: pick.chance(50), container, target: pick.pick([null, ...LETTERS]), type: 'over' },
      ...['out', 'drop', 'end'].map((type) => ({ container, type })),
      { container, disabled, item, label: item, type: 'send', way: pick.pick([-1, 1, -3, 2]) },
      { order: CONTAINERS.filter(() => pick.chance(70)), type: 'containers' },
    ]
  },
  params: (pick) => ({ last: pick.int(3) }),
  reads: () => plainReads(['session']),
}

/** Every command of the tree */
const TREE_COMMANDS = [
  'next',
  'previous',
  'first',
  'last',
  'firstRow',
  'lastRow',
  'pageNext',
  'pagePrevious',
  'open',
  'close',
  'activate',
  'toggle',
  'toggleOpen',
  'pick',
  'extendPick',
  'extendNext',
  'extendPrevious',
  'extendToActive',
  'extendFirst',
  'extendLast',
  'selectAll',
  'expandSiblings',
  'type',
  'cancel',
  'retry',
  'pickActions',
  ...HELD_MENU_COMMANDS,
]

/**
 * Nested items for the tree's runs: the top level and a few branches over the tree's nodes, some disabled
 * @param {Random} pick - Choices
 * @returns {Readonly<Record<string, unknown>>} The items
 */
function treeItems(pick) {
  const nodes = ['a', 'b', 'c', 'd', 3, 'toString']
  const branches = nodes.filter(() => pick.chance(40))
  return {
    children: Object.fromEntries(
      branches.map((branch) => [String(branch), nodes.filter((one) => one !== branch && pick.chance(30))]),
    ),
    disabled: Object.fromEntries(nodes.filter(() => pick.chance(15)).map((one) => [String(one), true])),
    labels: { a: 'Apple', b: 'Banana', c: 'Cherry' },
    roots: nodes.filter(() => pick.chance(60)),
  }
}

/**
 * The tree's parameters at random: a tree or a treegrid, with or without headers and actions cells, Enter toggling
 * or activating a branch
 * @param {Random} pick - Choices
 * @returns {Readonly<Record<string, unknown>>} The parameters
 */
function treeParams(pick) {
  const nodes = ['a', 'b', 'c', 'd', 3, 'toString']
  return {
    actions: pick.chance(50) ? 'More' : null,
    branchAction: pick.pick(['toggle', 'activate']),
    active: pick.pick([null, ...nodes]),
    checked: MENU_ITEMS.filter(() => pick.chance(20)),
    collection: treeItems(pick),
    columnHeaders: pick.pick([[], ['Name'], ['Name', 'Size', 'More']]),
    columns: pick.pick([[], ['name'], ['name', 'size', 'more']]),
    direction: pick.pick(['ltr', 'rtl']),
    end: 6,
    expanded: nodes.filter(() => pick.chance(40)),
    label: 'Food',
    layout: { height: 2 },
    menus: ownerMenus(pick),
    multiple: pick.chance(50),
    overscan: 1,
    pause: 500,
    selected: nodes.filter(() => pick.chance(20)),
    start: 0,
    width: 10,
  }
}

/**
 * Random runs of the indexed tree: each command, the app's nodes, branches open and selection, settles, scrolls and
 * time
 * @type {Inputs}
 */
const TREE_RUNS = {
  inputs: (pick, state) => {
    const nodes = [null, 'a', 'b', 'c', 'd', 3, 'toString', 'gone']
    const opened = isRecord(state) ? count(state['opened'], 'last') : 0
    const chosen = isRecord(state) ? count(state['chosen'], 'last') : 0
    const checked = isRecord(state) && isRecord(state['menu']) ? count(state['menu']['chosen'], 'last') : 0
    const id = 1 + pick.int(Math.max(opened, chosen, checked) + 1)
    const value = pick.pick(['selection', 'expanded', 'checked'])
    return [
      ...TREE_COMMANDS.map((command) => ({
        command,
        item: pick.pick(nodes),
        now: pick.int(2000),
        text: pick.pick(['a', 'b', 'c', 't', ' ']),
        type: 'command',
      })),
      { collection: treeItems(pick), type: 'collection' },
      { items: nodes.filter((one) => one !== null && pick.chance(30)), type: 'expanded' },
      { items: nodes.filter((one) => one !== null && pick.chance(20)), type: 'selected' },
      { items: MENU_ITEMS.filter(() => pick.chance(20)), type: 'checked' },
      {
        part: pick.chance(30)
          ? null
          : {
              item: pick.pick([null, ...nodes, ...MENU_ITEMS]),
              part: pick.pick(['tree', 'row', 'actions', 'menus-item', 'menus-trigger']),
            },
        type: 'focused',
      },
      { id, type: 'confirmed', value },
      { id, type: 'rejected', value },
      { byPerson: true, item: null, part: 'tree', type: 'scrolled', x: 0, y: pick.int(10) },
      { height: 2 + pick.int(10), item: null, part: 'tree', type: 'measured', width: 10 },
      {
        button: 0,
        item: pick.pick(nodes),
        part: pick.pick([
          null,
          'row',
          'treeitem',
          'toggle',
          'cell-name',
          'cell-size',
          'cell-more',
          'cell-gone',
          'actions',
          'menus-item',
          'menus-menu',
        ]),
        phase: pick.pick(['down', 'up']),
        pointer: 1,
        type: 'pointer',
        x: 0,
        y: 0,
      },
      { params: treeParams(pick), type: 'params' },
      { type: 'stop' },
      { now: pick.int(4000), type: 'time' },
    ]
  },
  params: treeParams,
  reads: () => [
    ...plainReads(['active', 'selected', 'expanded', 'shown', 'drawn', 'failed', 'typing', 'checked', 'menuShown']),
    { args: [{ ...treeParams(random(5)), label: 'Tree' }], reader: 'view' },
  ],
}

/**
 * The items a collection shown in a state has that another doesn't, each with its neighbors before, as a collection
 * tells a widget what an edit removed
 * @param {unknown} state - A widget's state, its collection shown (`shown`) indexed
 * @param {readonly (string | number)[]} after - The items after
 * @returns {readonly Readonly<Record<string, unknown>>[]} The removals
 */
function removalsFrom(state, after) {
  const shown = isRecord(state) ? state['shown'] : null
  const listed = isRecord(shown) && Array.isArray(shown['items']) ? shown['items'] : []
  const before = listed.flatMap((item) => itemOrNull(item) ?? [])
  return before.flatMap((item, at) =>
    after.includes(item) ? [] : [{ item, next: before[at + 1] ?? null, previous: before[at - 1] ?? null }],
  )
}

/** Every command of the grid */
const GRID_COMMANDS = [
  'next',
  'previous',
  'down',
  'up',
  'rowStart',
  'rowEnd',
  'first',
  'last',
  'pageNext',
  'pagePrevious',
  'extendNext',
  'extendPrevious',
  'extendDown',
  'extendUp',
  'extendRowStart',
  'extendRowEnd',
  'extendFirst',
  'extendLast',
  'toggle',
  'activate',
  'pick',
  'togglePick',
  'extendPick',
  'pickActions',
  'selectAll',
  'type',
  'cancel',
  ...HELD_MENU_COMMANDS,
]

/**
 * A grid's parameters at random: letters in rows of one to four, with actions or none, measured into columns or not
 * @param {Random} pick - Choices
 * @returns {Readonly<Record<string, unknown>>} The parameters
 */
function gridParams(pick) {
  const collection = LETTERS.filter(() => pick.chance(80))
  return {
    actions: pick.chance(50) ? 'More' : null,
    active: null,
    checked: MENU_ITEMS.filter(() => pick.chance(20)),
    collection,
    columnWidth: pick.chance(30) ? 3 : 0,
    count: collection.length,
    direction: pick.pick(['ltr', 'rtl']),
    end: 3 + pick.int(10),
    label: 'Letters',
    layout: { columns: 1 + pick.int(4), height: 2 },
    menus: ownerMenus(pick),
    multiple: pick.chance(50),
    overscan: pick.int(2),
    pause: 500,
    selected: pick.chance(70) ? [] : [{ from: pick.pick(LETTERS), selected: true, to: pick.pick(LETTERS) }],
    start: 0,
    width: 10,
  }
}

/**
 * Random runs of a grid over a list of letters: each command, the app's values, settles, the renderer's facts, new
 * parameters and replies
 * @type {Inputs}
 */
const GRID_RUNS = {
  inputs: (pick, state) => {
    const chosen = isRecord(state) ? count(state['chosen'], 'last') : 0
    const checked = isRecord(state) && isRecord(state['menu']) ? count(state['menu']['chosen'], 'last') : 0
    const id = 1 + pick.int(Math.max(chosen, checked) + 1)
    const collection = LETTERS.filter(() => pick.chance(80))
    const item = pick.pick([null, 'gone', ...LETTERS, ...MENU_ITEMS])
    return [
      ...GRID_COMMANDS.map((command) => ({
        command,
        item,
        now: pick.int(2000),
        text: pick.pick(['a', 'b', 'c', 'u', ' ']),
        type: 'command',
      })),
      {
        part: pick.chance(30)
          ? null
          : pick.pick([
              { item: null, part: 'grid' },
              { item, part: pick.pick(['cell', 'actions', 'menus-item', 'menus-trigger']) },
            ]),
        type: 'focused',
      },
      {
        button: 0,
        item,
        part: pick.pick([null, 'cell', 'actions', 'menus-item', 'menus-menu', 'grid']),
        phase: pick.pick(['down', 'up']),
        pointer: 1,
        type: 'pointer',
        x: 0,
        y: 0,
      },
      { items: MENU_ITEMS.filter(() => pick.chance(20)), type: 'checked' },
      { id, type: 'confirmed', value: 'checked' },
      { id, type: 'rejected', value: 'checked' },
      { collection, count: collection.length, removals: removalsFrom(state, collection), type: 'collection' },
      {
        intervals: [{ from: pick.pick(LETTERS), selected: pick.chance(80), to: pick.pick(LETTERS) }],
        type: 'selected',
      },
      { id, type: 'confirmed', value: 'selection' },
      { id, type: 'rejected', value: 'selection' },
      { byPerson: true, item: null, part: 'grid', type: 'scrolled', x: 0, y: pick.int(10) },
      { height: 2 + pick.int(10), item: null, part: 'grid', type: 'measured', width: pick.int(14) },
      { params: gridParams(pick), type: 'params' },
      { type: 'stop' },
      { now: pick.int(4000), type: 'time' },
    ]
  },
  params: gridParams,
  reads: () => [
    ...plainReads(['active', 'cell', 'selection', 'drawn', 'failed', 'typing', 'checked', 'menuShown']),
    ...LETTERS.map((item) => ({ args: [item], reader: 'isSelected' })),
    { args: [{ ...gridParams(random(7)), label: 'Grid' }], reader: 'view' },
  ],
}

/**
 * Articles for the feed's runs: identities a dictionary could confuse, some named, in pages of one to three
 * @param {Random} pick - Choices
 * @returns {Readonly<Record<string, unknown>>} The articles, in pages
 */
function feedArticles(pick) {
  const items = ['a', 'b', 3, '3', 'toString', 'c', 'd'].filter(() => pick.chance(70))
  return {
    items: items.map((item) => ({ item, label: pick.chance(50) ? `Post ${String(item)}` : '' })),
    size: 1 + pick.int(3),
  }
}

/**
 * The feed's parameters at random
 * @param {Random} pick - Choices
 * @returns {Readonly<Record<string, unknown>>} The parameters
 */
function feedParams(pick) {
  return {
    active: pick.pick([null, 'a', 3, 'gone']),
    collection: feedArticles(pick),
    end: 6,
    label: 'News',
    layout: { estimate: 2, measured: [] },
    overscan: pick.int(2),
    start: 0,
    titled: pick.chance(50),
    width: 10,
  }
}

/**
 * Random runs of the array feed: each command, articles measured, focus coming to them, the app's articles, scrolls
 * and parameters
 * @type {Inputs}
 */
const FEED_RUNS = {
  inputs: (pick) => {
    const items = [null, 'a', 'b', 3, '3', 'toString', 'gone']
    return [
      ...['next', 'previous', 'after', 'before', 'retry'].map((command) => ({
        command,
        item: null,
        now: 0,
        text: '',
        type: 'command',
      })),
      { height: 1 + pick.int(6), item: pick.pick(items), part: 'article', type: 'measured', width: 10 },
      { height: 2 + pick.int(10), item: null, part: 'feed', type: 'measured', width: 10 },
      { part: { item: pick.pick(items), part: pick.pick(['article', 'feed']) }, type: 'focused' },
      { part: null, type: 'focused' },
      { byPerson: true, item: null, part: 'feed', type: 'scrolled', x: 0, y: pick.int(20) },
      { collection: feedArticles(pick), type: 'collection' },
      { params: feedParams(pick), type: 'params' },
      { type: 'stop' },
    ]
  },
  params: feedParams,
  reads: () => [
    ...plainReads(['active', 'articles', 'drawn', 'ended', 'failed']),
    { args: [feedParams(random(3))], reader: 'view' },
  ],
}

/** How each module's runs are made, the indexed listboxes' too */
/** @type {Readonly<Record<string, Inputs>>} */
const INPUTS = {
  ...LISTED,
  indexedCombobox: indexedRuns(COMBOBOX_RUNS),
  indexedFullListbox: indexedRuns(LISTED['arrayFullListbox']),
  indexedListbox: indexedRuns(LISTED['arrayListbox']),
  indexedSelect: indexedRuns(SELECT_RUNS),
  indexedTabs: indexedRuns(TABS_RUNS),
  indexedToolbar: indexedRuns(TOOLBAR_RUNS),
  indexedMenu: MENU_RUNS,
  indexedTree: TREE_RUNS,
  indexedGrid: indexedRuns(GRID_RUNS),
  arrayFeed: FEED_RUNS,
  collapse: COLLAPSE_RUNS,
  sharedDrag: SHARED_DRAG_RUNS,
  cursorPages: CURSOR_PAGES_RUNS,
  treeCache: TREE_CACHE_RUNS,
}

/**
 * Identities a dictionary keyed by them could confuse: a number and its text, `0` and `-0`, a number JavaScript writes
 * with an exponent, and the names a JavaScript record inherits
 */
const INDEXED_POOL = ['a', 'ab', 'B', 'b', 3, '3', 0, -0, 1.5, '1.5', 1e21, 'toString', '__proto__', 'constructor', 'é']

/**
 * Items for the indexed module: from its pool, now and then one twice
 * @param {Random} pick - Choices
 * @returns {(string | number)[]} The items
 */
function indexedItems(pick) {
  const items = Array.from({ length: pick.int(10) }, () => pick.pick(INDEXED_POOL))
  return pick.chance(30) ? items : items.filter((one, at) => items.indexOf(one) === at)
}

/**
 * A number for the bitwise operators: an integer, a negative, a fraction, or one past 2^31 or 2^53
 * @param {Random} pick - Choices
 * @returns {number} The number
 */
function anyNumber(pick) {
  const sign = pick.chance(50) ? 1 : -1
  switch (pick.int(6)) {
    case 0: {
      return sign * pick.int(40)
    }
    case 1: {
      return (sign * pick.int(1000)) / 7
    }
    case 2: {
      return sign * (2 ** 31 + pick.int(1000))
    }
    case 3: {
      return sign * (2 ** 53 - pick.int(1000) * 2)
    }
    case 4: {
      return sign * (2 ** 32 + 0.5)
    }
    default: {
      return sign * pick.int(2_147_483_647)
    }
  }
}

/**
 * The runs of the schemes module, over a scheme table: the bindings it holds chosen in two contexts at random times,
 * reverts, stops and timers
 * @param {readonly unknown[]} commands - The table's commands
 * @returns {Inputs} How the runs are made
 */
function schemesInputs(commands) {
  const app = PLACES[0]
  return {
    inputs: (pick, state) => {
      const now = count(state, 'settleAt') + pick.int(4000) - 1000
      return [
        { command: pick.pick(commands), context: pick.pick(['a', 'b']), now, scope: 'app', type: 'choose', where: app },
        { command: pick.pick(commands), context: pick.pick(['a', 'b']), now, scope: 'app', type: 'choose', where: app },
        { now, type: 'time' },
        { type: 'reverted' },
        { type: 'stop' },
      ]
    },
    params: () => ({
      cohesion: 0.1,
      evidence: { clocks: [], records: [] },
      keep: 0.9930924954370359,
      margin: 2,
      native: 'cua',
      reverts: ['undo'],
      settle: 3000,
    }),
    reads: () => plainReads(['evidence']),
  }
}

export {
  BEHAVIOR_DRIVER,
  INPUTS,
  schemesInputs,
  stateRuns,
  difference,
  generatedLines,
  lateListboxRuns,
  moduleRun,
  navigationRuns,
  neighborEnvironment,
  optimisticRuns,
  runsLua,
  sourceLines,
}
