/**
 * The order of a listbox's options as an optimistic value, which reordering (by moves, or by drag) changes: a change
 * goes to the app and is announced, and what shows is the app's collection with the changes it hasn't settled applied,
 * by the `apply` the widget is wired with. Whenever the order as it shows may have changed, the widget's
 * `orderChanged` tells the parts that read it.
 */

import { optimistic } from '@pterror/interact-behavior/optimistic'

/** @import { OrderOp } from '@pterror/interact-behavior/apply-order' */
/** @import { OptimisticState } from '@pterror/interact-behavior/optimistic' */
/** @import { ItemId } from '@pterror/interact-behavior/view' */
/** @import { Result } from './routes.js' */

/** @typedef {number} i53 */

/**
 * What of a widget's state the order reads and writes: the changes not yet settled, the app's collection, and the
 * collection as it shows
 * @typedef {Readonly<{ order: OptimisticState<OrderOp>, collection: unknown, shown: unknown }>} OrderParts
 */

/**
 * A change to the order, for the app, with its id
 * @typedef {Readonly<{ type: 'change', value: 'order', id: i53, op: OrderOp }>} OrderChangeEffect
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
 * @typedef {Readonly<{ applyOrder: (collection: C, op: OrderOp) => C }>} OrderImplementations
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
 * @param {Readonly<{ id: i53, op: OrderOp }>} change - A change to the order, as the optimistic value makes it
 * @returns {OrderChangeEffect} It, for the app
 */
function orderChange(change) {
  return { id: change.id, op: change.op, type: 'change', value: 'order' }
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
    ...changes.map((change) => orderChange(change)),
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

export { orderSettled, reordered, showOrder }
