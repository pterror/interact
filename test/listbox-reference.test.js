import { afterAll, beforeAll, describe, expect, test } from 'bun:test'

import { indexItems } from '../packages/behavior/src/indexed-items.js'
import {
  BEHAVIOR_DRIVER,
  INPUTS,
  difference,
  generatedLines,
  runsLua,
  sourceLines,
  stateRuns,
} from '../packages/codegen/src/test-behavior.js'
import { indexedFullListbox } from '../packages/widgets/src/indexed-full-listbox.js'
import { indexedListbox } from '../packages/widgets/src/indexed-listbox.js'
import { fullListboxReference } from '../scripts/perf/full-listbox-reference.js'
import { listboxReference } from '../scripts/perf/listbox-reference.js'
import { fullListboxWorkload, listboxWorkload } from '../scripts/perf/workload.js'

/** @import { Inputs, ModuleRun, Read } from '../packages/codegen/src/test-behavior.js' */
/** @import { Workload } from '../scripts/perf/workload.js' */

const ROOT = new URL('..', import.meta.url).pathname
/** How long the runs of one kind may take, in milliseconds */
const RUN_TIMEOUT = 120_000
/** The items the codegen's listbox runs are over */
const LETTERS = new Set(['a', 'b', 'c', 'd', 'e', 'f'])
/**
 * Identities an index keyed by them could confuse (test-behavior.js's INDEXED_POOL): a number and its text, `0` and
 * `-0`, a number JavaScript writes with an exponent, and the names a JavaScript record inherits
 */
const CONFUSABLE = ['a', 'ab', 'B', 'b', 3, '3', 0, -0, 1.5, '1.5', 1e21, 'toString', '__proto__', 'constructor', 'é']

/**
 * A run's lines without the state, which is each implementation's own: what leaves the listbox and what its readers
 * read are its behavior
 * @param {readonly string[]} lines - Lines, as the codegen's equivalence makes them
 * @returns {string[]} Each line's effects and reads, and the runs' ends as they are
 */
function behaviorOf(lines) {
  return lines.map((line) => (line === '--' ? line : line.split('\t').slice(1).join('\t')))
}

/**
 * @param {string} name - A module of the codegen's random runs
 * @returns {Inputs} How its runs are made
 */
function inputsOf(name) {
  const inputs = INPUTS[name]
  if (inputs === undefined) {
    throw new Error(`No inputs for ${name}`)
  }
  return inputs
}

/**
 * @param {unknown} value - An input or parameters
 * @returns {unknown} The same, its collection (if it has one) indexed from its identities alone
 */
function plainCollection(value) {
  if (typeof value !== 'object' || value === null || !('collection' in value)) {
    return value
  }
  const { collection } = value
  return typeof collection === 'object' &&
    collection !== null &&
    'items' in collection &&
    Array.isArray(collection.items)
    ? { ...value, collection: indexItems(collection.items) }
    : value
}

/**
 * The codegen's random runs of an indexed listbox, each collection indexed from its identities alone: the handwritten
 * references are of listboxes with no option disabled and none labelled
 * @param {string} name - The listbox
 * @returns {Inputs} Its runs
 */
function plainRuns(name) {
  const inputs = inputsOf(name)
  return {
    inputs: (pick, state) => inputs.inputs(pick, state).map((input) => plainCollection(input)),
    params: (pick) => plainCollection(inputs.params(pick)),
    reads: inputs.reads,
  }
}

/**
 * A value with each of the runs' letters put for the identity it stands for, and each collection then indexed
 * @param {unknown} value - An input, parameters or a reader's argument
 * @param {ReadonlyMap<string, string | number>} identities - The identity of each letter
 * @param {string} key - The field the value is in
 * @returns {unknown} The value
 */
function confused(value, identities, key) {
  if (typeof value === 'string') {
    return key === 'text' ? value : (identities.get(value) ?? value)
  }
  if (Array.isArray(value)) {
    return value.map((one) => confused(one, identities, key))
  }
  if (typeof value !== 'object' || value === null) {
    return value
  }
  /** @type {Record<string, unknown>} */
  const made = {}
  for (const [field, one] of Object.entries(value)) {
    made[field] = confused(one, identities, field)
  }
  const collection = made['collection']
  return Array.isArray(collection) ? { ...made, collection: indexItems(collection) } : made
}

/**
 * The codegen's random runs of the listbox wired with arrays, with the letters standing for identities an index could
 * confuse, some of them for the same one, each collection indexed
 * @param {Inputs} inputs - The array listbox's runs
 * @returns {Inputs} The indexed listbox's
 */
function confusedRuns(inputs) {
  /** @type {Map<string, string | number>} */
  let identities = new Map()
  return {
    inputs: (pick, state) => inputs.inputs(pick, state).map((input) => confused(input, identities, '')),
    params: (pick) => {
      identities = new Map([...LETTERS].map((letter) => [letter, pick.pick(CONFUSABLE)]))
      return confused(inputs.params(pick), identities, '')
    },
    reads: (state) =>
      inputs.reads(state).map((read) => ({ ...read, args: read.args.map((arg) => confused(arg, identities, '')) })),
  }
}

/**
 * A workload as runs: every reader read after each input
 * @param {Workload} script - The script
 * @param {readonly string[]} readers - The readers taking only the state
 * @param {readonly unknown[]} options - Options whose selection is read
 * @returns {ModuleRun} The run
 */
function workloadRun(script, readers, options) {
  const { inputs, params } = script
  /** @type {Read[]} */
  const reads = [
    ...readers.map((reader) => ({ args: [], reader })),
    ...options.map((item) => ({ args: [item], reader: 'isSelected' })),
    { args: [{ groupLabels: {}, label: params.label }], reader: 'view' },
  ]
  return { first: reads, params, steps: inputs.map((input) => ({ input, reads })) }
}

/**
 * @param {number} count - How many options
 * @returns {readonly unknown[]} Options the workloads' runs read the selection of: the ends, the middle, one that
 *   isn't an option
 */
function readOptions(count) {
  const { params } = listboxWorkload(count, 0)
  const { items } = params.collection
  return [items[0], items[1], items[Math.floor(count / 2)], items[count - 1], 'none'].filter((one) => one !== undefined)
}

/**
 * C11's full listbox workload as a run
 * @param {number} count - How many options
 * @param {number} length - About how many inputs
 * @param {boolean} reorders - Whether options are moved too
 * @param {number} [batch] - How many moves the app takes at once
 * @returns {ModuleRun} The run
 */
function fullRun(count, length, reorders, batch = 1) {
  const script = fullListboxWorkload(count, length, { batch, reorders, seed: 3 })
  return workloadRun(script, ['active', 'drawn', 'failed', 'order', 'selection', 'typing'], readOptions(count))
}

/**
 * C11's plain listbox workload as a run
 * @param {number} count - How many options
 * @param {number} length - About how many inputs
 * @param {number} seed - The choices' seed
 * @returns {ModuleRun} The run
 */
function plainRun(count, length, seed) {
  return workloadRun(listboxWorkload(count, length, { seed }), ['active', 'failed', 'selection'], readOptions(count))
}

/**
 * A widget, its handwritten references (the Lua one by its module and export) and the runs they are checked over
 * @typedef {Readonly<{
 *   name: string,
 *   widget: unknown,
 *   reference: unknown,
 *   module: string,
 *   lua: string,
 *   kinds: readonly Readonly<{ name: string, runs: () => readonly ModuleRun[] }>[],
 * }>} Checked
 */

/** @type {readonly Checked[]} */
const WIDGETS = [
  {
    kinds: [
      { name: 'random runs', runs: () => stateRuns(indexedFullListbox, plainRuns('indexedFullListbox'), 13, 200, 80) },
      {
        name: 'random runs over confusable identities',
        runs: () => stateRuns(indexedFullListbox, confusedRuns(inputsOf('arrayFullListbox')), 17, 200, 80),
      },
      { name: 'the workload over 100 options, with moves', runs: () => [fullRun(100, 300, true)] },
      {
        name: 'the workload over 100 options, with moves the app takes late',
        runs: () => [fullRun(100, 3000, true, 36)],
      },
      { name: 'the workload over 2000 options, with moves', runs: () => [fullRun(2000, 300, true)] },
      { name: 'the workload over 2000 options', runs: () => [fullRun(2000, 300, false)] },
    ],
    lua: 'fullListboxReference',
    module: 'full-listbox-reference',
    name: 'indexedFullListbox',
    reference: fullListboxReference,
    widget: indexedFullListbox,
  },
  {
    kinds: [
      { name: 'random runs', runs: () => stateRuns(indexedListbox, plainRuns('indexedListbox'), 13, 200, 80) },
      {
        name: 'random runs over confusable identities',
        runs: () => stateRuns(indexedListbox, confusedRuns(inputsOf('arrayListbox')), 17, 200, 80),
      },
      { name: 'the workload over 100 options', runs: () => [plainRun(100, 400, 3), plainRun(100, 400, 5)] },
      { name: 'the workload over 2000 options', runs: () => [plainRun(2000, 300, 3)] },
    ],
    lua: 'listboxReference',
    module: 'listbox-reference',
    name: 'indexedListbox',
    reference: listboxReference,
    widget: indexedListbox,
  },
]

let dir = ''

beforeAll(async () => {
  const made = await Bun.$`mktemp -d -t interact-reference-XXXXXX`.text()
  dir = made.trim()
  await Bun.write(`${dir}/driver.lua`, BEHAVIOR_DRIVER.replaceAll('canon(state)', '"-"'))
  for (const module of ['listbox-reference', 'full-listbox-reference']) {
    // oxlint-disable-next-line no-await-in-loop -- two files
    await Bun.write(`${dir}/${module}.lua`, Bun.file(`${ROOT}scripts/perf/${module}.lua`))
  }
})

afterAll(async () => {
  await Bun.$`rm -rf ${dir}`
})

describe.each(WIDGETS)("C10's handwritten $name", ({ kinds, lua, module, name, reference, widget }) => {
  test.each(kinds)(
    `behaves as ${name} in JavaScript and Lua over $name`,
    async ({ runs: made }) => {
      const runs = made()
      /** @type {string[]} */
      const expected = []
      for (const run of runs) {
        const lines = behaviorOf(sourceLines(widget, run))
        const inputs = run.steps.map((one) => one.input)
        expect(difference(lines, behaviorOf(generatedLines(reference, run)), inputs)).toBeNull()
        expected.push(...lines, '--')
      }
      const data = `${dir}/data.lua`
      await Bun.write(data, runsLua(runs))
      const output = await Bun.$`luajit ${dir}/driver.lua ${dir} ${module} ${lua} ${data}`.text()
      const inputs = runs.flatMap((run) => [...run.steps.map((one) => one.input), 'the next run'])
      expect(difference(expected, behaviorOf(output.split('\n').slice(0, -1)), inputs)).toBeNull()
    },
    RUN_TIMEOUT,
  )
})
