/**
 * The listbox of the WAI-ARIA APG (https://www.w3.org/WAI/ARIA/apg/patterns/listbox/), with any number of options
 * selected, composed by hand from behavior's modules: navigation moves the active option, typeahead finds options by
 * text typed, rangeSelection keeps the selection as intervals, visibleRanks and windowing draw only the options near
 * the view, reorder moves an option by moves and drag moves one with the pointer, and two optimistic values hold the
 * order and the selection with the changes the app hasn't settled.
 *
 * Every implementation is a parameter (`listbox(implementations)`). A question whose implementation is given is
 * answered inside the step that asks it, so the module sees its answer before the step returns; a question whose
 * implementation is `null` leaves the widget, under an id unique among the questions the widget has out, and its
 * answers, however late or in however many parts, come back as input. The layout is always local: the view places each
 * option with it.
 *
 * Commands are the listbox's moves (`ListboxCommand`); which input makes which command is the bindings' (see
 * listbox-bindings.js), and nothing here names a key. Pointer input goes to the drag gesture as it is.
 */

import { displacement } from '@pterror/interact-behavior/displacement'
import { drag } from '@pterror/interact-behavior/drag'
import { navigation } from '@pterror/interact-behavior/navigation'
import { optimistic } from '@pterror/interact-behavior/optimistic'
import { rangeSelection } from '@pterror/interact-behavior/range-selection'
import { reorder } from '@pterror/interact-behavior/reorder'
import { typeahead } from '@pterror/interact-behavior/typeahead'
import { part } from '@pterror/interact-behavior/view'
import { visibleRanks } from '@pterror/interact-behavior/visible-ranks'
import { windowing } from '@pterror/interact-behavior/windowing'

/** @import { OrderOp } from '@pterror/interact-behavior/apply-order' */
/** @import { DragEffect, DragInput, DragResult, DragState, PointerInput } from '@pterror/interact-behavior/drag' */
/** @import { ItemRect, ListLanding } from '@pterror/interact-behavior/half-gap' */
/** @import { NavigationEffect, NavigationInput, NavigationState } from '@pterror/interact-behavior/navigation' */
/** @import { ChangeEffect, OptimisticState } from '@pterror/interact-behavior/optimistic' */
/**
 * @import {
 *   Interval,
 *   IntervalOp,
 *   Placement,
 *   RangeSelectionEffect,
 *   RangeSelectionInput,
 *   RangeSelectionState,
 * } from '@pterror/interact-behavior/range-selection'
 */
/** @import { ReorderEffect, ReorderInput, ReorderState } from '@pterror/interact-behavior/reorder' */
/** @import { TypeaheadEffect, TypeaheadInput, TypeaheadState } from '@pterror/interact-behavior/typeahead' */
/** @import { ItemId, Part, Rect, Ref, View } from '@pterror/interact-behavior/view' */
/**
 * @import { VisibleRanksEffect, VisibleRanksInput, VisibleRanksState } from '@pterror/interact-behavior/visible-ranks'
 */
/**
 * @import { ItemsAtValue, LocateValue, Placed, WindowingEffect, WindowingInput, WindowingState }
 *   from '@pterror/interact-behavior/windowing'
 */

/** @typedef {number} i32 */
/** @typedef {number} i53 */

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
 * The implementations a listbox over a collection `C`, laid out by data `L`, is wired with. Each question an
 * implementation answers is answered in place, over the collection as it shows (the app's, with the order changes not
 * yet settled applied); `null` lets that question leave the widget, for the host to answer. `gap` is given the options
 * drawn where the layout puts them, and lands a drag along `axis`. `drop` gives the order change a drag's drop makes,
 * which the listbox makes as the order's (`null` from it refuses the drop); let out, the drop is the host's, and the
 * order shown changes when the app's collection does. `applyOrder` and `applySelection` are the `apply` of the two
 * optimistic values
 * @template C, L
 * @typedef {Readonly<{
 *   neighbor: ((collection: C, from: ItemId | null, by: i32) => ItemId | null) | null,
 *   find: ((collection: C, prefix: string, from: ItemId | null, next: boolean) => ItemId | null) | null,
 *   compare: ((collection: C, a: ItemId, b: ItemId) => i32 | null) | null,
 *   itemsAt: ((collection: C, from: i53, to: i53) => readonly ItemId[]) | null,
 *   locate: ((collection: C, item: ItemId) => i53 | null) | null,
 *   gap: ((rects: readonly ItemRect[], axis: 'x' | 'y', point: Readonly<{ x: number, y: number }>) =>
 *     ListLanding | null) | null,
 *   drop: ((collection: C, item: ItemId, landing: ListLanding) => OrderOp | null) | null,
 *   layout: Layout<L>,
 *   applyOrder: (collection: C, op: OrderOp) => C,
 *   applySelection: (intervals: readonly Interval[], op: IntervalOp) => readonly Interval[],
 * }>} ListboxImplementations
 */

/**
 * What a listbox starts from. `collection` and `selected` are the app's values, and `count` how many options there are;
 * `active` the option active at first. `layout` is the layout's data; `start`, `end` and `width` the pixels in view
 * along the list and the list's width, until the renderer measures them. `overscan` is how many screens to draw beyond
 * the view each way, `pause` how long typed text is kept, `threshold` how far a press moves before it drags (in the
 * renderer's units, on the clock of the inputs' `now`). `label` is the listbox's accessible name, if it has no visible
 * one
 * @template C, L
 * @typedef {Readonly<{
 *   collection: C,
 *   count: i53,
 *   selected: readonly Interval[],
 *   active: ItemId | null,
 *   layout: L,
 *   start: number,
 *   end: number,
 *   width: number,
 *   overscan: i53,
 *   pause: number,
 *   threshold: number,
 *   label: string | null,
 * }>} ListboxParams
 */

/**
 * The listbox's moves, which bindings give it. `next`, `previous`, `first`, `last`, `pageNext` and `pagePrevious` move
 * the active option; `toggle` selects or unselects it; `extendNext`, `extendPrevious`, `extendFirst` and `extendLast`
 * move it and select from the anchor (the option last toggled) to it; `extendToActive` selects from the anchor to the
 * active option; `selectAll` selects every option; `moveNext`, `movePrevious`, `moveFirst` and `moveLast` reorder the
 * active option; `type` types the command's text for typeahead; `pick` makes the command's option active and toggles
 * it, and `extendPick` makes it active and selects from the anchor to it; `cancel` calls off a drag, typing, the moves
 * under way and the commands waiting; `retry` asks again what failed.
 *
 * Commands take effect in the order they are given, whenever answers come: one that reads the active option, or what
 * typeahead finds, waits while a move or a find is out, and every command after it waits behind it. Moves of the
 * active option queue in navigation itself. A move or find that fails drops the commands waiting for it
 * @typedef {'next'
 *   | 'previous'
 *   | 'first'
 *   | 'last'
 *   | 'pageNext'
 *   | 'pagePrevious'
 *   | 'toggle'
 *   | 'extendNext'
 *   | 'extendPrevious'
 *   | 'extendFirst'
 *   | 'extendLast'
 *   | 'extendToActive'
 *   | 'selectAll'
 *   | 'moveNext'
 *   | 'movePrevious'
 *   | 'moveFirst'
 *   | 'moveLast'
 *   | 'type'
 *   | 'pick'
 *   | 'extendPick'
 *   | 'cancel'
 *   | 'retry'} ListboxCommand
 */

/**
 * A command, with what the input that made it says: the option it hit (`null`: none), the text it types (`''`: none),
 * and when
 * @typedef {Readonly<{ type: 'command', command: ListboxCommand, item: ItemId | null, text: string, now: number }>}
 *   CommandInput
 */

/**
 * The renderer's facts: focus moved by the platform, a part scrolled (pixels from its start), a part measured
 * @typedef {Readonly<{ type: 'focused', part: Ref | null }>
 *   | Readonly<{ type: 'scrolled', part: string, item: ItemId | null, x: number, y: number, byPerson: boolean }>
 *   | Readonly<{ type: 'measured', part: string, item: ItemId | null, width: number, height: number }>} RendererFact
 */

/**
 * What an answer to a question the listbox let out holds, by the question: a `neighbor`'s or `find`'s item, a
 * `compare`'s placements, an `itemsAt`'s items, a `locate`'s rank, a `ranksIn`'s ranks, a `gap`'s landing, whether a
 * `drop` moved the option
 * @typedef {ItemId | null | readonly Placement[] | ItemsAtValue | LocateValue | Ranks | ListLanding | boolean}
 *   AnswerValue
 */

/**
 * A reply to a question the listbox let out: an answer or a part of one, a failure, or the end of a stream
 * @typedef {Readonly<{ answer: i53, value: AnswerValue, more: boolean }>
 *   | Readonly<{ failed: i53, error: string }>
 *   | Readonly<{ ended: i53 }>} Reply
 */

/**
 * The listbox's input: a command; pointer input for the drag; the renderer's facts; the time; the app's values when
 * they change (the collection and how many options it has, the selection); a change settled, by the value it changed
 * and its id; `stop`, which gives up every question out; and replies
 * @template C
 * @typedef {CommandInput
 *   | PointerInput
 *   | RendererFact
 *   | Readonly<{ type: 'time', now: number }>
 *   | Readonly<{ type: 'collection', collection: C, count: i53 }>
 *   | Readonly<{ type: 'selected', intervals: readonly Interval[] }>
 *   | Readonly<{ type: 'confirmed' | 'rejected', value: 'order' | 'selection', id: i53 }>
 *   | Readonly<{ type: 'stop' }>
 *   | Reply} ListboxInput
 */

/**
 * A change for the app: to the order, or to the selection, with its id
 * @typedef {Readonly<{ type: 'change', value: 'order', id: i53, op: OrderOp }>
 *   | Readonly<{ type: 'change', value: 'selection', id: i53, op: IntervalOp }>} ListboxChange
 */

/**
 * An announcement, by message id (listbox-messages.js words them): `moved` when an option is reordered, `selectedAll`
 * with how many options there are
 * @typedef {Readonly<{
 *   type: 'announce',
 *   message: 'moved',
 *   values: Readonly<{ item: ItemId, target: ItemId, after: boolean }>,
 * }>
 *   | Readonly<{ type: 'announce', message: 'selectedAll', values: Readonly<{ count: i53 }> }>} ListboxAnnounce
 */

/**
 * What leaves the listbox: the questions it lets out and their cancels (ids are the listbox's), the changes, timers,
 * the drag's requests of the renderer, and announcements
 * @typedef {Exclude<NavigationEffect | TypeaheadEffect | RangeSelectionEffect | VisibleRanksEffect | WindowingEffect
 *     | ReorderEffect | DragEffect<ListLanding>, ChangeEffect<IntervalOp> | Readonly<{ type: 'change' }>
 *     | Readonly<{ type: 'reorder' }> | Readonly<{ type: 'found' }>>
 *   | ListboxChange
 *   | ListboxAnnounce} ListboxEffect
 */

/**
 * The part modules that ask questions
 * @typedef {'navigation' | 'typeahead' | 'selection' | 'ranks' | 'windowing' | 'reorder' | 'drag'} Asker
 */

/**
 * A question let out: the id it left under, the module that asked it, and that module's id for it
 * @typedef {Readonly<{ id: i53, module: Asker, inner: i53 }>} Route
 */

/**
 * What the modules that follow others were last told: the items windowing tracks, the ranks in view it draws around,
 * and the items whose selection rangeSelection reads
 * @typedef {Readonly<{ tracked: readonly ItemId[], ranks: Ranks, drawn: readonly ItemId[] }>} Told
 */

/**
 * Each module's state by field; the app's values and the collection as it shows; the layout's data and the pixels in
 * view; the anchor of range selection, and for each navigation move out whether it extends the selection when it
 * lands; the commands waiting, in order; focus; the time last told; the questions let out; what the following modules
 * were last told
 * @template C, L
 * @typedef {Readonly<{
 *   navigation: NavigationState,
 *   typeahead: TypeaheadState,
 *   selection: RangeSelectionState,
 *   ranks: VisibleRanksState,
 *   windowing: WindowingState,
 *   reorder: ReorderState,
 *   drag: DragState<ListLanding>,
 *   order: OptimisticState<OrderOp>,
 *   chosen: OptimisticState<IntervalOp>,
 *   collection: C,
 *   shown: C,
 *   count: i53,
 *   selected: readonly Interval[],
 *   layout: L,
 *   start: number,
 *   end: number,
 *   width: number,
 *   pressStart: number,
 *   anchor: ItemId | null,
 *   follows: readonly boolean[],
 *   waiting: readonly CommandInput[],
 *   focus: Ref | null,
 *   now: number,
 *   routes: readonly Route[],
 *   last: i53,
 *   told: Told,
 * }>} ListboxState
 */

/**
 * @template C, L
 * @typedef {readonly [ListboxState<C, L>, readonly ListboxEffect[]]} ListboxResult
 */

/** The id of the root part, which is the listbox */
const ROOT = 'listbox'
/** The id of the options, one drawn per item */
const OPTION = 'option'
/** The collection the host draws options' content from */
const OPTIONS = 'options'

/**
 * @param {readonly ItemId[]} one - Items
 * @param {readonly ItemId[]} other - Items
 * @returns {boolean} Whether they are the same items in the same order
 */
function sameItems(one, other) {
  return one.length === other.length && one.every((item, at) => (other[at] ?? null) === item)
}

/**
 * @template C, L
 * @param {ListboxImplementations<C, L>} impl - The implementations
 * @param {C} collection - The app's collection
 * @param {OptimisticState<OrderOp>} order - The order's changes
 * @returns {C} The collection as it shows: the changes not yet settled applied, in order
 */
function shownOrder(impl, collection, order) {
  return optimistic.unsettled(order).reduce((value, change) => impl.applyOrder(value, change.op), collection)
}

/**
 * @template C, L
 * @param {ListboxImplementations<C, L>} impl - The implementations
 * @param {ListboxState<C, L>} state - The state
 * @returns {readonly Interval[]} The selection as it shows: the changes not yet settled applied, in order
 */
function shownSelection(impl, state) {
  return optimistic
    .unsettled(state.chosen)
    .reduce((value, change) => impl.applySelection(value, change.op), state.selected)
}

/**
 * Lets a module's question out under an id of the listbox's
 * @template C, L
 * @param {ListboxState<C, L>} state - The state
 * @param {Asker} module - The module asking
 * @param {i53} inner - Its id for the question
 * @returns {readonly [ListboxState<C, L>, i53]} The state, with the route, and the id the question leaves under
 */
function route(state, module, inner) {
  const id = state.last + 1
  return [{ ...state, last: id, routes: [...state.routes, { id, inner, module }] }, id]
}

/**
 * A module's cancel, as the listbox's: it reaches the host only for a question that was let out
 * @template C, L
 * @param {ListboxState<C, L>} state - The state
 * @param {Asker} module - The module
 * @param {i53} inner - Its id for the question it gives up
 * @param {readonly ListboxEffect[]} out - Effects so far
 * @returns {ListboxResult<C, L>} The state without the route, and the cancel if there was one
 */
function canceled(state, module, inner, out) {
  const found = state.routes.find((one) => one.module === module && one.inner === inner)
  if (found === undefined) {
    return [state, out]
  }
  return [{ ...state, routes: state.routes.filter((one) => one.id !== found.id) }, [...out, { cancel: found.id }]]
}

/**
 * @param {Reply} reply - A reply
 * @param {i53} id - The id to give it
 * @returns {Reply} The same reply to the question of that id
 */
function withId(reply, id) {
  if ('answer' in reply) {
    return { answer: id, more: reply.more, value: reply.value }
  }
  return 'failed' in reply ? { error: reply.error, failed: id } : { ended: id }
}

/**
 * @param {Reply} reply - A reply
 * @returns {i53} The question it replies to
 */
function repliesTo(reply) {
  if ('answer' in reply) {
    return reply.answer
  }
  return 'failed' in reply ? reply.failed : reply.ended
}

/**
 * Hands navigation an input. A move that extends the selection extends it from the anchor to the option each answer
 * makes active, until the move is done. A move that fails drops the moves queued behind it, and the commands waiting
 * @template C, L
 * @param {ListboxImplementations<C, L>} impl - The implementations
 * @param {ListboxState<C, L>} state - The state
 * @param {NavigationInput} input - The input
 * @param {boolean} extending - For a move: whether it extends the selection
 * @param {readonly ListboxEffect[]} out - Effects so far
 * @returns {ListboxResult<C, L>} The state after
 */
function toNavigation(impl, state, input, extending, out) {
  const [next, effects] = navigation.step(state.navigation, input)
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
  const moved = { ...state, follows, navigation: next, waiting: 'failed' in input ? [] : state.waiting }
  /** @type {ListboxResult<C, L>} */
  const initial = [moved, out]
  const [asked, made] = effects.reduce(
    (handled, effect) => navigationEffect(impl, handled[0], effect, handled[1]),
    initial,
  )
  return lands && (state.follows[0] ?? false) ? extendToActive(impl, asked, made) : [asked, made]
}

/**
 * @template C, L
 * @param {ListboxImplementations<C, L>} impl - The implementations
 * @param {ListboxState<C, L>} state - The state
 * @param {NavigationEffect} effect - A navigation effect
 * @param {readonly ListboxEffect[]} out - Effects so far
 * @returns {ListboxResult<C, L>} The state after
 */
function navigationEffect(impl, state, effect, out) {
  if ('cancel' in effect) {
    return canceled(state, 'navigation', effect.cancel, out)
  }
  const local = impl.neighbor
  if (local !== null) {
    const value = local(state.shown, effect.from, effect.by)
    return toNavigation(impl, state, { answer: effect.id, more: false, value }, false, out)
  }
  const [routed, id] = route(state, 'navigation', effect.id)
  return [routed, [...out, { ...effect, id }]]
}

/**
 * Selects from the anchor to the active option; with no anchor, the active option becomes it
 * @template C, L
 * @param {ListboxImplementations<C, L>} impl - The implementations
 * @param {ListboxState<C, L>} state - The state
 * @param {readonly ListboxEffect[]} out - Effects so far
 * @returns {ListboxResult<C, L>} The state after
 */
function extendToActive(impl, state, out) {
  const active = navigation.active(state.navigation)
  if (active === null) {
    return [state, out]
  }
  const anchor = state.anchor ?? active
  return toSelection(impl, { ...state, anchor }, { anchor, item: active, type: 'extend' }, out)
}

/**
 * Hands typeahead an input. A find that fails drops the commands waiting for it
 * @template C, L
 * @param {ListboxImplementations<C, L>} impl - The implementations
 * @param {ListboxState<C, L>} state - The state
 * @param {TypeaheadInput} input - The input
 * @param {readonly ListboxEffect[]} out - Effects so far
 * @returns {ListboxResult<C, L>} The state after
 */
function toTypeahead(impl, state, input, out) {
  const [next, effects] = typeahead.step(state.typeahead, input)
  const waiting = 'failed' in input ? [] : state.waiting
  /** @type {ListboxResult<C, L>} */
  const initial = [{ ...state, typeahead: next, waiting }, out]
  return effects.reduce((handled, effect) => typeaheadEffect(impl, handled[0], effect, handled[1]), initial)
}

/**
 * The item typeahead found becomes active
 * @template C, L
 * @param {ListboxImplementations<C, L>} impl - The implementations
 * @param {ListboxState<C, L>} state - The state
 * @param {TypeaheadEffect} effect - A typeahead effect
 * @param {readonly ListboxEffect[]} out - Effects so far
 * @returns {ListboxResult<C, L>} The state after
 */
function typeaheadEffect(impl, state, effect, out) {
  if ('cancel' in effect) {
    return canceled(state, 'typeahead', effect.cancel, out)
  }
  if ('question' in effect) {
    const local = impl.find
    if (local !== null) {
      const value = local(state.shown, effect.prefix, effect.from, effect.next)
      return toTypeahead(impl, state, { answer: effect.id, more: false, value }, out)
    }
    const [routed, id] = route(state, 'typeahead', effect.id)
    return [routed, [...out, { ...effect, id }]]
  }
  if (effect.type === 'found') {
    return toNavigation(impl, state, { item: effect.item, type: 'toItem' }, false, out)
  }
  return [state, [...out, effect]]
}

/**
 * @template C, L
 * @param {ListboxImplementations<C, L>} impl - The implementations
 * @param {ListboxState<C, L>} state - The state
 * @param {RangeSelectionInput} input - The input
 * @param {readonly ListboxEffect[]} out - Effects so far
 * @returns {ListboxResult<C, L>} The state after
 */
function toSelection(impl, state, input, out) {
  const [next, effects] = rangeSelection.step(state.selection, input)
  /** @type {ListboxResult<C, L>} */
  const initial = [{ ...state, selection: next }, out]
  return effects.reduce((handled, effect) => selectionEffect(impl, handled[0], effect, handled[1]), initial)
}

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
 * @param {ChangeEffect<IntervalOp>} change - A change to the selection, as the optimistic value makes it
 * @returns {ListboxChange} It, for the app
 */
function selectionChange(change) {
  return { id: change.id, op: change.op, type: 'change', value: 'selection' }
}

/**
 * @param {ChangeEffect<OrderOp>} change - A change to the order, as the optimistic value makes it
 * @returns {ListboxChange} It, for the app
 */
function orderChange(change) {
  return { id: change.id, op: change.op, type: 'change', value: 'order' }
}

/**
 * A selection change becomes optimistic, and goes to the app
 * @template C, L
 * @param {ListboxImplementations<C, L>} impl - The implementations
 * @param {ListboxState<C, L>} state - The state
 * @param {RangeSelectionEffect} effect - A range selection effect
 * @param {readonly ListboxEffect[]} out - Effects so far
 * @returns {ListboxResult<C, L>} The state after
 */
function selectionEffect(impl, state, effect, out) {
  if ('cancel' in effect) {
    return canceled(state, 'selection', effect.cancel, out)
  }
  if ('question' in effect) {
    const local = impl.compare
    if (local !== null) {
      const value = placements(local, state.shown, effect.items, effect.others)
      return toSelection(impl, state, { answer: effect.id, more: false, value }, out)
    }
    const [routed, id] = route(state, 'selection', effect.id)
    return [routed, [...out, { ...effect, id }]]
  }
  const [chosen, changes] = optimistic.step(state.chosen, { op: effect.op, type: 'change' })
  return [{ ...state, chosen }, [...out, ...changes.map((change) => selectionChange(change))]]
}

/**
 * @template C, L
 * @param {ListboxImplementations<C, L>} impl - The implementations
 * @param {ListboxState<C, L>} state - The state
 * @param {VisibleRanksInput} input - The input
 * @param {readonly ListboxEffect[]} out - Effects so far
 * @returns {ListboxResult<C, L>} The state after
 */
function toRanks(impl, state, input, out) {
  const [next, effects] = visibleRanks.step(state.ranks, input)
  /** @type {ListboxResult<C, L>} */
  const initial = [{ ...state, ranks: next }, out]
  return effects.reduce((handled, effect) => ranksEffect(impl, handled[0], effect, handled[1]), initial)
}

/**
 * @template C, L
 * @param {ListboxImplementations<C, L>} impl - The implementations
 * @param {ListboxState<C, L>} state - The state
 * @param {VisibleRanksEffect} effect - A visible ranks effect
 * @param {readonly ListboxEffect[]} out - Effects so far
 * @returns {ListboxResult<C, L>} The state after: the layout answers at once
 */
function ranksEffect(impl, state, effect, out) {
  if ('cancel' in effect) {
    return canceled(state, 'ranks', effect.cancel, out)
  }
  const value = impl.layout.ranksIn(state.layout, effect.start, effect.end, effect.count)
  return toRanks(impl, state, { answer: effect.id, more: false, value }, out)
}

/**
 * @template C, L
 * @param {ListboxImplementations<C, L>} impl - The implementations
 * @param {ListboxState<C, L>} state - The state
 * @param {WindowingInput} input - The input
 * @param {readonly ListboxEffect[]} out - Effects so far
 * @returns {ListboxResult<C, L>} The state after
 */
function toWindowing(impl, state, input, out) {
  const [next, effects] = windowing.step(state.windowing, input)
  /** @type {ListboxResult<C, L>} */
  const initial = [{ ...state, windowing: next }, out]
  return effects.reduce((handled, effect) => windowingEffect(impl, handled[0], effect, handled[1]), initial)
}

/**
 * @template C, L
 * @param {ListboxImplementations<C, L>} impl - The implementations
 * @param {ListboxState<C, L>} state - The state
 * @param {WindowingEffect} effect - A windowing effect
 * @param {readonly ListboxEffect[]} out - Effects so far
 * @returns {ListboxResult<C, L>} The state after
 */
function windowingEffect(impl, state, effect, out) {
  if ('cancel' in effect) {
    return canceled(state, 'windowing', effect.cancel, out)
  }
  if (effect.question === 'itemsAt' && impl.itemsAt !== null) {
    const value = { from: effect.from, items: impl.itemsAt(state.shown, effect.from, effect.to) }
    return toWindowing(impl, state, { answer: effect.id, more: false, value }, out)
  }
  if (effect.question === 'locate' && impl.locate !== null) {
    const value = { rank: impl.locate(state.shown, effect.item) }
    return toWindowing(impl, state, { answer: effect.id, more: false, value }, out)
  }
  const [routed, id] = route(state, 'windowing', effect.id)
  return [routed, [...out, { ...effect, id }]]
}

/**
 * @template C, L
 * @param {ListboxImplementations<C, L>} impl - The implementations
 * @param {ListboxState<C, L>} state - The state
 * @param {ReorderInput} input - The input
 * @param {readonly ListboxEffect[]} out - Effects so far
 * @returns {ListboxResult<C, L>} The state after
 */
function toReorder(impl, state, input, out) {
  const [next, effects] = reorder.step(state.reorder, input)
  /** @type {ListboxResult<C, L>} */
  const initial = [{ ...state, reorder: next }, out]
  return effects.reduce((handled, effect) => reorderEffect(impl, handled[0], effect, handled[1]), initial)
}

/**
 * @template C, L
 * @param {ListboxImplementations<C, L>} impl - The implementations
 * @param {ListboxState<C, L>} state - The state
 * @param {ReorderEffect} effect - A reorder effect
 * @param {readonly ListboxEffect[]} out - Effects so far
 * @returns {ListboxResult<C, L>} The state after
 */
function reorderEffect(impl, state, effect, out) {
  if ('cancel' in effect) {
    return canceled(state, 'reorder', effect.cancel, out)
  }
  if ('question' in effect) {
    const local = impl.neighbor
    if (local !== null) {
      const value = local(state.shown, effect.from, effect.by)
      return toReorder(impl, state, { answer: effect.id, more: false, value }, out)
    }
    const [routed, id] = route(state, 'reorder', effect.id)
    return [routed, [...out, { ...effect, id }]]
  }
  return reordered(impl, state, { after: effect.after, item: effect.item, target: effect.target, type: 'reorder' }, out)
}

/**
 * An option is put next to another: the change becomes optimistic and goes to the app, and the modules that read the
 * order are told it changed
 * @template C, L
 * @param {ListboxImplementations<C, L>} impl - The implementations
 * @param {ListboxState<C, L>} state - The state
 * @param {OrderOp} op - The change
 * @param {readonly ListboxEffect[]} out - Effects so far
 * @returns {ListboxResult<C, L>} The state after
 */
function reordered(impl, state, op, out) {
  const [order, changes] = optimistic.step(state.order, { op, type: 'change' })
  /** @type {readonly ListboxEffect[]} */
  const made = [
    ...out,
    ...changes.map((change) => orderChange(change)),
    { message: 'moved', type: 'announce', values: { after: op.after, item: op.item, target: op.target } },
  ]
  return orderChanged(impl, { ...state, order }, made)
}

/**
 * The order as it shows may have changed (a change made or settled, the app's collection): windowing asks again,
 * range selection forgets its comparisons, and a drag under way aims again
 * @template C, L
 * @param {ListboxImplementations<C, L>} impl - The implementations
 * @param {ListboxState<C, L>} state - The state
 * @param {readonly ListboxEffect[]} out - Effects so far
 * @returns {ListboxResult<C, L>} The state after
 */
function orderChanged(impl, state, out) {
  const shown = { ...state, shown: shownOrder(impl, state.collection, state.order) }
  const [window, windowed] = toWindowing(impl, shown, { type: 'changed' }, out)
  const [compared, made] = toSelection(impl, window, { type: 'reordered' }, windowed)
  return drag.phase(compared.drag) === 'moving' ? toDrag(impl, compared, { type: 'aim' }, made) : [compared, made]
}

/**
 * @template C, L
 * @param {ListboxImplementations<C, L>} impl - The implementations
 * @param {ListboxState<C, L>} state - The state
 * @param {DragInput<ListLanding>} input - The input
 * @param {readonly ListboxEffect[]} out - Effects so far
 * @returns {ListboxResult<C, L>} The state after
 */
function toDrag(impl, state, input, out) {
  const [next, effects] = drag.step(state.drag, input)
  /** @type {ListboxResult<C, L>} */
  const initial = [{ ...state, drag: next }, out]
  return effects.reduce((handled, effect) => dragEffect(impl, handled[0], effect, handled[1]), initial)
}

/**
 * Where the drawn options are laid out, in the renderer's units from the listbox's start edges (the view scrolled to
 * `start`)
 * @template C, L
 * @param {ListboxImplementations<C, L>} impl - The implementations
 * @param {ListboxState<C, L>} state - The state
 * @returns {readonly ItemRect[]} Each drawn option's place
 */
function drawnRects(impl, state) {
  return windowing.drawn(state.windowing).map(({ item, rank }) => {
    const place = impl.layout.place(state.layout, rank)
    return { height: place.height ?? 0, item, width: place.width ?? state.width, x: place.x, y: place.y - state.start }
  })
}

/**
 * A drag's Gap is answered from where the options are drawn, and a local Drop's change is made as the order's
 * @template C, L
 * @param {ListboxImplementations<C, L>} impl - The implementations
 * @param {ListboxState<C, L>} state - The state
 * @param {DragEffect<ListLanding>} effect - A drag effect
 * @param {readonly ListboxEffect[]} out - Effects so far
 * @returns {ListboxResult<C, L>} The state after
 */
function dragEffect(impl, state, effect, out) {
  if ('cancel' in effect) {
    return canceled(state, 'drag', effect.cancel, out)
  }
  if ('question' in effect) {
    if (effect.question === 'drop') {
      const local = impl.drop
      if (local !== null) {
        const op = local(state.shown, effect.item, effect.landing)
        if (op === null) {
          return toDrag(impl, state, { answer: effect.id, more: false, value: false }, out)
        }
        const [moved, made] = reordered(impl, state, op, out)
        return toDrag(impl, moved, { answer: effect.id, more: false, value: true }, made)
      }
      const [routed, id] = route(state, 'drag', effect.id)
      return [routed, [...out, { ...effect, id }]]
    }
    const local = impl.gap
    if (local !== null) {
      const value = local(drawnRects(impl, state), 'y', effect.point)
      return toDrag(impl, state, { answer: effect.id, more: false, value }, out)
    }
    const [routed, id] = route(state, 'drag', effect.id)
    return [routed, [...out, { ...effect, id }]]
  }
  return [state, [...out, effect]]
}

/**
 * The input a reply to each module's question is, by the module
 * @typedef {Readonly<{
 *   navigation: NavigationInput,
 *   typeahead: TypeaheadInput,
 *   selection: RangeSelectionInput,
 *   ranks: VisibleRanksInput,
 *   windowing: WindowingInput,
 *   reorder: ReorderInput,
 *   drag: DragInput<ListLanding>,
 * }>} ReplyTo
 */

/**
 * Whether a reply is to a question a module asked. The route its id took says which module that is; that the reply
 * then has the shape of that question's answer is the protocol's (an answer answers the question of its id)
 * @template {Asker} M
 * @param {Route} found - The route of the question it replies to
 * @param {M} module - A module
 * @param {Reply} _reply - The reply
 * @returns {_reply is Reply & ReplyTo[M]} Whether the module asked it
 */
function repliesFor(found, module, _reply) {
  return found.module === module
}

/**
 * Hands a reply to the module whose question it answers, by its route; a reply to a question not out is dropped
 * @template C, L
 * @param {ListboxImplementations<C, L>} impl - The implementations
 * @param {ListboxState<C, L>} state - The state
 * @param {Reply} reply - The reply
 * @returns {ListboxResult<C, L>} The state after
 */
function replied(impl, state, reply) {
  const id = repliesTo(reply)
  const found = state.routes.find((one) => one.id === id)
  if (found === undefined) {
    return [state, []]
  }
  const settles = !('answer' in reply) || !reply.more
  const routed = settles ? { ...state, routes: state.routes.filter((one) => one.id !== id) } : state
  const inner = withId(reply, found.inner)
  if (repliesFor(found, 'navigation', inner)) {
    return toNavigation(impl, routed, inner, false, [])
  }
  if (repliesFor(found, 'typeahead', inner)) {
    return toTypeahead(impl, routed, inner, [])
  }
  if (repliesFor(found, 'selection', inner)) {
    return toSelection(impl, routed, inner, [])
  }
  if (repliesFor(found, 'ranks', inner)) {
    return toRanks(impl, routed, inner, [])
  }
  if (repliesFor(found, 'windowing', inner)) {
    return toWindowing(impl, routed, inner, [])
  }
  if (repliesFor(found, 'reorder', inner)) {
    return toReorder(impl, routed, inner, [])
  }
  return repliesFor(found, 'drag', inner) ? toDrag(impl, routed, inner, []) : [state, []]
}

/**
 * @template C, L
 * @param {ListboxState<C, L>} state - The state
 * @returns {readonly ItemId[]} The items windowing keeps drawn wherever they are: the active option and the one dragged
 */
function trackedItems(state) {
  const active = navigation.active(state.navigation)
  const dragged = drag.dragged(state.drag)
  return [...(active === null ? [] : [active]), ...(dragged === null || dragged === active ? [] : [dragged])]
}

/**
 * Tells the modules that follow others what changed in what they follow, until nothing more changes: windowing tracks
 * the active and dragged options and draws around the ranks in view, and range selection reads the options drawn
 * @template C, L
 * @param {ListboxImplementations<C, L>} impl - The implementations
 * @param {ListboxState<C, L>} state - The state
 * @param {readonly ListboxEffect[]} out - Effects so far
 * @returns {ListboxResult<C, L>} The state after
 */
function follow(impl, state, out) {
  const { told } = state
  const tracked = trackedItems(state)
  if (!sameItems(tracked, told.tracked)) {
    const [next, made] = toWindowing(
      impl,
      { ...state, told: { ...told, tracked } },
      { items: tracked, type: 'track' },
      out,
    )
    return follow(impl, next, made)
  }
  const ranks = visibleRanks.ranks(state.ranks)
  if (ranks.from !== told.ranks.from || ranks.to !== told.ranks.to) {
    const [next, made] = toWindowing(impl, { ...state, told: { ...told, ranks } }, { ...ranks, type: 'inView' }, out)
    return follow(impl, next, made)
  }
  const drawn = windowing.drawn(state.windowing).map((one) => one.item)
  if (!sameItems(drawn, told.drawn)) {
    const [next, made] = toSelection(impl, { ...state, told: { ...told, drawn } }, { items: drawn, type: 'drawn' }, out)
    return follow(impl, next, made)
  }
  return [state, out]
}

/**
 * @template C, L
 * @param {ListboxState<C, L>} state - The state
 * @param {boolean} forward - Whether it moves forward
 * @returns {i32} How far a page moves: the options in view (at least one, at most the largest i32), back if not forward
 */
function pageOf(state, forward) {
  const ranks = visibleRanks.ranks(state.ranks)
  const page = Math.min(Math.max(ranks.to - ranks.from, 1), 2_147_483_647)
  return forward ? page : -page
}

/**
 * @template C, L
 * @param {ListboxState<C, L>} state - The state
 * @param {ListboxCommand} command - A command
 * @returns {boolean} Whether it can take effect now: nothing waits before it, and the answers it reads aren't out (a
 *   move of the active option queues behind the move out, in navigation; `cancel` and `retry` never wait)
 */
function ready(state, command) {
  if (command === 'cancel' || command === 'retry') {
    return true
  }
  if (state.waiting.length > 0 || typeahead.finding(state.typeahead)) {
    return false
  }
  const queues =
    command === 'next' ||
    command === 'previous' ||
    command === 'first' ||
    command === 'last' ||
    command === 'pageNext' ||
    command === 'pagePrevious'
  return queues || !navigation.moving(state.navigation)
}

/**
 * Gives the commands waiting effect, in order, as long as the first is ready; once none waits, typeahead is told the
 * time it was held back from
 * @template C, L
 * @param {ListboxImplementations<C, L>} impl - The implementations
 * @param {ListboxState<C, L>} state - The state
 * @param {readonly ListboxEffect[]} out - Effects so far
 * @param {boolean} ran - Whether a command waiting has taken effect
 * @returns {ListboxResult<C, L>} The state after
 */
function drain(impl, state, out, ran) {
  const [first] = state.waiting
  if (first === undefined || !ready({ ...state, waiting: [] }, first.command)) {
    return ran && first === undefined ? toTypeahead(impl, state, { now: state.now, type: 'time' }, out) : [state, out]
  }
  const [next, made] = commanded(
    impl,
    { ...state, now: Math.max(state.now, first.now), waiting: state.waiting.slice(1) },
    first,
  )
  return drain(impl, next, [...out, ...made], true)
}

/**
 * Selects the option, or unselects it if it is selected, and makes it the anchor
 * @template C, L
 * @param {ListboxImplementations<C, L>} impl - The implementations
 * @param {ListboxState<C, L>} state - The state
 * @param {ItemId | null} item - The option
 * @param {readonly ListboxEffect[]} out - Effects so far
 * @returns {ListboxResult<C, L>} The state after
 */
function toggled(impl, state, item, out) {
  if (item === null) {
    return [state, out]
  }
  return toSelection(impl, { ...state, anchor: item }, { item, type: 'toggle' }, out)
}

/**
 * Reorders the active option
 * @template C, L
 * @param {ListboxImplementations<C, L>} impl - The implementations
 * @param {ListboxState<C, L>} state - The state
 * @param {boolean} edge - Whether it goes to an edge
 * @param {i32} by - How far, or which edge
 * @returns {ListboxResult<C, L>} The state after
 */
function moveActive(impl, state, edge, by) {
  const item = navigation.active(state.navigation)
  if (item === null) {
    return [state, []]
  }
  return toReorder(impl, state, edge ? { edge: by, item, type: 'edge' } : { by, item, type: 'by' }, [])
}

/**
 * @template C, L
 * @param {ListboxImplementations<C, L>} impl - The implementations
 * @param {ListboxState<C, L>} state - The state, told the input's time
 * @param {CommandInput} input - The command
 * @returns {ListboxResult<C, L>} The state after
 */
function commanded(impl, state, input) {
  const active = navigation.active(state.navigation)
  const anchored = { ...state, anchor: state.anchor ?? active }
  switch (input.command) {
    case 'next':
    case 'previous': {
      return toNavigation(impl, state, { by: input.command === 'next' ? 1 : -1, type: 'by' }, false, [])
    }
    case 'first':
    case 'last': {
      return toNavigation(impl, state, { edge: input.command === 'first' ? 1 : -1, type: 'edge' }, false, [])
    }
    case 'pageNext':
    case 'pagePrevious': {
      return toNavigation(impl, state, { by: pageOf(state, input.command === 'pageNext'), type: 'by' }, false, [])
    }
    case 'toggle': {
      return toggled(impl, state, active, [])
    }
    case 'extendNext':
    case 'extendPrevious': {
      return toNavigation(impl, anchored, { by: input.command === 'extendNext' ? 1 : -1, type: 'by' }, true, [])
    }
    case 'extendFirst':
    case 'extendLast': {
      return toNavigation(impl, anchored, { edge: input.command === 'extendFirst' ? 1 : -1, type: 'edge' }, true, [])
    }
    case 'extendToActive': {
      return extendToActive(impl, state, [])
    }
    case 'selectAll': {
      return toSelection(impl, state, { type: 'all' }, [
        { message: 'selectedAll', type: 'announce', values: { count: state.count } },
      ])
    }
    case 'moveNext':
    case 'movePrevious': {
      return moveActive(impl, state, false, input.command === 'moveNext' ? 1 : -1)
    }
    case 'moveFirst':
    case 'moveLast': {
      return moveActive(impl, state, true, input.command === 'moveFirst' ? 1 : -1)
    }
    case 'type': {
      return toTypeahead(impl, state, { from: active, now: input.now, text: input.text, type: 'type' }, [])
    }
    case 'pick': {
      if (input.item === null) {
        return [state, []]
      }
      const [moved, made] = toNavigation(impl, state, { item: input.item, type: 'toItem' }, false, [])
      return toggled(impl, moved, input.item, made)
    }
    case 'extendPick': {
      if (input.item === null) {
        return [state, []]
      }
      const [moved, made] = toNavigation(impl, state, { item: input.item, type: 'toItem' }, false, [])
      return extendToActive(impl, moved, made)
    }
    case 'cancel': {
      const [navigated, made] = toNavigation(impl, { ...state, waiting: [] }, { type: 'stop' }, false, [])
      const [stopped, more] = toDrag(impl, navigated, { type: 'stop' }, made)
      return toTypeahead(impl, stopped, { type: 'stop' }, more)
    }
    case 'retry': {
      const [ranked, made] = toRanks(impl, state, { type: 'retry' }, [])
      return toWindowing(impl, ranked, { type: 'retry' }, made)
    }
    default: {
      return [state, []]
    }
  }
}

/**
 * Every module gives up its questions out and what it has queued, and no command waits; a drag or press is let go
 * @template C, L
 * @param {ListboxImplementations<C, L>} impl - The implementations
 * @param {ListboxState<C, L>} state - The state
 * @returns {ListboxResult<C, L>} The state after
 */
function stopAll(impl, state) {
  const [navigated, one] = toNavigation(impl, { ...state, waiting: [] }, { type: 'stop' }, false, [])
  const [typed, two] = toTypeahead(impl, navigated, { type: 'stop' }, one)
  const [selected, three] = toSelection(impl, typed, { type: 'stop' }, two)
  const [windowed, four] = toWindowing(impl, selected, { type: 'stop' }, three)
  const [moved, five] = toReorder(impl, windowed, { type: 'stop' }, four)
  return toDrag(impl, moved, { type: 'stop' }, five)
}

/**
 * The pixels in view changed: the ranks in view are asked again, and a drag under way aims again
 * @template C, L
 * @param {ListboxImplementations<C, L>} impl - The implementations
 * @param {ListboxState<C, L>} state - The state, with the pixels in view now
 * @returns {ListboxResult<C, L>} The state after
 */
function viewMoved(impl, state) {
  const [ranked, made] = toRanks(impl, state, { end: state.end, start: state.start, type: 'visible' }, [])
  return drag.phase(ranked.drag) === 'moving' ? toDrag(impl, ranked, { type: 'scroll' }, made) : [ranked, made]
}

/**
 * @template C, L
 * @param {ListboxImplementations<C, L>} impl - The implementations
 * @param {ListboxState<C, L>} state - The state
 * @param {ListboxInput<C>} input - An input
 * @returns {ListboxResult<C, L>} The state after, before the following modules are told
 */
function stepped(impl, state, input) {
  if ('answer' in input || 'failed' in input || 'ended' in input) {
    return replied(impl, state, input)
  }
  switch (input.type) {
    case 'command': {
      if (!ready(state, input.command)) {
        return [{ ...state, waiting: [...state.waiting, input] }, []]
      }
      return commanded(impl, { ...state, now: Math.max(state.now, input.now) }, input)
    }
    case 'pointer': {
      const pressStart = input.phase === 'down' ? state.start : state.pressStart
      return toDrag(impl, { ...state, pressStart }, input, [])
    }
    case 'focused': {
      return [{ ...state, focus: input.part }, []]
    }
    case 'scrolled': {
      if (input.part !== ROOT || input.item !== null) {
        return [state, []]
      }
      return viewMoved(impl, { ...state, end: input.y + state.end - state.start, start: input.y })
    }
    case 'measured': {
      if (input.part !== ROOT || input.item !== null) {
        return [state, []]
      }
      return viewMoved(impl, { ...state, end: state.start + input.height, width: input.width })
    }
    case 'time': {
      const timed = { ...state, now: Math.max(state.now, input.now) }
      return timed.waiting.length > 0 ? [timed, []] : toTypeahead(impl, timed, { now: input.now, type: 'time' }, [])
    }
    case 'collection': {
      const [counted, made] = toRanks(
        impl,
        { ...state, collection: input.collection, count: input.count },
        { count: input.count, type: 'count' },
        [],
      )
      return orderChanged(impl, counted, made)
    }
    case 'selected': {
      const next = { ...state, selected: input.intervals }
      return toSelection(impl, next, { intervals: shownSelection(impl, next), type: 'value' }, [])
    }
    case 'confirmed':
    case 'rejected': {
      const settle = { id: input.id, type: input.type }
      if (input.value === 'order') {
        const [order] = optimistic.step(state.order, settle)
        return orderChanged(impl, { ...state, order }, [])
      }
      const [chosen] = optimistic.step(state.chosen, settle)
      const next = { ...state, chosen }
      return toSelection(impl, next, { intervals: shownSelection(impl, next), type: 'value' }, [])
    }
    case 'stop': {
      return stopAll(impl, state)
    }
    default: {
      return [state, []]
    }
  }
}

/**
 * @template C, L
 * @param {ListboxImplementations<C, L>} impl - The implementations
 * @param {ListboxState<C, L>} state - The state
 * @param {ListboxInput<C>} input - An input
 * @returns {ListboxResult<C, L>} The state after, and what leaves the listbox
 */
function step(impl, state, input) {
  const [next, out] = stepped(impl, state, input)
  const [drained, made] = drain(impl, next, out, false)
  return follow(impl, drained, made)
}

/**
 * @template C, L
 * @param {ListboxImplementations<C, L>} impl - The implementations
 * @param {ListboxParams<C, L>} params - What it starts from
 * @returns {ListboxResult<C, L>} The first state, asking for what it draws
 */
function init(impl, params) {
  const [ranks, asked] = visibleRanks.init({ count: params.count, end: params.end, start: params.start })
  /** @type {DragResult<ListLanding>} */
  const [pressing] = drag.init({ threshold: params.threshold })
  /** @type {ListboxState<C, L>} */
  const state = {
    anchor: null,
    chosen: optimistic.init({ last: 0 })[0],
    collection: params.collection,
    count: params.count,
    drag: pressing,
    end: params.end,
    focus: null,
    follows: [],
    waiting: [],
    last: 0,
    layout: params.layout,
    navigation: navigation.init({ active: params.active })[0],
    now: 0,
    order: optimistic.init({ last: 0 })[0],
    pressStart: params.start,
    ranks,
    reorder: reorder.init({ last: 0 })[0],
    routes: [],
    selected: params.selected,
    selection: rangeSelection.init({ intervals: params.selected })[0],
    shown: params.collection,
    start: params.start,
    told: { drawn: [], ranks: { from: 0, to: 0 }, tracked: [] },
    typeahead: typeahead.init({ pause: params.pause })[0],
    width: params.width,
    windowing: windowing.init({ overscan: params.overscan })[0],
  }
  /** @type {ListboxResult<C, L>} */
  const initial = [state, []]
  const [first, out] = asked.reduce((handled, effect) => ranksEffect(impl, handled[0], effect, handled[1]), initial)
  return follow(impl, first, out)
}

/**
 * @template C, L
 * @param {ListboxState<C, L>} state - The state
 * @returns {string | null} Why the latest question of any part failed, until it is asked again; `null` if none did
 */
function failed(state) {
  return (
    navigation.failed(state.navigation) ??
    typeahead.failed(state.typeahead) ??
    rangeSelection.failed(state.selection) ??
    visibleRanks.failed(state.ranks) ??
    windowing.failed(state.windowing) ??
    reorder.failed(state.reorder) ??
    drag.failed(state.drag)
  )
}

/**
 * @template C, L
 * @param {ListboxState<C, L>} state - The state
 * @returns {ItemId | null} The active option
 */
function activeOption(state) {
  return navigation.active(state.navigation)
}

/**
 * @template C, L
 * @param {ListboxState<C, L>} state - The state
 * @param {ItemId} item - An option
 * @returns {boolean | null} Whether it is selected; `null` while the comparisons that tell are missing
 */
function isSelected(state, item) {
  return rangeSelection.isSelected(state.selection, item)
}

/**
 * @template C, L
 * @param {ListboxState<C, L>} state - The state
 * @returns {readonly Interval[]} The selection as it shows
 */
function selectionShown(state) {
  return rangeSelection.intervals(state.selection)
}

/**
 * @template C, L
 * @param {ListboxState<C, L>} state - The state
 * @returns {C} The collection as it shows, the order changes not yet settled applied
 */
function orderShown(state) {
  return state.shown
}

/**
 * @template C, L
 * @param {ListboxState<C, L>} state - The state
 * @returns {readonly Placed[]} The options drawn, each with its rank, in rank order
 */
function drawnOptions(state) {
  return windowing.drawn(state.windowing)
}

/**
 * @template C, L
 * @param {ListboxState<C, L>} state - The state
 * @returns {boolean} Whether text is being typed for typeahead, as of the time last told
 */
function typing(state) {
  return typeahead.typing(state.typeahead, state.now)
}

/**
 * How far an option is shifted while one is dragged: the dragged one with the pointer (and the scrolling since the
 * press), one in the way by a place towards where the dragged one leaves
 * @template C, L
 * @param {ListboxImplementations<C, L>} impl - The implementations
 * @param {ListboxState<C, L>} state - The state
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
  const there = impl.layout.place(state.layout, by > 0 ? rank + 1 : rank - 1)
  const here = impl.layout.place(state.layout, rank)
  return { x: there.x - here.x, y: there.y - here.y }
}

/**
 * @template C, L
 * @param {ListboxImplementations<C, L>} impl - The implementations
 * @param {ListboxState<C, L>} state - The state
 * @param {Placed} placed - A drawn option and its rank
 * @returns {Part} Its part
 */
function optionOf(impl, state, placed) {
  const { item, rank } = placed
  const place = impl.layout.place(state.layout, rank)
  const translate = shiftOf(impl, state, item, rank)
  const selected = rangeSelection.isSelected(state.selection, item)
  return {
    ...part(OPTION, 'option', item),
    aria: { posinset: rank + 1, selected, setsize: state.count },
    content: [{ collection: OPTIONS, item }],
    geometry: { rect: place, translate },
    role: 'option',
    states: {
      active: item === navigation.active(state.navigation),
      displaced: translate !== null && item !== drag.dragged(state.drag),
      dragging: item === drag.dragged(state.drag),
      selected,
    },
  }
}

/**
 * The view: the listbox, which has focus while it is focused and names the active option as its active descendant,
 * holding a part as tall as every option together and the options drawn, each where the layout places it
 * @template C, L
 * @param {ListboxImplementations<C, L>} impl - The implementations
 * @param {ListboxState<C, L>} state - The state
 * @param {ListboxParams<C, L>} params - What it started from: its label
 * @returns {View} The view
 */
function viewOf(impl, state, params) {
  const current = navigation.active(state.navigation)
  const placed = windowing.drawn(state.windowing)
  const shown = current !== null && placed.some((one) => one.item === current)
  /** @type {Ref | null} */
  const activeRef = shown ? { item: current, part: OPTION } : null
  /** @type {Part} */
  const sizer = {
    ...part('sizer', 'sizer', null),
    geometry: {
      rect: { height: impl.layout.extent(state.layout, state.count).height, width: 0, x: 0, y: 0 },
      translate: null,
    },
    role: 'none',
  }
  /** @type {Part} */
  const root = {
    ...part(ROOT, 'listbox', null),
    aria: {
      activedescendant: activeRef,
      busy: windowing.asking(state.windowing) ? true : null,
      label: params.label,
      multiselectable: true,
    },
    content: [{ part: sizer }, ...placed.map((one) => ({ part: optionOf(impl, state, one) }))],
    role: 'listbox',
    states: {
      dragging: drag.phase(state.drag) === 'moving',
      failed: failed(state) !== null,
      typing: typing(state),
    },
    tabindex: 0,
  }
  return { focus: state.focus, reveal: activeRef, root }
}

/**
 * A listbox wired with implementations
 * @template C, L
 * @typedef {Readonly<{
 *   init: (params: ListboxParams<C, L>) => ListboxResult<C, L>,
 *   step: (state: ListboxState<C, L>, input: ListboxInput<C>) => ListboxResult<C, L>,
 *   view: (state: ListboxState<C, L>, params: ListboxParams<C, L>) => View,
 *   active: (state: ListboxState<C, L>) => ItemId | null,
 *   drawn: (state: ListboxState<C, L>) => readonly Placed[],
 *   failed: (state: ListboxState<C, L>) => string | null,
 *   isSelected: (state: ListboxState<C, L>, item: ItemId) => boolean | null,
 *   order: (state: ListboxState<C, L>) => C,
 *   selection: (state: ListboxState<C, L>) => readonly Interval[],
 *   typing: (state: ListboxState<C, L>) => boolean,
 * }>} Listbox
 */

/**
 * The listbox, wired with its implementations
 * @template C, L
 * @param {ListboxImplementations<C, L>} implementations - How each question is answered in place (`null`: it leaves
 *   the widget), the layout, and the `apply` of the order and the selection
 * @returns {Listbox<C, L>} The widget
 */
function listbox(implementations) {
  return {
    active: activeOption,
    drawn: drawnOptions,
    failed,
    init: (params) => init(implementations, params),
    isSelected,
    order: orderShown,
    selection: selectionShown,
    step: (state, input) => step(implementations, state, input),
    typing,
    view: (state, params) => viewOf(implementations, state, params),
  }
}

export { listbox }
