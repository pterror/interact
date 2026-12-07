/**
 * Reordering by moves, composed into a listbox: reorder moves the active option by places or to an edge, its Neighbor
 * questions answered in place, over the collection as it shows, or let out, and each move it makes is a change to the
 * order (listbox-order.js).
 */

import { navigation } from '@pterror/interact-behavior/navigation'
import { reorder } from '@pterror/interact-behavior/reorder'

import { reordered } from './listbox-order.js'
import { canceled, route } from './routes.js'

/** @import { NavigationState } from '@pterror/interact-behavior/navigation' */
/** @import { Cancel, NeighborQuestion, ReorderEffect, ReorderInput, ReorderState } from '@pterror/interact-behavior/reorder' */
/** @import { ItemId } from '@pterror/interact-behavior/view' */
/** @import { OrderImplementations, OrderOut, OrderParts, OrderWiring } from './listbox-order.js' */
/** @import { Reply, Result, Route, Routed } from './routes.js' */

/** @typedef {number} i32 */

/** The part that asks reorder's questions, in the routes */
const REORDER = 'reorder'

/**
 * What of a widget's state reordering reads and writes: reorder's state, the active option's, the order, and the routes
 * @typedef {Routed & OrderParts & Readonly<{ reorder: ReorderState, navigation: NavigationState }>} ReorderParts
 */

/**
 * What leaves the widget from reordering: its questions and their cancels
 * @typedef {NeighborQuestion | Cancel} ReorderOut
 */

/**
 * Hands reorder an input: a move it makes changes the order
 * @template {ReorderParts} S
 * @template {OrderImplementations<S['collection']> & Readonly<{
 *   neighbor: ((collection: S['shown'], from: ItemId | null, by: i32) => ItemId | null) | null,
 * }>} I
 * @template E
 * @param {OrderWiring<I, S, E | ReorderOut>} w - The widget's wiring
 * @param {I} impl - The implementations
 * @param {S} state - The state
 * @param {ReorderInput} input - The input
 * @param {readonly (E | ReorderOut | OrderOut)[]} out - Effects so far
 * @returns {Result<S, E | ReorderOut | OrderOut>} The state after
 */
function toReorder(w, impl, state, input, out) {
  const [next, effects] = reorder.step(state.reorder, input)
  /** @type {Result<S, E | ReorderOut | OrderOut>} */
  const initial = [{ ...state, reorder: next }, out]
  return effects.reduce((handled, effect) => reorderEffect(w, impl, handled[0], effect, handled[1]), initial)
}

/**
 * A Neighbor question is answered in place or let out, and a move made changes the order
 * @template {ReorderParts} S
 * @template {OrderImplementations<S['collection']> & Readonly<{
 *   neighbor: ((collection: S['shown'], from: ItemId | null, by: i32) => ItemId | null) | null,
 * }>} I
 * @template E
 * @param {OrderWiring<I, S, E | ReorderOut>} w - The widget's wiring
 * @param {I} impl - The implementations
 * @param {S} state - The state
 * @param {ReorderEffect} effect - A reorder effect
 * @param {readonly (E | ReorderOut | OrderOut)[]} out - Effects so far
 * @returns {Result<S, E | ReorderOut | OrderOut>} The state after
 */
function reorderEffect(w, impl, state, effect, out) {
  if ('cancel' in effect) {
    return canceled(state, REORDER, effect.cancel, out)
  }
  if ('question' in effect) {
    const local = impl.neighbor
    if (local !== null) {
      const value = local(state.shown, effect.from, effect.by)
      return toReorder(w, impl, state, { answer: effect.id, more: false, value }, out)
    }
    const [routed, id] = route(state, REORDER, effect.id)
    return [routed, [...out, { ...effect, id }]]
  }
  return reordered(
    w,
    impl,
    state,
    { after: effect.after, item: effect.item, target: effect.target, type: 'reorder' },
    out,
  )
}

/**
 * Reorders the active option
 * @template {ReorderParts} S
 * @template {OrderImplementations<S['collection']> & Readonly<{
 *   neighbor: ((collection: S['shown'], from: ItemId | null, by: i32) => ItemId | null) | null,
 * }>} I
 * @template E
 * @param {OrderWiring<I, S, E | ReorderOut>} w - The widget's wiring
 * @param {I} impl - The implementations
 * @param {S} state - The state
 * @param {boolean} edge - Whether it goes to an edge
 * @param {i32} by - How far, or which edge
 * @returns {Result<S, E | ReorderOut | OrderOut>} The state after
 */
function moveActive(w, impl, state, edge, by) {
  const item = navigation.active(state.navigation)
  if (item === null) {
    return [state, []]
  }
  return toReorder(w, impl, state, edge ? { edge: by, item, type: 'edge' } : { by, item, type: 'by' }, [])
}

/**
 * Whether a reply is to a question reorder asked (as navigationReply in listbox-navigation.js)
 * @template V
 * @param {Route} found - The route of the question it replies to
 * @param {Reply<V>} _reply - The reply
 * @returns {_reply is Reply<V> & ReorderInput} Whether reorder asked it
 */
function reorderReply(found, _reply) {
  return found.module === REORDER
}

export { moveActive, reorderReply, toReorder }
