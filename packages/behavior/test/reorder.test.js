import { describe, expect, test } from 'bun:test'

import { applyGroupOrder } from '../src/apply-group-order.js'
import { applyOrder } from '../src/apply-order.js'
import { arrayDrop } from '../src/array-drop.js'
import { arrayNeighbor } from '../src/array-neighbor.js'
import { displacement } from '../src/displacement.js'
import { drag } from '../src/drag.js'
import { groupsDrop } from '../src/groups-drop.js'
import { leadingGap } from '../src/leading-gap.js'
import { optimistic } from '../src/optimistic.js'
import { reorder } from '../src/reorder.js'
import { drive } from './test-driver.js'
import { checkPure } from './test-purity.js'
import { below, pick } from './test-random.js'

/** @import { ReorderEffect, ReorderInput, ReorderState } from '../src/reorder.js' */
/** @import { DragEffect, DragInput, DragResult, DragState, PointerInput } from '../src/drag.js' */
/** @import { LeadingMemory } from '../src/leading-gap.js' */
/** @import { Group } from '../src/apply-group-order.js' */
/** @import { OptimisticResult, OptimisticState } from '../src/optimistic.js' */

/** @typedef {string | number} ItemId */
/** @typedef {Readonly<{ target: ItemId, after: boolean }>} ListLanding */
/** @typedef {Readonly<{ type: 'reorder', item: ItemId, target: ItemId, after: boolean }>} OrderOp */

/**
 * The drag gesture, for landings in a list
 * @type {Readonly<{
 *   init: (params: Readonly<{ threshold: number }>) => DragResult<ListLanding>,
 *   step: (state: DragState<ListLanding>, input: DragInput<ListLanding>) => DragResult<ListLanding>,
 * }>}
 */
const listDrag = drag

/**
 * @returns {ReturnType<typeof drive<ReorderState, ReorderInput, ReorderEffect>>} A reorder module
 */
function run() {
  return drive(reorder, reorder.init({ last: 0 }))
}

/**
 * Answers the questions out from the order, applying each change made as the app would, until none is out
 * @param {ReturnType<typeof run>} it - The run
 * @param {readonly ItemId[]} order - The order
 * @returns {readonly ItemId[]} The order after
 */
function settle(it, order) {
  let now = order
  let [question] = it.questions()
  while (question !== undefined && 'question' in question) {
    const made = it.send({ answer: question.id, more: false, value: arrayNeighbor(now, question.from, question.by) })
    now = made.reduce((value, one) => ('type' in one ? applyOrder(value, one) : value), now)
    ;[question] = it.questions()
  }
  return now
}

describe('reorder', () => {
  test('takes an item places on or back, or to an edge', () => {
    const it = run()
    let order = settle(it, ['a', 'b', 'c', 'd'])
    it.send({ by: 1, item: 'a', type: 'by' })
    order = settle(it, order)
    expect(order).toEqual(['b', 'a', 'c', 'd'])
    it.send({ by: -1, item: 'c', type: 'by' })
    order = settle(it, order)
    expect(order).toEqual(['b', 'c', 'a', 'd'])
    it.send({ edge: -1, item: 'b', type: 'edge' })
    order = settle(it, order)
    expect(order).toEqual(['c', 'a', 'd', 'b'])
    it.send({ edge: 1, item: 'd', type: 'edge' })
    order = settle(it, order)
    expect(order).toEqual(['d', 'c', 'a', 'b'])
    it.send({ by: 2, item: 'c', type: 'by' })
    expect(settle(it, order)).toEqual(['d', 'a', 'b', 'c'])
  })

  test('changes nothing at the edge it goes towards', () => {
    const it = run()
    it.send({ by: -1, item: 'a', type: 'by' })
    const made = settle(it, ['a', 'b'])
    expect(made).toEqual(['a', 'b'])
    expect(it.effects.filter((one) => 'type' in one)).toEqual([])
  })

  test('queues moves made while one is out, each from where the change before put the item', () => {
    const it = run()
    it.send({ by: 1, item: 'a', type: 'by' })
    it.send({ by: 1, item: 'a', type: 'by' })
    it.send({ by: 1, item: 'a', type: 'by' })
    expect(it.questions()).toHaveLength(1)
    expect(settle(it, ['a', 'b', 'c', 'd'])).toEqual(['b', 'c', 'd', 'a'])
  })

  test('keeps only the latest answer, takes the last part when the answer ends, and stops', () => {
    const it = run()
    it.send({ by: 3, item: 'a', type: 'by' })
    const [asked] = it.questions()
    const id = asked !== undefined && 'question' in asked ? asked.id : 0
    expect(it.send({ answer: 99, more: false, value: 'c' })).toEqual([])
    expect(it.send({ answer: id, more: true, value: 'c' })).toEqual([])
    expect(reorder.moving(it.state())).toBe(true)
    expect(it.send({ ended: id })).toEqual([{ after: true, item: 'a', target: 'c', type: 'reorder' }])
    it.send({ by: 1, item: 'a', type: 'by' })
    it.send({ by: 1, item: 'a', type: 'by' })
    const [next] = it.questions()
    expect(it.send({ type: 'stop' })).toEqual([{ cancel: next !== undefined && 'question' in next ? next.id : 0 }])
    expect(reorder.moving(it.state())).toBe(false)
  })

  test('keeps a failure as state, drops the queue, and moves again after', () => {
    const it = run()
    it.send({ by: 1, item: 'a', type: 'by' })
    it.send({ by: 1, item: 'a', type: 'by' })
    const [asked] = it.questions()
    it.send({ error: 'offline', failed: asked !== undefined && 'question' in asked ? asked.id : 0 })
    expect(reorder.failed(it.state())).toBe('offline')
    expect(it.questions()).toEqual([])
    it.send({ by: 1, item: 'a', type: 'by' })
    expect(reorder.failed(it.state())).toBe(null)
    expect(settle(it, ['a', 'b'])).toEqual(['b', 'a'])
  })
})

describe('arrayDrop', () => {
  test('gives the change putting the item by the target, and refuses an item or target not held, or the same', () => {
    const items = ['a', 'b', 'c']
    expect(arrayDrop(items, 'a', { after: true, target: 'c' })).toEqual({
      after: true,
      item: 'a',
      target: 'c',
      type: 'reorder',
    })
    expect(arrayDrop(items, 'z', { after: true, target: 'a' })).toBe(null)
    expect(arrayDrop(items, 'a', { after: true, target: 'z' })).toBe(null)
    expect(arrayDrop(items, 'b', { after: false, target: 'b' })).toBe(null)
  })
})

describe('applyGroupOrder', () => {
  /** @type {readonly Group[]} */
  const groups = [
    { header: '#a', items: ['a1', 'a2'] },
    { header: '#b', items: [] },
    { header: '#c', items: ['c1'] },
  ]

  test("puts an item next to another in the other's group, or first in a group by its header", () => {
    const one = applyGroupOrder(groups, { after: true, item: 'a1', target: 'c1', type: 'reorder' })
    expect(one).toEqual([
      { header: '#a', items: ['a2'] },
      { header: '#b', items: [] },
      { header: '#c', items: ['c1', 'a1'] },
    ])
    const two = applyGroupOrder(one, { after: false, item: 'a2', target: '#b', type: 'reorder' })
    expect(two.map((group) => group.items)).toEqual([[], ['a2'], ['c1', 'a1']])
    expect(applyGroupOrder(two, { after: true, item: '#c', target: 'a2', type: 'reorder' })).toBe(two)
    expect(applyGroupOrder(two, { after: true, item: 'zz', target: 'a2', type: 'reorder' })).toBe(two)
  })

  test('groupsDrop gives the change landing an item by an item or on a header, and refuses a header or a stranger', () => {
    expect(groupsDrop(groups, 'a1', { after: true, target: 'c1' })).toEqual({
      after: true,
      item: 'a1',
      target: 'c1',
      type: 'reorder',
    })
    expect(groupsDrop(groups, 'a2', { after: false, target: '#b' })).toEqual({
      after: false,
      item: 'a2',
      target: '#b',
      type: 'reorder',
    })
    expect(groupsDrop(groups, '#c', { after: true, target: 'a1' })).toBe(null)
    expect(groupsDrop(groups, 'zz', { after: true, target: 'a1' })).toBe(null)
    expect(groupsDrop(groups, 'a1', { after: true, target: 'zz' })).toBe(null)
    expect(groupsDrop(groups, 'a1', { after: true, target: 'a1' })).toBe(null)
  })

  test('answers a drop over groups', () => {
    /** @type {ReturnType<typeof drive<DragState<ListLanding>, DragInput<ListLanding>, DragEffect<ListLanding>>>} */
    const it = drive(listDrag, listDrag.init({ threshold: 4 }))
    let shown = groups
    it.send({ button: 0, item: 'a1', phase: 'down', pointer: 1, type: 'pointer', x: 0, y: 0 })
    it.send({ button: 0, item: null, phase: 'move', pointer: 1, type: 'pointer', x: 0, y: 40 })
    for (const question of it.questions()) {
      if ('question' in question && question.question === 'gap') {
        it.send({ answer: question.id, more: false, value: { after: false, target: '#b' } })
      }
    }
    it.send({ button: 0, item: null, phase: 'up', pointer: 1, type: 'pointer', x: 0, y: 40 })
    for (const question of it.questions()) {
      if ('question' in question && question.question === 'drop') {
        const op = groupsDrop(shown, question.item, question.landing)
        shown = op === null ? shown : applyGroupOrder(shown, op)
        it.send({ answer: question.id, more: false, value: op !== null })
      }
    }
    expect(shown.map((group) => group.items)).toEqual([['a2'], ['a1'], ['c1']])
    expect(drag.phase(it.state())).toBe('idle')
  })
})

/**
 * A hand-wired reorderable list, as a widget would be: the drag gesture and the reorder moves make optimistic changes
 * to the app's order; the drag's questions are answered at once by the leading gap over the row, and its drop by a
 * change; the reorder's by arrayNeighbor over the order shown
 * @param {readonly ItemId[]} app - The app's order
 * @returns {Readonly<{
 *   send: (input: DragInput<ListLanding> | Readonly<{ type: 'reorderBy', item: ItemId, by: number }>) => void,
 *   shown: () => readonly ItemId[],
 *   shift: (item: ItemId) => number,
 *   state: () => Readonly<{ drag: DragState<ListLanding>, changes: OptimisticState<OrderOp> }>,
 *   sent: OrderOp[],
 * }>} The widget
 */
function list(app) {
  /** @type {DragResult<ListLanding>} */
  const dragInit = drag.init({ threshold: 4 })
  let [dragState] = dragInit
  let [moves] = reorder.init({ last: 0 })
  /** @type {OptimisticResult<OrderOp>} */
  const changesInit = optimistic.init({ last: 0 })
  let [changes] = changesInit
  /** @type {LeadingMemory | null} */
  let memory = null
  /** @type {OrderOp[]} */
  const sent = []
  const shown = () => optimistic.unsettled(changes).reduce((value, one) => applyOrder(value, one.op), app)
  /** @param {OrderOp} op - A change */
  const change = (op) => {
    const [next, effects] = optimistic.step(changes, { op, type: 'change' })
    changes = next
    sent.push(...effects.map((one) => one.op))
  }
  /** @param {readonly DragEffect<ListLanding>[]} effects - The drag's effects */
  const fromDrag = (effects) => {
    for (const effect of effects) {
      if ('question' in effect && effect.question === 'gap') {
        const row = {
          axis: /** @type {const} */ ('x'),
          items: shown().map((item, index) => ({ item, size: 100, start: index * 110 })),
          shift: 0,
          turn: 6,
        }
        const answer = leadingGap(row, memory, effect)
        ;({ memory } = answer)
        const [next, more] = drag.step(dragState, { answer: effect.id, more: false, value: answer.landing })
        dragState = next
        fromDrag(more)
      } else if ('question' in effect) {
        const op = arrayDrop(shown(), effect.item, effect.landing)
        if (op !== null) {
          change(op)
        }
        const [next, more] = drag.step(dragState, { answer: effect.id, more: false, value: op !== null })
        dragState = next
        fromDrag(more)
      }
    }
  }
  /** @param {readonly ReorderEffect[]} effects - The reorder's effects */
  const fromReorder = (effects) => {
    for (const effect of effects) {
      if ('type' in effect) {
        change(effect)
      } else if ('question' in effect) {
        const value = arrayNeighbor(shown(), effect.from, effect.by)
        const [next, more] = reorder.step(moves, { answer: effect.id, more: false, value })
        moves = next
        fromReorder(more)
      }
    }
  }
  return {
    send(input) {
      if ('type' in input && input.type === 'reorderBy') {
        const [next, effects] = reorder.step(moves, { by: input.by, item: input.item, type: 'by' })
        moves = next
        fromReorder(effects)
        return
      }
      const [next, effects] = drag.step(dragState, input)
      dragState = next
      fromDrag(effects)
    },
    sent,
    shift(item) {
      const dragged = drag.dragged(dragState)
      const landing = drag.landing(dragState)
      const order = shown()
      if (dragged === null || landing === null) {
        return 0
      }
      return displacement(order.indexOf(item), order.indexOf(dragged), order.indexOf(landing.target), landing.after)
    },
    shown,
    state: () => ({ changes, drag: dragState }),
  }
}

/**
 * @param {PointerInput['phase']} phase - Which
 * @param {number} x - Where across
 * @param {ItemId | null} item - The item hit
 * @returns {PointerInput} Pointer input from the primary button
 */
function pointer(phase, x, item) {
  return { button: 0, item, phase, pointer: 1, type: 'pointer', x, y: 10 }
}

describe('a list reordered by drag and by moves, wired by hand', () => {
  test('a drag moves the items it passes aside, and its drop is an optimistic change', () => {
    const it = list(['a', 'b', 'c'])
    it.send(pointer('down', 50, 'a'))
    it.send(pointer('move', 70, 'a'))
    expect(drag.landing(it.state().drag)).toEqual({ after: true, target: 'b' })
    expect(['a', 'b', 'c'].map((one) => it.shift(one))).toEqual([0, -1, 0])
    it.send(pointer('move', 175, 'b'))
    expect(['a', 'b', 'c'].map((one) => it.shift(one))).toEqual([0, -1, -1])
    it.send(pointer('up', 175, 'b'))
    expect(it.shown()).toEqual(['b', 'c', 'a'])
    expect(it.sent).toEqual([{ after: true, item: 'a', target: 'c', type: 'reorder' }])
    expect(['a', 'b', 'c'].map((one) => it.shift(one))).toEqual([0, 0, 0])
    it.send({ by: -1, item: 'a', type: 'reorderBy' })
    expect(it.shown()).toEqual(['b', 'a', 'c'])
    expect(optimistic.unsettled(it.state().changes).map((one) => one.id)).toEqual([1, 2])
  })
})

describe('reorder is pure (C2)', () => {
  test('step and readers', () => {
    const items = ['a', 'b', 'c', 'd']
    checkPure(
      reorder,
      () => reorder.init({ last: 0 }),
      (draw, state) => {
        const asked = state.asked === 0 ? 1 + below(draw, 3) : state.asked
        /** @type {readonly ReorderInput[]} */
        const inputs = [
          { by: below(draw, 5) - 2, item: pick(draw, items), type: 'by' },
          { edge: draw() < 0.5 ? 1 : -1, item: pick(draw, items), type: 'edge' },
          { type: 'stop' },
          { answer: asked, more: draw() < 0.3, value: pick(draw, [...items, null]) },
          { error: 'offline', failed: asked },
          { ended: asked },
        ]
        return pick(draw, inputs)
      },
      (state) => ({ failed: reorder.failed(state), moving: reorder.moving(state) }),
      { inputs: 40, runs: 50 },
    )
  })
})
