import { describe, expect, test } from 'bun:test'

import { applyIntervals } from '../src/apply-intervals.js'
import { arrayCompare } from '../src/array-compare.js'
import { groupsCompare } from '../src/groups-compare.js'
import { optimistic } from '../src/optimistic.js'
import { rangeSelection } from '../src/range-selection.js'
import { drive } from './test-driver.js'
import { checkPure } from './test-purity.js'
import { below, pick, random } from './test-random.js'

/** @import { ChangeEffect, OptimisticState } from '../src/optimistic.js' */
/** @import { CompareQuestion, Interval, IntervalOp, Placement, RangeSelectionEffect, RangeSelectionInput, RangeSelectionState } from '../src/range-selection.js' */

const ITEMS = ['a', 'b', 'c', 'd', 'e', 'f']
const GROUPS = [['a', 'b'], ['c'], ['d', 'e', 'f']]

/**
 * A local Compare, as a widget is wired with: where `a` is relative to `b`, or `null` if it can't tell
 * @typedef {(a: string | number, b: string | number) => number | null} Compare
 */

/** @type {Compare} */
const inArray = (a, b) => arrayCompare(ITEMS, a, b)
/** @type {Compare} */
const inGroups = (a, b) => groupsCompare(GROUPS, a, b)
/**
 * Items that are their own positions, for a collection too large to hold: the app's own Compare
 * @type {Compare}
 */
const byNumber = (a, b) => (typeof a === 'number' && typeof b === 'number' ? Math.sign(a - b) : null)

/**
 * @param {readonly Interval[]} intervals - The selection at first
 * @param {readonly (string | number)[]} drawn - The items drawn
 * @returns {ReturnType<typeof drive<RangeSelectionState, RangeSelectionInput, RangeSelectionEffect>>} The run
 */
function run(intervals, drawn) {
  const it = drive(rangeSelection, rangeSelection.init({ intervals }))
  it.send({ items: drawn, type: 'drawn' })
  return it
}

/**
 * @param {RangeSelectionEffect | undefined} effect - An effect
 * @returns {CompareQuestion} It, as a question
 */
function asQuestion(effect) {
  if (effect === undefined || !('question' in effect)) {
    throw new Error('no question out')
  }
  return effect
}

/**
 * The answer a local Compare gives to a question: all of it, or a failure if it can't place an item
 * @param {CompareQuestion} question - The question
 * @param {Compare} compare - The Compare
 * @returns {RangeSelectionInput} The answer
 */
function answerOf(question, compare) {
  /** @type {readonly Placement[]} */
  const value = question.items.map((item) => ({
    item,
    orders: question.others.map((other) => compare(item, other) ?? 2),
    others: question.others,
  }))
  if (value.some((one) => one.orders.includes(2))) {
    return { error: 'not in the collection', failed: question.id }
  }
  return { answer: question.id, more: false, value }
}

/**
 * Sends an input and answers every question as it is asked, as a widget wired to a local Compare does inside its own
 * step
 * @param {ReturnType<typeof run>} it - The run
 * @param {Compare} compare - The Compare
 * @param {RangeSelectionInput} input - An input
 * @returns {readonly IntervalOp[]} The changes made
 */
function sendNow(it, compare, input) {
  /** @type {IntervalOp[]} */
  const changes = []
  /** @param {readonly RangeSelectionEffect[]} made - Effects */
  const take = (made) => {
    for (const effect of made) {
      if ('op' in effect) {
        changes.push(effect.op)
      }
    }
  }
  take(it.send(input))
  let [question] = it.questions()
  while (question !== undefined) {
    take(it.send(answerOf(asQuestion(question), compare)))
    ;[question] = it.questions()
  }
  return changes
}

/**
 * @param {RangeSelectionState} state - The state
 * @param {readonly (string | number)[]} items - Items
 * @returns {readonly (string | number)[]} Those selected
 */
function selectedOf(state, items) {
  return items.filter((item) => rangeSelection.isSelected(state, item) === true)
}

describe('rangeSelection over arrayCompare', () => {
  test('toggles single items, and extends from an anchor', () => {
    const it = run([], ITEMS)
    sendNow(it, inArray, { item: 'b', type: 'toggle' })
    expect(selectedOf(it.state(), ITEMS)).toEqual(['b'])
    expect(sendNow(it, inArray, { anchor: 'b', item: 'd', type: 'extend', except: [] })).toEqual([
      { from: 'b', to: 'd', type: 'add' },
    ])
    expect(selectedOf(it.state(), ITEMS)).toEqual(['b', 'c', 'd'])
  })

  test('extending again from the same anchor replaces the interval it added, keeping what was selected before', () => {
    const it = run([], ITEMS)
    sendNow(it, inArray, { item: 'f', type: 'toggle' })
    sendNow(it, inArray, { anchor: 'c', item: 'e', type: 'extend', except: [] })
    expect(selectedOf(it.state(), ITEMS)).toEqual(['c', 'd', 'e', 'f'])
    sendNow(it, inArray, { anchor: 'c', item: 'a', type: 'extend', except: [] })
    expect(selectedOf(it.state(), ITEMS)).toEqual(['a', 'b', 'c', 'f'])
    sendNow(it, inArray, { item: 'e', type: 'toggle' })
    sendNow(it, inArray, { anchor: 'c', item: 'd', type: 'extend', except: [] })
    expect(selectedOf(it.state(), ITEMS)).toEqual(['a', 'b', 'c', 'd', 'e', 'f'])
  })

  test('toggling inside an interval unselects that item alone', () => {
    const it = run([], ITEMS)
    sendNow(it, inArray, { anchor: 'a', item: 'f', type: 'extend', except: [] })
    sendNow(it, inArray, { item: 'c', type: 'toggle' })
    expect(selectedOf(it.state(), ITEMS)).toEqual(['a', 'b', 'd', 'e', 'f'])
    sendNow(it, inArray, { item: 'c', type: 'toggle' })
    expect(selectedOf(it.state(), ITEMS)).toEqual(ITEMS)
    expect(rangeSelection.intervals(it.state())).toEqual([
      { from: 'a', selected: true, to: 'f' },
      { from: 'c', selected: true, to: 'c' },
    ])
  })

  test('all and none', () => {
    const it = run([], ITEMS)
    expect(sendNow(it, inArray, { except: [], type: 'all' })).toEqual([
      { intervals: [{ from: null, selected: true, to: null }], type: 'replace' },
    ])
    expect(selectedOf(it.state(), ITEMS)).toEqual(ITEMS)
    expect(sendNow(it, inArray, { except: [], type: 'all' })).toEqual([])
    sendNow(it, inArray, { type: 'none' })
    expect(selectedOf(it.state(), ITEMS)).toEqual([])
  })
  test('choosing selects an item alone, or unselects it if it is selected; only selects it alone, whatever it was', () => {
    const it = run([], ITEMS)
    sendNow(it, inArray, { anchor: 'a', item: 'c', type: 'extend', except: [] })
    expect(sendNow(it, inArray, { item: 'e', type: 'choose' })).toEqual([
      { intervals: [{ from: 'e', selected: true, to: 'e' }], type: 'replace' },
    ])
    expect(selectedOf(it.state(), ITEMS)).toEqual(['e'])
    sendNow(it, inArray, { item: 'e', type: 'choose' })
    expect(selectedOf(it.state(), ITEMS)).toEqual([])
    sendNow(it, inArray, { item: 'b', type: 'toggle' })
    sendNow(it, inArray, { item: 'd', type: 'only' })
    expect(selectedOf(it.state(), ITEMS)).toEqual(['d'])
    expect(sendNow(it, inArray, { item: 'd', type: 'only' })).toEqual([])
  })

  test('a range and all pass over the items they are told to, leaving those already selected selected', () => {
    const it = run([], ITEMS)
    sendNow(it, inArray, { item: 'd', type: 'toggle' })
    sendNow(it, inArray, { anchor: 'b', except: ['c', 'd'], item: 'e', type: 'extend' })
    expect(selectedOf(it.state(), ITEMS)).toEqual(['b', 'd', 'e'])
    sendNow(it, inArray, { anchor: 'b', except: ['c', 'd'], item: 'f', type: 'extend' })
    expect(selectedOf(it.state(), ITEMS)).toEqual(['b', 'd', 'e', 'f'])
    sendNow(it, inArray, { type: 'none' })
    sendNow(it, inArray, { except: ['a', 'e'], type: 'all' })
    expect(selectedOf(it.state(), ITEMS)).toEqual(['b', 'c', 'd', 'f'])
  })
})

describe('rangeSelection over groupsCompare', () => {
  test('extends across groups, in the groups order', () => {
    const it = run([], ITEMS)
    sendNow(it, inGroups, { anchor: 'e', item: 'b', type: 'extend', except: [] })
    expect(selectedOf(it.state(), ITEMS)).toEqual(['b', 'c', 'd', 'e'])
    expect(rangeSelection.intervals(it.state())).toEqual([{ from: 'b', selected: true, to: 'e' }])
    sendNow(it, inGroups, { item: 'c', type: 'toggle' })
    expect(selectedOf(it.state(), ITEMS)).toEqual(['b', 'd', 'e'])
  })
})

describe('rangeSelection costs nothing per item', () => {
  test('all of a billion is one interval, and a toggle in it is one more', () => {
    const drawn = [1, 2, 3, 500_000_000, 999_999_999, 1_000_000_000]
    const it = run([], drawn)
    sendNow(it, byNumber, { except: [], type: 'all' })
    sendNow(it, byNumber, { item: 500_000_000, type: 'toggle' })
    expect(rangeSelection.intervals(it.state())).toHaveLength(2)
    expect(selectedOf(it.state(), drawn)).toEqual([1, 2, 3, 999_999_999, 1_000_000_000])
    sendNow(it, byNumber, { type: 'none' })
    sendNow(it, byNumber, { anchor: 2, item: 999_999_999, type: 'extend', except: [] })
    expect(rangeSelection.intervals(it.state())).toEqual([{ from: 2, selected: true, to: 999_999_999 }])
    expect(selectedOf(it.state(), drawn)).toEqual([2, 3, 500_000_000, 999_999_999])
  })
})

describe('rangeSelection when Compare answers late', () => {
  test('a move waits for its comparisons, and the moves after it queue behind it', () => {
    const it = run([{ from: 'b', selected: true, to: 'e' }], ['a', 'c'])
    const [asked] = it.questions()
    expect(rangeSelection.isSelected(it.state(), 'c')).toBe(null)
    expect(rangeSelection.isSelected(it.state(), 'b')).toBe(true)
    expect(rangeSelection.comparing(it.state())).toBe(true)
    expect(it.send({ item: 'd', type: 'toggle' })).toEqual([
      { cancel: asQuestion(asked).id },
      expect.objectContaining({ items: ['a', 'c', 'd'], question: 'compare' }),
    ])
    expect(it.send({ item: 'f', type: 'toggle' })).toEqual([])
    expect(it.send(answerOf(asQuestion(it.questions()[0]), inArray))).toEqual([
      { op: { from: 'd', to: 'd', type: 'remove' }, type: 'change' },
      expect.objectContaining({ items: ['f'], question: 'compare' }),
    ])
    expect(it.send(answerOf(asQuestion(it.questions()[0]), inArray))).toEqual([
      { op: { from: 'f', to: 'f', type: 'add' }, type: 'change' },
    ])
    expect(selectedOf(it.state(), ITEMS)).toEqual(['b', 'c', 'e', 'f'])
    expect(it.questions()).toEqual([])
  })

  test('only the latest question is answered: a new need cancels the question out and asks again', () => {
    const it = run([{ from: 'b', selected: true, to: 'e' }], ['c'])
    const first = asQuestion(it.questions()[0])
    expect(it.send({ items: ['c', 'f'], type: 'drawn' })).toEqual([
      { cancel: first.id },
      expect.objectContaining({ items: ['c', 'f'], question: 'compare' }),
    ])
    it.send(answerOf(first, inArray))
    expect(rangeSelection.isSelected(it.state(), 'c')).toBe(null)
    it.send(answerOf(asQuestion(it.questions()[0]), inArray))
    expect(selectedOf(it.state(), ITEMS)).toEqual(['b', 'c', 'e'])
  })

  test('a question that still asks everything needed is kept', () => {
    const it = run([{ from: 'b', selected: true, to: 'e' }], ['c', 'f'])
    expect(it.send({ items: ['c'], type: 'drawn' })).toEqual([])
    expect(it.questions()).toHaveLength(1)
  })

  test('each part of an answer shows as it comes', () => {
    const it = run([{ from: 'b', selected: true, to: 'e' }], ['a', 'c'])
    const { id } = asQuestion(it.questions()[0])
    it.send({ answer: id, more: true, value: [{ item: 'c', orders: [1], others: ['b'] }] })
    expect(rangeSelection.isSelected(it.state(), 'c')).toBe(null)
    it.send({ answer: id, more: true, value: [{ item: 'c', orders: [-1], others: ['e'] }] })
    expect(rangeSelection.isSelected(it.state(), 'c')).toBe(true)
    expect(rangeSelection.comparing(it.state())).toBe(true)
    it.send({ answer: id, more: false, value: [{ item: 'a', orders: [-1, -1], others: ['b', 'e'] }] })
    expect(rangeSelection.isSelected(it.state(), 'a')).toBe(false)
    expect(rangeSelection.comparing(it.state())).toBe(false)
  })

  test('a failure is kept, drops the waiting moves, and the next input asks again', () => {
    const it = run([{ from: 'b', selected: true, to: 'e' }], ITEMS)
    it.send({ item: 'c', type: 'toggle' })
    it.send({ item: 'a', type: 'toggle' })
    const question = asQuestion(it.questions()[0])
    expect(it.send({ error: 'offline', failed: question.id })).toEqual([])
    expect(rangeSelection.failed(it.state())).toBe('offline')
    expect(rangeSelection.intervals(it.state())).toEqual([{ from: 'b', selected: true, to: 'e' }])
    expect(it.questions()).toEqual([])
    sendNow(it, inArray, { item: 'c', type: 'toggle' })
    expect(rangeSelection.failed(it.state())).toBe(null)
    expect(selectedOf(it.state(), ITEMS)).toEqual(['b', 'd', 'e'])
  })

  test('an answer that ends leaving items unplaced leaves them unknown until the next input', () => {
    const it = run([{ from: 'b', selected: true, to: 'e' }], ['c'])
    it.send({ item: 'f', type: 'toggle' })
    const { id } = asQuestion(it.questions()[0])
    expect(it.send({ answer: id, more: false, value: [{ item: 'c', orders: [1], others: ['b'] }] })).toEqual([])
    expect(it.questions()).toEqual([])
    expect(rangeSelection.isSelected(it.state(), 'c')).toBe(null)
    expect(rangeSelection.isSelected(it.state(), 'f')).toBe(null)
    sendNow(it, inArray, { items: ['c', 'f'], type: 'drawn' })
    expect(selectedOf(it.state(), ['c', 'f'])).toEqual(['c'])
  })

  test('stop gives up the question and the waiting moves', () => {
    const it = run([{ from: 'b', selected: true, to: 'e' }], [])
    it.send({ item: 'c', type: 'toggle' })
    const question = asQuestion(it.questions()[0])
    expect(it.send({ type: 'stop' })).toEqual([{ cancel: question.id }])
    it.send(answerOf(question, inArray))
    expect(rangeSelection.intervals(it.state())).toEqual([{ from: 'b', selected: true, to: 'e' }])
  })

  test('after a reorder, comparisons are asked again', () => {
    let items = ['a', 'b', 'c', 'd']
    /** @type {Compare} */
    const current = (a, b) => arrayCompare(items, a, b)
    const it = run([], items)
    sendNow(it, current, { anchor: 'a', item: 'c', type: 'extend', except: [] })
    expect(selectedOf(it.state(), items)).toEqual(['a', 'b', 'c'])
    items = ['a', 'd', 'b', 'c']
    sendNow(it, current, { type: 'reordered' })
    expect(selectedOf(it.state(), items)).toEqual(['a', 'd', 'b', 'c'])
  })
})

describe('rangeSelection when items are removed', () => {
  test('a removed start moves to the next item kept, and a removed end to the previous', () => {
    const it = run([{ from: 'b', selected: true, to: 'e' }], ['c', 'd'])
    const removals = [
      { item: 'b', next: 'c', previous: 'a' },
      { item: 'e', next: 'f', previous: 'd' },
    ]
    sendNow(it, inArray, { removals, type: 'removed' })
    expect(rangeSelection.intervals(it.state())).toEqual([{ from: 'c', selected: true, to: 'd' }])
  })

  test('neighbors removed together are passed over, whatever order the removals come in', () => {
    const it = run([{ from: 'b', selected: true, to: 'f' }], [])
    const removals = [
      { item: 'c', next: 'd', previous: 'b' },
      { item: 'b', next: 'c', previous: 'a' },
    ]
    it.send({ removals, type: 'removed' })
    expect(rangeSelection.intervals(it.state())).toEqual([{ from: 'd', selected: true, to: 'f' }])
  })

  test('an interval whose items are all removed goes, and so does a toggled item', () => {
    const it = run(
      [
        { from: 'b', selected: true, to: 'c' },
        { from: 'e', selected: true, to: 'e' },
        { from: 'a', selected: true, to: null },
      ],
      [],
    )
    const removals = [
      { item: 'b', next: 'c', previous: 'a' },
      { item: 'c', next: 'd', previous: 'b' },
      { item: 'e', next: 'f', previous: 'd' },
    ]
    it.send({ removals, type: 'removed' })
    expect(rangeSelection.intervals(it.state())).toEqual([{ from: 'a', selected: true, to: null }])
    it.send({ removals: [{ item: 'a', next: null, previous: null }], type: 'removed' })
    expect(rangeSelection.intervals(it.state())).toEqual([])
  })

  test('a waiting move that names a removed item is dropped', () => {
    const it = run([{ from: 'b', selected: true, to: 'e' }], [])
    it.send({ item: 'c', type: 'toggle' })
    it.send({ removals: [{ item: 'c', next: 'd', previous: 'b' }], type: 'removed' })
    expect(it.questions()).toEqual([])
    expect(rangeSelection.comparing(it.state())).toBe(false)
  })
})

describe('applyIntervals', () => {
  test('adds and removes over what is there, dropping intervals that select nothing of their own', () => {
    /** @type {readonly IntervalOp[]} */
    const ops = [
      { from: 'c', to: 'c', type: 'remove' },
      { from: 'c', to: 'c', type: 'add' },
      { from: 'a', to: 'd', type: 'add' },
      { from: 'c', to: 'c', type: 'remove' },
    ]
    /** @type {readonly Interval[]} */
    const none = []
    const value = ops.reduce((before, op) => applyIntervals(before, op), none)
    expect(value).toEqual([
      { from: 'a', selected: true, to: 'd' },
      { from: 'c', selected: false, to: 'c' },
    ])
    const added = applyIntervals(value, { from: 'c', to: 'c', type: 'add' })
    expect(added).toEqual([
      { from: 'a', selected: true, to: 'd' },
      { from: 'c', selected: true, to: 'c' },
    ])
    const all = applyIntervals(added, { from: null, to: null, type: 'add' })
    expect(all).toEqual([{ from: null, selected: true, to: null }])
    expect(applyIntervals(all, { intervals: [], type: 'replace' })).toEqual([])
  })
})

/**
 * A random input for a run over ITEMS
 * @param {() => number} draw - Random numbers
 * @param {RangeSelectionState} state - The state
 * @returns {RangeSelectionInput} The input
 */
function randomInput(draw, state) {
  const asked = state.asked === 0 ? 1 + below(draw, 3) : state.asked
  const item = state.askedItems[0] ?? pick(draw, ITEMS)
  const others = state.askedOthers.length > 0 ? state.askedOthers : [pick(draw, ITEMS)]
  const placement = { item, orders: others.map((other) => inArray(item, other) ?? 0), others }
  const inputs = /** @type {const} */ ([
    { item: pick(draw, ITEMS), type: 'toggle' },
    { anchor: pick(draw, ITEMS), item: pick(draw, ITEMS), type: 'extend', except: [] },
    { except: [], type: 'all' },
    { type: 'none' },
    { type: 'stop' },
    { items: ITEMS.filter(() => draw() < 0.5), type: 'drawn' },
    { removals: [{ item: pick(draw, ITEMS), next: null, previous: null }], type: 'removed' },
    { type: 'reordered' },
    { answer: asked, more: draw() < 0.3, value: [placement] },
    { error: 'offline', failed: asked },
    { ended: asked },
  ])
  return pick(draw, inputs)
}

/**
 * What a set of items does under the same moves: a toggle flips one item, an extend selects the items between its
 * anchor and item over what was selected before extending from that anchor began
 * @typedef {Readonly<{ selected: ReadonlySet<string>, base: ReadonlySet<string>, extending: string | null }>} Model
 */

/**
 * @param {Model} model - The set before
 * @param {Readonly<{ type: 'toggle', item: string }> | Readonly<{ type: 'extend', anchor: string, item: string }>} move - A move
 * @returns {Model} The set after
 */
function modelMove(model, move) {
  if (move.type === 'toggle') {
    const selected = ITEMS.filter((one) => (one === move.item ? !model.selected.has(one) : model.selected.has(one)))
    return { base: model.base, extending: null, selected: new Set(selected) }
  }
  const base = model.extending === move.anchor ? model.base : model.selected
  const ends = [ITEMS.indexOf(move.anchor), ITEMS.indexOf(move.item)]
  const between = ITEMS.slice(Math.min(...ends), Math.max(...ends) + 1)
  return { base, extending: move.anchor, selected: new Set([...base, ...between]) }
}

describe('rangeSelection against a set of items', () => {
  test('with answers at once, it selects what the moves select, and each change is the move', () => {
    for (const seed of Array.from({ length: 30 }, (_, at) => at + 1)) {
      const draw = random(seed)
      const it = run([], ITEMS)
      /** @type {Model} */
      let model = { base: new Set(), extending: null, selected: new Set() }
      for (let made = 0; made < 40; made += 1) {
        const before = rangeSelection.intervals(it.state())
        const move =
          draw() < 0.5
            ? /** @type {const} */ ({ anchor: pick(draw, ITEMS), except: [], item: pick(draw, ITEMS), type: 'extend' })
            : /** @type {const} */ ({ item: pick(draw, ITEMS), type: 'toggle' })
        model = modelMove(model, move)
        const changes = sendNow(it, inArray, move)
        const selected = model.selected
        expect(selectedOf(it.state(), ITEMS)).toEqual(ITEMS.filter((one) => selected.has(one)))
        expect(changes.reduce((value, op) => applyIntervals(value, op), before)).toEqual(
          rangeSelection.intervals(it.state()),
        )
      }
    }
  })
})

describe('rangeSelection as an optimistic value', () => {
  test('changes settle in any order, and what shows is the app value with the rest applied', () => {
    const it = run([], ITEMS)
    /** @type {OptimisticState<IntervalOp>} */
    let pending = optimistic.init({ last: 0 })[0]
    /** @type {readonly Interval[]} */
    let app = []
    /** @type {ChangeEffect<IntervalOp>[]} */
    const sent = []
    /** @param {RangeSelectionInput} input - A move */
    const move = (input) => {
      for (const op of sendNow(it, inArray, input)) {
        const [next, out] = optimistic.step(pending, { op, type: 'change' })
        pending = next
        sent.push(...out)
      }
    }
    const show = () => {
      const shown = optimistic.unsettled(pending).reduce((value, change) => applyIntervals(value, change.op), app)
      sendNow(it, inArray, { intervals: shown, type: 'value' })
    }
    move({ anchor: 'a', item: 'c', type: 'extend', except: [] })
    move({ item: 'e', type: 'toggle' })
    move({ item: 'b', type: 'toggle' })
    expect(selectedOf(it.state(), ITEMS)).toEqual(['a', 'c', 'e'])
    const [extend, toggleE, toggleB] = sent
    if (extend === undefined || toggleE === undefined || toggleB === undefined) {
      throw new Error('three changes were sent')
    }
    ;[pending] = optimistic.step(pending, { id: toggleE.id, type: 'rejected' })
    show()
    expect(selectedOf(it.state(), ITEMS)).toEqual(['a', 'c'])
    app = applyIntervals(app, extend.op)
    ;[pending] = optimistic.step(pending, { id: extend.id, type: 'confirmed' })
    show()
    expect(selectedOf(it.state(), ITEMS)).toEqual(['a', 'c'])
    ;[pending] = optimistic.step(pending, { id: toggleB.id, type: 'rejected' })
    show()
    expect(selectedOf(it.state(), ITEMS)).toEqual(['a', 'b', 'c'])
  })
})

describe('rangeSelection is pure (C2)', () => {
  test('step and readers', () => {
    checkPure(
      rangeSelection,
      () => rangeSelection.init({ intervals: [{ from: 'b', selected: true, to: 'e' }] }),
      randomInput,
      (state) => ({
        comparing: rangeSelection.comparing(state),
        failed: rangeSelection.failed(state),
        intervals: rangeSelection.intervals(state),
        tested: ITEMS.map((item) => rangeSelection.isSelected(state, item)),
      }),
      { inputs: 40, runs: 50 },
    )
  })
})
