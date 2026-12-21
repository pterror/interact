/**
 * The listbox of the WAI-ARIA APG (https://www.w3.org/WAI/ARIA/apg/patterns/listbox/) with every feature interact has
 * for it, each composed in by hand: navigation (listbox-navigation.js), typeahead (listbox-typeahead.js), range
 * selection with its optimistic value (listbox-range-selection.js), windowing over the ranks in view
 * (listbox-windowing.js), and the order as an optimistic value (listbox-order.js), changed by moves
 * (listbox-reorder.js) and by drag (listbox-drag.js). This file is the wiring: which part each input goes to, which
 * parts follow which, and the view.
 *
 * Every implementation is a parameter (`fullListbox(implementations)`). A question whose implementation is given is
 * answered inside the step that asks it, so the module sees its answer before the step returns; a question whose
 * implementation is `null` leaves the widget, under an id unique among the questions the widget has out, and its
 * answers, however late or in however many parts, come back as input. The layout is always local: the view places each
 * option with it.
 *
 * Commands are the listbox's moves (`FullListboxCommand`); which input makes which command is the bindings' (see
 * full-listbox-bindings.js), and nothing here names a key. Pointer input goes to the drag gesture as it is.
 */

import { drag } from '@pterror/interact-behavior/drag'
import { navigation } from '@pterror/interact-behavior/navigation'
import { optimistic } from '@pterror/interact-behavior/optimistic'
import { rangeSelection } from '@pterror/interact-behavior/range-selection'
import { reorder } from '@pterror/interact-behavior/reorder'
import { typeahead } from '@pterror/interact-behavior/typeahead'
import { part } from '@pterror/interact-behavior/view'
import { visibleRanks } from '@pterror/interact-behavior/visible-ranks'
import { windowing } from '@pterror/interact-behavior/windowing'

import { drain } from './listbox-commands.js'
import { dragReply, dragging, shiftOf, toDrag } from './listbox-drag.js'
import {
  LISTBOX_START,
  groupPart,
  groupPieces,
  groupPlace,
  groupedExtent,
  groupedPlace,
  measuredFrom,
  withRuns,
} from './listbox-groups.js'
import { navigationReady, navigationReply } from './listbox-navigation.js'
import { orderSettled, showOrder } from './listbox-order.js'
import {
  disabledAt,
  extendToActive,
  extendingMove,
  rangeNavigate,
  rangeSelectionReply,
  rangeSettled,
  rangeShown,
  rangeToggled,
  toRangeSelection,
} from './listbox-range-selection.js'
import { moveActive, reorderReply, toReorder } from './listbox-reorder.js'
import { toTypeahead, typeaheadReady, typeaheadReply, typing } from './listbox-typeahead.js'
import { pageOf, ranksEffect, ranksReply, toRanks, toWindowing, windowingReply } from './listbox-windowing.js'
import { taken } from './routes.js'

/** @import { OrderOp } from '@pterror/interact-behavior/apply-order' */
/** @import { DragResult, DragState, PointerInput } from '@pterror/interact-behavior/drag' */
/** @import { ItemRect, ListLanding } from '@pterror/interact-behavior/half-gap' */
/** @import { NavigationEffect, NavigationInput, NavigationState } from '@pterror/interact-behavior/navigation' */
/** @import { OptimisticState } from '@pterror/interact-behavior/optimistic' */
/**
 * @import { Interval, IntervalOp, Placement, RangeSelectionState } from '@pterror/interact-behavior/range-selection'
 */
/** @import { ReorderState } from '@pterror/interact-behavior/reorder' */
/** @import { TypeaheadState } from '@pterror/interact-behavior/typeahead' */
/** @import { Content, ItemId, Part, Ref, View } from '@pterror/interact-behavior/view' */
/** @import { VisibleRanksState } from '@pterror/interact-behavior/visible-ranks' */
/** @import { ItemsAtValue, LocateValue, Placed, WindowingState } from '@pterror/interact-behavior/windowing' */
/** @import { Piece } from './listbox-groups.js' */
/** @import { CommandInput } from './listbox-commands.js' */
/** @import { DragOut } from './listbox-drag.js' */
/** @import { ItemsOp, OrderChangeEffect, OrderOut } from './listbox-order.js' */
/** @import { IntervalChangeEffect, RangeSelectionOut } from './listbox-range-selection.js' */
/** @import { ReorderOut } from './listbox-reorder.js' */
/** @import { TypeaheadOut } from './listbox-typeahead.js' */
/** @import { Layout, Ranks, WindowingOut } from './listbox-windowing.js' */
/** @import { Reply, Result, Route } from './routes.js' */
/** @import { Run } from './listbox-groups.js' */

/** @typedef {number} i32 */
/** @typedef {number} i53 */

/**
 * The implementations a full listbox over a collection `C`, laid out by data `L`, is wired with. Each question an
 * implementation answers is answered in place, over the collection as it shows (the app's, with the order changes not
 * yet settled applied); `null` lets that question leave the widget, for the host to answer. `gap` is given the options
 * drawn where the layout puts them, and lands a drag along `axis`. `drop` gives the order change a drag's drop makes,
 * which the listbox makes as the order's (`null` from it refuses the drop); let out, the drop is the host's, and the
 * order shown changes when the app's collection does. `disabled` says, in place, whether an option is disabled: it is
 * neither toggled nor picked, and a range or select-all passes over it where ItemsAt (and, for a range, Locate) answers in
 * place. `group` says, in place, each option's group, its run drawn under a header (listbox-groups.js; ItemsAt let out:
 * none). `applyOrder` and `applySelection` are the `apply` of the two optimistic values
 * @template C, L
 * @typedef {Readonly<{
 *   neighbor: ((collection: C, from: ItemId | null, by: i32) => ItemId | null) | null,
 *   find: ((collection: C, prefix: string, from: ItemId | null, next: boolean) => ItemId | null) | null,
 *   compare: ((collection: C, a: ItemId, b: ItemId) => i32 | null) | null,
 *   itemsAt: ((collection: C, from: i53, to: i53) => readonly ItemId[]) | null,
 *   locate: ((collection: C, item: ItemId) => i53 | null) | null,
 *   disabled: (collection: C, item: ItemId) => boolean,
 *   group: (collection: C, item: ItemId) => string,
 *   gap: ((rects: readonly ItemRect[], axis: 'x' | 'y', point: Readonly<{ x: number, y: number }>) =>
 *     ListLanding | null) | null,
 *   drop: ((collection: C, item: ItemId, landing: ListLanding) => OrderOp | null) | null,
 *   layout: Layout<L>,
 *   applyOrder: (collection: C, op: ItemsOp) => C,
 *   applySelection: (intervals: readonly Interval[], op: IntervalOp) => readonly Interval[],
 * }>} FullListboxImplementations
 */

/**
 * What a full listbox starts from. `collection` and `selected` are the app's values, and `count` how many options
 * there are; `active` the option active at first. `layout` is the layout's data; `start`, `end` and `width` the pixels
 * in view along the list and the list's width, until the renderer measures them. `overscan` is how many screens to
 * draw beyond the view each way, `pause` how long typed text is kept, `threshold` how far a press moves before it drags
 * (in the renderer's units, on the clock of the inputs' `now`). `label` is the listbox's accessible name, if it has no
 * visible one, and `groupLabels` each group's label (listbox-groups.js)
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
 *   groupLabels: Readonly<Record<string, string>>,
 * }>} FullListboxParams
 */

/**
 * The full listbox's moves, which bindings give it: the listbox's (listbox.js), and each feature's. `pageNext` and
 * `pagePrevious` move the active option by the options in view; `extendNext`, `extendPrevious`, `extendFirst` and
 * `extendLast` move it and select from the anchor (the option last toggled) to it; `extendToActive` selects from the
 * anchor to the active option; `selectAll` selects every option; `moveNext`, `movePrevious`, `moveFirst` and
 * `moveLast` reorder the active option; `type` types the command's text for typeahead; `extendPick` makes the
 * command's option active and selects from the anchor to it; `cancel` also calls off a drag and typing; `retry` asks
 * again what windowing failed to get.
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
 *   | 'retry'} FullListboxCommand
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
 * The full listbox's input: a command; pointer input for the drag; the renderer's facts; the time; the app's values
 * when they change (the collection and how many options it has, the selection); a change settled, by the value it
 * changed and its id; `stop`, which gives up every question out; and replies
 * @template C
 * @typedef {CommandInput<FullListboxCommand>
 *   | PointerInput
 *   | RendererFact
 *   | Readonly<{ type: 'time', now: number }>
 *   | Readonly<{ type: 'collection', collection: C, count: i53 }>
 *   | Readonly<{ type: 'selected', intervals: readonly Interval[] }>
 *   | Readonly<{ type: 'confirmed' | 'rejected', value: 'order' | 'selection', id: i53 }>
 *   | Readonly<{ type: 'stop' }>
 *   | Readonly<{ type: 'edited' | 'composing' | 'textSelected' }>
 *   | Reply<AnswerValue>} FullListboxInput
 */

/**
 * A change for the app: to the order, or to the selection, with its id
 * @typedef {OrderChangeEffect | IntervalChangeEffect} FullListboxChange
 */

/**
 * What leaves the full listbox: the questions it lets out and their cancels (ids are the listbox's), the changes to the
 * order and the selection, timers, the drag's requests of the renderer, and announcements, by message id
 * (full-listbox-messages.js words them)
 * @typedef {NavigationEffect
 *   | TypeaheadOut
 *   | RangeSelectionOut
 *   | WindowingOut
 *   | ReorderOut
 *   | DragOut
 *   | OrderOut
 *   | Readonly<{ type: 'announce', message: 'selectedAll', values: Readonly<{ count: i53 }> }>} FullListboxEffect
 */

/**
 * What the parts that follow others were last told: the items windowing tracks, the ranks in view it draws around,
 * and the items whose selection range selection reads
 * @typedef {Readonly<{ tracked: readonly ItemId[], ranks: Ranks, drawn: readonly ItemId[] }>} Told
 */

/**
 * Each module's state by field; the app's values and the collection as it shows; the layout's data and the pixels in
 * view; where the view was scrolled to when a press began; the anchor of range selection, and for each navigation move
 * out whether it extends the selection when it lands; the commands waiting, in order; focus; the time last told; the
 * questions let out; what the following parts were last told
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
 *   runs: readonly Run[],
 *   count: i53,
 *   selected: readonly Interval[],
 *   layout: L,
 *   start: number,
 *   end: number,
 *   width: number,
 *   pressStart: number,
 *   anchor: ItemId | null,
 *   follows: readonly boolean[],
 *   waiting: readonly CommandInput<FullListboxCommand>[],
 *   focus: Ref | null,
 *   now: number,
 *   routes: readonly Route[],
 *   last: i53,
 *   told: Told,
 * }>} FullListboxState
 */

/**
 * The full listbox's wiring: where its parts hand on
 * @template C, L
 * @typedef {Readonly<{
 *   navigate(
 *     w: FullListboxWiring<C, L>,
 *     impl: FullListboxImplementations<C, L>,
 *     state: FullListboxState<C, L>,
 *     input: NavigationInput,
 *     out: readonly FullListboxEffect[],
 *   ): Result<FullListboxState<C, L>, FullListboxEffect>,
 *   ready(state: FullListboxState<C, L>, input: CommandInput<FullListboxCommand>): boolean,
 *   commanded(
 *     w: FullListboxWiring<C, L>,
 *     impl: FullListboxImplementations<C, L>,
 *     state: FullListboxState<C, L>,
 *     input: CommandInput<FullListboxCommand>,
 *   ): Result<FullListboxState<C, L>, FullListboxEffect>,
 *   orderChanged(
 *     w: FullListboxWiring<C, L>,
 *     impl: FullListboxImplementations<C, L>,
 *     state: FullListboxState<C, L>,
 *     out: readonly FullListboxEffect[],
 *   ): Result<FullListboxState<C, L>, FullListboxEffect>,
 * }>} FullListboxWiring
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
 * The order as it shows may have changed (a change made or settled, the app's collection): windowing asks again,
 * range selection forgets its comparisons, and a drag under way aims again
 * @template C, L
 * @param {FullListboxWiring<C, L>} w - The wiring
 * @param {FullListboxImplementations<C, L>} impl - The implementations
 * @param {FullListboxState<C, L>} state - The state
 * @param {readonly FullListboxEffect[]} out - Effects so far
 * @returns {Result<FullListboxState<C, L>, FullListboxEffect>} The state after
 */
function orderChanged(w, impl, state, out) {
  const shown = withRuns(impl, showOrder(impl, state))
  const [window, windowed] = toWindowing(impl, shown, { type: 'changed' }, out)
  const [compared, made] = toRangeSelection(impl, window, { type: 'reordered' }, windowed)
  return dragging(compared) ? toDrag(w, impl, compared, { type: 'aim' }, made) : [compared, made]
}

/**
 * @template C, L
 * @param {FullListboxState<C, L>} state - The state
 * @returns {readonly ItemId[]} The items windowing keeps drawn wherever they are: the active option and the one dragged
 */
function trackedItems(state) {
  const active = navigation.active(state.navigation)
  const dragged = drag.dragged(state.drag)
  return [...(active === null ? [] : [active]), ...(dragged === null || dragged === active ? [] : [dragged])]
}

/**
 * Tells the parts that follow others what changed in what they follow, until nothing more changes: windowing tracks
 * the active and dragged options and draws around the ranks in view, and range selection reads the options drawn
 * @template C, L
 * @param {FullListboxImplementations<C, L>} impl - The implementations
 * @param {FullListboxState<C, L>} state - The state
 * @param {readonly FullListboxEffect[]} out - Effects so far
 * @returns {Result<FullListboxState<C, L>, FullListboxEffect>} The state after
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
    const [next, made] = toRangeSelection(
      impl,
      { ...state, told: { ...told, drawn } },
      { items: drawn, type: 'drawn' },
      out,
    )
    return follow(impl, next, made)
  }
  return [state, out]
}

/**
 * @param {FullListboxCommand} command - A command
 * @returns {boolean} Whether it moves the active option, which queues in navigation itself
 */
function moves(command) {
  return (
    command === 'next' ||
    command === 'previous' ||
    command === 'first' ||
    command === 'last' ||
    command === 'pageNext' ||
    command === 'pagePrevious'
  )
}

/**
 * @template C, L
 * @param {FullListboxState<C, L>} state - The state
 * @param {CommandInput<FullListboxCommand>} input - A command
 * @returns {boolean} Whether it can take effect now (`cancel` and `retry` never wait)
 */
function ready(state, input) {
  const { command } = input
  return (
    command === 'cancel' || command === 'retry' || (typeaheadReady(state) && navigationReady(state, moves(command)))
  )
}

/**
 * @template C, L
 * @param {FullListboxWiring<C, L>} w - The wiring
 * @param {FullListboxImplementations<C, L>} impl - The implementations
 * @param {FullListboxState<C, L>} state - The state, told the command's time
 * @param {CommandInput<FullListboxCommand>} input - The command
 * @returns {Result<FullListboxState<C, L>, FullListboxEffect>} The state after
 */
function timedCommand(w, impl, state, input) {
  const active = navigation.active(state.navigation)
  switch (input.command) {
    case 'next':
    case 'previous': {
      return rangeNavigate(w, impl, state, { by: input.command === 'next' ? 1 : -1, type: 'by' }, [])
    }
    case 'first':
    case 'last': {
      return rangeNavigate(w, impl, state, { edge: input.command === 'first' ? 1 : -1, type: 'edge' }, [])
    }
    case 'pageNext':
    case 'pagePrevious': {
      return rangeNavigate(w, impl, state, { by: pageOf(state, input.command === 'pageNext'), type: 'by' }, [])
    }
    case 'toggle': {
      return active !== null && impl.disabled(state.shown, active) ? [state, []] : rangeToggled(impl, state, active, [])
    }
    case 'extendNext':
    case 'extendPrevious': {
      return extendingMove(w, impl, state, { by: input.command === 'extendNext' ? 1 : -1, type: 'by' })
    }
    case 'extendFirst':
    case 'extendLast': {
      return extendingMove(w, impl, state, { edge: input.command === 'extendFirst' ? 1 : -1, type: 'edge' })
    }
    case 'extendToActive': {
      return extendToActive(impl, state, [])
    }
    case 'selectAll': {
      const except = disabledAt(impl, state.shown, 0, state.count)
      return toRangeSelection(impl, state, { except, type: 'all' }, [
        { message: 'selectedAll', type: 'announce', values: { count: state.count - except.length } },
      ])
    }
    case 'moveNext':
    case 'movePrevious': {
      return moveActive(w, impl, state, false, input.command === 'moveNext' ? 1 : -1)
    }
    case 'moveFirst':
    case 'moveLast': {
      return moveActive(w, impl, state, true, input.command === 'moveFirst' ? 1 : -1)
    }
    case 'type': {
      return toTypeahead(w, impl, state, { from: active, now: input.now, text: input.text, type: 'type' }, [])
    }
    case 'pick': {
      if (input.item === null || impl.disabled(state.shown, input.item)) {
        return [state, []]
      }
      const [moved, made] = rangeNavigate(w, impl, state, { item: input.item, type: 'toItem' }, [])
      return rangeToggled(impl, moved, input.item, made)
    }
    case 'extendPick': {
      if (input.item === null) {
        return [state, []]
      }
      const [moved, made] = rangeNavigate(w, impl, state, { item: input.item, type: 'toItem' }, [])
      return extendToActive(impl, moved, made)
    }
    case 'cancel': {
      const [navigated, made] = rangeNavigate(w, impl, { ...state, waiting: [] }, { type: 'stop' }, [])
      const [stopped, more] = toDrag(w, impl, navigated, { type: 'stop' }, made)
      return toTypeahead(w, impl, stopped, { type: 'stop' }, more)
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
 * Gives a command effect, the listbox told its time first
 * @template C, L
 * @param {FullListboxWiring<C, L>} w - The wiring
 * @param {FullListboxImplementations<C, L>} impl - The implementations
 * @param {FullListboxState<C, L>} state - The state
 * @param {CommandInput<FullListboxCommand>} input - The command
 * @returns {Result<FullListboxState<C, L>, FullListboxEffect>} The state after
 */
function commanded(w, impl, state, input) {
  return timedCommand(w, impl, { ...state, now: Math.max(state.now, input.now) }, input)
}

/**
 * Every part gives up its questions out and what it has queued, and no command waits; a drag or press is let go
 * @template C, L
 * @param {FullListboxWiring<C, L>} w - The wiring
 * @param {FullListboxImplementations<C, L>} impl - The implementations
 * @param {FullListboxState<C, L>} state - The state
 * @returns {Result<FullListboxState<C, L>, FullListboxEffect>} The state after
 */
function stopAll(w, impl, state) {
  const [navigated, one] = rangeNavigate(w, impl, { ...state, waiting: [] }, { type: 'stop' }, [])
  const [typed, two] = toTypeahead(w, impl, navigated, { type: 'stop' }, one)
  const [selected, three] = toRangeSelection(impl, typed, { type: 'stop' }, two)
  const [windowed, four] = toWindowing(impl, selected, { type: 'stop' }, three)
  const [moved, five] = toReorder(w, impl, windowed, { type: 'stop' }, four)
  return toDrag(w, impl, moved, { type: 'stop' }, five)
}

/**
 * The pixels in view changed: the ranks in view are asked again, and a drag under way aims again
 * @template C, L
 * @param {FullListboxWiring<C, L>} w - The wiring
 * @param {FullListboxImplementations<C, L>} impl - The implementations
 * @param {FullListboxState<C, L>} state - The state, with the pixels in view now
 * @returns {Result<FullListboxState<C, L>, FullListboxEffect>} The state after
 */
function viewMoved(w, impl, state) {
  const [ranked, made] = toRanks(impl, state, { end: state.end, start: state.start, type: 'visible' }, [])
  return dragging(ranked) ? toDrag(w, impl, ranked, { type: 'scroll' }, made) : [ranked, made]
}

/**
 * Hands a reply to the part whose question it answers, by its route; a reply to a question not out is dropped
 * @template C, L
 * @param {FullListboxWiring<C, L>} w - The wiring
 * @param {FullListboxImplementations<C, L>} impl - The implementations
 * @param {FullListboxState<C, L>} state - The state
 * @param {Reply<AnswerValue>} input - The reply
 * @returns {Result<FullListboxState<C, L>, FullListboxEffect>} The state after
 */
function replied(w, impl, state, input) {
  const routed = taken(state, input)
  if (routed === null) {
    return [state, []]
  }
  const { found, reply } = routed
  if (navigationReply(found, reply)) {
    return rangeNavigate(w, impl, routed.state, reply, [])
  }
  if (typeaheadReply(found, reply)) {
    return toTypeahead(w, impl, routed.state, reply, [])
  }
  if (rangeSelectionReply(found, reply)) {
    return toRangeSelection(impl, routed.state, reply, [])
  }
  if (ranksReply(found, reply)) {
    return toRanks(impl, routed.state, reply, [])
  }
  if (windowingReply(found, reply)) {
    return toWindowing(impl, routed.state, reply, [])
  }
  if (reorderReply(found, reply)) {
    return toReorder(w, impl, routed.state, reply, [])
  }
  return dragReply(found, reply) ? toDrag(w, impl, routed.state, reply, []) : [state, []]
}

/**
 * @template C, L
 * @param {FullListboxWiring<C, L>} w - The wiring
 * @param {FullListboxImplementations<C, L>} impl - The implementations
 * @param {FullListboxState<C, L>} state - The state
 * @param {FullListboxInput<C>} input - An input
 * @returns {Result<FullListboxState<C, L>, FullListboxEffect>} The state after, before the commands waiting take effect
 */
function stepped(w, impl, state, input) {
  if ('answer' in input || 'failed' in input || 'ended' in input) {
    return replied(w, impl, state, input)
  }
  switch (input.type) {
    case 'command': {
      if (!ready(state, input)) {
        return [{ ...state, waiting: [...state.waiting, input] }, []]
      }
      return commanded(w, impl, state, input)
    }
    case 'pointer': {
      const pressStart = input.phase === 'down' ? state.start : state.pressStart
      return toDrag(w, impl, { ...state, pressStart }, input, [])
    }
    case 'focused': {
      return [{ ...state, focus: input.part }, []]
    }
    case 'scrolled': {
      if (input.part !== ROOT || input.item !== null) {
        return [state, []]
      }
      return viewMoved(w, impl, { ...state, end: input.y + state.end - state.start, start: input.y })
    }
    case 'measured': {
      if (input.part !== ROOT || input.item !== null) {
        return [state, []]
      }
      return viewMoved(w, impl, { ...state, end: state.start + input.height, width: input.width })
    }
    case 'time': {
      const timed = { ...state, now: Math.max(state.now, input.now) }
      return timed.waiting.length > 0 ? [timed, []] : toTypeahead(w, impl, timed, { now: input.now, type: 'time' }, [])
    }
    case 'collection': {
      const [counted, made] = toRanks(
        impl,
        { ...state, collection: input.collection, count: input.count },
        { count: input.count, type: 'count' },
        [],
      )
      return orderChanged(w, impl, counted, made)
    }
    case 'selected': {
      return rangeShown(impl, { ...state, selected: input.intervals }, [])
    }
    case 'confirmed':
    case 'rejected': {
      const settle = { id: input.id, type: input.type }
      return input.value === 'order' ? orderSettled(w, impl, state, settle) : rangeSettled(impl, state, settle, [])
    }
    case 'stop': {
      return stopAll(w, impl, state)
    }
    case 'edited':
    case 'composing':
    case 'textSelected': {
      return [state, []]
    }
    default: {
      return [state, []]
    }
  }
}

/** The full listbox's wiring */
const WIRING = { commanded, navigate: rangeNavigate, orderChanged, ready }

/**
 * @template C, L
 * @param {FullListboxImplementations<C, L>} impl - The implementations
 * @param {FullListboxState<C, L>} state - The state
 * @param {FullListboxInput<C>} input - An input
 * @returns {Result<FullListboxState<C, L>, FullListboxEffect>} The state after, and what leaves the listbox
 */
function step(impl, state, input) {
  /** @type {FullListboxWiring<C, L>} */
  const w = WIRING
  const [next, out] = stepped(w, impl, state, input)
  const [drained, made] = drain(w, impl, next, out)
  // Once the commands that waited have all taken effect, typeahead is told the time it was held back from.
  if (next.waiting.length > 0 && drained.waiting.length === 0) {
    const [timed, told] = toTypeahead(w, impl, drained, { now: drained.now, type: 'time' }, made)
    return follow(impl, timed, told)
  }
  return follow(impl, drained, made)
}

/**
 * @template C, L
 * @param {FullListboxImplementations<C, L>} impl - The implementations
 * @param {FullListboxParams<C, L>} params - What it starts from
 * @returns {Result<FullListboxState<C, L>, FullListboxEffect>} The first state, asking for what it draws
 */
function init(impl, params) {
  const [ranks, asked] = visibleRanks.init({ count: params.count, end: params.end, start: params.start })
  /** @type {DragResult<ListLanding>} */
  const [pressing] = drag.init({ threshold: params.threshold })
  /** @type {FullListboxState<C, L>} */
  const state = {
    anchor: null,
    chosen: optimistic.init({ last: 0 })[0],
    collection: params.collection,
    count: params.count,
    drag: pressing,
    end: params.end,
    focus: null,
    follows: [],
    last: 0,
    layout: params.layout,
    navigation: navigation.init({ active: params.active })[0],
    now: 0,
    order: optimistic.init({ last: 0 })[0],
    pressStart: params.start,
    ranks,
    reorder: reorder.init({ last: 0 })[0],
    routes: [],
    runs: [],
    selected: params.selected,
    selection: rangeSelection.init({ intervals: params.selected })[0],
    shown: params.collection,
    start: params.start,
    told: { drawn: [], ranks: { from: 0, to: 0 }, tracked: [] },
    typeahead: typeahead.init({ pause: params.pause })[0],
    waiting: [],
    width: params.width,
    windowing: windowing.init({ overscan: params.overscan })[0],
  }
  /** @type {Result<FullListboxState<C, L>, FullListboxEffect>} */
  const initial = [withRuns(impl, state), []]
  const [first, out] = asked.reduce((handled, effect) => ranksEffect(impl, handled[0], effect, handled[1]), initial)
  return follow(impl, first, out)
}

/**
 * @template C, L
 * @param {FullListboxState<C, L>} state - The state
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
 * @param {FullListboxState<C, L>} state - The state
 * @returns {ItemId | null} The active option
 */
function activeOption(state) {
  return navigation.active(state.navigation)
}

/**
 * @template C, L
 * @param {FullListboxState<C, L>} state - The state
 * @param {ItemId} item - An option
 * @returns {boolean | null} Whether it is selected; `null` while the comparisons that tell are missing
 */
function isSelected(state, item) {
  return rangeSelection.isSelected(state.selection, item)
}

/**
 * @template C, L
 * @param {FullListboxState<C, L>} state - The state
 * @returns {readonly Interval[]} The selection as it shows
 */
function selectionShown(state) {
  return rangeSelection.intervals(state.selection)
}

/**
 * @template C, L
 * @param {FullListboxState<C, L>} state - The state
 * @returns {C} The collection as it shows, the order changes not yet settled applied
 */
function orderShown(state) {
  return state.shown
}

/**
 * @template C, L
 * @param {FullListboxState<C, L>} state - The state
 * @returns {readonly Placed[]} The options drawn, each with its rank, in rank order
 */
function drawnOptions(state) {
  return windowing.drawn(state.windowing)
}

/**
 * @template C, L
 * @param {FullListboxState<C, L>} state - The state
 * @returns {boolean} Whether text is being typed for typeahead, as of the time last told
 */
function typingNow(state) {
  return typing(state)
}

/**
 * @template C, L
 * @param {FullListboxImplementations<C, L>} impl - The implementations
 * @param {FullListboxState<C, L>} state - The state
 * @param {Placed} placed - A drawn option and its rank
 * @param {Readonly<{ x: number, y: number }>} origin - Where the part holding it is placed, from the listbox's start
 *   edges
 * @returns {Part} Its part
 */
function optionOf(impl, state, placed, origin) {
  const { item, rank } = placed
  const place = measuredFrom(groupedPlace(impl.layout, state.layout, state.runs, rank), origin)
  const translate = shiftOf(impl, state, item, rank)
  const selected = rangeSelection.isSelected(state.selection, item)
  const disabled = impl.disabled(state.shown, item)
  return {
    ...part(OPTION, 'option', item),
    aria: { disabled: disabled ? true : null, posinset: rank + 1, selected, setsize: state.count },
    content: [{ collection: OPTIONS, item }],
    geometry: { rect: place, span: null, translate },
    role: 'option',
    states: {
      active: item === navigation.active(state.navigation),
      disabled,
      displaced: translate !== null && item !== drag.dragged(state.drag),
      dragging: item === drag.dragged(state.drag),
      selected,
    },
  }
}

/**
 * A run of options drawn: in no group, its options; in one, the group holding them, placed where the options are
 * windowed and measured from
 * @template C, L
 * @param {FullListboxImplementations<C, L>} impl - The implementations
 * @param {FullListboxState<C, L>} state - The state
 * @param {Piece} piece - The run
 * @returns {readonly Content[]} Its parts
 */
function pieceParts(impl, state, piece) {
  if (piece.group === '') {
    return piece.placed.map((one) => ({ part: optionOf(impl, state, one, LISTBOX_START) }))
  }
  const place = groupPlace(impl.layout, state.layout, state.runs, piece, state.count)
  const options = piece.placed.map((one) => ({ part: optionOf(impl, state, one, place.group) }))
  return [{ part: groupPart(piece, place, options) }]
}

/**
 * The options drawn, each run of a group's in a group under its header (listbox-groups.js)
 * @template C, L
 * @param {FullListboxImplementations<C, L>} impl - The implementations
 * @param {FullListboxState<C, L>} state - The state
 * @param {readonly Placed[]} placed - The options drawn
 * @param {Readonly<Record<string, string>>} labels - Each group's label
 * @returns {readonly Content[]} Their parts
 */
function optionParts(impl, state, placed, labels) {
  return groupPieces(state.runs, placed, labels).flatMap((piece) => pieceParts(impl, state, piece))
}

/**
 * The view: the listbox, which has focus while it is focused and names the active option as its active descendant,
 * holding a part as tall as every option together and the options drawn, each where the layout places it
 * @template C, L
 * @param {FullListboxImplementations<C, L>} impl - The implementations
 * @param {FullListboxState<C, L>} state - The state
 * @param {FullListboxParams<C, L>} params - What it started from: its label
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
      rect: { height: groupedExtent(impl.layout, state.layout, state.runs, state.count).height, width: 0, x: 0, y: 0 },
      span: null,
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
    content: [{ part: sizer }, ...optionParts(impl, state, placed, params.groupLabels)],
    role: 'listbox',
    states: {
      dragging: dragging(state),
      failed: failed(state) !== null,
      typing: typing(state),
    },
    tabindex: 0,
  }
  return { focus: state.focus, reveal: activeRef, root }
}

/**
 * A full listbox wired with implementations
 * @template C, L
 * @typedef {Readonly<{
 *   init: (params: FullListboxParams<C, L>) => Result<FullListboxState<C, L>, FullListboxEffect>,
 *   step: (state: FullListboxState<C, L>, input: FullListboxInput<C>) => Result<FullListboxState<C, L>, FullListboxEffect>,
 *   view: (state: FullListboxState<C, L>, params: FullListboxParams<C, L>) => View,
 *   active: (state: FullListboxState<C, L>) => ItemId | null,
 *   drawn: (state: FullListboxState<C, L>) => readonly Placed[],
 *   failed: (state: FullListboxState<C, L>) => string | null,
 *   isSelected: (state: FullListboxState<C, L>, item: ItemId) => boolean | null,
 *   order: (state: FullListboxState<C, L>) => C,
 *   selection: (state: FullListboxState<C, L>) => readonly Interval[],
 *   typing: (state: FullListboxState<C, L>) => boolean,
 * }>} FullListbox
 */

/**
 * The full listbox, wired with its implementations
 * @template C, L
 * @param {FullListboxImplementations<C, L>} implementations - How each question is answered in place (`null`: it
 *   leaves the widget), the layout, and the `apply` of the order and the selection
 * @returns {FullListbox<C, L>} The widget
 */
function fullListbox(implementations) {
  return {
    active: activeOption,
    drawn: drawnOptions,
    failed,
    init: (params) => init(implementations, params),
    isSelected,
    order: orderShown,
    selection: selectionShown,
    step: (state, input) => step(implementations, state, input),
    typing: typingNow,
    view: (state, params) => viewOf(implementations, state, params),
  }
}

export { fullListbox }
