/**
 * The toolbar of the WAI-ARIA APG (https://www.w3.org/WAI/ARIA/apg/patterns/toolbar/): a row (or column) of the app's
 * buttons, one stop in the page's tab order by the roving tabindex (behavior's roving-tabindex.js): the button active
 * is the one in the tab order, and focus is on it while focus is in the toolbar. Navigation moves the active button;
 * focus the platform moves onto a button (a press, a screen reader) makes that one active. Some buttons are toggle
 * buttons (`aria-pressed`): the ones pressed are a set of items, kept by selection and held optimistically until the
 * app settles each change, as the listbox's selection is (listbox-selection.js). Pressing a plain button tells the
 * app `press`. A disabled button stays focusable, as the APG has a toolbar's controls, and pressing it does nothing.
 * Whether the toolbar wraps at the ends is the Neighbor's: the ready one does (toolbar-neighbor.js).
 *
 * Which input makes which command is the bindings' (toolbar-bindings.js); nothing here names a key.
 */

import { navigation } from '@pterror/interact-behavior/navigation'
import { optimistic } from '@pterror/interact-behavior/optimistic'
import { rovingFocus, rovingStop, rovingTabindex } from '@pterror/interact-behavior/roving-tabindex'
import { selection } from '@pterror/interact-behavior/selection'
import { part } from '@pterror/interact-behavior/view'

import { drain } from './listbox-commands.js'
import { navigationReady, navigationReply, toNavigation } from './listbox-navigation.js'
import { selectionSettled, selectionShown, toSelection } from './listbox-selection.js'
import { taken } from './routes.js'

/** @import { NavigationEffect, NavigationInput, NavigationState } from '@pterror/interact-behavior/navigation' */
/** @import { OptimisticState } from '@pterror/interact-behavior/optimistic' */
/** @import { SelectionState, SetOp } from '@pterror/interact-behavior/selection' */
/** @import { ItemId, Part, Ref, View } from '@pterror/interact-behavior/view' */
/** @import { CommandInput } from './listbox-commands.js' */
/** @import { SelectionChangeEffect } from './listbox-selection.js' */
/** @import { ListboxImplementations } from './listbox.js' */
/** @import { Reply, Result, Route } from './routes.js' */

/** @typedef {number} i53 */

/**
 * What a toolbar starts from: the app's collection of buttons and how many there are, the toggle buttons among them
 * and those pressed, whether it runs down the page (or across), its writing direction (`rtl`: right to left, which
 * turns a toolbar across the page round), and its accessible name, if it has no visible one
 * @template C
 * @typedef {Readonly<{
 *   collection: C,
 *   count: i53,
 *   toggles: readonly ItemId[],
 *   pressed: readonly ItemId[],
 *   vertical: boolean,
 *   direction: 'ltr' | 'rtl',
 *   label: string | null,
 * }>} ToolbarParams
 */

/**
 * The toolbar's moves, which bindings give it: `next`, `previous`, `first` and `last` move to a button; `press`
 * presses the button active, and `pick` the command's button, making it active; `arm` is a key going down that a
 * press completes as it comes up, and does nothing
 * @typedef {'next' | 'previous' | 'first' | 'last' | 'press' | 'pick' | 'arm'} ToolbarCommand
 */

/**
 * The toolbar's input: a command; focus moved by the platform; the app's values when they change (the collection, the
 * toggle buttons pressed); its parameters when they change (it reads which buttons toggle); a change settled, by its
 * id; `stop`, which gives up every question out; replies; and the runner's other input, which a toolbar takes no
 * notice of
 * @template C
 * @typedef {CommandInput<ToolbarCommand>
 *   | Readonly<{ type: 'focused', part: Ref | null }>
 *   | Readonly<{ type: 'collection', collection: C, count: i53 }>
 *   | Readonly<{ type: 'selected', items: readonly ItemId[] }>
 *   | Readonly<{ type: 'confirmed' | 'rejected', value: 'selection', id: i53 }>
 *   | Readonly<{ type: 'params', params: ToolbarParams<C> }>
 *   | Readonly<{ type: 'stop' }>
 *   | Reply<ItemId | null>
 *   | Readonly<{ type: 'time' | 'pointer' | 'scrolled' | 'measured' | 'edited' | 'composing' | 'textSelected' }>}
 *   ToolbarInput
 */

/**
 * What leaves the toolbar: the questions it lets out and their cancels, the changes to the toggle buttons pressed (a
 * set), and, for the app, a plain button pressed
 * @typedef {NavigationEffect | SelectionChangeEffect | Readonly<{ type: 'press', item: ItemId }>} ToolbarEffect
 */

/**
 * The listbox's state by field (listbox.js), the toggle buttons pressed as its selection, and which buttons toggle
 * @template C
 * @typedef {Readonly<{
 *   navigation: NavigationState,
 *   selection: SelectionState,
 *   chosen: OptimisticState<SetOp>,
 *   shown: C,
 *   count: i53,
 *   selected: readonly ItemId[],
 *   waiting: readonly CommandInput<ToolbarCommand>[],
 *   focus: Ref | null,
 *   routes: readonly Route[],
 *   last: i53,
 *   toggles: readonly ItemId[],
 * }>} ToolbarState
 */

/**
 * The toolbar's wiring: where its parts hand on
 * @template C
 * @typedef {Readonly<{
 *   navigate(
 *     w: ToolbarWiring<C>,
 *     impl: ListboxImplementations<C>,
 *     state: ToolbarState<C>,
 *     input: NavigationInput,
 *     out: readonly ToolbarEffect[],
 *   ): Result<ToolbarState<C>, ToolbarEffect>,
 *   ready(state: ToolbarState<C>, input: CommandInput<ToolbarCommand>): boolean,
 *   commanded(
 *     w: ToolbarWiring<C>,
 *     impl: ListboxImplementations<C>,
 *     state: ToolbarState<C>,
 *     input: CommandInput<ToolbarCommand>,
 *   ): Result<ToolbarState<C>, ToolbarEffect>,
 * }>} ToolbarWiring
 */

/** The id of the toolbar's part */
const TOOLBAR = 'toolbar'
/** The id of the buttons, one drawn per item */
const ITEM = 'item'
/** The collection the host draws buttons' content from */
const ITEMS = 'items'

/**
 * @template C
 * @param {ToolbarState<C>} state - The state
 * @param {CommandInput<ToolbarCommand>} input - A command
 * @returns {boolean} Whether it can take effect now: moves queue in navigation; a press waits for a move out
 */
function ready(state, input) {
  const moves = input.command !== 'press' && input.command !== 'arm'
  return navigationReady(state, moves)
}

/**
 * Presses a button: a toggle button flips, a plain one tells the app; a disabled one does nothing
 * @template C
 * @param {ListboxImplementations<C>} impl - The implementations
 * @param {ToolbarState<C>} state - The state
 * @param {ItemId | null} item - The button (`null`: none)
 * @param {readonly ToolbarEffect[]} out - Effects so far
 * @returns {Result<ToolbarState<C>, ToolbarEffect>} The state after
 */
function pressed(impl, state, item, out) {
  if (item === null || impl.disabled(state.shown, item)) {
    return [state, out]
  }
  if (state.toggles.includes(item)) {
    return toSelection(state, { item, type: 'toggle' }, out)
  }
  return [state, [...out, { item, type: 'press' }]]
}

/**
 * @template C
 * @param {ToolbarWiring<C>} w - The wiring
 * @param {ListboxImplementations<C>} impl - The implementations
 * @param {ToolbarState<C>} state - The state
 * @param {CommandInput<ToolbarCommand>} input - The command
 * @returns {Result<ToolbarState<C>, ToolbarEffect>} The state after
 */
function commanded(w, impl, state, input) {
  switch (input.command) {
    case 'next':
    case 'previous': {
      return w.navigate(w, impl, state, { by: input.command === 'next' ? 1 : -1, type: 'by' }, [])
    }
    case 'first':
    case 'last': {
      return w.navigate(w, impl, state, { edge: input.command === 'first' ? 1 : -1, type: 'edge' }, [])
    }
    case 'press': {
      return pressed(impl, state, navigation.active(state.navigation), [])
    }
    case 'pick': {
      if (input.item === null) {
        return [state, []]
      }
      const [moved, made] = w.navigate(w, impl, state, { item: input.item, type: 'toItem' }, [])
      return pressed(impl, moved, input.item, made)
    }
    case 'arm': {
      return [state, []]
    }
    default: {
      return [state, []]
    }
  }
}

/**
 * Focus moved by the platform: onto a button not active, it makes that one active
 * @template C
 * @param {ToolbarWiring<C>} w - The wiring
 * @param {ListboxImplementations<C>} impl - The implementations
 * @param {ToolbarState<C>} state - The state
 * @param {Ref | null} at - Where focus is
 * @returns {Result<ToolbarState<C>, ToolbarEffect>} The state after
 */
function focused(w, impl, state, at) {
  const moved = { ...state, focus: at }
  if (at === null || at.part !== ITEM || at.item === null || at.item === navigation.active(state.navigation)) {
    return [moved, []]
  }
  return w.navigate(w, impl, { ...moved, waiting: [] }, { item: at.item, type: 'toItem' }, [])
}

/**
 * @template C
 * @param {ToolbarWiring<C>} w - The wiring
 * @param {ListboxImplementations<C>} impl - The implementations
 * @param {ToolbarState<C>} state - The state
 * @param {ToolbarInput<C>} input - An input
 * @returns {Result<ToolbarState<C>, ToolbarEffect>} The state after, before the commands waiting take effect
 */
function stepped(w, impl, state, input) {
  if ('answer' in input || 'failed' in input || 'ended' in input) {
    const reply = taken(state, input)
    if (reply === null) {
      return [state, []]
    }
    return navigationReply(reply.found, reply.reply) ? w.navigate(w, impl, reply.state, reply.reply, []) : [state, []]
  }
  switch (input.type) {
    case 'command': {
      if (!ready(state, input)) {
        return [{ ...state, waiting: [...state.waiting, input] }, []]
      }
      return commanded(w, impl, state, input)
    }
    case 'focused': {
      return focused(w, impl, state, input.part)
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
    case 'params': {
      return [{ ...state, toggles: input.params.toggles }, []]
    }
    case 'edited':
    case 'composing':
    case 'textSelected':
    case 'stop': {
      return toNavigation(w, impl, { ...state, waiting: [] }, { type: 'stop' }, [])
    }
    case 'time':
    case 'pointer':
    case 'scrolled':
    case 'measured': {
      return [state, []]
    }
    default: {
      return [state, []]
    }
  }
}

/** The toolbar's wiring */
const WIRING = { commanded, navigate: toNavigation, ready }

/**
 * @template C
 * @param {ListboxImplementations<C>} impl - The implementations
 * @param {ToolbarState<C>} state - The state
 * @param {ToolbarInput<C>} input - An input
 * @returns {Result<ToolbarState<C>, ToolbarEffect>} The state after, and what leaves the toolbar
 */
function step(impl, state, input) {
  /** @type {ToolbarWiring<C>} */
  const w = WIRING
  const [next, out] = stepped(w, impl, state, input)
  return drain(w, impl, next, out)
}

/**
 * @template C
 * @param {ToolbarParams<C>} params - What it starts from
 * @returns {Result<ToolbarState<C>, ToolbarEffect>} The first state
 */
function init(params) {
  return [
    {
      chosen: optimistic.init({ last: 0 })[0],
      count: params.count,
      focus: null,
      last: 0,
      navigation: navigation.init({ active: null })[0],
      routes: [],
      selected: params.pressed,
      selection: selection.init({ multiple: true, selected: params.pressed })[0],
      shown: params.collection,
      toggles: params.toggles,
      waiting: [],
    },
    [],
  ]
}

/**
 * The view: the toolbar holding its buttons, the one active in the tab order (the first, while none is), focus on it
 * while focus is on a button; each toggle button says whether it is pressed
 * @template C
 * @param {ListboxImplementations<C>} impl - The implementations
 * @param {ToolbarState<C>} state - The state
 * @param {ToolbarParams<C>} params - What it started from: its orientation, direction and label
 * @returns {View} The view
 */
function viewOf(impl, state, params) {
  const items = impl.itemsAt(state.shown, 0, state.count)
  const active = navigation.active(state.navigation)
  const stop = rovingStop(items, active, null)
  /** @type {readonly Part[]} */
  const buttons = items.map((item) => {
    const toggle = state.toggles.includes(item)
    const on = toggle && selection.isSelected(state.selection, item)
    const disabled = impl.disabled(state.shown, item)
    return {
      ...part(ITEM, 'item', item),
      aria: { disabled: disabled ? true : null, pressed: toggle ? on : null },
      content: [{ collection: ITEMS, item }],
      role: 'button',
      states: { active: item === active, disabled, pressed: on, toggle },
      tabindex: rovingTabindex(stop, item),
    }
  })
  /** @type {Part} */
  const root = {
    ...part(TOOLBAR, 'toolbar', null),
    aria: { label: params.label, orientation: params.vertical ? 'vertical' : 'horizontal' },
    content: buttons.map((button) => ({ part: button })),
    role: 'toolbar',
    states: { rtl: params.direction === 'rtl' && !params.vertical, vertical: params.vertical },
  }
  return { focus: rovingFocus(stop, ITEM, state.focus), reveal: null, root }
}

/**
 * A toolbar wired with implementations
 * @template C
 * @typedef {Readonly<{
 *   init: (params: ToolbarParams<C>) => Result<ToolbarState<C>, ToolbarEffect>,
 *   step: (state: ToolbarState<C>, input: ToolbarInput<C>) => Result<ToolbarState<C>, ToolbarEffect>,
 *   view: (state: ToolbarState<C>, params: ToolbarParams<C>) => View,
 *   active: (state: ToolbarState<C>) => ItemId | null,
 *   pressed: (state: ToolbarState<C>) => readonly ItemId[],
 * }>} Toolbar
 */

/**
 * @template C
 * @param {ToolbarState<C>} state - The state
 * @returns {ItemId | null} The button active
 */
function activeButton(state) {
  return navigation.active(state.navigation)
}

/**
 * @template C
 * @param {ToolbarState<C>} state - The state
 * @returns {readonly ItemId[]} The toggle buttons pressed, as it shows
 */
function pressedButtons(state) {
  return selection.selected(state.selection)
}

/**
 * The toolbar, wired with its implementations
 * @template C
 * @param {ListboxImplementations<C>} implementations - The listbox's: how Neighbor questions are answered in place
 *   (`null`: they leave the widget), the buttons of the collection, which are disabled, and the `apply` of the toggle
 *   buttons pressed
 * @returns {Toolbar<C>} The widget
 */
function toolbar(implementations) {
  return {
    active: activeButton,
    init: (params) => init(params),
    pressed: pressedButtons,
    step: (state, input) => step(implementations, state, input),
    view: (state, params) => viewOf(implementations, state, params),
  }
}

export { toolbar }
