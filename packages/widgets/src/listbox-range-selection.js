/**
 * Range selection, composed into a listbox in place of a set of options: the selection is kept as intervals by
 * rangeSelection, whose Compare questions are answered in place, over the collection as it shows, or let out; each
 * change becomes a change to an optimistic value and goes to the app. Toggling an option makes it the anchor, and a
 * move of the active option that extends selects from the anchor to each option its answers make active, until the
 * move is done. So that every move is seen, a widget composing range selection gives navigation every input through
 * `rangeNavigate`, which is its `navigate`, and the moves that extend through `extendingMove`.
 */

import { navigation } from '@pterror/interact-behavior/navigation'
import { optimistic } from '@pterror/interact-behavior/optimistic'
import { rangeSelection } from '@pterror/interact-behavior/range-selection'

import { toNavigation } from './listbox-navigation.js'
import { canceled, route } from './routes.js'

/** @import { NavigationEffect, NavigationInput } from '@pterror/interact-behavior/navigation' */
/** @import { OptimisticState } from '@pterror/interact-behavior/optimistic' */
/**
 * @import {
 *   Cancel,
 *   CompareQuestion,
 *   Interval,
 *   IntervalOp,
 *   Placement,
 *   RangeSelectionEffect,
 *   RangeSelectionInput,
 *   RangeSelectionState,
 * } from '@pterror/interact-behavior/range-selection'
 */
/** @import { ItemId } from '@pterror/interact-behavior/view' */
/** @import { NavigationParts, NavigationWiring } from './listbox-navigation.js' */
/** @import { Reply, Result, Route, Routed } from './routes.js' */

/** @typedef {number} i32 */
/** @typedef {number} i53 */

/** The part that asks range selection's questions, in the routes */
const SELECTION = 'selection'

/**
 * What of a widget's state range selection reads and writes: its state, the changes not yet settled and the app's
 * selection, the anchor, the collection as it shows, and the routes
 * @typedef {Routed & Readonly<{
 *   selection: RangeSelectionState,
 *   chosen: OptimisticState<IntervalOp>,
 *   selected: readonly Interval[],
 *   anchor: ItemId | null,
 *   shown: unknown,
 * }>} RangeSelectionParts
 */

/**
 * What range selection takes besides: for each navigation move out, in order, whether it extends the selection when
 * it lands
 * @typedef {NavigationParts & RangeSelectionParts & Readonly<{ follows: readonly boolean[] }>} ExtendingParts
 */

/**
 * A change to the selection, for the app, with its id
 * @typedef {Readonly<{ type: 'change', value: 'selection', id: i53, op: IntervalOp }>} IntervalChangeEffect
 */

/**
 * What leaves the widget from range selection: its questions and their cancels, and the changes
 * @typedef {CompareQuestion | Cancel | IntervalChangeEffect} RangeSelectionOut
 */

/**
 * The implementations range selection is wired with: Compare (`null` lets its questions out), and the `apply` of the
 * selection
 * @template C
 * @typedef {Readonly<{
 *   compare: ((collection: C, a: ItemId, b: ItemId) => i32 | null) | null,
 *   applySelection: (intervals: readonly Interval[], op: IntervalOp) => readonly Interval[],
 * }>} RangeSelectionImplementations
 */

/**
 * Where each of some items is relative to each of others, as a local Compare tells it; an item any of whose places it
 * can't tell is left out
 * @template C
 * @param {(collection: C, a: ItemId, b: ItemId) => i32 | null} compare - The Compare
 * @param {C} collection - The collection
 * @param {readonly ItemId[]} items - The items
 * @param {readonly ItemId[]} others - The others
 * @returns {readonly Placement[]} The placements
 */
function placements(compare, collection, items, others) {
  return items
    .filter((item) => others.every((other) => compare(collection, item, other) !== null))
    .map((item) => ({ item, orders: others.map((other) => compare(collection, item, other) ?? 0), others }))
}

/**
 * Hands range selection an input: a Compare question is answered in place or let out, and a change becomes optimistic
 * and goes to the app
 * @template {RangeSelectionParts} S
 * @template {RangeSelectionImplementations<S['shown']>} I
 * @template E
 * @param {I} impl - The implementations
 * @param {S} state - The state
 * @param {RangeSelectionInput} input - The input
 * @param {readonly (E | RangeSelectionOut)[]} out - Effects so far
 * @returns {Result<S, E | RangeSelectionOut>} The state after
 */
function toRangeSelection(impl, state, input, out) {
  const [next, effects] = rangeSelection.step(state.selection, input)
  /** @type {Result<S, E | RangeSelectionOut>} */
  const initial = [{ ...state, selection: next }, out]
  return effects.reduce((handled, effect) => rangeSelectionEffect(impl, handled[0], effect, handled[1]), initial)
}

/**
 * A range selection effect: a Compare question is answered in place or let out, and a change becomes optimistic and
 * goes to the app
 * @template {RangeSelectionParts} S
 * @template {RangeSelectionImplementations<S['shown']>} I
 * @template E
 * @param {I} impl - The implementations
 * @param {S} state - The state
 * @param {RangeSelectionEffect} effect - An effect
 * @param {readonly (E | RangeSelectionOut)[]} out - Effects so far
 * @returns {Result<S, E | RangeSelectionOut>} The state after
 */
function rangeSelectionEffect(impl, state, effect, out) {
  if ('cancel' in effect) {
    return canceled(state, SELECTION, effect.cancel, out)
  }
  if ('question' in effect) {
    const local = impl.compare
    if (local !== null) {
      const value = placements(local, state.shown, effect.items, effect.others)
      return toRangeSelection(impl, state, { answer: effect.id, more: false, value }, out)
    }
    const [routed, id] = route(state, SELECTION, effect.id)
    return [routed, [...out, { ...effect, id }]]
  }
  const [chosen, changes] = optimistic.step(state.chosen, { op: effect.op, type: 'change' })
  /** @type {readonly IntervalChangeEffect[]} */
  const made = changes.map((change) => ({ id: change.id, op: change.op, type: 'change', value: 'selection' }))
  return [{ ...state, chosen }, [...out, ...made]]
}

/**
 * Selects from the anchor to the active option; with no anchor, the active option becomes it
 * @template {ExtendingParts} S
 * @template {RangeSelectionImplementations<S['shown']>} I
 * @template E
 * @param {I} impl - The implementations
 * @param {S} state - The state
 * @param {readonly (E | RangeSelectionOut)[]} out - Effects so far
 * @returns {Result<S, E | RangeSelectionOut>} The state after
 */
function extendToActive(impl, state, out) {
  const active = navigation.active(state.navigation)
  if (active === null) {
    return [state, out]
  }
  const anchor = state.anchor ?? active
  return toRangeSelection(impl, { ...state, anchor }, { anchor, item: active, type: 'extend' }, out)
}

/**
 * Hands navigation an input, keeping for each move whether it extends: a move that extends extends the selection from
 * the anchor to the option each answer makes active, until it is done
 * @template {ExtendingParts} S
 * @template {RangeSelectionImplementations<S['shown']> & Readonly<{
 *   neighbor: ((collection: S['shown'], from: ItemId | null, by: i32) => ItemId | null) | null,
 * }>} I
 * @template E
 * @param {NavigationWiring<I, S, E | RangeSelectionOut>} w - The widget's wiring
 * @param {I} impl - The implementations
 * @param {S} state - The state
 * @param {NavigationInput} input - The input
 * @param {boolean} extending - For a move: whether it extends the selection
 * @param {readonly (E | RangeSelectionOut | NavigationEffect)[]} out - Effects so far
 * @returns {Result<S, E | RangeSelectionOut | NavigationEffect>} The state after
 */
function tagged(w, impl, state, input, extending, out) {
  const lands = 'answer' in input || 'ended' in input
  const done = ('answer' in input && !input.more) || 'ended' in input
  const follows =
    'failed' in input
      ? []
      : 'type' in input
        ? input.type === 'by' || input.type === 'edge'
          ? [...state.follows, extending]
          : []
        : done
          ? state.follows.slice(1)
          : state.follows
  const [asked, made] = toNavigation(w, impl, { ...state, follows }, input, out)
  return lands && (state.follows[0] ?? false) ? extendToActive(impl, asked, made) : [asked, made]
}

/**
 * The widget's `navigate`, with range selection: every input navigation takes goes through it; a move made here
 * doesn't extend
 * @template {ExtendingParts} S
 * @template {RangeSelectionImplementations<S['shown']> & Readonly<{
 *   neighbor: ((collection: S['shown'], from: ItemId | null, by: i32) => ItemId | null) | null,
 * }>} I
 * @template E
 * @param {NavigationWiring<I, S, E | RangeSelectionOut>} w - The widget's wiring
 * @param {I} impl - The implementations
 * @param {S} state - The state
 * @param {NavigationInput} input - The input
 * @param {readonly (E | RangeSelectionOut | NavigationEffect)[]} out - Effects so far
 * @returns {Result<S, E | RangeSelectionOut | NavigationEffect>} The state after
 */
function rangeNavigate(w, impl, state, input, out) {
  return tagged(w, impl, state, input, false, out)
}

/**
 * A move of the active option that extends the selection from the anchor (the active option, if none) to where it
 * lands
 * @template {ExtendingParts} S
 * @template {RangeSelectionImplementations<S['shown']> & Readonly<{
 *   neighbor: ((collection: S['shown'], from: ItemId | null, by: i32) => ItemId | null) | null,
 * }>} I
 * @template E
 * @param {NavigationWiring<I, S, E | RangeSelectionOut>} w - The widget's wiring
 * @param {I} impl - The implementations
 * @param {S} state - The state
 * @param {NavigationInput} move - The move
 * @returns {Result<S, E | RangeSelectionOut | NavigationEffect>} The state after
 */
function extendingMove(w, impl, state, move) {
  const anchor = state.anchor ?? navigation.active(state.navigation)
  return tagged(w, impl, { ...state, anchor }, move, true, [])
}

/**
 * Selects the option, or unselects it if it is selected, and makes it the anchor
 * @template {RangeSelectionParts} S
 * @template {RangeSelectionImplementations<S['shown']>} I
 * @template E
 * @param {I} impl - The implementations
 * @param {S} state - The state
 * @param {ItemId | null} item - The option
 * @param {readonly (E | RangeSelectionOut)[]} out - Effects so far
 * @returns {Result<S, E | RangeSelectionOut>} The state after
 */
function rangeToggled(impl, state, item, out) {
  if (item === null) {
    return [state, out]
  }
  return toRangeSelection(impl, { ...state, anchor: item }, { item, type: 'toggle' }, out)
}

/**
 * The selection as it shows changed (the app's, or a change settled): range selection is told it
 * @template {RangeSelectionParts} S
 * @template {RangeSelectionImplementations<S['shown']>} I
 * @template E
 * @param {I} impl - The implementations
 * @param {S} state - The state
 * @param {readonly (E | RangeSelectionOut)[]} out - Effects so far
 * @returns {Result<S, E | RangeSelectionOut>} The state after
 */
function rangeShown(impl, state, out) {
  const intervals = optimistic
    .unsettled(state.chosen)
    .reduce((value, change) => impl.applySelection(value, change.op), state.selected)
  return toRangeSelection(impl, state, { intervals, type: 'value' }, out)
}

/**
 * A change to the selection was confirmed or refused
 * @template {RangeSelectionParts} S
 * @template {RangeSelectionImplementations<S['shown']>} I
 * @template E
 * @param {I} impl - The implementations
 * @param {S} state - The state
 * @param {Readonly<{ type: 'confirmed' | 'rejected', id: i53 }>} settle - Which, and how
 * @param {readonly (E | RangeSelectionOut)[]} out - Effects so far
 * @returns {Result<S, E | RangeSelectionOut>} The state after
 */
function rangeSettled(impl, state, settle, out) {
  const [chosen] = optimistic.step(state.chosen, settle)
  return rangeShown(impl, { ...state, chosen }, out)
}

/**
 * Whether a reply is to a question range selection asked (as navigationReply in listbox-navigation.js)
 * @template V
 * @param {Route} found - The route of the question it replies to
 * @param {Reply<V>} _reply - The reply
 * @returns {_reply is Reply<V> & RangeSelectionInput} Whether range selection asked it
 */
function rangeSelectionReply(found, _reply) {
  return found.module === SELECTION
}

export {
  extendToActive,
  extendingMove,
  rangeNavigate,
  rangeSelectionReply,
  rangeSettled,
  rangeShown,
  rangeToggled,
  toRangeSelection,
}
