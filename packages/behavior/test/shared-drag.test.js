import { describe, expect, test } from 'bun:test'

import { sharedDrag } from '../src/shared-drag.js'
import { checkPure } from './test-purity.js'
import { below, pick } from './test-random.js'

/** @import { SharedDragInput, SharedDragState, Transfer } from '../src/shared-drag.js' */

/**
 * The shared drag over inputs
 * @param {readonly SharedDragInput[]} inputs - What the containers say
 * @param {number} last - The id of the last transfer before
 * @returns {Readonly<{ state: SharedDragState, transfers: readonly Transfer[] }>} The state after, and every
 *   transfer made
 */
function run(inputs, last = 0) {
  let [state] = sharedDrag.init({ last })
  /** @type {Transfer[]} */
  const transfers = []
  for (const input of inputs) {
    const [next, made] = sharedDrag.step(state, input)
    state = next
    transfers.push(...made)
  }
  return { state, transfers }
}

/** A tab of the left tablist whose drag has begun */
const START = /** @type {const} */ ({
  container: 'left',
  disabled: false,
  item: 'a',
  label: 'Apple',
  size: { height: 20, width: 60 },
  type: 'start',
})

describe('sharedDrag', () => {
  test('a drag dropped over another container moves its item there, next to the item it is over', () => {
    const { state, transfers } = run(
      [
        START,
        { after: false, container: 'left', target: 'b', type: 'over' },
        { container: 'left', type: 'out' },
        { after: true, container: 'right', target: 'x', type: 'over' },
        { container: 'left', type: 'drop' },
      ],
      4,
    )
    expect(transfers).toEqual([
      {
        after: true,
        disabled: false,
        focus: false,
        from: 'left',
        id: 5,
        item: 'a',
        label: 'Apple',
        target: 'x',
        to: 'right',
        type: 'transfer',
      },
    ])
    expect(sharedDrag.session(state)).toBeNull()
  })

  test('holds the session every container draws from: the item, where it began, its size, and where it is over', () => {
    const { state } = run([START, { after: false, container: 'right', target: null, type: 'over' }])
    expect(sharedDrag.session(state)).toEqual({
      disabled: false,
      from: 'left',
      item: 'a',
      label: 'Apple',
      over: { after: false, container: 'right', target: null },
      size: { height: 20, width: 60 },
    })
    expect(sharedDrag.session(run([START, { container: 'right', type: 'out' }]).state)?.over).toBeNull()
  })

  test('a container left that the item isn’t over changes nothing', () => {
    const { state } = run([
      START,
      { after: false, container: 'right', target: 'x', type: 'over' },
      { container: 'left', type: 'out' },
    ])
    expect(sharedDrag.session(state)?.over?.container).toBe('right')
  })

  test('a drop over its own container, or over none, or a drag called off, moves nothing between them', () => {
    expect(
      run([START, { after: true, container: 'left', target: 'b', type: 'over' }, { container: 'left', type: 'drop' }]),
    ).toEqual({ state: { last: 0, order: [], session: null }, transfers: [] })
    expect(run([START, { container: 'left', type: 'drop' }]).transfers).toEqual([])
    const ended = run([
      START,
      { after: true, container: 'right', target: 'x', type: 'over' },
      { container: 'left', type: 'end' },
    ])
    expect(ended).toEqual({ state: { last: 0, order: [], session: null }, transfers: [] })
  })

  test('only the container the drag began in drops it or calls it off', () => {
    const over = /** @type {const} */ ({ after: true, container: 'right', target: 'x', type: 'over' })
    const { state, transfers } = run([
      START,
      over,
      { container: 'right', type: 'drop' },
      { container: 'right', type: 'end' },
    ])
    expect(transfers).toEqual([])
    expect(sharedDrag.session(state)?.over).toEqual({ after: true, container: 'right', target: 'x' })
  })

  test('with no drag, over, out, drop and end change nothing', () => {
    const [state] = sharedDrag.init({ last: 0 })
    for (const input of /** @type {const} */ ([
      { after: true, container: 'right', target: 'x', type: 'over' },
      { container: 'right', type: 'out' },
      { container: 'left', type: 'drop' },
      { container: 'left', type: 'end' },
    ])) {
      expect(sharedDrag.step(state, input)).toEqual([state, []])
    }
  })

  test('a send moves the item to the end of the next container or the one before, in their order, none past either end', () => {
    const send = /** @type {const} */ ({ disabled: true, item: 'b', label: 'Banana', type: 'send' })
    const order = /** @type {const} */ ({ order: ['left', 'middle', 'right'], type: 'containers' })
    const { transfers } = run([
      order,
      { ...send, container: 'middle', way: 1 },
      { ...send, container: 'middle', way: -1 },
      { ...send, container: 'right', way: 1 },
      { ...send, container: 'left', way: -1 },
      { ...send, container: 'gone', way: 1 },
    ])
    expect(transfers.map((one) => [one.id, one.from, one.to, one.target, one.after, one.focus])).toEqual([
      [1, 'middle', 'right', null, true, true],
      [2, 'middle', 'left', null, true, true],
    ])
    expect(transfers[0]).toMatchObject({ disabled: true, item: 'b', label: 'Banana' })
    expect(run([{ ...send, container: 'left', way: 1 }]).transfers).toEqual([])
  })

  test('is pure', () => {
    const containers = /** @type {const} */ (['left', 'right', 'middle'])
    checkPure(
      sharedDrag,
      () => sharedDrag.init({ last: 0 }),
      (draw) => {
        const container = pick(draw, containers)
        /** @type {readonly SharedDragInput[]} */
        const inputs = [
          { ...START, container },
          { after: below(draw, 2) === 0, container, target: pick(draw, ['a', 'b', null]), type: 'over' },
          { container, type: pick(draw, /** @type {const} */ (['out', 'drop', 'end'])) },
          { container, disabled: false, item: 'a', label: 'Apple', type: 'send', way: below(draw, 3) - 1 },
          { order: containers.filter(() => below(draw, 3) !== 0), type: 'containers' },
        ]
        return pick(draw, inputs)
      },
      (state) => ({ session: sharedDrag.session(state) }),
      { inputs: 60, runs: 60 },
    )
  })
})
