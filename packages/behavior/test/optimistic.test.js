import { describe, expect, test } from 'bun:test'

import { applyOrder } from '../src/apply-order.js'
import { applyScalar } from '../src/apply-scalar.js'
import { applySet } from '../src/apply-set.js'
import { applyText } from '../src/apply-text.js'
import { optimistic } from '../src/optimistic.js'
import { checkPure } from './test-purity.js'
import { below, pick, random } from './test-random.js'

/** @import { ChangeEffect, OptimisticState } from '../src/optimistic.js' */

/**
 * @template V, O
 * @param {OptimisticState<O>} state - The state
 * @param {V} app - The app's value
 * @param {(value: V, op: O) => V} apply - The value type's apply
 * @returns {V} What shows
 */
function shown(state, app, apply) {
  return optimistic.unsettled(state).reduce((value, change) => apply(value, change.op), app)
}

/**
 * Makes `count` changes at once, then settles them one by one in a random order, each confirmed (the app applies it)
 * or rejected at random, checking what shows after each
 * @template V, O
 * @param {number} seed - The seed
 * @param {V} start - The app's value at first
 * @param {(value: V, op: O) => V} apply - The value type's apply
 * @param {(draw: () => number, value: V) => O} makeOp - A random change to a value
 * @param {number} count - How many changes
 * @returns {void}
 */
function settleInRandomOrder(seed, start, apply, makeOp, count) {
  const draw = random(seed)
  let app = start
  let [state] = optimistic.init({ last: 0 })
  /** @type {ChangeEffect<O>[]} */
  const sent = []
  for (let made = 0; made < count; made += 1) {
    const [after, effects] = optimistic.step(state, { op: makeOp(draw, shown(state, app, apply)), type: 'change' })
    state = after
    sent.push(...effects)
  }
  expect(shown(state, app, apply)).toEqual(sent.reduce((value, one) => apply(value, one.op), start))
  const order = [...sent]
  while (order.length > 0) {
    const [change] = order.splice(below(draw, order.length), 1)
    if (change === undefined) {
      break
    }
    if (draw() < 0.5) {
      app = apply(app, change.op)
      ;[state] = optimistic.step(state, { id: change.id, type: 'confirmed' })
    } else {
      ;[state] = optimistic.step(state, { id: change.id, type: 'rejected' })
    }
    const now = state
    const settledApp = app
    const unsettled = sent.filter((one) => optimistic.isUnsettled(now, one.id))
    expect(shown(now, settledApp, apply)).toEqual(unsettled.reduce((value, one) => apply(value, one.op), settledApp))
  }
  expect(optimistic.unsettled(state)).toEqual([])
  expect(shown(state, app, apply)).toEqual(app)
}

const ITEMS = ['a', 'b', 'c', 'd', 'e']

describe('optimistic', () => {
  test('a change shows at once, is sent with an id, and goes when settled', () => {
    let [state] = optimistic.init({ last: 4 })
    const [made, effects] = optimistic.step(state, { op: { set: 'b' }, type: 'change' })
    state = made
    expect(effects).toEqual([{ id: 5, op: { set: 'b' }, type: 'change' }])
    expect(shown(state, 'a', applyScalar)).toBe('b')
    ;[state] = optimistic.step(state, { id: 5, type: 'rejected' })
    expect(shown(state, 'a', applyScalar)).toBe('a')
  })

  test('a rejection leaves later changes applied over the rest', () => {
    let [state] = optimistic.init({ last: 0 })
    ;[state] = optimistic.step(state, { op: { items: ['a'], type: 'add' }, type: 'change' })
    ;[state] = optimistic.step(state, { op: { items: ['b'], type: 'add' }, type: 'change' })
    ;[state] = optimistic.step(state, { id: 1, type: 'rejected' })
    expect(shown(state, [], applySet)).toEqual(['b'])
  })

  test('two changes to equal values settle apart', () => {
    let [state] = optimistic.init({ last: 0 })
    ;[state] = optimistic.step(state, { op: { set: 'b' }, type: 'change' })
    ;[state] = optimistic.step(state, { op: { set: 'b' }, type: 'change' })
    ;[state] = optimistic.step(state, { id: 2, type: 'confirmed' })
    expect(optimistic.unsettled(state)).toEqual([{ id: 1, op: { set: 'b' } }])
  })

  test('includes confirms every change through an id', () => {
    let [state] = optimistic.init({ last: 0 })
    for (const letter of ['a', 'b', 'c']) {
      ;[state] = optimistic.step(state, { op: { set: letter }, type: 'change' })
    }
    ;[state] = optimistic.step(state, { id: 2, type: 'includes' })
    expect(optimistic.unsettled(state)).toEqual([{ id: 3, op: { set: 'c' } }])
  })

  test('settling in any order shows the app value with what is unsettled applied (C7)', () => {
    for (let seed = 1; seed <= 50; seed += 1) {
      settleInRandomOrder(seed, 'a', applyScalar, (draw) => ({ set: pick(draw, ITEMS) }), 8)
      settleInRandomOrder(
        seed,
        /** @type {readonly (string | number)[]} */ (['a']),
        applySet,
        (draw) => ({
          items: ITEMS.filter(() => draw() < 0.4),
          type: pick(draw, /** @type {const} */ (['add', 'remove', 'replace'])),
        }),
        8,
      )
      settleInRandomOrder(
        seed,
        /** @type {readonly (string | number)[]} */ (ITEMS),
        applyOrder,
        (draw) => ({
          after: draw() < 0.5,
          item: pick(draw, ITEMS),
          target: pick(draw, ITEMS),
          type: /** @type {const} */ ('reorder'),
        }),
        8,
      )
      settleInRandomOrder(
        seed,
        'hello world',
        applyText,
        (draw, value) => {
          const from = below(draw, value.length + 1)
          const to = from + below(draw, value.length - from + 1)
          return [{ from, insert: pick(draw, ['', 'x', 'yz']), to }]
        },
        8,
      )
    }
  })
})

describe('apply kinds', () => {
  test('applySet adds, removes and replaces without repeats', () => {
    expect(applySet(['a', 'b'], { items: ['b', 'c', 'c'], type: 'add' })).toEqual(['a', 'b', 'c'])
    expect(applySet(['a', 'b', 'c'], { items: ['b'], type: 'remove' })).toEqual(['a', 'c'])
    expect(applySet(['a'], { items: ['c', 'c', 'd'], type: 'replace' })).toEqual(['c', 'd'])
  })

  test('applyOrder puts an item before or after another', () => {
    expect(applyOrder(['a', 'b', 'c', 'd'], { after: true, item: 'a', target: 'c', type: 'reorder' })).toEqual([
      'b',
      'c',
      'a',
      'd',
    ])
    expect(applyOrder(['a', 'b', 'c', 'd'], { after: false, item: 'd', target: 'a', type: 'reorder' })).toEqual([
      'd',
      'a',
      'b',
      'c',
    ])
    expect(applyOrder(['a', 'b'], { after: false, item: 'x', target: 'a', type: 'reorder' })).toEqual(['a', 'b'])
  })

  test('applyText replaces ranges against the text before', () => {
    expect(
      applyText('hello world', [
        { from: 0, insert: 'J', to: 1 },
        { from: 6, insert: 'there', to: 11 },
      ]),
    ).toBe('Jello there')
  })
})

describe('optimistic is pure (C2)', () => {
  test('step and readers', () => {
    checkPure(
      optimistic,
      () => optimistic.init({ last: 0 }),
      (draw, state) => {
        const id = 1 + below(draw, state.last + 1)
        return pick(draw, [
          { op: { set: pick(draw, ITEMS) }, type: 'change' },
          { id, type: 'confirmed' },
          { id, type: 'rejected' },
          { id, type: 'includes' },
        ])
      },
      (state) => ({ one: optimistic.isUnsettled(state, 1), unsettled: optimistic.unsettled(state) }),
      { inputs: 40, runs: 50 },
    )
  })
})
