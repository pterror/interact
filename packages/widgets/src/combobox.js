/**
 * The editable combobox of the WAI-ARIA APG (https://www.w3.org/WAI/ARIA/apg/patterns/combobox/) with list
 * autocomplete and automatic selection, as design.md's case 5 plans it: a field the platform edits (role `combobox`),
 * which keeps DOM focus, and a listbox of the options the query finds, shown in a popup against it and windowed
 * (listbox-windowing.js), so only the options near its view are drawn. Its value is one of the options, or none: text
 * typed is a query, never a value of its own.
 *
 * Each edit makes the text the query: the options are filtered by it (Filter, answered in place over the app's
 * collection, or let out) and the first option it finds becomes active, as the suggestion automatically selected.
 * Visual focus is in the field until a move puts it in the listbox: Down from the field goes to the option after the
 * suggestion (the first, with none), Up to the last option; in the listbox they move the active option. Enter accepts
 * the active option: it becomes the value, its text (Text) the field's, the caret after it, and the listbox closes. A
 * press on an option accepts it. Escape closes the listbox, or with it closed clears the field. Keys that are the
 * field's own while the listbox has visual focus (Left, Right, Home, End) give it back to the field and still do what
 * they do there (`keepDefault`); typing and deleting do as well, being edits. Focus leaving accepts the active option
 * while text typed has the listbox open; otherwise text typed that names no option goes back to the value's text, and
 * empty text leaves no value. The value is held with the changes the app hasn't settled, as the select's is.
 *
 * Which input makes which command is the bindings' (combobox-bindings.js); nothing here names a key.
 */

import { navigation } from '@pterror/interact-behavior/navigation'
import { optimistic } from '@pterror/interact-behavior/optimistic'
import { selection } from '@pterror/interact-behavior/selection'
import { field, part } from '@pterror/interact-behavior/view'
import { visibleRanks } from '@pterror/interact-behavior/visible-ranks'
import { windowing } from '@pterror/interact-behavior/windowing'

import { drain } from './listbox-commands.js'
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
import { navigationReady, navigationReply, toNavigation } from './listbox-navigation.js'
import { selectionSettled, selectionShown, toSelection } from './listbox-selection.js'
import { ranksEffect, ranksReply, toRanks, toWindowing, windowingReply } from './listbox-windowing.js'
import { canceled, route, taken } from './routes.js'

/** @import { NavigationEffect, NavigationInput, NavigationState } from '@pterror/interact-behavior/navigation' */
/** @import { OptimisticState } from '@pterror/interact-behavior/optimistic' */
/** @import { SelectionState, SetOp } from '@pterror/interact-behavior/selection' */
/** @import { Content, Outside, Part, Ref, TextSelection, View, ItemId } from '@pterror/interact-behavior/view' */
/** @import { VisibleRanksState } from '@pterror/interact-behavior/visible-ranks' */
/** @import { ItemsAtValue, LocateValue, Placed, WindowingState } from '@pterror/interact-behavior/windowing' */
/** @import { Piece } from './listbox-groups.js' */
/** @import { CommandInput } from './listbox-commands.js' */
/** @import { SelectionChangeEffect } from './listbox-selection.js' */
/** @import { Layout, Ranks, WindowingOut } from './listbox-windowing.js' */
/** @import { Reply, Result, Route } from './routes.js' */
/** @import { Run } from './listbox-groups.js' */

/** @typedef {number} i32 */
/** @typedef {number} i53 */

/**
 * The options a query finds: their collection, and how many there are
 * @template C
 * @typedef {Readonly<{ collection: C, count: i53 }>} Found
 */

/**
 * The implementations a combobox over a collection `C`, laid out by data `L`, is wired with: the listbox's Neighbor,
 * ItemsAt and Locate, answered in place over the options the query found, and the layout (listbox-windowing.js);
 * Filter, the options of the app's collection a query finds, in place or (`null`) let out; Text, an option's text,
 * which accepting it writes into the field; whether an option is disabled (never accepted); its group
 * (listbox-groups.js); and the `apply` of the
 * value, as a selection of one
 * @template C, L
 * @typedef {Readonly<{
 *   neighbor: ((collection: C, from: ItemId | null, by: i32) => ItemId | null) | null,
 *   itemsAt: ((collection: C, from: i53, to: i53) => readonly ItemId[]) | null,
 *   locate: ((collection: C, item: ItemId) => i53 | null) | null,
 *   layout: Layout<L>,
 *   filter: ((collection: C, query: string) => Found<C>) | null,
 *   text: (collection: C, item: ItemId) => string,
 *   disabled: (collection: C, item: ItemId) => boolean,
 *   group: (collection: C, item: ItemId) => string,
 *   applySelection: (items: readonly ItemId[], op: SetOp) => readonly ItemId[],
 * }>} ComboboxImplementations
 */

/**
 * What a combobox starts from: the app's collection and how many options it has, the option that is its value (`null`:
 * none), the layout's data, the pixels in view along the listbox and its width until the renderer measures them, how
 * many screens to draw beyond the view each way, its accessible name where no visible label names it, its
 * placeholder, whether it is disabled, read-only, required or invalid, and each group's label (listbox-groups.js)
 * @template C, L
 * @typedef {Readonly<{
 *   collection: C,
 *   count: i53,
 *   value: ItemId | null,
 *   layout: L,
 *   start: number,
 *   end: number,
 *   width: number,
 *   overscan: i53,
 *   label: string | null,
 *   groupLabels: Readonly<Record<string, string>>,
 *   placeholder: string | null,
 *   disabled: boolean,
 *   readOnly: boolean,
 *   required: boolean,
 *   invalid: boolean,
 * }>} ComboboxParams
 */

/**
 * The combobox's commands, which bindings give it. `next` and `previous` move visual focus into the listbox and the
 * active option in it; `show` opens the listbox without moving visual focus, and `hide` closes it; `accept` accepts
 * the active option; `escape` closes the listbox, or clears the field while it is closed; `toField` gives visual focus
 * back to the field, the key that gave it doing what it does there; `press` accepts the command's option
 * @typedef {'next' | 'previous' | 'show' | 'hide' | 'accept' | 'escape' | 'toField' | 'press'} ComboboxCommand
 */

/**
 * A Filter question let out: the options of the app's collection the query finds, answered with a `Found`
 * @typedef {Readonly<{ question: 'filter', id: i53, query: string }>} FilterQuestion
 */

/**
 * What an answer to a question the combobox let out holds, by the question
 * @template C
 * @typedef {ItemId | null | ItemsAtValue | LocateValue | Ranks | Found<C>} AnswerValue
 */

/**
 * The combobox's input: a command; the field edited, a composition, the field's selection moved, focus moved, a part
 * scrolled or measured, as the platform reports them; a raw pointer press; the app's values when they change (the
 * collection, the value as a selection) and its parameters; a change settled, by its id; `stop`, which gives up every question out;
 * replies; and the runner's other input, which it takes no notice of
 * @template C, L
 * @typedef {CommandInput<ComboboxCommand>
 *   | Readonly<{
 *       type: 'edited',
 *       part: Ref,
 *       value: string,
 *       selection: TextSelection,
 *       inputType: string,
 *       composing: boolean,
 *     }>
 *   | Readonly<{ type: 'composing', part: Ref, composing: boolean }>
 *   | Readonly<{ type: 'textSelected', part: Ref, selection: TextSelection }>
 *   | Readonly<{ type: 'focused', part: Ref | null }>
 *   | Readonly<{ type: 'scrolled', part: string, item: ItemId | null, x: number, y: number, byPerson: boolean }>
 *   | Readonly<{ type: 'measured', part: string, item: ItemId | null, width: number, height: number }>
 *   | Readonly<{ type: 'pointer', phase: string, part: string | null }>
 *   | Readonly<{ type: 'collection', collection: C, count: i53 }>
 *   | Readonly<{ type: 'selected', items: readonly ItemId[] }>
 *   | Readonly<{ type: 'params', params: ComboboxParams<C, L> }>
 *   | Readonly<{ type: 'confirmed' | 'rejected', value: 'selection', id: i53 }>
 *   | Readonly<{ type: 'stop' }>
 *   | Reply<AnswerValue<C>>
 *   | Readonly<{ type: 'time', now: number }>} ComboboxInput
 */

/**
 * What leaves the combobox: the questions it lets out and their cancels, the changes to its value (as a selection of
 * one), keeping a press on the listbox from moving focus off the field, giving a key back to the platform, and the
 * count of the options a query found, announced; and each new query, for the app (which may offer the text typed as an
 * option of its own: an option whose text is the query)
 * @typedef {NavigationEffect
 *   | WindowingOut
 *   | FilterQuestion
 *   | Readonly<{ cancel: i53 }>
 *   | SelectionChangeEffect
 *   | Readonly<{ type: 'preventDefault' | 'keepDefault' }>
 *   | Readonly<{ type: 'announce', message: 'found', values: Readonly<{ count: i53 }> }>
 *   | Readonly<{ type: 'query', query: string }>} ComboboxEffect
 */

/**
 * The combobox's state: each module's state by field; the app's collection and its count, and the options the query
 * found and theirs; the field's text, its selection as the platform last reported it, whether it was typed since it
 * last showed the value, and the query last filtered by (and the one out, `null`: none); whether the listbox is open
 * and has visual focus; the layout's data and the pixels in view; focus; the commands waiting; the questions let out;
 * and what windowing was last told
 * @template C, L
 * @typedef {Readonly<{
 *   navigation: NavigationState,
 *   selection: SelectionState,
 *   chosen: OptimisticState<SetOp>,
 *   selected: readonly ItemId[],
 *   ranks: VisibleRanksState,
 *   windowing: WindowingState,
 *   collection: C,
 *   total: i53,
 *   shown: C,
 *   runs: readonly Run[],
 *   count: i53,
 *   text: string,
 *   textSelection: TextSelection | null,
 *   typed: boolean,
 *   query: string,
 *   asked: i53,
 *   open: boolean,
 *   inList: boolean,
 *   layout: L,
 *   start: number,
 *   end: number,
 *   width: number,
 *   focus: Ref | null,
 *   waiting: readonly CommandInput<ComboboxCommand>[],
 *   routes: readonly Route[],
 *   last: i53,
 *   told: Readonly<{ tracked: readonly ItemId[], ranks: Ranks }>,
 *   params: ComboboxParams<C, L>,
 * }>} ComboboxState
 */

/**
 * The combobox's wiring: where its parts hand on
 * @template C, L
 * @typedef {Readonly<{
 *   navigate(
 *     w: ComboboxWiring<C, L>,
 *     impl: ComboboxImplementations<C, L>,
 *     state: ComboboxState<C, L>,
 *     input: NavigationInput,
 *     out: readonly ComboboxEffect[],
 *   ): Result<ComboboxState<C, L>, ComboboxEffect>,
 *   ready(state: ComboboxState<C, L>, input: CommandInput<ComboboxCommand>): boolean,
 *   commanded(
 *     w: ComboboxWiring<C, L>,
 *     impl: ComboboxImplementations<C, L>,
 *     state: ComboboxState<C, L>,
 *     input: CommandInput<ComboboxCommand>,
 *   ): Result<ComboboxState<C, L>, ComboboxEffect>,
 * }>} ComboboxWiring
 */

/** The id of the root part, which holds the field and the listbox */
const ROOT = 'combobox'
/** The id of the field, which has focus */
const FIELD = 'field'
/** The id of the listbox, shown in a popup */
const LISTBOX = 'listbox'
/** The id of the options, one drawn per item */
const OPTION = 'option'
/** The collection the host draws options' content from */
const OPTIONS = 'options'
/** The part that asks Filter questions, in the routes */
const FILTER = 'filter'
/** No Filter question out */
const NONE = -1

/**
 * The elements outside the field that name and describe it, by the names a host gives their ids, as text-field.js has
 * them
 * @type {Readonly<{ labelledby: Outside, describedby: Outside }>}
 */
const OUTSIDE = { describedby: { outside: 'description' }, labelledby: { outside: 'label' } }

/**
 * @template C, L
 * @param {ComboboxState<C, L>} state - The state
 * @returns {ItemId | null} The value, as it shows
 */
function valueOf(state) {
  const [value = null] = selection.selected(state.selection)
  return value
}

/**
 * @template C, L
 * @param {ComboboxImplementations<C, L>} impl - The implementations
 * @param {ComboboxState<C, L>} state - The state
 * @param {ItemId | null} value - The value
 * @returns {string} Its text
 */
function textOf(impl, state, value) {
  return value === null ? '' : impl.text(state.collection, value)
}

/**
 * The field shows the value's text again, unless text is typed
 * @template C, L
 * @param {ComboboxImplementations<C, L>} impl - The implementations
 * @param {ComboboxState<C, L>} state - The state
 * @returns {ComboboxState<C, L>} The state after
 */
function valueText(impl, state) {
  if (state.typed) {
    return state
  }
  const text = textOf(impl, state, valueOf(state))
  return text === state.text ? state : { ...state, text, textSelection: null }
}

/**
 * @template C, L
 * @param {ComboboxState<C, L>} state - The state
 * @param {CommandInput<ComboboxCommand>} input - A command
 * @returns {boolean} Whether it can take effect now: no move is out, nor a filter, unless it moves (moves queue)
 */
function ready(state, input) {
  const moves = input.command === 'next' || input.command === 'previous'
  return state.asked === NONE && navigationReady(state, moves)
}

/**
 * The options the query found arrived: windowing counts and asks again, and for text typed the first becomes active,
 * as the suggestion automatically selected, visual focus staying in the field; with none typed, no option is active
 * @template C, L
 * @param {ComboboxWiring<C, L>} w - The wiring
 * @param {ComboboxImplementations<C, L>} impl - The implementations
 * @param {ComboboxState<C, L>} state - The state
 * @param {Found<C>} found - The options found
 * @param {readonly ComboboxEffect[]} out - Effects so far
 * @returns {Result<ComboboxState<C, L>, ComboboxEffect>} The state after
 */
function foundAll(w, impl, state, found, out) {
  const narrowed = withRuns(impl, { ...state, asked: NONE, count: found.count, inList: false, shown: found.collection })
  const [counted, made] = toRanks(impl, narrowed, { count: found.count, type: 'count' }, out)
  const [windowed, more] = toWindowing(impl, counted, { type: 'changed' }, made)
  /** @type {readonly ComboboxEffect[]} */
  const told = state.open ? [{ message: 'found', type: 'announce', values: { count: found.count } }] : []
  /** @type {NavigationInput} */
  const suggest = state.typed && state.query !== '' ? { edge: 1, type: 'edge' } : { item: null, type: 'toItem' }
  return toNavigation(w, impl, windowed, suggest, [...more, ...told])
}

/**
 * Filters the app's collection by a query: in place, or a question let out (the one out given up)
 * @template C, L
 * @param {ComboboxWiring<C, L>} w - The wiring
 * @param {ComboboxImplementations<C, L>} impl - The implementations
 * @param {ComboboxState<C, L>} state - The state, its query the one to filter by
 * @param {readonly ComboboxEffect[]} out - Effects so far
 * @returns {Result<ComboboxState<C, L>, ComboboxEffect>} The state after
 */
function filtered(w, impl, state, out) {
  const [quiet, stopped] = state.asked === NONE ? [state, out] : canceled(state, FILTER, state.asked, out)
  const local = impl.filter
  if (local !== null) {
    return foundAll(w, impl, quiet, local(state.collection, state.query), stopped)
  }
  const asked = quiet.last + 1
  const [routed, id] = route({ ...quiet, asked }, FILTER, asked)
  return [routed, [...stopped, { id, query: state.query, question: 'filter' }]]
}

/**
 * Accepts an option: it becomes the value (unless it is already), its text the field's with the caret after it, and
 * the listbox closes
 * @template C, L
 * @param {ComboboxImplementations<C, L>} impl - The implementations
 * @param {ComboboxState<C, L>} state - The state
 * @param {ItemId | null} item - The option
 * @returns {Result<ComboboxState<C, L>, ComboboxEffect>} The state after
 */
function accepted(impl, state, item) {
  const closed = { ...state, inList: false, open: false }
  if (item === null || impl.disabled(state.collection, item)) {
    return [closed, []]
  }
  const text = impl.text(state.collection, item)
  // Exact: every engine caps a string's length below 2^31
  const end = text.length | 0
  /** @type {TextSelection} */
  const caret = { direction: 'none', end, start: end }
  const shown = { ...closed, text, textSelection: caret, typed: false }
  return selection.isSelected(state.selection, item)
    ? [shown, []]
    : toSelection(shown, { items: [item], type: 'replace' }, [])
}

/**
 * Typed text settles as focus leaves: the active option is accepted while the text has the listbox open; otherwise
 * empty text leaves no value, and other text goes back to the value's
 * @template C, L
 * @param {ComboboxImplementations<C, L>} impl - The implementations
 * @param {ComboboxState<C, L>} state - The state
 * @returns {Result<ComboboxState<C, L>, ComboboxEffect>} The state after
 */
function settled(impl, state) {
  if (!state.typed) {
    return [{ ...state, inList: false, open: false }, []]
  }
  const active = navigation.active(state.navigation)
  if (state.open && active !== null) {
    return accepted(impl, state, active)
  }
  const closed = { ...state, inList: false, open: false, typed: false }
  if (state.text === '' && valueOf(state) !== null) {
    return toSelection(closed, { items: [], type: 'replace' }, [])
  }
  return [valueText(impl, closed), []]
}

/**
 * Opens the listbox, filtered by the field's text where it was typed, all the options otherwise
 * @template C, L
 * @param {ComboboxWiring<C, L>} w - The wiring
 * @param {ComboboxImplementations<C, L>} impl - The implementations
 * @param {ComboboxState<C, L>} state - The state
 * @returns {Result<ComboboxState<C, L>, ComboboxEffect>} The state after
 */
function shownList(w, impl, state) {
  const query = state.typed ? state.text : ''
  const open = { ...state, open: true }
  return query === state.query ? [open, []] : filtered(w, impl, { ...open, query }, [{ query, type: 'query' }])
}

/**
 * Down or Up: into the listbox, or within it
 * @template C, L
 * @param {ComboboxWiring<C, L>} w - The wiring
 * @param {ComboboxImplementations<C, L>} impl - The implementations
 * @param {ComboboxState<C, L>} state - The state
 * @param {boolean} forward - Whether it is Down
 * @returns {Result<ComboboxState<C, L>, ComboboxEffect>} The state after
 */
function moved(w, impl, state, forward) {
  const active = navigation.active(state.navigation)
  const inList = { ...state, inList: true, open: true }
  if (state.open && state.inList) {
    return toNavigation(w, impl, inList, { by: forward ? 1 : -1, type: 'by' }, [])
  }
  if (forward && state.open && active !== null) {
    return toNavigation(w, impl, inList, { by: 1, type: 'by' }, [])
  }
  return toNavigation(w, impl, inList, { edge: forward ? 1 : -1, type: 'edge' }, [])
}

/**
 * @template C, L
 * @param {ComboboxWiring<C, L>} w - The wiring
 * @param {ComboboxImplementations<C, L>} impl - The implementations
 * @param {ComboboxState<C, L>} state - The state
 * @param {CommandInput<ComboboxCommand>} input - The command
 * @returns {Result<ComboboxState<C, L>, ComboboxEffect>} The state after
 */
function commanded(w, impl, state, input) {
  if (state.params.disabled || state.params.readOnly) {
    return [state, []]
  }
  switch (input.command) {
    case 'next':
    case 'previous': {
      if (state.open) {
        return moved(w, impl, state, input.command === 'next')
      }
      // Opening may filter first; the move then waits for the options found
      const [open, out] = shownList(w, impl, state)
      return [{ ...open, waiting: [input, ...open.waiting] }, out]
    }
    case 'show': {
      return state.open ? [state, []] : shownList(w, impl, state)
    }
    case 'hide': {
      return [{ ...state, inList: false, open: false }, []]
    }
    case 'accept': {
      const active = navigation.active(state.navigation)
      if (!state.open || (active !== null && impl.disabled(state.collection, active))) {
        return [state, []]
      }
      return accepted(impl, state, active)
    }
    case 'escape': {
      if (state.open) {
        return [{ ...state, inList: false, open: false }, []]
      }
      return state.text === '' ? [state, []] : [{ ...state, text: '', textSelection: null, typed: true }, []]
    }
    case 'toField': {
      return state.open && state.inList
        ? [{ ...state, inList: false }, [{ type: 'keepDefault' }]]
        : [state, [{ type: 'keepDefault' }]]
    }
    case 'press': {
      return state.open && input.item !== null && !impl.disabled(state.collection, input.item)
        ? accepted(impl, state, input.item)
        : [state, []]
    }
    default: {
      return [state, []]
    }
  }
}

/**
 * A raw pointer press: one outside the combobox closes the listbox, one on the listbox keeps focus on the field
 * @template C, L
 * @param {ComboboxState<C, L>} state - The state
 * @param {Readonly<{ phase: string, part: string | null }>} input - The press
 * @returns {Result<ComboboxState<C, L>, ComboboxEffect>} The state after
 */
function pressed(state, input) {
  if (!state.open || input.phase !== 'down') {
    return [state, []]
  }
  if (input.part === null) {
    return [{ ...state, inList: false, open: false }, []]
  }
  return input.part === FIELD ? [state, []] : [state, [{ type: 'preventDefault' }]]
}

/**
 * The text edited: it is the query, and the listbox opens on what it finds
 * @template C, L
 * @param {ComboboxWiring<C, L>} w - The wiring
 * @param {ComboboxImplementations<C, L>} impl - The implementations
 * @param {ComboboxState<C, L>} state - The state
 * @param {string} text - The text after the edit
 * @param {TextSelection} at - The selection after it
 * @returns {Result<ComboboxState<C, L>, ComboboxEffect>} The state after
 */
function edited(w, impl, state, text, at) {
  if (state.params.disabled || state.params.readOnly) {
    return [{ ...state, textSelection: at }, []]
  }
  const typed = { ...state, inList: false, open: true, query: text, text, textSelection: at, typed: true }
  return filtered(w, impl, typed, [{ query: text, type: 'query' }])
}

/**
 * Hands a reply to the part whose question it answers, by its route; a reply to a question not out is dropped
 * @template C, L
 * @param {ComboboxWiring<C, L>} w - The wiring
 * @param {ComboboxImplementations<C, L>} impl - The implementations
 * @param {ComboboxState<C, L>} state - The state
 * @param {Reply<AnswerValue<C>>} input - The reply
 * @returns {Result<ComboboxState<C, L>, ComboboxEffect>} The state after
 */
function replied(w, impl, state, input) {
  const routed = taken(state, input)
  if (routed === null) {
    return [state, []]
  }
  const { found, reply } = routed
  if (filterReply(found, reply)) {
    if ('answer' in reply) {
      return foundAll(w, impl, routed.state, reply.value, [])
    }
    return [{ ...routed.state, asked: NONE, waiting: [] }, []]
  }
  if (navigationReply(found, reply)) {
    return toNavigation(w, impl, routed.state, reply, [])
  }
  if (ranksReply(found, reply)) {
    return toRanks(impl, routed.state, reply, [])
  }
  return windowingReply(found, reply) ? toWindowing(impl, routed.state, reply, []) : [routed.state, []]
}

/**
 * Whether a reply is to a Filter question (as navigationReply in listbox-navigation.js)
 * @template C
 * @param {Route} found - The route of the question it replies to
 * @param {Reply<AnswerValue<C>>} _reply - The reply
 * @returns {_reply is Reply<Found<C>>} Whether it is
 */
function filterReply(found, _reply) {
  return found.module === FILTER
}

/**
 * Gives up every question out and the commands waiting
 * @template C, L
 * @param {ComboboxWiring<C, L>} w - The wiring
 * @param {ComboboxImplementations<C, L>} impl - The implementations
 * @param {ComboboxState<C, L>} state - The state
 * @returns {Result<ComboboxState<C, L>, ComboboxEffect>} The state after
 */
function stopAll(w, impl, state) {
  const [quiet, out] = state.asked === NONE ? [state, []] : canceled(state, FILTER, state.asked, [])
  const [navigated, one] = toNavigation(w, impl, { ...quiet, asked: NONE, waiting: [] }, { type: 'stop' }, out)
  return toWindowing(impl, navigated, { type: 'stop' }, one)
}

/**
 * @template C, L
 * @param {ComboboxWiring<C, L>} w - The wiring
 * @param {ComboboxImplementations<C, L>} impl - The implementations
 * @param {ComboboxState<C, L>} state - The state
 * @param {ComboboxInput<C, L>} input - An input
 * @returns {Result<ComboboxState<C, L>, ComboboxEffect>} The state after, before the commands waiting take effect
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
    case 'edited': {
      return edited(w, impl, state, input.value, input.selection)
    }
    case 'textSelected': {
      return [{ ...state, textSelection: input.selection }, []]
    }
    case 'focused': {
      const refocused = { ...state, focus: input.part }
      const inside = (input.part?.part ?? '') === FIELD || (input.part?.part ?? '') === OPTION
      return state.focus !== null && !inside ? settled(impl, refocused) : [refocused, []]
    }
    case 'pointer': {
      return pressed(state, input)
    }
    case 'scrolled': {
      if (input.part !== LISTBOX || input.item !== null) {
        return [state, []]
      }
      const view = { ...state, end: input.y + state.end - state.start, start: input.y }
      return toRanks(impl, view, { end: view.end, start: view.start, type: 'visible' }, [])
    }
    case 'measured': {
      // A closed popup has no box: what it measures then says nothing of its view
      if (input.part !== LISTBOX || input.item !== null || !state.open) {
        return [state, []]
      }
      const view = { ...state, end: state.start + input.height, width: input.width }
      return toRanks(impl, view, { end: view.end, start: view.start, type: 'visible' }, [])
    }
    case 'collection': {
      return filtered(w, impl, valueText(impl, { ...state, collection: input.collection, total: input.count }), [])
    }
    case 'selected': {
      const [shown, out] = selectionShown(impl, { ...state, selected: input.items }, [])
      return [valueText(impl, shown), out]
    }
    case 'confirmed':
    case 'rejected': {
      const [shown, out] = selectionSettled(impl, state, { id: input.id, type: input.type }, [])
      return [valueText(impl, shown), out]
    }
    case 'params': {
      return [{ ...state, params: input.params }, []]
    }
    case 'stop': {
      return stopAll(w, impl, state)
    }
    case 'composing':
    case 'time': {
      return [state, []]
    }
    default: {
      return [state, []]
    }
  }
}

/**
 * Tells windowing what changed in what it follows, until nothing more changes: it tracks the active option and draws
 * around the ranks in view
 * @template C, L
 * @param {ComboboxImplementations<C, L>} impl - The implementations
 * @param {ComboboxState<C, L>} state - The state
 * @param {readonly ComboboxEffect[]} out - Effects so far
 * @returns {Result<ComboboxState<C, L>, ComboboxEffect>} The state after
 */
function follow(impl, state, out) {
  const { told } = state
  const active = navigation.active(state.navigation)
  /** @type {readonly ItemId[]} */
  const tracked = active === null ? [] : [active]
  if (tracked.length !== told.tracked.length || (tracked[0] ?? null) !== (told.tracked[0] ?? null)) {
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
  return [state, out]
}

/** The combobox's wiring */
const WIRING = { commanded, navigate: toNavigation, ready }

/**
 * @template C, L
 * @param {ComboboxImplementations<C, L>} impl - The implementations
 * @param {ComboboxState<C, L>} state - The state
 * @param {ComboboxInput<C, L>} input - An input
 * @returns {Result<ComboboxState<C, L>, ComboboxEffect>} The state after, and what leaves the combobox
 */
function step(impl, state, input) {
  /** @type {ComboboxWiring<C, L>} */
  const w = WIRING
  const [next, out] = stepped(w, impl, state, input)
  const [drained, made] = drain(w, impl, next, out)
  return follow(impl, drained, made)
}

/**
 * @template C, L
 * @param {ComboboxImplementations<C, L>} impl - The implementations
 * @param {ComboboxParams<C, L>} params - What it starts from
 * @returns {Result<ComboboxState<C, L>, ComboboxEffect>} The first state, asking for what it draws
 */
function init(impl, params) {
  const [ranks, asked] = visibleRanks.init({ count: params.count, end: params.end, start: params.start })
  /** @type {readonly ItemId[]} */
  const selected = params.value === null ? [] : [params.value]
  /** @type {ComboboxState<C, L>} */
  const state = {
    asked: NONE,
    chosen: optimistic.init({ last: 0 })[0],
    collection: params.collection,
    count: params.count,
    end: params.end,
    focus: null,
    inList: false,
    last: 0,
    layout: params.layout,
    navigation: navigation.init({ active: null })[0],
    open: false,
    params,
    query: '',
    ranks,
    routes: [],
    runs: [],
    selected,
    selection: selection.init({ multiple: false, selected })[0],
    shown: params.collection,
    start: params.start,
    text: params.value === null ? '' : impl.text(params.collection, params.value),
    textSelection: null,
    told: { ranks: { from: 0, to: 0 }, tracked: [] },
    total: params.count,
    typed: false,
    waiting: [],
    width: params.width,
    windowing: windowing.init({ overscan: params.overscan })[0],
  }
  /** @type {Result<ComboboxState<C, L>, ComboboxEffect>} */
  const initial = [withRuns(impl, state), []]
  const [first, out] = asked.reduce((handled, effect) => ranksEffect(impl, handled[0], effect, handled[1]), initial)
  return follow(impl, first, out)
}

/**
 * @template C, L
 * @param {ComboboxState<C, L>} state - The state
 * @returns {ItemId | null} The value, as it shows
 */
function chosenValue(state) {
  return valueOf(state)
}

/**
 * @template C, L
 * @param {ComboboxState<C, L>} state - The state
 * @returns {string} The field's text
 */
function textIn(state) {
  return state.text
}

/**
 * @template C, L
 * @param {ComboboxState<C, L>} state - The state
 * @returns {string} The query the options shown were last filtered by (empty: every option)
 */
function queryOf(state) {
  return state.query
}

/**
 * @template C, L
 * @param {ComboboxState<C, L>} state - The state
 * @returns {boolean} Whether the listbox is open
 */
function isOpen(state) {
  return state.open
}

/**
 * @template C, L
 * @param {ComboboxState<C, L>} state - The state
 * @returns {ItemId | null} The active option: the suggestion, or the one with visual focus
 */
function activeOption(state) {
  return navigation.active(state.navigation)
}

/**
 * @template C, L
 * @param {ComboboxImplementations<C, L>} impl - The implementations
 * @param {ComboboxState<C, L>} state - The state
 * @param {Placed} placed - A drawn option and its rank
 * @param {Readonly<{ x: number, y: number }>} origin - Where the part holding it is placed, from the listbox's start
 *   edges
 * @returns {Part} Its part
 */
function optionOf(impl, state, placed, origin) {
  const { item, rank } = placed
  const active = item === navigation.active(state.navigation)
  const disabled = impl.disabled(state.collection, item)
  return {
    ...part(OPTION, 'option', item),
    aria: { disabled: disabled ? true : null, posinset: rank + 1, selected: active, setsize: state.count },
    content: [{ collection: OPTIONS, item }],
    geometry: {
      rect: measuredFrom(groupedPlace(impl.layout, state.layout, state.runs, rank), origin),
      span: null,
      translate: null,
    },
    role: 'option',
    states: {
      active,
      chosen: selection.isSelected(state.selection, item),
      disabled,
      focused: active && state.inList,
    },
  }
}

/**
 * A run of options drawn: in no group, its options; in one, the group holding them, placed where the options are
 * windowed and measured from
 * @template C, L
 * @param {ComboboxImplementations<C, L>} impl - The implementations
 * @param {ComboboxState<C, L>} state - The state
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
 * @param {ComboboxImplementations<C, L>} impl - The implementations
 * @param {ComboboxState<C, L>} state - The state
 * @param {readonly Placed[]} placed - The options drawn
 * @param {Readonly<Record<string, string>>} labels - Each group's label
 * @returns {readonly Content[]} Their parts
 */
function optionParts(impl, state, placed, labels) {
  return groupPieces(state.runs, placed, labels).flatMap((piece) => pieceParts(impl, state, piece))
}

/**
 * The view: the field, which has focus, names the option with visual focus as its active descendant while the
 * listbox has it; and the listbox in a popup below it (above, where it doesn't fit), holding a part as tall as every
 * option found together and the options drawn, each where the layout places it
 * @template C, L
 * @param {ComboboxImplementations<C, L>} impl - The implementations
 * @param {ComboboxState<C, L>} state - The state
 * @param {ComboboxParams<C, L>} params - Its parameters
 * @returns {View} The view
 */
function viewOf(impl, state, params) {
  const current = navigation.active(state.navigation)
  const placed = windowing.drawn(state.windowing)
  const drawn = current !== null && placed.some((one) => one.item === current)
  /** @type {Ref | null} */
  const activeRef = state.open && drawn ? { item: current, part: OPTION } : null
  /** @type {Ref} */
  const fieldRef = { item: null, part: FIELD }
  /** @type {Part} */
  const input = {
    ...part(FIELD, 'field', null),
    aria: {
      ...OUTSIDE,
      activedescendant: state.inList ? activeRef : null,
      autocomplete: 'list',
      controls: { item: null, part: LISTBOX },
      expanded: state.open,
      invalid: params.invalid,
      label: params.label,
      required: params.required,
    },
    field: {
      ...field(state.text, state.textSelection),
      autocomplete: 'off',
      disabled: params.disabled,
      placeholder: params.placeholder,
      readOnly: params.readOnly,
      spellcheck: false,
    },
    role: 'combobox',
    states: { disabled: params.disabled, 'in-list': state.inList, open: state.open },
  }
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
  const list = {
    ...part(LISTBOX, 'listbox', null),
    aria: { busy: windowing.asking(state.windowing) || state.asked !== NONE ? true : null, label: params.label },
    content: [{ part: sizer }, ...optionParts(impl, state, placed, params.groupLabels)],
    hidden: !state.open,
    popup: { anchor: fieldRef, fallbacks: ['block-start'], modal: false, side: 'block-end' },
    role: 'listbox',
    states: { empty: state.count === 0 },
    // Focus stays in the field: a listbox that scrolls is otherwise a Tab stop in Firefox
    tabindex: -1,
  }
  return {
    focus: state.focus === null ? null : fieldRef,
    reveal: activeRef,
    root: {
      ...part(ROOT, 'combobox', null),
      content: [{ part: input }, { part: list }],
      states: { disabled: params.disabled, 'in-list': state.inList, open: state.open },
    },
  }
}

/**
 * A combobox wired with implementations
 * @template C, L
 * @typedef {Readonly<{
 *   init: (params: ComboboxParams<C, L>) => Result<ComboboxState<C, L>, ComboboxEffect>,
 *   step: (state: ComboboxState<C, L>, input: ComboboxInput<C, L>) => Result<ComboboxState<C, L>, ComboboxEffect>,
 *   view: (state: ComboboxState<C, L>, params: ComboboxParams<C, L>) => View,
 *   active: (state: ComboboxState<C, L>) => ItemId | null,
 *   isOpen: (state: ComboboxState<C, L>) => boolean,
 *   query: (state: ComboboxState<C, L>) => string,
 *   text: (state: ComboboxState<C, L>) => string,
 *   value: (state: ComboboxState<C, L>) => ItemId | null,
 * }>} Combobox
 */

/**
 * The combobox, wired with its implementations
 * @template C, L
 * @param {ComboboxImplementations<C, L>} implementations - How each question is answered in place (`null`: it leaves
 *   the widget), the layout, an option's text, and the `apply` of the value
 * @returns {Combobox<C, L>} The widget
 */
function combobox(implementations) {
  return {
    active: activeOption,
    init: (params) => init(implementations, params),
    isOpen,
    query: queryOf,
    step: (state, input) => step(implementations, state, input),
    text: textIn,
    value: chosenValue,
    view: (state, params) => viewOf(implementations, state, params),
  }
}

export { combobox }
