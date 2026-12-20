/**
 * The listbox of the WAI-ARIA APG (https://www.w3.org/WAI/ARIA/apg/patterns/listbox/), composed by hand from
 * behavior's modules: navigation moves the active option, selection keeps the options selected (one at most, or any
 * number), and an optimistic value holds the selection with the changes the app hasn't settled. Every option is drawn,
 * where the platform flows it. It has no typeahead, range selection, windowing or reordering: each of those is composed
 * into a listbox of its own (full-listbox.js composes them all).
 *
 * Every implementation is a parameter (`listbox(implementations)`). A Neighbor question is answered inside the step
 * that asks it when its implementation is given, and leaves the widget when it is `null`, its answers coming back as
 * input. Commands are the listbox's moves (`ListboxCommand`); which input makes which command is the bindings' (see
 * listbox-bindings.js), and nothing here names a key.
 */

import { navigation } from '@pterror/interact-behavior/navigation'
import { optimistic } from '@pterror/interact-behavior/optimistic'
import { selection } from '@pterror/interact-behavior/selection'
import { part } from '@pterror/interact-behavior/view'

import { drain } from './listbox-commands.js'
import { groupPart, groupPieces, groupRuns } from './listbox-groups.js'
import { navigationReady, navigationReply, toNavigation } from './listbox-navigation.js'
import { selectionSettled, selectionShown, toSelection } from './listbox-selection.js'
import { taken } from './routes.js'

/** @import { NavigationEffect, NavigationInput, NavigationState } from '@pterror/interact-behavior/navigation' */
/** @import { OptimisticState } from '@pterror/interact-behavior/optimistic' */
/** @import { SelectionState, SetOp } from '@pterror/interact-behavior/selection' */
/** @import { ItemId, Part, Ref, View } from '@pterror/interact-behavior/view' */
/** @import { CommandInput } from './listbox-commands.js' */
/** @import { SelectionChangeEffect } from './listbox-selection.js' */
/** @import { Reply, Result, Route } from './routes.js' */

/** @typedef {number} i32 */
/** @typedef {number} i53 */

/**
 * The implementations a listbox over a collection `C` is wired with: its Neighbor, answered in place over the
 * collection as it shows, or `null`, which lets each question leave the widget; the options of ranks `from` up to `to`
 * of the collection (an ItemsAt, answered in place: every option is drawn); whether an option is disabled (answered
 * in place: a Neighbor counts disabled options as any other, and none is selected); each option's group (listbox-groups.js);
 * and the `apply` of the selection
 * @template C
 * @typedef {Readonly<{
 *   neighbor: ((collection: C, from: ItemId | null, by: i32) => ItemId | null) | null,
 *   itemsAt: (collection: C, from: i53, to: i53) => readonly ItemId[],
 *   disabled: (collection: C, item: ItemId) => boolean,
 *   group: (collection: C, item: ItemId) => string,
 *   applySelection: (items: readonly ItemId[], op: SetOp) => readonly ItemId[],
 * }>} ListboxImplementations
 */

/**
 * What a listbox starts from: the app's collection and how many options it has, the app's selection, the option active
 * at first, whether any number of options can be selected (or one at most), and its accessible name, if it has no
 * visible one, and each group's label (listbox-groups.js)
 * @template C
 * @typedef {Readonly<{
 *   collection: C,
 *   count: i53,
 *   selected: readonly ItemId[],
 *   active: ItemId | null,
 *   multiple: boolean,
 *   label: string | null,
 *   groupLabels: Readonly<Record<string, string>>,
 * }>} ListboxParams
 */

/**
 * The listbox's moves, which bindings give it. `next`, `previous`, `first` and `last` move the active option; `toggle`
 * selects or unselects it; `selectAll` selects every option, where any number can be; `pick` makes the command's
 * option active and toggles it; `cancel` calls off the moves under way and the commands waiting.
 *
 * Commands take effect in the order they are given, whenever answers come: one that reads the active option waits
 * while a move is out, and every command after it waits behind it. Moves of the active option queue in navigation
 * itself. A move that fails drops the commands waiting
 * @typedef {'next' | 'previous' | 'first' | 'last' | 'toggle' | 'selectAll' | 'pick' | 'cancel'} ListboxCommand
 */

/**
 * The listbox's input: a command; focus moved by the platform; the app's values when they change (the collection and
 * how many options it has, the selection); a change to the selection settled, by its id; `stop`, which gives up every
 * question out; replies; and the runner's other input, which a plain listbox takes no notice of
 * @template C
 * @typedef {CommandInput<ListboxCommand>
 *   | Readonly<{ type: 'focused', part: Ref | null }>
 *   | Readonly<{ type: 'collection', collection: C, count: i53 }>
 *   | Readonly<{ type: 'selected', items: readonly ItemId[] }>
 *   | Readonly<{ type: 'confirmed' | 'rejected', value: 'selection', id: i53 }>
 *   | Readonly<{ type: 'stop' }>
 *   | Reply<ItemId | null>
 *   | Readonly<{ type: 'time' | 'pointer' | 'scrolled' | 'measured' | 'edited' | 'composing' | 'textSelected' }>}
 *   ListboxInput
 */

/**
 * An announcement, by message id (listbox-messages.js words them): `selectedAll`, with how many options there are
 * @typedef {Readonly<{ type: 'announce', message: 'selectedAll', values: Readonly<{ count: i53 }> }>} ListboxAnnounce
 */

/**
 * What leaves the listbox: the questions it lets out and their cancels (ids are the listbox's), the changes to the
 * selection, and announcements
 * @typedef {NavigationEffect | SelectionChangeEffect | ListboxAnnounce} ListboxEffect
 */

/**
 * Each module's state by field; the collection as it shows (the app's) and how many options it has; the app's
 * selection; the commands waiting, in order; focus; the questions let out
 * @template C
 * @typedef {Readonly<{
 *   navigation: NavigationState,
 *   selection: SelectionState,
 *   chosen: OptimisticState<SetOp>,
 *   shown: C,
 *   count: i53,
 *   selected: readonly ItemId[],
 *   waiting: readonly CommandInput<ListboxCommand>[],
 *   focus: Ref | null,
 *   routes: readonly Route[],
 *   last: i53,
 * }>} ListboxState
 */

/**
 * The listbox's wiring: where its parts hand on
 * @template C
 * @typedef {Readonly<{
 *   navigate(
 *     w: ListboxWiring<C>,
 *     impl: ListboxImplementations<C>,
 *     state: ListboxState<C>,
 *     input: NavigationInput,
 *     out: readonly ListboxEffect[],
 *   ): Result<ListboxState<C>, ListboxEffect>,
 *   ready(state: ListboxState<C>, input: CommandInput<ListboxCommand>): boolean,
 *   commanded(
 *     w: ListboxWiring<C>,
 *     impl: ListboxImplementations<C>,
 *     state: ListboxState<C>,
 *     input: CommandInput<ListboxCommand>,
 *   ): Result<ListboxState<C>, ListboxEffect>,
 * }>} ListboxWiring
 */

/** The id of the root part, which is the listbox */
const ROOT = 'listbox'
/** The id of the options, one drawn per item */
const OPTION = 'option'
/** The collection the host draws options' content from */
const OPTIONS = 'options'

/**
 * @param {ListboxCommand} command - A command
 * @returns {boolean} Whether it moves the active option, which queues in navigation itself
 */
function moves(command) {
  return command === 'next' || command === 'previous' || command === 'first' || command === 'last'
}

/**
 * @template C
 * @param {ListboxState<C>} state - The state
 * @param {CommandInput<ListboxCommand>} input - A command
 * @returns {boolean} Whether it can take effect now (`cancel` never waits)
 */
function ready(state, input) {
  return input.command === 'cancel' || navigationReady(state, moves(input.command))
}

/**
 * Selects the option, or unselects it if it is selected; a disabled option is neither
 * @template C
 * @param {ListboxImplementations<C>} impl - The implementations
 * @param {ListboxState<C>} state - The state
 * @param {ItemId | null} item - The option
 * @param {readonly ListboxEffect[]} out - Effects so far
 * @returns {Result<ListboxState<C>, ListboxEffect>} The state after
 */
function toggled(impl, state, item, out) {
  if (item === null || impl.disabled(state.shown, item)) {
    return [state, out]
  }
  return toSelection(state, { item, type: 'toggle' }, out)
}

/**
 * @template C
 * @param {ListboxWiring<C>} w - The wiring
 * @param {ListboxImplementations<C>} impl - The implementations
 * @param {ListboxState<C>} state - The state
 * @param {CommandInput<ListboxCommand>} input - The command
 * @returns {Result<ListboxState<C>, ListboxEffect>} The state after
 */
function commanded(w, impl, state, input) {
  switch (input.command) {
    case 'next':
    case 'previous': {
      return toNavigation(w, impl, state, { by: input.command === 'next' ? 1 : -1, type: 'by' }, [])
    }
    case 'first':
    case 'last': {
      return toNavigation(w, impl, state, { edge: input.command === 'first' ? 1 : -1, type: 'edge' }, [])
    }
    case 'toggle': {
      return toggled(impl, state, navigation.active(state.navigation), [])
    }
    case 'selectAll': {
      if (!state.selection.multiple) {
        return [state, []]
      }
      const enabled = impl.itemsAt(state.shown, 0, state.count).filter((item) => !impl.disabled(state.shown, item))
      return toSelection(state, { items: enabled, type: 'replace' }, [
        { message: 'selectedAll', type: 'announce', values: { count: state.count } },
      ])
    }
    case 'pick': {
      if (input.item === null || impl.disabled(state.shown, input.item)) {
        return [state, []]
      }
      const [moved, made] = toNavigation(w, impl, state, { item: input.item, type: 'toItem' }, [])
      return toggled(impl, moved, input.item, made)
    }
    case 'cancel': {
      return toNavigation(w, impl, { ...state, waiting: [] }, { type: 'stop' }, [])
    }
    default: {
      return [state, []]
    }
  }
}

/**
 * @template C
 * @param {ListboxWiring<C>} w - The wiring
 * @param {ListboxImplementations<C>} impl - The implementations
 * @param {ListboxState<C>} state - The state
 * @param {ListboxInput<C>} input - An input
 * @returns {Result<ListboxState<C>, ListboxEffect>} The state after, before the commands waiting take effect
 */
function stepped(w, impl, state, input) {
  if ('answer' in input || 'failed' in input || 'ended' in input) {
    const reply = taken(state, input)
    if (reply === null) {
      return [state, []]
    }
    return navigationReply(reply.found, reply.reply) ? toNavigation(w, impl, reply.state, reply.reply, []) : [state, []]
  }
  switch (input.type) {
    case 'command': {
      if (!ready(state, input)) {
        return [{ ...state, waiting: [...state.waiting, input] }, []]
      }
      return commanded(w, impl, state, input)
    }
    case 'focused': {
      return [{ ...state, focus: input.part }, []]
    }
    case 'collection': {
      return [{ ...state, count: input.count, shown: input.collection }, []]
    }
    case 'selected': {
      return selectionShown(impl, { ...state, selected: input.items }, [])
    }
    case 'confirmed':
    case 'rejected': {
      return selectionSettled(impl, state, { id: input.id, type: input.type }, [])
    }
    case 'stop': {
      return toNavigation(w, impl, { ...state, waiting: [] }, { type: 'stop' }, [])
    }
    case 'time':
    case 'pointer':
    case 'scrolled':
    case 'measured': {
      return [state, []]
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

/** The listbox's wiring */
const WIRING = { commanded, navigate: toNavigation, ready }

/**
 * @template C
 * @param {ListboxImplementations<C>} impl - The implementations
 * @param {ListboxState<C>} state - The state
 * @param {ListboxInput<C>} input - An input
 * @returns {Result<ListboxState<C>, ListboxEffect>} The state after, and what leaves the listbox
 */
function step(impl, state, input) {
  /** @type {ListboxWiring<C>} */
  const w = WIRING
  const [next, out] = stepped(w, impl, state, input)
  return drain(w, impl, next, out)
}

/**
 * @template C
 * @param {ListboxParams<C>} params - What it starts from
 * @returns {Result<ListboxState<C>, ListboxEffect>} The first state
 */
function init(params) {
  return [
    {
      chosen: optimistic.init({ last: 0 })[0],
      count: params.count,
      focus: null,
      last: 0,
      navigation: navigation.init({ active: params.active })[0],
      routes: [],
      selected: params.selected,
      selection: selection.init({ multiple: params.multiple, selected: params.selected })[0],
      shown: params.collection,
      waiting: [],
    },
    [],
  ]
}

/**
 * @template C
 * @param {ListboxState<C>} state - The state
 * @returns {string | null} Why the latest move failed, until the next; `null` if it didn't
 */
function failed(state) {
  return navigation.failed(state.navigation)
}

/**
 * @template C
 * @param {ListboxState<C>} state - The state
 * @returns {ItemId | null} The active option
 */
function activeOption(state) {
  return navigation.active(state.navigation)
}

/**
 * @template C
 * @param {ListboxState<C>} state - The state
 * @param {ItemId} item - An option
 * @returns {boolean} Whether it is selected
 */
function isSelected(state, item) {
  return selection.isSelected(state.selection, item)
}

/**
 * @template C
 * @param {ListboxState<C>} state - The state
 * @returns {readonly ItemId[]} The selection as it shows, in the order options joined it
 */
function selectionOf(state) {
  return selection.selected(state.selection)
}

/**
 * @template C
 * @param {ListboxImplementations<C>} impl - The implementations
 * @param {ListboxState<C>} state - The state
 * @param {ItemId} item - An option
 * @param {i53} rank - Its rank
 * @returns {Part} Its part
 */
function optionOf(impl, state, item, rank) {
  const selected = selection.isSelected(state.selection, item)
  const disabled = impl.disabled(state.shown, item)
  return {
    ...part(OPTION, 'option', item),
    aria: { disabled: disabled ? true : null, posinset: rank + 1, selected, setsize: state.count },
    content: [{ collection: OPTIONS, item }],
    role: 'option',
    states: { active: item === navigation.active(state.navigation), disabled, selected },
  }
}

/**
 * The view: the listbox, which has focus while it is focused and names the active option as its active descendant,
 * holding every option
 * @template C
 * @param {ListboxImplementations<C>} impl - The implementations
 * @param {ListboxState<C>} state - The state
 * @param {ListboxParams<C>} params - What it started from: its label
 * @returns {View} The view
 */
function viewOf(impl, state, params) {
  const current = navigation.active(state.navigation)
  const items = impl.itemsAt(state.shown, 0, state.count)
  /** @type {Ref | null} */
  const activeRef = current !== null && items.includes(current) ? { item: current, part: OPTION } : null
  /** @type {Part} */
  const root = {
    ...part(ROOT, 'listbox', null),
    aria: { activedescendant: activeRef, label: params.label, multiselectable: state.selection.multiple },
    content: groupPieces(
      groupRuns(impl, state.shown, items),
      items.map((item, /** @type {i53} */ rank) => ({ item, rank })),
      params.groupLabels,
    ).flatMap((piece) => {
      const options = piece.placed.map((one) => ({ part: optionOf(impl, state, one.item, one.rank) }))
      return piece.group === '' ? options : [{ part: groupPart(piece, null, options) }]
    }),
    role: 'listbox',
    states: { failed: failed(state) !== null },
    tabindex: 0,
  }
  return { focus: state.focus, reveal: activeRef, root }
}

/**
 * A listbox wired with implementations
 * @template C
 * @typedef {Readonly<{
 *   init: (params: ListboxParams<C>) => Result<ListboxState<C>, ListboxEffect>,
 *   step: (state: ListboxState<C>, input: ListboxInput<C>) => Result<ListboxState<C>, ListboxEffect>,
 *   view: (state: ListboxState<C>, params: ListboxParams<C>) => View,
 *   active: (state: ListboxState<C>) => ItemId | null,
 *   failed: (state: ListboxState<C>) => string | null,
 *   isSelected: (state: ListboxState<C>, item: ItemId) => boolean,
 *   selection: (state: ListboxState<C>) => readonly ItemId[],
 * }>} Listbox
 */

/**
 * The listbox, wired with its implementations
 * @template C
 * @param {ListboxImplementations<C>} implementations - How Neighbor questions are answered in place (`null`: they
 *   leave the widget), the options of the collection, and the `apply` of the selection
 * @returns {Listbox<C>} The widget
 */
function listbox(implementations) {
  return {
    active: activeOption,
    failed,
    init: (params) => init(params),
    isSelected,
    selection: selectionOf,
    step: (state, input) => step(implementations, state, input),
    view: (state, params) => viewOf(implementations, state, params),
  }
}

export { listbox }
