import { afterAll, beforeAll, describe, expect, test } from 'bun:test'

import {
  BEHAVIOR_DRIVER,
  INPUTS,
  difference,
  generatedLines,
  runsLua,
  sourceLines,
  stateRuns,
} from '../packages/codegen/src/test-behavior.js'
import { arrayFullListbox } from '../packages/widgets/src/array-full-listbox.js'
import { listboxReference } from '../scripts/perf/listbox-reference.js'
import { workload } from '../scripts/perf/workload.js'

/** @import { ModuleRun } from '../packages/codegen/src/test-behavior.js' */

const ROOT = new URL('..', import.meta.url).pathname
/** How long the runs of one kind may take, in milliseconds */
const RUN_TIMEOUT = 60_000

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
 * C11's workload as runs: every reader read after each input, the view included
 * @param {number} count - How many options
 * @param {number} length - About how many inputs
 * @param {boolean} reorders - Whether options are moved too
 * @returns {ModuleRun} The run
 */
function workloadRun(count, length, reorders) {
  const { inputs, params } = workload(count, length, { reorders, seed: 3 })
  const reads = [
    ...['active', 'drawn', 'failed', 'order', 'selection', 'typing'].map((reader) => ({ args: [], reader })),
    ...[0, 1, Math.floor(count / 2), count - 1].map((rank) => ({
      args: [params.collection[rank]],
      reader: 'isSelected',
    })),
    { args: [{ label: params.label }], reader: 'view' },
  ]
  return { first: reads, params, steps: inputs.map((input) => ({ input, reads })) }
}

/**
 * The codegen's random runs of the array listbox (behavior.test.js makes them with this seed)
 * @returns {ModuleRun[]} The runs
 */
function randomRuns() {
  const inputs = INPUTS['arrayFullListbox']
  if (inputs === undefined) {
    throw new Error('No inputs for arrayFullListbox')
  }
  return stateRuns(arrayFullListbox, inputs, 13, 200, 80)
}

/**
 * The runs of each kind: the codegen's random runs, and C11's workload over more options
 * @type {readonly Readonly<{ name: string, runs: () => readonly ModuleRun[] }>[]}
 */
const KINDS = [
  { name: 'random runs', runs: randomRuns },
  { name: 'the workload over 100 options, with moves', runs: () => [workloadRun(100, 300, true)] },
  { name: 'the workload over 2000 options, with moves', runs: () => [workloadRun(2000, 300, true)] },
  { name: 'the workload over 2000 options', runs: () => [workloadRun(2000, 300, false)] },
]

let dir = ''

beforeAll(async () => {
  const made = await Bun.$`mktemp -d -t interact-reference-XXXXXX`.text()
  dir = made.trim()
  await Bun.write(`${dir}/driver.lua`, BEHAVIOR_DRIVER.replaceAll('canon(state)', '"-"'))
  await Bun.write(`${dir}/listbox-reference.lua`, Bun.file(`${ROOT}scripts/perf/listbox-reference.lua`))
})

afterAll(async () => {
  await Bun.$`rm -rf ${dir}`
})

describe("C10's handwritten listbox", () => {
  test.each(KINDS)(
    'behaves as the array listbox in JavaScript and Lua over $name',
    async ({ runs: made }) => {
      const runs = made()
      /** @type {string[]} */
      const expected = []
      for (const run of runs) {
        const lines = behaviorOf(sourceLines(arrayFullListbox, run))
        const inputs = run.steps.map((one) => one.input)
        expect(difference(lines, behaviorOf(generatedLines(listboxReference, run)), inputs)).toBeNull()
        expected.push(...lines, '--')
      }
      await Bun.write(`${dir}/data.lua`, runsLua(runs))
      const output =
        await Bun.$`luajit ${dir}/driver.lua ${dir} listbox-reference listboxReference ${dir}/data.lua`.text()
      const inputs = runs.flatMap((run) => [...run.steps.map((one) => one.input), 'the next run'])
      expect(difference(expected, behaviorOf(output.split('\n').slice(0, -1)), inputs)).toBeNull()
    },
    RUN_TIMEOUT,
  )
})
