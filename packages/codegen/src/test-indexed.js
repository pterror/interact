/**
 * A module for the generator's tests, not a library module: items indexed (behavior's indexed-items.js), moved and
 * asked every question the indexed implementations answer, so that they and the dictionary they keep are generated and
 * run against their source.
 */

import { applyIndexedOrder } from '@pterror/interact-behavior/apply-indexed-order'
import { indexedCompare } from '@pterror/interact-behavior/indexed-compare'
import { indexedDisabled } from '@pterror/interact-behavior/indexed-disabled'
import { indexedDrop } from '@pterror/interact-behavior/indexed-drop'
import { indexItems, indexOptions, indexTextItems } from '@pterror/interact-behavior/indexed-items'
import { indexedItemsAt } from '@pterror/interact-behavior/indexed-items-at'
import { indexedLabel } from '@pterror/interact-behavior/indexed-label'
import { indexedLocate } from '@pterror/interact-behavior/indexed-locate'
import { indexedNeighbor } from '@pterror/interact-behavior/indexed-neighbor'
import { indexedPrefixFind } from '@pterror/interact-behavior/indexed-prefix-find'

/** @import { IndexedItems, OptionItem, TextItem } from '@pterror/interact-behavior/indexed-items' */
/** @import { OrderOp } from '@pterror/interact-behavior/apply-order' */

/** @typedef {number} i32 */
/** @typedef {number} i53 */
/** @typedef {string | number} ItemId */

/** @typedef {Readonly<{ indexed: IndexedItems, asked: i53 }>} IndexedState */

/**
 * @typedef {Readonly<{ type: 'index', items: readonly ItemId[] }>
 *   | Readonly<{ type: 'indexTexts', items: readonly TextItem[] }>
 *   | Readonly<{ type: 'indexOptions', items: readonly OptionItem[] }>
 *   | Readonly<{ type: 'move', op: OrderOp }>
 *   | Readonly<{
 *       type: 'ask',
 *       a: ItemId,
 *       b: ItemId,
 *       from: ItemId | null,
 *       by: i32,
 *       at: i53,
 *       to: i53,
 *       prefix: string,
 *       next: boolean,
 *       after: boolean,
 *     }>} IndexedInput
 */

/**
 * Each answer, `-2` for a `null` rank or order and `[]` for no item, as an effect's fields hold no `null`
 * @typedef {Readonly<{
 *   type: 'answered',
 *   locate: i53,
 *   neighbor: readonly ItemId[],
 *   compare: i32,
 *   itemsAt: readonly ItemId[],
 *   find: readonly ItemId[],
 *   disabled: boolean,
 *   label: string,
 *   drop: readonly OrderOp[],
 * }>} Answered
 */

/** @typedef {readonly [IndexedState, readonly Answered[]]} IndexedResult */

/** @type {readonly Answered[]} */
const NONE = []

/**
 * @param {ItemId | null} item - An item, or none
 * @returns {readonly ItemId[]} It alone, or nothing
 */
function maybe(item) {
  return item === null ? [] : [item]
}

/**
 * @param {IndexedState} state - The items
 * @param {IndexedInput} input - Items to index, a move, or questions
 * @returns {IndexedResult} The items; the answers to questions
 */
function step(state, input) {
  if (input.type === 'index') {
    return [{ ...state, indexed: indexItems(input.items) }, NONE]
  }
  if (input.type === 'indexTexts') {
    return [{ ...state, indexed: indexTextItems(input.items) }, NONE]
  }
  if (input.type === 'indexOptions') {
    return [{ ...state, indexed: indexOptions(input.items) }, NONE]
  }
  if (input.type === 'move') {
    return [{ ...state, indexed: applyIndexedOrder(state.indexed, input.op) }, NONE]
  }
  const { indexed } = state
  const drop = indexedDrop(indexed, input.a, { after: input.after, target: input.b })
  return [
    { ...state, asked: state.asked + 1 },
    [
      {
        compare: indexedCompare(indexed, input.a, input.b) ?? -2,
        disabled: indexedDisabled(indexed, input.a),
        drop: drop === null ? [] : [drop],
        find: maybe(indexedPrefixFind(indexed, input.prefix, input.from, input.next)),
        itemsAt: indexedItemsAt(indexed, input.at, input.to),
        label: indexedLabel(indexed, input.a),
        locate: indexedLocate(indexed, input.a) ?? -2,
        neighbor: maybe(indexedNeighbor(indexed, input.from, input.by)),
        type: 'answered',
      },
    ],
  ]
}

/**
 * @param {Readonly<{ items: readonly ItemId[] }>} params - The items to start from
 * @returns {IndexedResult} The items indexed
 */
function init(params) {
  return [{ asked: 0, indexed: indexItems(params.items) }, NONE]
}

const indexed = { init, step }

export { indexed }
