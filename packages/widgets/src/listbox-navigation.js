/**
 * A listbox's navigation, as a widget wires it: the active option, moved by navigation, whose Neighbor questions are
 * answered in place by the implementation the widget was given, or let out. A move's answer in place goes back through
 * the widget's `navigate`, so a widget whose navigation does more on each input (range selection extends the
 * selection as a move lands) has every input go through it.
 */

import { navigation } from '@pterror/interact-behavior/navigation'

import { canceled, route } from './routes.js'

/** @import { NavigationEffect, NavigationInput, NavigationState } from '@pterror/interact-behavior/navigation' */
/** @import { ItemId } from '@pterror/interact-behavior/view' */
/** @import { Reply, Result, Route, Routed } from './routes.js' */

/** @typedef {number} i32 */

/** The part that asks navigation's questions, in the routes */
const NAVIGATION = 'navigation'

/**
 * The Neighbor a listbox over a collection `C` is wired with: answered in place, over the collection as it shows, or
 * `null`, which lets each question leave the widget
 * @template C
 * @typedef {Readonly<{ neighbor: ((collection: C, from: ItemId | null, by: i32) => ItemId | null) | null }>}
 *   NavigationImplementations
 */

/**
 * What of a widget's state its navigation reads and writes: navigation's state, the collection as it shows, the
 * commands waiting (which a failed move drops), and the routes
 * @typedef {Routed & Readonly<{ navigation: NavigationState, shown: unknown, waiting: readonly unknown[] }>}
 *   NavigationParts
 */

/**
 * Where navigation hands on: the widget's way of giving navigation an input. `E` is what else leaves the widget. Hand-offs
 * are methods, so a widget's own wiring, which takes more, is one
 * @template I, S, E
 * @typedef {Readonly<{
 *   navigate(
 *     w: NavigationWiring<I, S, E>,
 *     impl: I,
 *     state: S,
 *     input: NavigationInput,
 *     out: readonly (E | NavigationEffect)[],
 *   ): Result<S, E | NavigationEffect>,
 * }>} NavigationWiring
 */

/**
 * Hands navigation an input. A move that fails drops the commands waiting
 * @template {NavigationParts} S
 * @template {NavigationImplementations<S['shown']>} I
 * @template E
 * @param {NavigationWiring<I, S, E>} w - The widget's wiring
 * @param {I} impl - The implementations
 * @param {S} state - The state
 * @param {NavigationInput} input - The input
 * @param {readonly (E | NavigationEffect)[]} out - Effects so far
 * @returns {Result<S, E | NavigationEffect>} The state after
 */
function toNavigation(w, impl, state, input, out) {
  const [next, effects] = navigation.step(state.navigation, input)
  const moved = { ...state, navigation: next, waiting: 'failed' in input ? [] : state.waiting }
  /** @type {Result<S, E | NavigationEffect>} */
  const initial = [moved, out]
  return effects.reduce((handled, effect) => navigationEffect(w, impl, handled[0], effect, handled[1]), initial)
}

/**
 * A Neighbor question is answered in place, through the widget's `navigate`, or let out
 * @template {NavigationParts} S
 * @template {NavigationImplementations<S['shown']>} I
 * @template E
 * @param {NavigationWiring<I, S, E>} w - The widget's wiring
 * @param {I} impl - The implementations
 * @param {S} state - The state
 * @param {NavigationEffect} effect - A navigation effect
 * @param {readonly (E | NavigationEffect)[]} out - Effects so far
 * @returns {Result<S, E | NavigationEffect>} The state after
 */
function navigationEffect(w, impl, state, effect, out) {
  if ('cancel' in effect) {
    return canceled(state, NAVIGATION, effect.cancel, out)
  }
  const local = impl.neighbor
  if (local !== null) {
    const value = local(state.shown, effect.from, effect.by)
    return w.navigate(w, impl, state, { answer: effect.id, more: false, value }, out)
  }
  const [routed, id] = route(state, NAVIGATION, effect.id)
  return [routed, [...out, { ...effect, id }]]
}

/**
 * Whether a reply is to a question navigation asked. The route says which part asked; that the reply then has the
 * shape of a Neighbor answer is the protocol's (an answer answers the question of its id)
 * @template V
 * @param {Route} found - The route of the question it replies to
 * @param {Reply<V>} _reply - The reply
 * @returns {_reply is Reply<V> & NavigationInput} Whether navigation asked it
 */
function navigationReply(found, _reply) {
  return found.module === NAVIGATION
}

/**
 * @param {Readonly<{ navigation: NavigationState, waiting: readonly unknown[] }>} state - The state
 * @param {boolean} queues - Whether the command is a move of the active option, which queues in navigation itself
 * @returns {boolean} Whether a command can take effect now, as far as navigation and the commands before it go:
 *   nothing waits before it, and a move of the active option isn't out unless the command queues behind it
 */
function navigationReady(state, queues) {
  return state.waiting.length === 0 && (queues || !navigation.moving(state.navigation))
}

export { navigationReady, navigationReply, toNavigation }
