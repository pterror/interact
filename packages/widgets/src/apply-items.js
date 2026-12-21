/**
 * The `apply` of an order a widget holds (listbox-order.js), over an array and over indexed items: a reorder, or a
 * side of a move between two widgets' collections.
 */

import { applyIndexedOrder } from '@pterror/interact-behavior/apply-indexed-order'
import { applyIndexedTransfer } from '@pterror/interact-behavior/apply-indexed-transfer'
import { applyOrder } from '@pterror/interact-behavior/apply-order'
import { applyTransfer } from '@pterror/interact-behavior/apply-transfer'

/** @import { IndexedItems } from '@pterror/interact-behavior/indexed-items' */
/** @import { ItemId } from '@pterror/interact-behavior/view' */
/** @import { ItemsOp } from './listbox-order.js' */

/**
 * @param {readonly ItemId[]} value - The items, in order
 * @param {ItemsOp} op - A change to the order
 * @returns {readonly ItemId[]} The items after it
 */
function applyItems(value, op) {
  return op.type === 'reorder' ? applyOrder(value, op) : applyTransfer(value, op)
}

/**
 * @param {IndexedItems} value - The items, indexed
 * @param {ItemsOp} op - A change to the order
 * @returns {IndexedItems} The items after it
 */
function applyIndexedItems(value, op) {
  return op.type === 'reorder' ? applyIndexedOrder(value, op) : applyIndexedTransfer(value, op)
}

export { applyIndexedItems, applyItems }
