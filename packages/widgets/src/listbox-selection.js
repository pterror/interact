/**
 * A listbox's selection as a set of options, one at most or any number, as a widget wires it: selection makes each
 * change, which becomes a change to an optimistic value and goes to the app; what shows is the app's selection with
 * the changes it hasn't settled applied, by the `apply` the widget is wired with.
 */

import { optimistic } from '@pterror/interact-behavior/optimistic'
import { selection } from '@pterror/interact-behavior/selection'

/** @import { OptimisticState } from '@pterror/interact-behavior/optimistic' */
/** @import { SelectionEffect, SelectionInput, SelectionState, SetOp } from '@pterror/interact-behavior/selection' */
/** @import { ItemId } from '@pterror/interact-behavior/view' */
/** @import { Result } from './routes.js' */

/** @typedef {number} i53 */

/**
 * The `apply` of the selection
 * @typedef {Readonly<{ applySelection: (items: readonly ItemId[], op: SetOp) => readonly ItemId[] }>}
 *   SelectionImplementations
 */

/**
 * What of a widget's state its selection reads and writes: selection's state, the changes not yet settled, and the
 * app's selection
 * @typedef {Readonly<{ selection: SelectionState, chosen: OptimisticState<SetOp>, selected: readonly ItemId[] }>}
 *   SelectionParts
 */

/**
 * A change to the selection, for the app, with its id
 * @typedef {Readonly<{ type: 'change', value: 'selection', id: i53, op: SetOp }>} SelectionChangeEffect
 */

/**
 * Hands selection an input: each change it makes becomes optimistic, and goes to the app
 * @template {SelectionParts} S
 * @template E
 * @param {S} state - The state
 * @param {SelectionInput} input - The input
 * @param {readonly (E | SelectionChangeEffect)[]} out - Effects so far
 * @returns {Result<S, E | SelectionChangeEffect>} The state after
 */
function toSelection(state, input, out) {
  const [next, effects] = selection.step(state.selection, input)
  const [chosen, made] = madeOptimistic(state.chosen, effects, [])
  const selected = { ...state, chosen, selection: next }
  return made.length === 0 ? [selected, out] : [selected, [...out, ...made]]
}

/**
 * The changes selection made become optimistic, in order
 * @param {OptimisticState<SetOp>} chosen - The changes not yet settled
 * @param {readonly SelectionEffect[]} effects - What selection made
 * @param {readonly SelectionChangeEffect[]} made - The changes for the app so far
 * @returns {readonly [OptimisticState<SetOp>, readonly SelectionChangeEffect[]]} The changes not yet settled after,
 *   and every change for the app
 */
function madeOptimistic(chosen, effects, made) {
  const [effect] = effects
  if (effect === undefined) {
    return [chosen, made]
  }
  const [next, changes] = optimistic.step(chosen, { op: effect.op, type: 'change' })
  /** @type {readonly SelectionChangeEffect[]} */
  const changed = changes.map((change) => ({ id: change.id, op: change.op, type: 'change', value: 'selection' }))
  return madeOptimistic(next, effects.slice(1), [...made, ...changed])
}

/**
 * The selection as it shows changed (the app's, or a change settled): selection is told it
 * @template {SelectionParts} S
 * @template E
 * @param {SelectionImplementations} impl - The implementations
 * @param {S} state - The state
 * @param {readonly (E | SelectionChangeEffect)[]} out - Effects so far
 * @returns {Result<S, E | SelectionChangeEffect>} The state after
 */
function selectionShown(impl, state, out) {
  const items = optimistic
    .unsettled(state.chosen)
    .reduce((value, change) => impl.applySelection(value, change.op), state.selected)
  return toSelection(state, { items, type: 'value' }, out)
}

/**
 * A change to the selection was confirmed or refused
 * @template {SelectionParts} S
 * @template E
 * @param {SelectionImplementations} impl - The implementations
 * @param {S} state - The state
 * @param {Readonly<{ type: 'confirmed' | 'rejected', id: i53 }>} settle - Which, and how
 * @param {readonly (E | SelectionChangeEffect)[]} out - Effects so far
 * @returns {Result<S, E | SelectionChangeEffect>} The state after
 */
function selectionSettled(impl, state, settle, out) {
  const [chosen] = optimistic.step(state.chosen, settle)
  return selectionShown(impl, { ...state, chosen }, out)
}

export { selectionSettled, selectionShown, toSelection }
