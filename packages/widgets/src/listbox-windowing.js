/**
 * Windowing, composed into a listbox: only the options near the view are drawn, each where a layout places it.
 * visibleRanks asks the layout which ranks lie in the pixels in view (always answered in place: the layout is local),
 * and windowing asks which options are at the ranks around them, and where the options it tracks are (ItemsAt and
 * Locate, answered in place over the collection as it shows, or let out). A widget composing it tells it the pixels in
 * view as the renderer scrolls and measures, the count when the collection changes, the options to keep drawn
 * (`track`) and the ranks in view (`inView`) when they change, and that the order changed (`changed`).
 */

import { visibleRanks } from '@pterror/interact-behavior/visible-ranks'
import { windowing } from '@pterror/interact-behavior/windowing'

import { groupedPlace, groupedRanksIn } from './listbox-groups.js'
import { canceled, route } from './routes.js'

/** @import { ItemRect } from '@pterror/interact-behavior/half-gap' */
/** @import { ItemId, Rect } from '@pterror/interact-behavior/view' */
/**
 * @import { Cancel, VisibleRanksEffect, VisibleRanksInput, VisibleRanksState } from '@pterror/interact-behavior/visible-ranks'
 */
/**
 * @import { ItemsAtQuestion, LocateQuestion, WindowingEffect, WindowingInput, WindowingState }
 *   from '@pterror/interact-behavior/windowing'
 */
/** @import { Reply, Result, Route, Routed } from './routes.js' */
/** @import { Run } from './listbox-groups.js' */

/** @typedef {number} i32 */
/** @typedef {number} i53 */

/** The parts that ask windowing's and visible ranks' questions, in the routes */
const WINDOWING = 'windowing'
const RANKS = 'ranks'

/**
 * Ranks from `from` up to `to`
 * @typedef {Readonly<{ from: i53, to: i53 }>} Ranks
 */

/**
 * A layout of the options, over its data `L`: the ranks whose places lie in some pixels (RanksIn), where a rank goes
 * (Place, its option's rect in the view), and how far they all reach (Extent). `rows` and `measuredRows` are layouts
 * @template L
 * @typedef {Readonly<{
 *   ranksIn: (layout: L, start: number, end: number, count: i53) => Ranks,
 *   place: (layout: L, rank: i53) => Rect,
 *   extent: (layout: L, count: i53) => Readonly<{ height: number }>,
 * }>} Layout
 */

/**
 * What of a widget's state windowing reads and writes: the states of visible ranks and windowing, the layout's data,
 * the pixels in view along the list and the list's width, the collection as it shows and its runs of groups' options
 * (listbox-groups.js, whose headers take rows of the layout), and the routes
 * @typedef {Routed & Readonly<{
 *   ranks: VisibleRanksState,
 *   windowing: WindowingState,
 *   layout: unknown,
 *   start: number,
 *   end: number,
 *   width: number,
 *   shown: unknown,
 *   runs: readonly Run[],
 * }>} WindowingParts
 */

/**
 * What leaves the widget from windowing: its questions and their cancels
 * @typedef {ItemsAtQuestion | LocateQuestion | Cancel} WindowingOut
 */

/**
 * The implementations windowing is wired with: ItemsAt and Locate (`null` lets their questions out), and the layout
 * @template C, L
 * @typedef {Readonly<{
 *   itemsAt: ((collection: C, from: i53, to: i53) => readonly ItemId[]) | null,
 *   locate: ((collection: C, item: ItemId) => i53 | null) | null,
 *   layout: Layout<L>,
 * }>} WindowingImplementations
 */

/**
 * Hands visible ranks an input; the layout answers its questions at once
 * @template {WindowingParts} S
 * @template {WindowingImplementations<S['shown'], S['layout']>} I
 * @template E
 * @param {I} impl - The implementations
 * @param {S} state - The state
 * @param {VisibleRanksInput} input - The input
 * @param {readonly (E | WindowingOut)[]} out - Effects so far
 * @returns {Result<S, E | WindowingOut>} The state after
 */
function toRanks(impl, state, input, out) {
  const [next, effects] = visibleRanks.step(state.ranks, input)
  /** @type {Result<S, E | WindowingOut>} */
  const initial = [{ ...state, ranks: next }, out]
  return effects.reduce((handled, effect) => ranksEffect(impl, handled[0], effect, handled[1]), initial)
}

/**
 * @template {WindowingParts} S
 * @template {WindowingImplementations<S['shown'], S['layout']>} I
 * @template E
 * @param {I} impl - The implementations
 * @param {S} state - The state
 * @param {VisibleRanksEffect} effect - A visible ranks effect
 * @param {readonly (E | WindowingOut)[]} out - Effects so far
 * @returns {Result<S, E | WindowingOut>} The state after: the layout answers at once
 */
function ranksEffect(impl, state, effect, out) {
  if ('cancel' in effect) {
    return canceled(state, RANKS, effect.cancel, out)
  }
  const value = groupedRanksIn(impl.layout, state.layout, state.runs, effect.start, effect.end, effect.count)
  return toRanks(impl, state, { answer: effect.id, more: false, value }, out)
}

/**
 * Hands windowing an input: its questions are answered in place or let out
 * @template {WindowingParts} S
 * @template {WindowingImplementations<S['shown'], S['layout']>} I
 * @template E
 * @param {I} impl - The implementations
 * @param {S} state - The state
 * @param {WindowingInput} input - The input
 * @param {readonly (E | WindowingOut)[]} out - Effects so far
 * @returns {Result<S, E | WindowingOut>} The state after
 */
function toWindowing(impl, state, input, out) {
  const [next, effects] = windowing.step(state.windowing, input)
  /** @type {Result<S, E | WindowingOut>} */
  const initial = [{ ...state, windowing: next }, out]
  return effects.reduce((handled, effect) => windowingEffect(impl, handled[0], effect, handled[1]), initial)
}

/**
 * @template {WindowingParts} S
 * @template {WindowingImplementations<S['shown'], S['layout']>} I
 * @template E
 * @param {I} impl - The implementations
 * @param {S} state - The state
 * @param {WindowingEffect} effect - A windowing effect
 * @param {readonly (E | WindowingOut)[]} out - Effects so far
 * @returns {Result<S, E | WindowingOut>} The state after
 */
function windowingEffect(impl, state, effect, out) {
  if ('cancel' in effect) {
    return canceled(state, WINDOWING, effect.cancel, out)
  }
  if (effect.question === 'itemsAt' && impl.itemsAt !== null) {
    const value = { from: effect.from, items: impl.itemsAt(state.shown, effect.from, effect.to) }
    return toWindowing(impl, state, { answer: effect.id, more: false, value }, out)
  }
  if (effect.question === 'locate' && impl.locate !== null) {
    const value = { rank: impl.locate(state.shown, effect.item) }
    return toWindowing(impl, state, { answer: effect.id, more: false, value }, out)
  }
  const [routed, id] = route(state, WINDOWING, effect.id)
  return [routed, [...out, { ...effect, id }]]
}

/**
 * Whether a reply is to a question visible ranks asked (as navigationReply in listbox-navigation.js)
 * @template V
 * @param {Route} found - The route of the question it replies to
 * @param {Reply<V>} _reply - The reply
 * @returns {_reply is Reply<V> & VisibleRanksInput} Whether visible ranks asked it
 */
function ranksReply(found, _reply) {
  return found.module === RANKS
}

/**
 * Whether a reply is to a question windowing asked (as navigationReply in listbox-navigation.js)
 * @template V
 * @param {Route} found - The route of the question it replies to
 * @param {Reply<V>} _reply - The reply
 * @returns {_reply is Reply<V> & WindowingInput} Whether windowing asked it
 */
function windowingReply(found, _reply) {
  return found.module === WINDOWING
}

/**
 * Where the drawn options are laid out, in the renderer's units from the listbox's start edges (the view scrolled to
 * `start`)
 * @template {WindowingParts} S
 * @template {WindowingImplementations<S['shown'], S['layout']>} I
 * @param {I} impl - The implementations
 * @param {S} state - The state
 * @returns {readonly ItemRect[]} Each drawn option's place
 */
function drawnRects(impl, state) {
  return windowing.drawn(state.windowing).map(({ item, rank }) => {
    const place = groupedPlace(impl.layout, state.layout, state.runs, rank)
    return { height: place.height ?? 0, item, width: place.width ?? state.width, x: place.x, y: place.y - state.start }
  })
}

/**
 * @param {Readonly<{ ranks: VisibleRanksState }>} state - The state
 * @param {boolean} forward - Whether it moves forward
 * @returns {i32} How far a page moves: the options in view (at least one, at most the largest i32), back if not forward
 */
function pageOf(state, forward) {
  const ranks = visibleRanks.ranks(state.ranks)
  const page = Math.min(Math.max(ranks.to - ranks.from, 1), 2_147_483_647)
  return forward ? page : -page
}

export { drawnRects, pageOf, ranksEffect, ranksReply, toRanks, toWindowing, windowingReply }
