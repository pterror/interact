/**
 * The order of a listbox's options as an optimistic value, which reordering (by moves, or by drag) changes, and an
 * option moved to or from another widget's collection (a transfer: its side of a move a shared drag makes): a reorder
 * goes to the app and is announced, a side of a transfer goes to the shared drag, which tells the app the move once,
 * and what shows is the app's collection with the changes it hasn't settled applied, by the `apply` the widget is
 * wired with. Whenever the order as it shows may have changed, the widget's
 * `orderChanged` tells the parts that read it.
 */

import { optimistic } from '@pterror/interact-behavior/optimistic'

/** @import { OrderOp } from '@pterror/interact-behavior/apply-order' */
/** @import { TransferOp } from '@pterror/interact-behavior/apply-transfer' */
/** @import { OptimisticState } from '@pterror/interact-behavior/optimistic' */
/** @import { ItemId } from '@pterror/interact-behavior/view' */
/** @import { Result } from './routes.js' */

/** @typedef {number} i53 */

/**
 * A change to the order: a reorder within the collection, or a side of a transfer
 * @typedef {OrderOp | TransferOp} ItemsOp
 */

/**
 * What of a widget's state the order reads and writes: the changes not yet settled, the app's collection, and the
 * collection as it shows
 * @typedef {Readonly<{ order: OptimisticState<ItemsOp>, collection: unknown, shown: unknown }>} OrderParts
 */

/**
 * A change to the order, with its id: for the app, or, a side of a transfer, for the shared drag that tells the app of
 * the move (`transfer`, the move's id)
 * @typedef {Readonly<{ type: 'change', value: 'order', id: i53, op: OrderOp }>
 *   | Readonly<{ type: 'change', value: 'order', id: i53, op: TransferOp, transfer: i53 }>} OrderChangeEffect
 */

/**
 * What leaves the widget from the order: a change, and its announcement (`moved`)
 * @typedef {OrderChangeEffect
 *   | Readonly<{
 *     type: 'announce',
 *     message: 'moved',
 *     values: Readonly<{ item: ItemId, target: ItemId, after: boolean }>,
 *   }>} OrderOut
 */

/**
 * The `apply` of the order, over a collection `C`
 * @template C
 * @typedef {Readonly<{ applyOrder: (collection: C, op: ItemsOp) => C }>} OrderImplementations
 */

/**
 * Where the order hands on: the widget's way of telling the parts that read the order that it may have changed
 * @template I, S, E
 * @typedef {Readonly<{
 *   orderChanged(w: OrderWiring<I, S, E>, impl: I, state: S, out: readonly (E | OrderOut)[]): Result<
 *     S,
 *     E | OrderOut
 *   >,
 * }>} OrderWiring
 */

/**
 * @param {Readonly<{ id: i53 }>} change - A reorder, as the optimistic value makes it
 * @param {OrderOp} op - What it does
 * @returns {OrderChangeEffect} It, for the app
 */
function orderChange(change, op) {
  return { id: change.id, op, type: 'change', value: 'order' }
}

/**
 * The collection as it shows, from the app's: the changes not yet settled applied, in order
 * @template {OrderParts} S
 * @template {OrderImplementations<S['collection']>} I
 * @param {I} impl - The implementations
 * @param {S} state - The state, its collection the app's
 * @returns {S} The state, its collection as it shows
 */
function showOrder(impl, state) {
  const shown = optimistic
    .unsettled(state.order)
    .reduce((value, change) => impl.applyOrder(value, change.op), state.collection)
  return { ...state, shown }
}

/**
 * An option is put next to another: the change becomes optimistic, goes to the app and is announced, and the order
 * changed
 * @template {OrderParts} S
 * @template {OrderImplementations<S['collection']>} I
 * @template E
 * @param {OrderWiring<I, S, E>} w - The widget's wiring
 * @param {I} impl - The implementations
 * @param {S} state - The state
 * @param {OrderOp} op - The change
 * @param {readonly (E | OrderOut)[]} out - Effects so far
 * @returns {Result<S, E | OrderOut>} The state after
 */
function reordered(w, impl, state, op, out) {
  const [order, changes] = optimistic.step(state.order, { op, type: 'change' })
  /** @type {readonly (E | OrderOut)[]} */
  const made = [
    ...out,
    ...changes.map((change) => orderChange(change, op)),
    { message: 'moved', type: 'announce', values: { after: op.after, item: op.item, target: op.target } },
  ]
  return w.orderChanged(w, impl, { ...state, order }, made)
}

/**
 * A change to the order was confirmed or refused, and the order changed
 * @template {OrderParts} S
 * @template {OrderImplementations<S['collection']>} I
 * @template E
 * @param {OrderWiring<I, S, E>} w - The widget's wiring
 * @param {I} impl - The implementations
 * @param {S} state - The state
 * @param {Readonly<{ type: 'confirmed' | 'rejected', id: i53 }>} settle - Which, and how
 * @returns {Result<S, E | OrderOut>} The state after
 */
function orderSettled(w, impl, state, settle) {
  const [order] = optimistic.step(state.order, settle)
  return w.orderChanged(w, impl, { ...state, order }, [])
}

/**
 * An option leaves the collection for another widget's, or comes into it from one: its side of a move the shared drag
 * tells the app of once, held optimistically as a reorder is, and the order changed
 * @template {OrderParts} S
 * @template {OrderImplementations<S['collection']>} I
 * @template E
 * @param {OrderWiring<I, S, E>} w - The widget's wiring
 * @param {I} impl - The implementations
 * @param {S} state - The state
 * @param {TransferOp} op - Its side of the move
 * @param {i53} transfer - The move's id
 * @param {readonly (E | OrderOut)[]} out - Effects so far
 * @returns {Result<S, E | OrderOut>} The state after
 */
function transferred(w, impl, state, op, transfer, out) {
  const [order, changes] = optimistic.step(state.order, { op, type: 'change' })
  /** @type {readonly (E | OrderOut)[]} */
  const made = [
    ...out,
    ...changes.map((change) => {
      /** @type {OrderChangeEffect} */
      const side = { id: change.id, op, transfer, type: 'change', value: 'order' }
      return side
    }),
  ]
  return w.orderChanged(w, impl, { ...state, order }, made)
}

export { orderSettled, reordered, showOrder, transferred }
