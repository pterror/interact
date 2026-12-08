import { describe, expect, test } from 'bun:test'

import { applySet } from '../src/apply-set.js'
import { optimistic } from '../src/optimistic.js'
import { selection } from '../src/selection.js'
import { drive } from './test-driver.js'
import { checkPure } from './test-purity.js'
import { pick, random } from './test-random.js'

/** @import { OptimisticState } from '../src/optimistic.js' */
/** @import { ItemId, SelectionEffect, SelectionInput, SelectionState, SetOp } from '../src/selection.js' */

const ITEMS = ['a', 'b', 'c', 'd']

/**
 * @param {boolean} multiple - Whether any number can be selected
 * @param {readonly ItemId[]} selected - Selected at first
 * @returns {ReturnType<typeof drive<SelectionState, SelectionInput, SelectionEffect>>} The run
 */
function run(multiple, selected) {
  return drive(selection, selection.init({ multiple, selected }))
}

/**
 * @param {() => number} draw - Random numbers
 * @returns {SelectionInput} A random input
 */
function randomInput(draw) {
  const inputs = /** @type {const} */ ([
    { item: pick(draw, ITEMS), type: 'toggle' },
    { items: ITEMS.filter(() => draw() < 0.4), type: 'replace' },
    { type: 'clear' },
    { items: ITEMS.filter(() => draw() < 0.4), type: 'value' },
    { removals: [{ item: pick(draw, ITEMS), next: null, previous: null }], type: 'removed' },
  ])
  return pick(draw, inputs)
}

describe('selection, one at most', () => {
  test('toggling selects an item in place of the one selected, and unselects it again', () => {
    const it = run(false, [])
    expect(it.send({ item: 'b', type: 'toggle' })).toEqual([{ op: { items: ['b'], type: 'replace' }, type: 'change' }])
    expect(selection.isSelected(it.state(), 'b')).toBe(true)
    it.send({ item: 'c', type: 'toggle' })
    expect(selection.selected(it.state())).toEqual(['c'])
    expect(it.send({ item: 'c', type: 'toggle' })).toEqual([{ op: { items: ['c'], type: 'remove' }, type: 'change' }])
    expect(selection.selected(it.state())).toEqual([])
  })

  test('replacing keeps the first item; choosing what is selected changes nothing', () => {
    const it = run(false, ['a'])
    expect(it.send({ items: ['c', 'd'], type: 'replace' })).toEqual([
      { op: { items: ['c'], type: 'replace' }, type: 'change' },
    ])
    expect(selection.selected(it.state())).toEqual(['c'])
    expect(it.send({ items: ['c'], type: 'replace' })).toEqual([])
  })
})

describe('selection, any number', () => {
  test('toggling adds and removes one item, keeping the rest', () => {
    const it = run(true, ['a'])
    expect(it.send({ item: 'c', type: 'toggle' })).toEqual([{ op: { items: ['c'], type: 'add' }, type: 'change' }])
    expect(selection.selected(it.state())).toEqual(['a', 'c'])
    expect(it.send({ item: 'a', type: 'toggle' })).toEqual([{ op: { items: ['a'], type: 'remove' }, type: 'change' }])
    expect(selection.selected(it.state())).toEqual(['c'])
  })

  test('replacing makes the selection exactly the items; the same set again changes nothing', () => {
    const it = run(true, ['a'])
    it.send({ items: ['b', 'd', 'b'], type: 'replace' })
    expect(selection.selected(it.state())).toEqual(['b', 'd'])
    expect(it.send({ items: ['d', 'b'], type: 'replace' })).toEqual([])
    expect(it.send({ type: 'clear' })).toEqual([{ op: { items: [], type: 'replace' }, type: 'change' }])
    expect(selection.selected(it.state())).toEqual([])
    expect(it.send({ type: 'clear' })).toEqual([])
  })

  test('a removed item leaves the selection, with no change made', () => {
    const it = run(true, ['a', 'b', 'c'])
    const removals = [
      { item: 'b', next: 'c', previous: 'a' },
      { item: 'c', next: 'd', previous: 'b' },
    ]
    expect(it.send({ removals, type: 'removed' })).toEqual([])
    expect(selection.selected(it.state())).toEqual(['a'])
  })

  test('each change is the move: applying it to the selection before gives the selection after', () => {
    for (const seed of [1, 2, 3, 4, 5, 6, 7, 8]) {
      const draw = random(seed)
      const it = run(draw() < 0.5, [])
      for (let made = 0; made < 60; made += 1) {
        const before = selection.selected(it.state())
        for (const effect of it.send(randomInput(draw))) {
          expect(new Set(applySet(before, effect.op))).toEqual(new Set(selection.selected(it.state())))
        }
      }
    }
  })
})

describe('selection over identities a record keyed by them could confuse', () => {
  const pool = [3, '3', 0, -0, Number.NaN, 'NaN', 'toString', '__proto__', 'constructor', 'a']
  test('tells what is selected as the array does, with no item in it twice', () => {
    for (const seed of [11, 12, 13, 14, 15, 16]) {
      const draw = random(seed)
      const it = run(
        draw() < 0.7,
        pool.filter(() => draw() < 0.4),
      )
      for (let made = 0; made < 80; made += 1) {
        const before = selection.selected(it.state())
        /** @type {readonly SelectionInput[]} */
        const inputs = [
          { item: pick(draw, pool), type: 'toggle' },
          { items: pool.filter(() => draw() < 0.4), type: 'replace' },
          { items: pool.filter(() => draw() < 0.4), type: 'value' },
          { removals: [{ item: pick(draw, pool), next: null, previous: null }], type: 'removed' },
        ]
        for (const effect of it.send(pick(draw, inputs))) {
          // applySet drops NaN, which is never `indexOf` its own rank; toggling it in keeps it
          if (![...before, ...effect.op.items].some((item) => Number.isNaN(item))) {
            expect(applySet(before, effect.op)).toEqual(selection.selected(it.state()))
          }
        }
        const after = selection.selected(it.state())
        expect(after.every((item, at) => after.indexOf(item) === at || Number.isNaN(item))).toBe(true)
        for (const item of pool) {
          expect(selection.isSelected(it.state(), item)).toBe(after.includes(item))
        }
      }
    }
  })
})

describe('selection as an optimistic value', () => {
  test('a widget hands each change to the optimistic value, and tells the selection what shows', () => {
    /** @type {readonly ItemId[]} */
    let app = ['a']
    const it = run(true, app)
    /** @type {OptimisticState<SetOp>} */
    let pending = optimistic.init({ last: 0 })[0]
    /** @type {number[]} */
    const sent = []
    /**
     * The widget's wiring: a move's change goes to the optimistic value, whose change goes to the app
     * @param {SelectionInput} input - A move
     */
    const move = (input) => {
      for (const effect of it.send(input)) {
        const [next, out] = optimistic.step(pending, effect)
        pending = next
        sent.push(...out.map((one) => one.id))
      }
    }
    /**
     * The widget's wiring: a settlement goes to the optimistic value, and what shows after to the selection
     * @param {import('../src/optimistic.js').OptimisticInput<SetOp>} input - A settlement
     */
    const settle = (input) => {
      ;[pending] = optimistic.step(pending, input)
      const shown = optimistic.unsettled(pending).reduce((value, change) => applySet(value, change.op), app)
      it.send({ items: shown, type: 'value' })
    }
    move({ item: 'b', type: 'toggle' })
    move({ item: 'a', type: 'toggle' })
    expect(selection.selected(it.state())).toEqual(['b'])
    const [first, second] = sent
    if (first === undefined || second === undefined) {
      throw new Error('two changes were sent')
    }
    settle({ id: first, type: 'rejected' })
    expect(selection.selected(it.state())).toEqual([])
    app = []
    settle({ id: second, type: 'confirmed' })
    expect(selection.selected(it.state())).toEqual([])
    expect(optimistic.unsettled(pending)).toEqual([])
  })
})

describe('selection is pure (C2)', () => {
  for (const multiple of [false, true]) {
    test(`step and readers, ${multiple ? 'any number' : 'one at most'}`, () => {
      checkPure(
        selection,
        () => selection.init({ multiple, selected: ['a'] }),
        (draw) => randomInput(draw),
        (state) => ({
          selected: selection.selected(state),
          tested: ITEMS.map((item) => selection.isSelected(state, item)),
        }),
        { inputs: 40, runs: 50 },
      )
    })
  }
})
