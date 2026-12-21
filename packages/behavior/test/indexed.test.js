import { describe, expect, test } from 'bun:test'

import { applyIndexedOrder } from '../src/apply-indexed-order.js'
import { applyIndexedSet } from '../src/apply-indexed-set.js'
import { applyIndexedTransfer } from '../src/apply-indexed-transfer.js'
import { applyOrder } from '../src/apply-order.js'
import { applySet } from '../src/apply-set.js'
import { applyTransfer } from '../src/apply-transfer.js'
import { arrayCompare } from '../src/array-compare.js'
import { arrayDrop } from '../src/array-drop.js'
import { arrayItemsAt } from '../src/array-items-at.js'
import { arrayLocate } from '../src/array-locate.js'
import { arrayNeighbor } from '../src/array-neighbor.js'
import { idPrefixFind } from '../src/id-prefix-find.js'
import { indexedCompare } from '../src/indexed-compare.js'
import { indexedDisabled } from '../src/indexed-disabled.js'
import { indexedDrop } from '../src/indexed-drop.js'
import { indexedItemsAt } from '../src/indexed-items-at.js'
import { indexItems, indexOptions, indexTextItems } from '../src/indexed-items.js'
import { indexedLabel } from '../src/indexed-label.js'
import { indexedLocate } from '../src/indexed-locate.js'
import { indexedNeighbor } from '../src/indexed-neighbor.js'
import { indexedPrefixFind } from '../src/indexed-prefix-find.js'
import { indexedWordFilter } from '../src/indexed-word-filter.js'
import { prefixFind } from '../src/prefix-find.js'
import { below, pick, random } from './test-random.js'

/** @import { ItemId } from '../src/view.js' */
/** @import { IndexedItems } from '../src/indexed-items.js' */
/** @import { OrderOp } from '../src/apply-order.js' */
/** @import { TransferOp } from '../src/apply-transfer.js' */

/**
 * Identities that a record keyed by them could confuse: a number and its text, `0` and `-0`, `NaN`, and the names a
 * JavaScript record inherits
 */
const POOL = [
  'a',
  'ab',
  'Ab',
  'b',
  'ba',
  'c',
  3,
  '3',
  0,
  -0,
  1.5,
  '1.5',
  Number.NaN,
  'NaN',
  'toString',
  '__proto__',
  'constructor',
  'hasOwnProperty',
  'É',
  'é',
]
const PREFIXES = ['', 'a', 'A', 'ab', 'b', '3', '1', 'n', 't', '_', 'c', 'é', 'É', 'z']
const RUNS = 3000

/**
 * @param {() => number} draw - Random numbers
 * @param {boolean} repeats - Whether an item may be in it twice
 * @returns {ItemId[]} Items
 */
function itemsOf(draw, repeats) {
  const length = below(draw, 12)
  /** @type {ItemId[]} */
  const items = []
  while (items.length < length) {
    const item = pick(draw, POOL)
    if (repeats || !items.some((one) => Object.is(one, item) || one === item)) {
      items.push(item)
    }
    if (!repeats && items.length === POOL.length - 2) {
      break
    }
  }
  return items
}

/**
 * @param {() => number} draw - Random numbers
 * @returns {ItemId | null} An item, often one not held, or none
 */
function itemOrNull(draw) {
  return below(draw, 8) === 0 ? null : pick(draw, POOL)
}

/**
 * Checks every question the indexed items answer against the array's answers
 * @param {IndexedItems} indexed - The items indexed, maybe moved since
 * @param {readonly ItemId[]} items - The same items in the same order, as an array
 * @param {() => number} draw - Random numbers
 */
function sameAnswers(indexed, items, draw) {
  for (let question = 0; question < 6; question += 1) {
    const a = pick(draw, POOL)
    const b = pick(draw, POOL)
    const from = itemOrNull(draw)
    const by = below(draw, 9) - 4
    const at = below(draw, 16) - 2
    const to = at + below(draw, 16) - 2
    const landing = { after: below(draw, 2) === 0, target: b }
    expect(indexedLocate(indexed, a)).toBe(arrayLocate(items, a))
    expect(indexedNeighbor(indexed, from, by)).toBe(arrayNeighbor(items, from, by))
    expect(indexedCompare(indexed, a, b)).toBe(arrayCompare(items, a, b))
    expect(indexedItemsAt(indexed, at, to)).toEqual(arrayItemsAt(items, at, to))
    expect(indexedDrop(indexed, a, landing)).toEqual(arrayDrop(items, a, landing))
  }
}

/**
 * @param {() => number} draw - Random numbers
 * @returns {OrderOp} A reorder, sometimes of items not held
 */
function opOf(draw) {
  return { after: below(draw, 2) === 0, item: pick(draw, POOL), target: pick(draw, POOL), type: 'reorder' }
}

describe('the indexed implementations give what the array ones give', () => {
  test('Locate, Neighbor, Compare, ItemsAt and Drop, over items indexed and moved', () => {
    const draw = random(41)
    for (let run = 0; run < RUNS; run += 1) {
      let items = itemsOf(draw, below(draw, 3) === 0)
      let indexed = indexItems(items)
      sameAnswers(indexed, items, draw)
      const moves = below(draw, 40)
      for (let move = 0; move < moves; move += 1) {
        const op = opOf(draw)
        items = [...applyOrder(items, op)]
        indexed = applyIndexedOrder(indexed, op)
        sameAnswers(indexed, items, draw)
      }
    }
  })

  test('Find over items named by their identity, as idPrefixFind finds them', () => {
    const draw = random(42)
    for (let run = 0; run < RUNS; run += 1) {
      let items = itemsOf(draw, below(draw, 3) === 0)
      let indexed = indexItems(items)
      const moves = below(draw, 40)
      for (let move = 0; move <= moves; move += 1) {
        for (let question = 0; question < 4; question += 1) {
          const prefix = pick(draw, PREFIXES)
          const from = itemOrNull(draw)
          const next = below(draw, 2) === 0
          expect(indexedPrefixFind(indexed, prefix, from, next)).toBe(idPrefixFind(items, prefix, from, next))
        }
        const op = opOf(draw)
        items = [...applyOrder(items, op)]
        indexed = applyIndexedOrder(indexed, op)
      }
    }
  })

  test('Find over items with texts of their own, as prefixFind finds them', () => {
    const draw = random(43)
    for (let run = 0; run < RUNS; run += 1) {
      const ids = itemsOf(draw, false)
      const texts = new Map(ids.map((id) => [id, pick(draw, POOL.map(String))]))
      let items = ids
      let indexed = indexTextItems(ids.map((id) => ({ id, text: texts.get(id) ?? '' })))
      const moves = below(draw, 40)
      for (let move = 0; move <= moves; move += 1) {
        const textItems = items.map((id) => ({ id, text: texts.get(id) ?? '' }))
        for (let question = 0; question < 4; question += 1) {
          const prefix = pick(draw, PREFIXES)
          const from = itemOrNull(draw)
          const next = below(draw, 2) === 0
          expect(indexedPrefixFind(indexed, prefix, from, next)).toBe(prefixFind(textItems, prefix, from, next))
        }
        const op = opOf(draw)
        items = [...applyOrder(items, op)]
        indexed = applyIndexedOrder(indexed, op)
      }
    }
  })

  test('a reorder of items with one in them twice is the array’s, each text kept with its item', () => {
    const indexed = indexTextItems([
      { id: 'a', text: 'Alpha' },
      { id: 'b', text: 'Beta' },
      { id: 'a', text: 'Again' },
      { id: 'c', text: 'Gamma' },
    ])
    const moved = applyIndexedOrder(indexed, { after: true, item: 'a', target: 'c', type: 'reorder' })
    expect(indexedItemsAt(moved, 0, 10)).toEqual(['b', 'c', 'a'])
    expect(indexedPrefixFind(moved, 'al', null, false)).toBe('a')
    expect(indexedPrefixFind(moved, 'ag', null, false)).toBeNull()
  })
})

describe('applyIndexedSet', () => {
  test('makes each change as applySet does', () => {
    const draw = random(44)
    for (let run = 0; run < RUNS; run += 1) {
      const value = itemsOf(draw, below(draw, 3) === 0)
      const op = {
        items: itemsOf(draw, below(draw, 2) === 0),
        type: pick(draw, /** @type {const} */ (['add', 'remove', 'replace'])),
      }
      expect(applyIndexedSet(value, op)).toEqual(applySet(value, op))
    }
  })
})

describe('applyIndexedOrder', () => {
  test('keeps a move beside the index, leaving the items and their record as they were', () => {
    const indexed = indexItems(['a', 'b', 'c', 'd'])
    const moved = applyIndexedOrder(indexed, { after: true, item: 'a', target: 'c', type: 'reorder' })
    expect(moved.items).toBe(indexed.items)
    expect(moved.ranks).toBe(indexed.ranks)
    expect(moved.moves).toEqual([{ from: 0, item: 'a', to: 2 }])
    expect(indexedItemsAt(moved, 0, 4)).toEqual(['b', 'c', 'a', 'd'])
  })

  test('is the value it is given when an item or the target isn’t held, or they are the same', () => {
    const indexed = indexItems(['a', 'b', 'c'])
    expect(applyIndexedOrder(indexed, { after: true, item: 'a', target: 'a', type: 'reorder' })).toBe(indexed)
    expect(applyIndexedOrder(indexed, { after: true, item: 'a', target: 'z', type: 'reorder' })).toBe(indexed)
  })

  test('indexes the order again once it keeps enough moves, with none kept', () => {
    const count = 100
    /** @type {readonly ItemId[]} */
    let items = Array.from({ length: count }, (_, at) => at)
    let indexed = indexItems(items)
    const draw = random(44)
    let most = 0
    for (let move = 0; move < 200; move += 1) {
      /** @type {OrderOp} */
      const op = { after: below(draw, 2) === 0, item: below(draw, count), target: below(draw, count), type: 'reorder' }
      items = [...applyOrder(items, op)]
      indexed = applyIndexedOrder(indexed, op)
      most = Math.max(most, indexed.moves.length)
      expect(indexedItemsAt(indexed, 0, count)).toEqual(items)
    }
    expect(most).toBeLessThan(32)
    expect(most).toBeGreaterThan(0)
  })
})

/**
 * @param {() => number} draw - Random numbers
 * @returns {TransferOp} An item leaving, or one entering next to an item (or none, or one not held), sometimes one held
 */
function transferOf(draw) {
  const item = pick(draw, POOL)
  return below(draw, 2) === 0
    ? { item, type: 'leave' }
    : {
        after: below(draw, 2) === 0,
        disabled: below(draw, 3) === 0,
        item,
        label: `Item ${String(item)}`,
        target: itemOrNull(draw),
        type: 'enter',
      }
}

describe('applyTransfer', () => {
  test('takes an item out, or puts one in next to its target, or at the end with none or one not held', () => {
    const op = /** @type {const} */ ({ disabled: false, label: 'Z', type: 'enter' })
    expect(applyTransfer(['a', 'b', 'c'], { item: 'b', type: 'leave' })).toEqual(['a', 'c'])
    expect(applyTransfer(['a', 'b'], { ...op, after: false, item: 'z', target: 'a' })).toEqual(['z', 'a', 'b'])
    expect(applyTransfer(['a', 'b'], { ...op, after: true, item: 'z', target: 'a' })).toEqual(['a', 'z', 'b'])
    expect(applyTransfer(['a', 'b'], { ...op, after: false, item: 'z', target: null })).toEqual(['a', 'b', 'z'])
    expect(applyTransfer(['a', 'b'], { ...op, after: false, item: 'z', target: 'gone' })).toEqual(['a', 'b', 'z'])
    expect(applyTransfer([], { ...op, after: true, item: 'z', target: null })).toEqual(['z'])
  })

  test('is the value it is given when the item leaving isn’t held, or the one entering is', () => {
    const items = ['a', 'b']
    expect(applyTransfer(items, { item: 'z', type: 'leave' })).toBe(items)
    expect(
      applyTransfer(items, { after: true, disabled: false, item: 'a', label: 'A', target: 'b', type: 'enter' }),
    ).toBe(items)
  })
})

describe('applyIndexedTransfer', () => {
  test('gives what applyTransfer gives, over items moved, the one entering with its label and whether disabled', () => {
    const draw = random(45)
    for (let run = 0; run < RUNS; run += 1) {
      let items = itemsOf(draw, false)
      let indexed = indexItems(items)
      const changes = below(draw, 30)
      for (let change = 0; change < changes; change += 1) {
        if (below(draw, 2) === 0) {
          const op = opOf(draw)
          items = [...applyOrder(items, op)]
          indexed = applyIndexedOrder(indexed, op)
        } else {
          const op = transferOf(draw)
          // NaN is no identity (`===` never finds it), so its label is none to look up
          const entering = op.type === 'enter' && !items.includes(op.item) && !Number.isNaN(op.item)
          items = [...applyTransfer(items, op)]
          indexed = applyIndexedTransfer(indexed, op)
          if (entering) {
            expect([indexedLabel(indexed, op.item), indexedDisabled(indexed, op.item)]).toEqual([op.label, op.disabled])
          }
        }
        sameAnswers(indexed, items, draw)
      }
    }
  })

  test('keeps the label and disabled of the item entering, and of those it passes', () => {
    const indexed = indexOptions([
      { disabled: false, id: 'a', label: 'Apple' },
      { disabled: true, id: 'b', label: 'Banana' },
    ])
    const moved = applyIndexedOrder(indexed, { after: true, item: 'a', target: 'b', type: 'reorder' })
    const entered = applyIndexedTransfer(moved, {
      after: false,
      disabled: true,
      item: 'c',
      label: 'Cherry',
      target: 'a',
      type: 'enter',
    })
    expect(indexedItemsAt(entered, 0, 3)).toEqual(['b', 'c', 'a'])
    expect(['a', 'b', 'c'].map((id) => [indexedLabel(entered, id), indexedDisabled(entered, id)])).toEqual([
      ['Apple', false],
      ['Banana', true],
      ['Cherry', true],
    ])
    const left = applyIndexedTransfer(entered, { item: 'b', type: 'leave' })
    expect(indexedItemsAt(left, 0, 3)).toEqual(['c', 'a'])
    expect([indexedLabel(left, 'c'), indexedDisabled(left, 'c'), indexedLabel(left, 'a')]).toEqual([
      'Cherry',
      true,
      'Apple',
    ])
  })
})

describe('options with labels, some disabled', () => {
  test('Neighbor counts the disabled ones as any other, as arrayNeighbor counts', () => {
    const draw = random(44)
    for (let run = 0; run < RUNS; run += 1) {
      /** @type {ItemId[]} */
      let order = itemsOf(draw, false)
      const off = order.map(() => below(draw, 3) === 0)
      let indexed = indexOptions(order.map((id, at) => ({ disabled: off[at] === true, id, label: String(id) })))
      const moves = below(draw, 20)
      for (let move = 0; move <= moves; move += 1) {
        for (let question = 0; question < 4; question += 1) {
          const from = itemOrNull(draw)
          const by = below(draw, 9) - 4
          expect(indexedNeighbor(indexed, from, by)).toBe(arrayNeighbor(order, from, by))
        }
        const op = opOf(draw)
        order = [...applyOrder(order, op)]
        indexed = applyIndexedOrder(indexed, op)
      }
    }
  })

  test('Find matches labels, not identities, and finds a disabled option as any other', () => {
    const indexed = indexOptions([
      { disabled: false, id: 'fr', label: 'French' },
      { disabled: true, id: 'ge', label: 'German' },
      { disabled: false, id: 'gr', label: 'Greek' },
      { disabled: false, id: 'en', label: 'English' },
    ])
    expect(indexedPrefixFind(indexed, 'f', null, false)).toBe('fr')
    expect(indexedPrefixFind(indexed, 'g', null, false)).toBe('ge')
    expect(indexedPrefixFind(indexed, 'ge', null, false)).toBe('ge')
    expect(indexedPrefixFind(indexed, 'gr', null, false)).toBe('gr')
    expect(indexedPrefixFind(indexed, 'e', 'gr', true)).toBe('en')
    expect(indexedPrefixFind(indexed, 'g', 'gr', true)).toBe('ge')
    expect(indexedDisabled(indexed, 'ge')).toBe(true)
    expect(indexedDisabled(indexed, 'gr')).toBe(false)
    expect(indexedDisabled(indexed, 'xx')).toBe(false)
    expect(indexedLabel(indexed, 'en')).toBe('English')
    expect(indexedLabel(indexed, 'xx')).toBe('xx')
  })

  test('a reorder and a filter keep each option’s label and whether it is disabled', () => {
    const indexed = indexOptions([
      { disabled: false, id: 'a', label: 'Alpha' },
      { disabled: true, id: 'b', label: 'Beta' },
      { disabled: false, id: 'a', label: 'Again' },
      { disabled: false, id: 'c', label: 'Gamma' },
    ])
    const moved = applyIndexedOrder(indexed, { after: true, item: 'b', target: 'c', type: 'reorder' })
    expect(indexedItemsAt(moved, 0, 10)).toEqual(['a', 'a', 'c', 'b'])
    expect([indexedLabel(moved, 'b'), indexedDisabled(moved, 'b')]).toEqual(['Beta', true])
    expect(indexedNeighbor(moved, 'c', 1)).toBe('b')
    const found = indexedWordFilter(
      indexOptions([
        { disabled: false, id: 1, label: 'One' },
        { disabled: true, id: 2, label: 'Two' },
        { disabled: false, id: 3, label: 'Three' },
      ]),
      't',
    )
    expect(indexedItemsAt(found.collection, 0, 10)).toEqual([2, 3])
    expect([indexedLabel(found.collection, 2), indexedDisabled(found.collection, 2)]).toEqual(['Two', true])
    expect(indexedNeighbor(found.collection, null, 1)).toBe(2)
  })
})
