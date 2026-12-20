/**
 * Reordering by drag, composed into a windowed listbox: pointer input goes to the drag gesture as it is; its Gap
 * questions are answered from where the options are drawn (listbox-windowing.js), and its Drop questions in place,
 * over the collection as it shows, the change a drop makes being one to the order (listbox-order.js), or let out, the
 * drop then being the host's. A widget composing it has a drag under way aim again when the order changes and when
 * the view scrolls, keeps the option dragged drawn, and shifts the options with `shiftOf`.
 */

import { displacement } from '@pterror/interact-behavior/displacement'
import { drag } from '@pterror/interact-behavior/drag'
import { windowing } from '@pterror/interact-behavior/windowing'

import { groupedPlace } from './listbox-groups.js'
import { reordered } from './listbox-order.js'
import { drawnRects } from './listbox-windowing.js'
import { canceled, route } from './routes.js'

/** @import { OrderOp } from '@pterror/interact-behavior/apply-order' */
/**
 * @import { Cancel, DragEffect, DragInput, DragState, DropQuestion, GapQuestion, PointerEffect }
 *   from '@pterror/interact-behavior/drag'
 */
/** @import { ItemRect, ListLanding } from '@pterror/interact-behavior/half-gap' */
/** @import { ItemId } from '@pterror/interact-behavior/view' */
/** @import { OrderImplementations, OrderOut, OrderParts, OrderWiring } from './listbox-order.js' */
/** @import { WindowingImplementations, WindowingParts } from './listbox-windowing.js' */
/** @import { Reply, Result, Route } from './routes.js' */

/** @typedef {number} i53 */

/** The part that asks the drag's questions, in the routes */
const DRAG = 'drag'

/**
 * What of a widget's state the drag reads and writes: its state, where the view was scrolled to when the press began,
 * the order, and what windowing draws
 * @typedef {WindowingParts & OrderParts & Readonly<{ drag: DragState<ListLanding>, pressStart: number }>} DragParts
 */

/**
 * What leaves the widget from the drag: its questions and their cancels, and its requests of the renderer
 * @typedef {GapQuestion | DropQuestion<ListLanding> | Cancel | PointerEffect} DragOut
 */

/**
 * The implementations the drag is wired with: Gap, given the options drawn where the layout puts them, which lands a
 * drag along `axis`; Drop, which gives the change to the order a drop makes (`null` from it refuses the drop); each
 * `null` to let its questions out
 * @template C
 * @typedef {Readonly<{
 *   gap: ((rects: readonly ItemRect[], axis: 'x' | 'y', point: Readonly<{ x: number, y: number }>) =>
 *     ListLanding | null) | null,
 *   drop: ((collection: C, item: ItemId, landing: ListLanding) => OrderOp | null) | null,
 * }>} DragImplementations
 */

/**
 * Hands the drag an input: a Gap is answered from where the options are drawn, and a local Drop's change is made as
 * the order's
 * @template {DragParts} S
 * @template {DragImplementations<S['shown']>
 *   & OrderImplementations<S['collection']>
 *   & WindowingImplementations<S['shown'], S['layout']>} I
 * @template E
 * @param {OrderWiring<I, S, E | DragOut>} w - The widget's wiring
 * @param {I} impl - The implementations
 * @param {S} state - The state
 * @param {DragInput<ListLanding>} input - The input
 * @param {readonly (E | DragOut | OrderOut)[]} out - Effects so far
 * @returns {Result<S, E | DragOut | OrderOut>} The state after
 */
function toDrag(w, impl, state, input, out) {
  const [next, effects] = drag.step(state.drag, input)
  /** @type {Result<S, E | DragOut | OrderOut>} */
  const initial = [{ ...state, drag: next }, out]
  return effects.reduce((handled, effect) => dragEffect(w, impl, handled[0], effect, handled[1]), initial)
}

/**
 * A drag effect: a Gap is answered from where the options are drawn, and a local Drop's change is made as the order's
 * @template {DragParts} S
 * @template {DragImplementations<S['shown']>
 *   & OrderImplementations<S['collection']>
 *   & WindowingImplementations<S['shown'], S['layout']>} I
 * @template E
 * @param {OrderWiring<I, S, E | DragOut>} w - The widget's wiring
 * @param {I} impl - The implementations
 * @param {S} state - The state
 * @param {DragEffect<ListLanding>} effect - An effect
 * @param {readonly (E | DragOut | OrderOut)[]} out - Effects so far
 * @returns {Result<S, E | DragOut | OrderOut>} The state after
 */
function dragEffect(w, impl, state, effect, out) {
  if ('cancel' in effect) {
    return canceled(state, DRAG, effect.cancel, out)
  }
  if (!('question' in effect)) {
    return [state, [...out, effect]]
  }
  if (effect.question === 'drop') {
    const local = impl.drop
    if (local === null) {
      const [routed, id] = route(state, DRAG, effect.id)
      return [routed, [...out, { ...effect, id }]]
    }
    const op = local(state.shown, effect.item, effect.landing)
    if (op === null) {
      return toDrag(w, impl, state, { answer: effect.id, more: false, value: false }, out)
    }
    const [moved, more] = reordered(w, impl, state, op, out)
    return toDrag(w, impl, moved, { answer: effect.id, more: false, value: true }, more)
  }
  const local = impl.gap
  if (local === null) {
    const [routed, id] = route(state, DRAG, effect.id)
    return [routed, [...out, { ...effect, id }]]
  }
  const value = local(drawnRects(impl, state), 'y', effect.point)
  return toDrag(w, impl, state, { answer: effect.id, more: false, value }, out)
}

/**
 * Whether a reply is to a question the drag asked (as navigationReply in listbox-navigation.js)
 * @template V
 * @param {Route} found - The route of the question it replies to
 * @param {Reply<V>} _reply - The reply
 * @returns {_reply is Reply<V> & DragInput<ListLanding>} Whether the drag asked it
 */
function dragReply(found, _reply) {
  return found.module === DRAG
}

/**
 * @param {Readonly<{ drag: DragState<ListLanding> }>} state - The state
 * @returns {boolean} Whether an option is being dragged
 */
function dragging(state) {
  return drag.phase(state.drag) === 'moving'
}

/**
 * How far an option is shifted while one is dragged: the dragged one with the pointer (and the scrolling since the
 * press), one in the way by a place towards where the dragged one leaves
 * @template {DragParts} S
 * @template {WindowingImplementations<S['shown'], S['layout']>} I
 * @param {I} impl - The implementations
 * @param {S} state - The state
 * @param {ItemId} item - The option
 * @param {i53} rank - Its rank
 * @returns {Readonly<{ x: number, y: number }> | null} The shift, or `null` for none
 */
function shiftOf(impl, state, item, rank) {
  const dragged = drag.dragged(state.drag)
  if (dragged === null) {
    return null
  }
  const pressed = drag.pressedAt(state.drag)
  const pointer = drag.pointerAt(state.drag)
  if (item === dragged) {
    return pressed === null || pointer === null
      ? null
      : { x: pointer.x - pressed.x, y: pointer.y - pressed.y + state.start - state.pressStart }
  }
  const landing = drag.landing(state.drag)
  const from = windowing.rankOf(state.windowing, dragged)
  const target = landing === null ? null : windowing.rankOf(state.windowing, landing.target)
  if (landing === null || from === null || target === null) {
    return null
  }
  const by = displacement(rank, from, target, landing.after)
  if (by === 0) {
    return null
  }
  const there = groupedPlace(impl.layout, state.layout, state.runs, by > 0 ? rank + 1 : rank - 1)
  const here = groupedPlace(impl.layout, state.layout, state.runs, rank)
  return { x: there.x - here.x, y: there.y - here.y }
}

export { dragReply, dragging, shiftOf, toDrag }
