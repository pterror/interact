/**
 * Typeahead, composed into a listbox: text typed finds an option by typeahead, whose Find questions are answered in
 * place, over the collection as it shows, or let out; the option found becomes active through the widget's `navigate`.
 * A widget composing it gives it the `type` command and the time, holds commands back while a find is out
 * (`typeaheadReady`), tells it the time once no command waits, and reads `typing` for its `typing` state.
 */

import { typeahead } from '@pterror/interact-behavior/typeahead'

import { canceled, route } from './routes.js'

/** @import { NavigationEffect } from '@pterror/interact-behavior/navigation' */
/**
 * @import {
 *   Cancel,
 *   FindQuestion,
 *   SetTimer,
 *   TypeaheadEffect,
 *   TypeaheadInput,
 *   TypeaheadState,
 * } from '@pterror/interact-behavior/typeahead'
 */
/** @import { ItemId } from '@pterror/interact-behavior/view' */
/** @import { NavigationWiring } from './listbox-navigation.js' */
/** @import { Reply, Result, Route, Routed } from './routes.js' */

/** The part that asks typeahead's questions, in the routes */
const TYPEAHEAD = 'typeahead'

/**
 * What of a widget's state typeahead reads and writes: its state, the collection as it shows, the commands waiting
 * (which a failed find drops), the time last told, and the routes
 * @typedef {Routed & Readonly<{ typeahead: TypeaheadState, shown: unknown, waiting: readonly unknown[], now: number }>}
 *   TypeaheadParts
 */

/**
 * What leaves the widget from typeahead: its questions and their cancels, and its timer
 * @typedef {FindQuestion | Cancel | SetTimer} TypeaheadOut
 */

/**
 * Hands typeahead an input. A find that fails drops the commands waiting
 * @template {TypeaheadParts} S
 * @template {Readonly<{
 *   find: ((collection: S['shown'], prefix: string, from: ItemId | null, next: boolean) => ItemId | null) | null,
 * }>} I
 * @template E
 * @param {NavigationWiring<I, S, E | TypeaheadOut>} w - The widget's wiring: where the option found goes
 * @param {I} impl - The implementations
 * @param {S} state - The state
 * @param {TypeaheadInput} input - The input
 * @param {readonly (E | TypeaheadOut | NavigationEffect)[]} out - Effects so far
 * @returns {Result<S, E | TypeaheadOut | NavigationEffect>} The state after
 */
function toTypeahead(w, impl, state, input, out) {
  const [next, effects] = typeahead.step(state.typeahead, input)
  /** @type {Result<S, E | TypeaheadOut | NavigationEffect>} */
  const initial = [{ ...state, typeahead: next, waiting: 'failed' in input ? [] : state.waiting }, out]
  return effects.reduce((handled, effect) => typeaheadEffect(w, impl, handled[0], effect, handled[1]), initial)
}

/**
 * A typeahead effect: a Find question is answered in place or let out, and the option found becomes active
 * @template {TypeaheadParts} S
 * @template {Readonly<{
 *   find: ((collection: S['shown'], prefix: string, from: ItemId | null, next: boolean) => ItemId | null) | null,
 * }>} I
 * @template E
 * @param {NavigationWiring<I, S, E | TypeaheadOut>} w - The widget's wiring: where the option found goes
 * @param {I} impl - The implementations
 * @param {S} state - The state
 * @param {TypeaheadEffect} effect - An effect
 * @param {readonly (E | TypeaheadOut | NavigationEffect)[]} out - Effects so far
 * @returns {Result<S, E | TypeaheadOut | NavigationEffect>} The state after
 */
function typeaheadEffect(w, impl, state, effect, out) {
  if ('cancel' in effect) {
    return canceled(state, TYPEAHEAD, effect.cancel, out)
  }
  if ('question' in effect) {
    const local = impl.find
    if (local !== null) {
      const value = local(state.shown, effect.prefix, effect.from, effect.next)
      return toTypeahead(w, impl, state, { answer: effect.id, more: false, value }, out)
    }
    const [routed, id] = route(state, TYPEAHEAD, effect.id)
    return [routed, [...out, { ...effect, id }]]
  }
  if (effect.type === 'found') {
    return w.navigate(w, impl, state, { item: effect.item, type: 'toItem' }, out)
  }
  return [state, [...out, effect]]
}

/**
 * Whether a reply is to a question typeahead asked (as navigationReply in listbox-navigation.js)
 * @template V
 * @param {Route} found - The route of the question it replies to
 * @param {Reply<V>} _reply - The reply
 * @returns {_reply is Reply<V> & TypeaheadInput} Whether typeahead asked it
 */
function typeaheadReply(found, _reply) {
  return found.module === TYPEAHEAD
}

/**
 * @param {Readonly<{ typeahead: TypeaheadState }>} state - The state
 * @returns {boolean} Whether a command can take effect now, as far as typeahead goes: no find is out, whose answer
 *   moves the active option
 */
function typeaheadReady(state) {
  return !typeahead.finding(state.typeahead)
}

/**
 * @param {Readonly<{ typeahead: TypeaheadState, now: number }>} state - The state
 * @returns {boolean} Whether text is being typed for typeahead, as of the time last told
 */
function typing(state) {
  return typeahead.typing(state.typeahead, state.now)
}

export { toTypeahead, typeaheadReady, typeaheadReply, typing }
