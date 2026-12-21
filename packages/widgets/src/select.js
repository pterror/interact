/**
 * The select-only combobox of the WAI-ARIA APG (https://www.w3.org/WAI/ARIA/apg/patterns/combobox/examples/combobox-select-only/):
 * a trigger (role `combobox`) showing the option chosen, and a listbox of the options shown in a popup against it.
 * Focus stays on the trigger, which names the active option as its active descendant while the listbox is open.
 * Navigation moves the active option and selection keeps the one chosen, held optimistically until the app settles
 * the change, as in the listbox (listbox.js), whose module wiring this shares.
 *
 * Opening makes the option chosen active (the first, if none is), or the first or last option. Typing finds an option
 * by typeahead (listbox-typeahead.js), opening the listbox first. Choosing selects the active option and closes the
 * listbox, and so does focus leaving the trigger while it is open (Tab, which goes on to the next element); `close`
 * and a press outside close it and change nothing. While the listbox is open, the option active is the one
 * `aria-selected`, as in the APG's example; the option chosen has the `chosen` state. Which input makes which command
 * is the bindings' (select-bindings.js); nothing here names a key.
 */

import { navigation } from '@pterror/interact-behavior/navigation'
import { optimistic } from '@pterror/interact-behavior/optimistic'
import { selection } from '@pterror/interact-behavior/selection'
import { typeahead } from '@pterror/interact-behavior/typeahead'
import { part } from '@pterror/interact-behavior/view'

import { drain } from './listbox-commands.js'
import { groupPart, groupPieces, groupRuns } from './listbox-groups.js'
import { navigationReady, navigationReply, toNavigation } from './listbox-navigation.js'
import { selectionSettled, selectionShown, toSelection } from './listbox-selection.js'
import { toTypeahead, typeaheadReady, typeaheadReply, typing } from './listbox-typeahead.js'
import { taken } from './routes.js'

/** @import { NavigationEffect, NavigationInput, NavigationState } from '@pterror/interact-behavior/navigation' */
/** @import { OptimisticState } from '@pterror/interact-behavior/optimistic' */
/** @import { SelectionState, SetOp } from '@pterror/interact-behavior/selection' */
/** @import { Content, ItemId, Part, Ref, View } from '@pterror/interact-behavior/view' */
/** @import { CommandInput } from './listbox-commands.js' */
/** @import { SelectionChangeEffect } from './listbox-selection.js' */
/** @import { ListboxImplementations } from './listbox.js' */
/** @import { TypeaheadState } from '@pterror/interact-behavior/typeahead' */
/** @import { TypeaheadOut } from './listbox-typeahead.js' */
/** @import { Reply, Result, Route } from './routes.js' */

/** @typedef {number} i32 */
/** @typedef {number} i53 */

/**
 * The implementations a select over a collection `C` is wired with: the listbox's, and its Find, answered in place
 * over the collection as it shows, or `null`, which lets each question leave the widget
 * @template C
 * @typedef {ListboxImplementations<C> & Readonly<{
 *   find: ((collection: C, prefix: string, from: ItemId | null, next: boolean) => ItemId | null) | null,
 * }>} SelectImplementations
 */

/**
 * What a select starts from: the app's collection and how many options it has, the option chosen (`null`: none), its
 * accessible name, if it has no visible one, how long typed text is kept for typeahead (ms), whether it is disabled
 * (as an HTML select is: out of the tab sequence, and nothing opens it or changes its value), and each option group's
 * label, by the group (listbox-groups.js; a group without one is labelled by its name)
 * @template C
 * @typedef {Readonly<{
 *   collection: C,
 *   count: i53,
 *   value: ItemId | null,
 *   label: string | null,
 *   pause: number,
 *   disabled: boolean,
 *   groupLabels: Readonly<Record<string, string>>,
 * }>} SelectParams
 */

/**
 * The select's moves, which bindings give it. `open` opens the listbox; `openFirst` and `openLast` open it on the
 * first or last option; `next`, `previous`, `first` and `last` move the active option, and `pageNext` and
 * `pagePrevious` ten options (or to the end); `type` types the command's text for typeahead, opening the listbox;
 * `choose` chooses the active option and closes; `press` chooses the command's option and closes, or with none (a
 * press on the trigger) opens the listbox or closes it; `close` closes without choosing
 * @typedef {'open' | 'openFirst' | 'openLast' | 'next' | 'previous' | 'first' | 'last' | 'pageNext' | 'pagePrevious'
 *   | 'type' | 'choose' | 'press' | 'close'} SelectCommand
 */

/**
 * The select's input: a command; focus moved by the platform; a raw pointer press (one outside the select closes it);
 * the app's values when they change (the collection, the option chosen, as a selection); a change settled, by its id;
 * its parameters when they change (it reads whether it is disabled); `stop`, which gives up every question out;
 * replies; and the runner's other input, which the select takes no notice of
 * @template C
 * @typedef {CommandInput<SelectCommand>
 *   | Readonly<{ type: 'focused', part: Ref | null }>
 *   | Readonly<{ type: 'pointer', phase: string, part: string | null }>
 *   | Readonly<{ type: 'collection', collection: C, count: i53 }>
 *   | Readonly<{ type: 'selected', items: readonly ItemId[] }>
 *   | Readonly<{ type: 'confirmed' | 'rejected', value: 'selection', id: i53 }>
 *   | Readonly<{ type: 'params', params: SelectParams<C> }>
 *   | Readonly<{ type: 'stop' }>
 *   | Reply<ItemId | null>
 *   | Readonly<{ type: 'time', now: number }>
 *   | Readonly<{ type: 'scrolled' | 'measured' | 'edited' | 'composing' | 'textSelected' }>} SelectInput
 */

/**
 * What leaves the select: the questions it lets out and their cancels, the changes to the option chosen (as a
 * selection of one), and keeping a press on the listbox from moving focus off the trigger
 * @typedef {NavigationEffect | SelectionChangeEffect | TypeaheadOut | Readonly<{ type: 'preventDefault' }>} SelectEffect
 */

/**
 * The listbox's state by field (listbox.js), typeahead's and the time last told, whether the listbox is open, and
 * whether the select is disabled
 * @template C
 * @typedef {Readonly<{
 *   navigation: NavigationState,
 *   selection: SelectionState,
 *   chosen: OptimisticState<SetOp>,
 *   shown: C,
 *   count: i53,
 *   selected: readonly ItemId[],
 *   waiting: readonly CommandInput<SelectCommand>[],
 *   focus: Ref | null,
 *   routes: readonly Route[],
 *   last: i53,
 *   typeahead: TypeaheadState,
 *   now: number,
 *   open: boolean,
 *   disabled: boolean,
 * }>} SelectState
 */

/**
 * The select's wiring: where its parts hand on
 * @template C
 * @typedef {Readonly<{
 *   navigate(
 *     w: SelectWiring<C>,
 *     impl: SelectImplementations<C>,
 *     state: SelectState<C>,
 *     input: NavigationInput,
 *     out: readonly SelectEffect[],
 *   ): Result<SelectState<C>, SelectEffect>,
 *   ready(state: SelectState<C>, input: CommandInput<SelectCommand>): boolean,
 *   commanded(
 *     w: SelectWiring<C>,
 *     impl: SelectImplementations<C>,
 *     state: SelectState<C>,
 *     input: CommandInput<SelectCommand>,
 *   ): Result<SelectState<C>, SelectEffect>,
 * }>} SelectWiring
 */

/** The id of the root part, which holds the trigger and the listbox */
const ROOT = 'select'
/** The id of the trigger, which has focus */
const TRIGGER = 'trigger'
/** The id of the listbox, shown in a popup */
const LISTBOX = 'listbox'
/** The id of the options, one drawn per item */
const OPTION = 'option'
/** The collection the host draws options' content from */
const OPTIONS = 'options'
/** How many options Page Up and Page Down move, as the APG's example does */
const PAGE = 10
/** The elements outside it the trigger refers to, where the host has them: its visible label and its description */
const OUTSIDE = { describedby: { outside: 'description' }, labelledby: { outside: 'label' } }

/**
 * @template C
 * @param {SelectState<C>} state - The state
 * @returns {ItemId | null} The option chosen, as it shows
 */
function chosenOf(state) {
  const [value = null] = selection.selected(state.selection)
  return value
}

/**
 * @param {SelectCommand} command - A command
 * @returns {boolean} Whether it moves the active option, which queues in navigation itself
 */
function moves(command) {
  return (
    command === 'next' ||
    command === 'previous' ||
    command === 'first' ||
    command === 'last' ||
    command === 'pageNext' ||
    command === 'pagePrevious' ||
    command === 'open' ||
    command === 'openFirst' ||
    command === 'openLast' ||
    command === 'press'
  )
}

/**
 * @template C
 * @param {SelectState<C>} state - The state
 * @param {CommandInput<SelectCommand>} input - A command
 * @returns {boolean} Whether it can take effect now (`close` never waits): no find is out, nor a move unless it is one
 */
function ready(state, input) {
  return input.command === 'close' || (typeaheadReady(state) && navigationReady(state, moves(input.command)))
}

/**
 * Chooses an option, unless it is the one chosen or disabled, and closes (as focus leaving it does; a press on a
 * disabled option leaves it open)
 * @template C
 * @param {SelectImplementations<C>} impl - The implementations
 * @param {SelectState<C>} state - The state
 * @param {ItemId | null} item - The option
 * @returns {Result<SelectState<C>, SelectEffect>} The state after
 */
function chosenOne(impl, state, item) {
  const closed = { ...state, open: false }
  if (item === null || selection.isSelected(state.selection, item) || impl.disabled(state.shown, item)) {
    return [closed, []]
  }
  return toSelection(closed, { items: [item], type: 'replace' }, [])
}

/**
 * Opens the listbox, the active option the one chosen (or the first, if none is), or at an edge
 * @template C
 * @param {SelectWiring<C>} w - The wiring
 * @param {SelectImplementations<C>} impl - The implementations
 * @param {SelectState<C>} state - The state
 * @param {i32} edge - `1` the first option, `-1` the last, `0` the one chosen
 * @returns {Result<SelectState<C>, SelectEffect>} The state after
 */
function opened(w, impl, state, edge) {
  const open = { ...state, open: true }
  const value = chosenOf(state)
  if (edge === 0 && value !== null) {
    return toNavigation(w, impl, open, { item: value, type: 'toItem' }, [])
  }
  return toNavigation(w, impl, open, { edge: edge === 0 ? 1 : edge, type: 'edge' }, [])
}

/**
 * @template C
 * @param {SelectWiring<C>} w - The wiring
 * @param {SelectImplementations<C>} impl - The implementations
 * @param {SelectState<C>} state - The state
 * @param {CommandInput<SelectCommand>} input - The command
 * @returns {Result<SelectState<C>, SelectEffect>} The state after
 */
function commanded(w, impl, state, input) {
  switch (input.command) {
    case 'open': {
      return state.open ? [state, []] : opened(w, impl, state, 0)
    }
    case 'openFirst':
    case 'openLast': {
      return opened(w, impl, state, input.command === 'openFirst' ? 1 : -1)
    }
    case 'next':
    case 'previous': {
      if (!state.open) {
        return [state, []]
      }
      return toNavigation(w, impl, state, { by: input.command === 'next' ? 1 : -1, type: 'by' }, [])
    }
    case 'first':
    case 'last': {
      if (!state.open) {
        return [state, []]
      }
      return toNavigation(w, impl, state, { edge: input.command === 'first' ? 1 : -1, type: 'edge' }, [])
    }
    case 'pageNext':
    case 'pagePrevious': {
      if (!state.open) {
        return [state, []]
      }
      return toNavigation(w, impl, state, { by: input.command === 'pageNext' ? PAGE : -PAGE, type: 'by' }, [])
    }
    case 'type': {
      const open = { ...state, open: true }
      const from = state.open ? navigation.active(state.navigation) : chosenOf(state)
      return toTypeahead(w, impl, open, { from, now: input.now, text: input.text, type: 'type' }, [])
    }
    case 'choose': {
      const active = navigation.active(state.navigation)
      if (!state.open || (active !== null && impl.disabled(state.shown, active))) {
        return [state, []]
      }
      return chosenOne(impl, state, active)
    }
    case 'press': {
      if (input.item !== null) {
        return state.open && !impl.disabled(state.shown, input.item) ? chosenOne(impl, state, input.item) : [state, []]
      }
      return state.open ? [{ ...state, open: false }, []] : opened(w, impl, state, 0)
    }
    case 'close': {
      return [{ ...state, open: false }, []]
    }
    default: {
      return [state, []]
    }
  }
}

/**
 * A raw pointer press: one outside the select closes it, and one on the listbox keeps focus on the trigger
 * @template C
 * @param {SelectState<C>} state - The state
 * @param {Readonly<{ phase: string, part: string | null }>} input - The press
 * @returns {Result<SelectState<C>, SelectEffect>} The state after
 */
function pressed(state, input) {
  if (!state.open || input.phase !== 'down') {
    return [state, []]
  }
  if (input.part === null) {
    return [{ ...state, open: false }, []]
  }
  return input.part === TRIGGER ? [state, []] : [state, [{ type: 'preventDefault' }]]
}

/**
 * @template C
 * @param {SelectWiring<C>} w - The wiring
 * @param {SelectImplementations<C>} impl - The implementations
 * @param {SelectState<C>} state - The state
 * @param {SelectInput<C>} input - An input
 * @returns {Result<SelectState<C>, SelectEffect>} The state after, before the commands waiting take effect
 */
function stepped(w, impl, state, input) {
  if ('answer' in input || 'failed' in input || 'ended' in input) {
    const reply = taken(state, input)
    if (reply === null) {
      return [state, []]
    }
    if (typeaheadReply(reply.found, reply.reply)) {
      return toTypeahead(w, impl, reply.state, reply.reply, [])
    }
    return navigationReply(reply.found, reply.reply) ? toNavigation(w, impl, reply.state, reply.reply, []) : [state, []]
  }
  switch (input.type) {
    case 'command': {
      const timed = { ...state, now: Math.max(state.now, input.now) }
      if (state.disabled) {
        return [timed, []]
      }
      if (!ready(timed, input)) {
        return [{ ...timed, waiting: [...timed.waiting, input] }, []]
      }
      return commanded(w, impl, timed, input)
    }
    case 'focused': {
      const moved = { ...state, focus: input.part }
      if (!state.open || (input.part?.part ?? '') === TRIGGER) {
        return [moved, []]
      }
      return chosenOne(impl, moved, navigation.active(state.navigation))
    }
    case 'pointer': {
      return pressed(state, input)
    }
    case 'params': {
      const { disabled } = input.params
      if (!disabled || state.disabled) {
        return [{ ...state, disabled }, []]
      }
      const [navigated, out] = toNavigation(
        w,
        impl,
        { ...state, disabled, open: false, waiting: [] },
        { type: 'stop' },
        [],
      )
      return toTypeahead(w, impl, navigated, { type: 'stop' }, out)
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
    case 'edited':
    case 'composing':
    case 'textSelected':
    case 'stop': {
      const [navigated, out] = toNavigation(w, impl, { ...state, waiting: [] }, { type: 'stop' }, [])
      return toTypeahead(w, impl, navigated, { type: 'stop' }, out)
    }
    case 'time': {
      const timed = { ...state, now: Math.max(state.now, input.now) }
      return timed.waiting.length > 0 ? [timed, []] : toTypeahead(w, impl, timed, { now: input.now, type: 'time' }, [])
    }
    case 'scrolled':
    case 'measured': {
      return [state, []]
    }
    default: {
      return [state, []]
    }
  }
}

/** The select's wiring */
const WIRING = { commanded, navigate: toNavigation, ready }

/**
 * @template C
 * @param {SelectImplementations<C>} impl - The implementations
 * @param {SelectState<C>} state - The state
 * @param {SelectInput<C>} input - An input
 * @returns {Result<SelectState<C>, SelectEffect>} The state after, and what leaves the select
 */
function step(impl, state, input) {
  /** @type {SelectWiring<C>} */
  const w = WIRING
  const [next, out] = stepped(w, impl, state, input)
  const [drained, made] = drain(w, impl, next, out)
  // Once the commands that waited have all taken effect, typeahead is told the time it was held back from.
  if (next.waiting.length > 0 && drained.waiting.length === 0) {
    return toTypeahead(w, impl, drained, { now: drained.now, type: 'time' }, made)
  }
  return [drained, made]
}

/**
 * @template C
 * @param {SelectParams<C>} params - What it starts from
 * @returns {Result<SelectState<C>, SelectEffect>} The first state
 */
function init(params) {
  /** @type {readonly ItemId[]} */
  const selected = params.value === null ? [] : [params.value]
  return [
    {
      chosen: optimistic.init({ last: 0 })[0],
      count: params.count,
      disabled: params.disabled,
      focus: null,
      last: 0,
      navigation: navigation.init({ active: null })[0],
      now: 0,
      open: false,
      routes: [],
      selected,
      selection: selection.init({ multiple: false, selected })[0],
      shown: params.collection,
      typeahead: typeahead.init({ pause: params.pause })[0],
      waiting: [],
    },
    [],
  ]
}

/**
 * @template C
 * @param {SelectState<C>} state - The state
 * @returns {ItemId | null} The option chosen, as it shows
 */
function valueOf(state) {
  return chosenOf(state)
}

/**
 * @template C
 * @param {SelectState<C>} state - The state
 * @returns {boolean} Whether the listbox is open
 */
function isOpen(state) {
  return state.open
}

/**
 * @template C
 * @param {SelectState<C>} state - The state
 * @returns {ItemId | null} The active option
 */
function activeOption(state) {
  return navigation.active(state.navigation)
}

/**
 * @template C
 * @param {SelectImplementations<C>} impl - The implementations
 * @param {SelectState<C>} state - The state
 * @param {ItemId} item - An option
 * @param {i53} rank - Its rank
 * @returns {Part} Its part
 */
function optionOf(impl, state, item, rank) {
  const active = item === navigation.active(state.navigation)
  const disabled = impl.disabled(state.shown, item)
  return {
    ...part(OPTION, 'option', item),
    aria: { disabled: disabled ? true : null, posinset: rank + 1, selected: active, setsize: state.count },
    content: [{ collection: OPTIONS, item }],
    role: 'option',
    states: { active, chosen: selection.isSelected(state.selection, item), disabled },
  }
}

/**
 * The options, each run of a group's in a group under its header (listbox-groups.js). None is windowed, so a run holds
 * every option of it
 * @template C
 * @param {SelectImplementations<C>} impl - The implementations
 * @param {SelectState<C>} state - The state
 * @param {readonly ItemId[]} items - Every option, in order
 * @param {Readonly<Record<string, string>>} labels - Each group's label
 * @returns {readonly Content[]} Their parts
 */
function optionParts(impl, state, items, labels) {
  const placed = items.map((item, /** @type {i53} */ rank) => ({ item, rank }))
  return groupPieces(groupRuns(impl, state.shown, items), placed, labels).flatMap((piece) => {
    const options = piece.placed.map((one) => ({ part: optionOf(impl, state, one.item, one.rank) }))
    return piece.group === '' ? options : [{ part: groupPart(piece, null, options) }]
  })
}

/**
 * The view: the trigger, which has focus, shows the option chosen (or the app's default slot, while none is) and
 * names the active option while the listbox is open; and the listbox in a popup below it (above, where it doesn't
 * fit), holding every option, each run of a group's in a group under its header
 * @template C
 * @param {SelectImplementations<C>} impl - The implementations
 * @param {SelectState<C>} state - The state
 * @param {SelectParams<C>} params - What it started from: its label and its groups' labels
 * @returns {View} The view
 */
function viewOf(impl, state, params) {
  const current = navigation.active(state.navigation)
  const items = impl.itemsAt(state.shown, 0, state.count)
  /** @type {Ref | null} */
  const activeRef = state.open && current !== null && items.includes(current) ? { item: current, part: OPTION } : null
  const value = valueOf(state)
  /** @type {Ref} */
  const triggerRef = { item: null, part: TRIGGER }
  /** @type {Part} */
  const trigger = {
    ...part(TRIGGER, 'trigger', null),
    aria: {
      ...OUTSIDE,
      activedescendant: activeRef,
      controls: { item: null, part: LISTBOX },
      disabled: state.disabled ? true : null,
      expanded: state.open,
      haspopup: 'listbox',
      label: params.label,
    },
    content: value === null ? [{ slot: 'default' }] : [{ collection: OPTIONS, item: value }],
    role: 'combobox',
    states: { disabled: state.disabled, open: state.open },
    tabindex: state.disabled ? null : 0,
  }
  /** @type {Part} */
  const list = {
    ...part(LISTBOX, 'listbox', null),
    aria: { label: params.label, labelledby: OUTSIDE.labelledby },
    content: optionParts(impl, state, items, params.groupLabels),
    hidden: !state.open,
    popup: { anchor: triggerRef, fallbacks: ['block-start'], modal: false, side: 'block-end' },
    role: 'listbox',
    states: { failed: navigation.failed(state.navigation) !== null },
  }
  /** @type {Part} */
  const root = {
    ...part(ROOT, 'select', null),
    content: [{ part: trigger }, { part: list }],
    states: { disabled: state.disabled, open: state.open, typing: typing(state) },
  }
  return { focus: state.focus, reveal: activeRef, root }
}

/**
 * A select wired with implementations
 * @template C
 * @typedef {Readonly<{
 *   init: (params: SelectParams<C>) => Result<SelectState<C>, SelectEffect>,
 *   step: (state: SelectState<C>, input: SelectInput<C>) => Result<SelectState<C>, SelectEffect>,
 *   view: (state: SelectState<C>, params: SelectParams<C>) => View,
 *   active: (state: SelectState<C>) => ItemId | null,
 *   isOpen: (state: SelectState<C>) => boolean,
 *   value: (state: SelectState<C>) => ItemId | null,
 *   typing: (state: SelectState<C>) => boolean,
 * }>} Select
 */

/**
 * The select, wired with its implementations
 * @template C
 * @param {SelectImplementations<C>} implementations - How Neighbor and Find questions are answered in place (`null`:
 *   they leave the widget), the options of the collection, and the `apply` of the selection
 * @returns {Select<C>} The widget
 */
function select(implementations) {
  return {
    active: activeOption,
    init: (params) => init(params),
    isOpen,
    step: (state, input) => step(implementations, state, input),
    typing: (state) => typing(state),
    value: valueOf,
    view: (state, params) => viewOf(implementations, state, params),
  }
}

export { select }
