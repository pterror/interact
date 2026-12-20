import { describe, expect, test } from 'bun:test'

import { steppedValues } from '../src/stepped-values.js'
import { checkPure } from './test-purity.js'
import { below, pick } from './test-random.js'

/** @import { Scale, SteppedInput, SteppedState } from '../src/stepped-values.js' */

/** @type {Scale} */
const SCALE = { max: 10, min: 0, page: 3, step: 1 }

/**
 * @param {Scale} scale - The scale
 * @param {readonly number[]} values - The numbers at first
 * @returns {SteppedState} The first state
 */
function start(scale, values) {
  return steppedValues.init({ scale, values })[0]
}

/**
 * @param {SteppedState} state - A state
 * @param {readonly SteppedInput[]} inputs - Inputs, in order
 * @returns {Readonly<{ state: SteppedState, changes: readonly (readonly number[])[] }>} The state after, and every
 *   change made
 */
function run(state, inputs) {
  /** @type {(readonly number[])[]} */
  const changes = []
  let now = state
  for (const input of inputs) {
    const [next, effects] = steppedValues.step(now, input)
    now = next
    changes.push(...effects.map((effect) => effect.op.set))
  }
  return { changes, state: now }
}

describe('steppedValues', () => {
  test('numbers start held to the scale, on its steps, each no lower than the one before', () => {
    expect(steppedValues.values(start(SCALE, [-4, 3.4, 2, 12]))).toEqual([0, 3, 3, 10])
  })

  test('a scale with no minimum or no maximum is unbounded that way, its steps counted from 0', () => {
    const open = start({ max: null, min: null, page: 2, step: 0.5 }, [7.3])
    expect(steppedValues.values(open)).toEqual([7.5])
    expect([steppedValues.least(open, 0), steppedValues.greatest(open, 0)]).toEqual([null, null])
    const { changes } = run(open, [
      { at: 0, edge: 1, type: 'edge' },
      { at: 0, edge: -1, type: 'edge' },
      { at: 0, by: -20, type: 'page' },
      { at: 0, by: 1, type: 'by' },
    ])
    expect(changes).toEqual([[-12.5], [-12]])
    const above = start({ max: null, min: 1, page: 1, step: 2 }, [-4, 100.2])
    expect(steppedValues.values(above)).toEqual([1, 101])
    expect(
      run(above, [
        { at: 0, edge: 1, type: 'edge' },
        { at: 1, edge: -1, type: 'edge' },
      ]).changes,
    ).toEqual([])
    expect(steppedValues.fraction(above, 50)).toBe(0)
  })

  test('onScale reads the number a value would be moved to, changing nothing', () => {
    const state = start(SCALE, [2, 8])
    expect([
      steppedValues.onScale(state, 0, 9.4),
      steppedValues.onScale(state, 1, 3.6),
      steppedValues.onScale(state, 1, 40),
    ]).toEqual([8, 4, 10])
    expect(steppedValues.onScale(start(SCALE, []), 0, -3)).toBe(0)
    expect(steppedValues.values(state)).toEqual([2, 8])
  })

  test('steps, pages and edges move one number and change every number', () => {
    const { changes, state } = run(start(SCALE, [2, 8]), [
      { at: 0, by: 1, type: 'by' },
      { at: 0, by: 1, type: 'page' },
      { at: 1, edge: -1, type: 'edge' },
      { at: 0, edge: 1, type: 'edge' },
    ])
    expect(changes).toEqual([
      [3, 8],
      [6, 8],
      [6, 10],
      [0, 10],
    ])
    expect(steppedValues.values(state)).toEqual([0, 10])
  })

  test("a number stops at its neighbors, so thumbs don't pass each other", () => {
    const { changes, state } = run(start(SCALE, [4, 6]), [
      { at: 0, by: 5, type: 'by' },
      { at: 1, edge: 1, type: 'edge' },
      { at: 1, by: -1, type: 'by' },
    ])
    expect(changes).toEqual([[6, 6]])
    expect(steppedValues.values(state)).toEqual([6, 6])
    expect(steppedValues.least(state, 1)).toBe(6)
    expect(steppedValues.greatest(state, 0)).toBe(6)
  })

  test('a move that changes nothing makes no change', () => {
    expect(run(start(SCALE, [10]), [{ at: 0, by: 1, type: 'by' }]).changes).toEqual([])
    expect(run(start(SCALE, [5]), [{ at: 3, by: 1, type: 'by' }]).changes).toEqual([])
  })

  test('fractional steps land on the steps exactly', () => {
    const tenths = { max: 1, min: 0, page: 1, step: 0.1 }
    const { state } = run(start(tenths, [0]), [
      { at: 0, by: 1, type: 'by' },
      { at: 0, by: 1, type: 'by' },
      { at: 0, by: 1, type: 'by' },
    ])
    expect(steppedValues.values(state)).toEqual([0.3])
    const offset = { max: 2, min: 0.25, page: 1, step: 0.5 }
    expect(steppedValues.values(start(offset, [0.9, 1.9, 2]))).toEqual([0.75, 2, 2])
  })

  test('toValue goes to the nearest step, and the maximum is reachable off a step', () => {
    const scale = { max: 10, min: 0, page: 1, step: 3 }
    const { state } = run(start(scale, [0]), [{ at: 0, type: 'toValue', value: 9.9 }])
    expect(steppedValues.values(state)).toEqual([10])
    expect(steppedValues.values(run(state, [{ at: 0, type: 'toValue', value: 4 }]).state)).toEqual([3])
  })

  test('what shows and a new scale make no change', () => {
    const { changes, state } = run(start(SCALE, [1, 2]), [
      { type: 'value', values: [5, 3] },
      { scale: { ...SCALE, max: 4 }, type: 'scale' },
    ])
    expect(changes).toEqual([])
    expect(steppedValues.values(state)).toEqual([4, 4])
  })

  test('fraction, and the number nearest a value', () => {
    const state = start(SCALE, [2, 2, 8])
    expect(steppedValues.fraction(state, 2.5)).toBe(0.25)
    expect(steppedValues.fraction(state, -3)).toBe(0)
    expect(steppedValues.fraction(start({ ...SCALE, max: 0 }, []), 0)).toBe(0)
    expect(steppedValues.nearest(state, 1)).toBe(0)
    expect(steppedValues.nearest(state, 3)).toBe(1)
    expect(steppedValues.nearest(state, 7)).toBe(2)
    expect(steppedValues.nearest(start(SCALE, []), 7)).toBe(-1)
  })

  test('C2: step and readers are pure', () => {
    checkPure(
      steppedValues,
      () => steppedValues.init({ scale: SCALE, values: [1, 5] }),
      (draw) => {
        const at = below(draw, 3)
        return pick(
          draw,
          /** @type {readonly SteppedInput[]} */ ([
            { at, by: below(draw, 5) - 2, type: 'by' },
            { at, by: 1, type: 'page' },
            { at, edge: -1, type: 'edge' },
            { at, type: 'toValue', value: below(draw, 120) / 10 },
            { type: 'value', values: [below(draw, 10), below(draw, 10)] },
          ]),
        )
      },
      (state) => ({
        fraction: steppedValues.fraction(state, 4),
        greatest: steppedValues.greatest(state, 0),
        least: steppedValues.least(state, 1),
        nearest: steppedValues.nearest(state, 6),
        values: steppedValues.values(state),
      }),
      { inputs: 60, runs: 20 },
    )
  })
})
