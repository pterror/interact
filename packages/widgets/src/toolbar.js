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
 * Two more kinds of tool. A disclosure button shows and hides an element of the app's, which it names by its id
 * (`aria-controls`): the ones expanded are a set held optimistically as the pressed ones are, told as changes to
 * `expanded`. A tool that opens a submenu of the menus' collection is a menu button: its menu is the menus' own
 * (menu.js) in a popup against it, with their moves, submenus, checkbox and radio items and typeahead, the items
 * checked a set the app settles (`checked`), and an item activated the `action` effect. The menus' parts are drawn
 * with their item part renamed `menuitem` and their button the tool, so their parts and the toolbar's stay apart.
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
import { menuInit, menuOpen, menuStep, menuView } from './menu.js'
import { taken } from './routes.js'

/** @import { TypeaheadOut } from './listbox-typeahead.js' */
/** @import { CheckedChangeEffect, MenuCommand, MenuImplementations, MenuInput, MenuParams, MenuState } from './menu.js' */
/** @import { NavigationEffect, NavigationInput, NavigationState } from '@pterror/interact-behavior/navigation' */
/** @import { OptimisticState } from '@pterror/interact-behavior/optimistic' */
/** @import { SelectionState, SetOp } from '@pterror/interact-behavior/selection' */
/** @import { Content, ItemId, Part, Ref, View } from '@pterror/interact-behavior/view' */
/** @import { CommandInput } from './listbox-commands.js' */
/** @import { SelectionChangeEffect } from './listbox-selection.js' */
/** @import { ListboxImplementations } from './listbox.js' */
/** @import { Reply, Result, Route } from './routes.js' */
/** @import { PointerInput } from './run-with-bindings.js' */

/** @typedef {number} i53 */

/**
 * The menus a toolbar's menu buttons open, as the menus see them: the menus' collection `M`, and the tool whose menu is
 * the first (`null`: none yet)
 * @template M
 * @typedef {Readonly<{ menus: M, tool: ItemId | null }>} ToolMenus
 */

/**
 * The implementations a toolbar over buttons `C` and menus `M` (each menu a collection `L`) is wired with: the
 * listbox's over the buttons (listbox.js), and the menus' over the menus (menu.js), whose first menu is the one the tool
 * opens
 * @template C, M, L
 * @typedef {ListboxImplementations<C> & Readonly<{ menu: MenuImplementations<ToolMenus<M>, L> }>} ToolbarImplementations
 */

/**
 * What a toolbar starts from: the app's collection of buttons and how many there are, the toggle buttons among them
 * and those pressed, the disclosure buttons and those expanded, the id of the element each disclosure button shows (by
 * its identity's text), the menus' collection (a tool opening one of its submenus is a menu button) and the items
 * checked in it, how long typed text is kept for the menus' typeahead (ms), whether it runs down the page (or across),
 * its writing direction (`rtl`: right to left, which turns a toolbar across the page round), and its accessible name,
 * if it has no visible one
 * @template C, M
 * @typedef {Readonly<{
 *   collection: C,
 *   count: i53,
 *   toggles: readonly ItemId[],
 *   pressed: readonly ItemId[],
 *   disclosures: readonly ItemId[],
 *   expanded: readonly ItemId[],
 *   controls: Readonly<Record<string, string>>,
 *   menus: M,
 *   checked: readonly ItemId[],
 *   pause: number,
 *   vertical: boolean,
 *   direction: 'ltr' | 'rtl',
 *   label: string | null,
 * }>} ToolbarParams
 */

/**
 * A move of a menu shown, which goes to the menus as the move it names (MENU_MOVES)
 * @typedef {'menuNext' | 'menuPrevious' | 'menuFirst' | 'menuLast' | 'menuPick' | 'menuActivate' | 'menuToggle'
 *   | 'menuInto' | 'menuOut' | 'menuClose' | 'menuType'} ToolbarMenuCommand
 */

/**
 * The toolbar's moves, which bindings give it: `next`, `previous`, `first` and `last` move to a button; `press`
 * presses the button active (a menu button opens its menu or closes it), and `pick` the command's button, making it
 * active; `openFirst` and `openLast` open the active menu button's menu on its first or last item; `arm` is a key
 * going down that a press completes as it comes up, and does nothing; and the moves of a menu shown
 * @typedef {'next' | 'previous' | 'first' | 'last' | 'press' | 'pick' | 'arm' | 'openFirst' | 'openLast'
 *   | ToolbarMenuCommand} ToolbarCommand
 */

/**
 * The toolbar's input: a command; focus moved by the platform; pointer input (a press outside or on a menu button,
 * for the menus); the app's values when they change (the collection, the toggle buttons pressed, the disclosure
 * buttons expanded, the items checked in the menus); its parameters when they change (it reads which buttons toggle
 * and which disclose, and the menus); a change settled, by its value and id; the time (for the menus' typeahead); `stop`, which
 * gives up every question out; replies; and the runner's other input, which a toolbar takes no notice of
 * @template C, M
 * @typedef {CommandInput<ToolbarCommand>
 *   | Readonly<{ type: 'focused', part: Ref | null }>
 *   | PointerInput
 *   | Readonly<{ type: 'collection', collection: C, count: i53 }>
 *   | Readonly<{ type: 'selected', items: readonly ItemId[] }>
 *   | Readonly<{ type: 'expanded', items: readonly ItemId[] }>
 *   | Readonly<{ type: 'checked', items: readonly ItemId[] }>
 *   | Readonly<{ type: 'confirmed' | 'rejected', value: 'selection' | 'expanded' | 'checked', id: i53 }>
 *   | Readonly<{ type: 'params', params: ToolbarParams<C, M> }>
 *   | Readonly<{ type: 'time', now: number }>
 *   | Readonly<{ type: 'stop' }>
 *   | Reply<ItemId | null>
 *   | Readonly<{ type: 'scrolled' | 'measured' | 'edited' | 'composing' | 'textSelected' }>} ToolbarInput
 */

/**
 * A change to the disclosure buttons expanded, for the app, with its id
 * @typedef {Readonly<{ type: 'change', value: 'expanded', id: i53, op: SetOp }>} ToolChangeEffect
 */

/**
 * What leaves the toolbar: the questions it lets out and their cancels, the changes to the toggle buttons pressed, the
 * disclosure buttons expanded and the menus' items checked (each a set), and, for the app, a plain button pressed and
 * a menu's item activated; and what else the menus ask (the timer of their typeahead)
 * @typedef {NavigationEffect
 *   | SelectionChangeEffect
 *   | ToolChangeEffect
 *   | CheckedChangeEffect
 *   | Readonly<{ type: 'press', item: ItemId }>
 *   | Readonly<{ type: 'action', item: ItemId }>
 *   | TypeaheadOut} ToolbarEffect
 */

/**
 * The listbox's state by field (listbox.js), the toggle buttons pressed as its selection, which buttons toggle and
 * which disclose, the disclosure buttons expanded (as a selection, its changes not settled, and the app's), and the
 * menus' state
 * @template C, M, L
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
 *   disclosures: readonly ItemId[],
 *   expansion: SelectionState,
 *   opened: OptimisticState<SetOp>,
 *   expanded: readonly ItemId[],
 *   menu: MenuState<ToolMenus<M>, L>,
 * }>} ToolbarState
 */

/**
 * The toolbar's wiring: where its parts hand on
 * @template C, M, L
 * @typedef {Readonly<{
 *   navigate(
 *     w: ToolbarWiring<C, M, L>,
 *     impl: ToolbarImplementations<C, M, L>,
 *     state: ToolbarState<C, M, L>,
 *     input: NavigationInput,
 *     out: readonly ToolbarEffect[],
 *   ): Result<ToolbarState<C, M, L>, ToolbarEffect>,
 *   ready(state: ToolbarState<C, M, L>, input: CommandInput<ToolbarCommand>): boolean,
 *   commanded(
 *     w: ToolbarWiring<C, M, L>,
 *     impl: ToolbarImplementations<C, M, L>,
 *     state: ToolbarState<C, M, L>,
 *     input: CommandInput<ToolbarCommand>,
 *   ): Result<ToolbarState<C, M, L>, ToolbarEffect>,
 * }>} ToolbarWiring
 */

/** The id of the toolbar's part */
const TOOLBAR = 'toolbar'
/** The id of the buttons, one drawn per item */
const ITEM = 'item'
/** The collection the host draws buttons' content from */
const ITEMS = 'items'
/** The menus' button: the toolbar draws the tool in its place */
const MENUS_TRIGGER = 'trigger'

/**
 * The menus' move each of the toolbar's menu moves names
 * @type {Readonly<Record<string, MenuCommand>>}
 */
const MENU_MOVES = {
  menuActivate: 'activate',
  menuClose: 'close',
  menuFirst: 'first',
  menuInto: 'into',
  menuLast: 'last',
  menuNext: 'next',
  menuOut: 'out',
  menuPick: 'pick',
  menuPrevious: 'previous',
  menuToggle: 'toggle',
  menuType: 'type',
}

/**
 * @param {ToolbarCommand} command - A command
 * @returns {MenuCommand | null} The menus' move it names, if it is one of theirs
 */
function menuMove(command) {
  return Object.hasOwn(MENU_MOVES, command) ? (MENU_MOVES[command] ?? null) : null
}

/**
 * @template C, M, L
 * @param {ToolbarImplementations<C, M, L>} impl - The implementations
 * @param {ToolbarState<C, M, L>} state - The state
 * @param {ItemId | null} item - A button
 * @returns {boolean} Whether it is a menu button: it opens a submenu of the menus
 */
function opensMenu(impl, state, item) {
  return item !== null && impl.menu.submenu(state.menu.collection, item)
}

/**
 * @template C, M, L
 * @param {ToolbarImplementations<C, M, L>} impl - The implementations
 * @param {ToolbarState<C, M, L>} state - The state
 * @param {ItemId | null} item - An item
 * @returns {boolean} Whether it is one of the toolbar's buttons (else, drawn as an `item` too, a menu's)
 */
function isButton(impl, state, item) {
  return item !== null && impl.itemsAt(state.shown, 0, state.count).includes(item)
}

/**
 * A part the platform names, as the menus name it: the tool whose menu is shown is their button, and another button
 * none of theirs; their items, drawn as `item`s as the buttons are, are told apart from the buttons by identity
 * @template C, M, L
 * @param {ToolbarImplementations<C, M, L>} impl - The implementations
 * @param {ToolbarState<C, M, L>} state - The state
 * @param {string | null} id - The part's id
 * @param {ItemId | null} item - Its item
 * @returns {Ref | null} The part as the menus name it, if it is theirs
 */
function menusRef(impl, state, id, item) {
  if (id === null) {
    return null
  }
  if (id !== ITEM || !isButton(impl, state, item)) {
    return { item, part: id }
  }
  return item === state.menu.collection.tool ? { item: null, part: MENUS_TRIGGER } : null
}

/**
 * A reference of the menus' as the toolbar draws it: their button is the tool
 * @param {Ref} ref - A part of the menus'
 * @param {ItemId | null} tool - The tool whose menu is shown
 * @returns {Ref} The part as the toolbar draws it
 */
function toolbarRef(ref, tool) {
  return ref.part === MENUS_TRIGGER ? { item: tool, part: ITEM } : ref
}

/**
 * The menus' first menu as the toolbar draws it: named by the tool, and against it
 * @param {Part} held - A menu
 * @param {ItemId | null} tool - The tool whose menu is shown
 * @returns {Part} It, the first named by the tool and placed against it
 */
function toolMenuPart(held, tool) {
  const { popup } = held
  if (held.item !== null || popup === null) {
    return held
  }
  /** @type {Ref} */
  const own = { item: tool, part: ITEM }
  return { ...held, aria: { ...held.aria, labelledby: own }, popup: { ...popup, anchor: own } }
}

/**
 * @param {Reply<ItemId | null>} reply - A reply
 * @returns {i53} The question it replies to
 */
function repliedTo(reply) {
  if ('answer' in reply) {
    return reply.answer
  }
  return 'failed' in reply ? reply.failed : reply.ended
}

/**
 * Hands the menus an input. What they make leaves the toolbar as they make it: their questions and the toolbar's
 * share one count of ids (the menus count on from the toolbar's last, and the toolbar from theirs), so a reply goes to
 * whichever has a route for it; their changes are to `checked`, apart from the toolbar's. Focus they give back to
 * their button goes to the tool
 * @template C, M, L
 * @param {ToolbarImplementations<C, M, L>} impl - The implementations
 * @param {ToolbarState<C, M, L>} state - The state
 * @param {MenuInput<ToolMenus<M>>} input - The input
 * @param {readonly ToolbarEffect[]} out - Effects so far
 * @returns {Result<ToolbarState<C, M, L>, ToolbarEffect>} The state after
 */
function toMenu(impl, state, input, out) {
  const [menu, made] = menuStep(impl.menu, { ...state.menu, last: state.last }, input)
  const tool = menu.collection.tool
  const closing = menuOpen(state.menu) && !menuOpen(menu)
  const home = closing && (menu.focus?.part ?? '') === MENUS_TRIGGER
  const next = { ...state, focus: home ? { item: tool, part: ITEM } : state.focus, last: menu.last, menu }
  return made.length === 0 ? [next, out] : [next, [...out, ...made]]
}

/**
 * Opens a menu button's menu, or closes it, as its own button would: by `move`, the menus' button the tool
 * @template C, M, L
 * @param {ToolbarImplementations<C, M, L>} impl - The implementations
 * @param {ToolbarState<C, M, L>} state - The state
 * @param {ItemId} tool - The menu button
 * @param {MenuCommand} move - `press`, `openFirst` or `openLast`
 * @param {readonly ToolbarEffect[]} out - Effects so far
 * @returns {Result<ToolbarState<C, M, L>, ToolbarEffect>} The state after
 */
function toolMenu(impl, state, tool, move, out) {
  const own = state.menu.collection
  if (own.tool === tool) {
    return toMenu(impl, state, { command: move, item: null, now: 0, text: '', type: 'command' }, out)
  }
  const [closed, made] = toMenu(impl, state, { part: null, type: 'focused' }, out)
  const [moved, more] = toMenu(impl, closed, { collection: { ...own, tool }, type: 'collection' }, made)
  return toMenu(impl, moved, { command: move, item: null, now: 0, text: '', type: 'command' }, more)
}

/**
 * The disclosure buttons expanded change: each change is held optimistically, and goes to the app
 * @template C, M, L
 * @param {ToolbarState<C, M, L>} state - The state
 * @param {ItemId} item - The disclosure button flipped
 * @param {readonly ToolbarEffect[]} out - Effects so far
 * @returns {Result<ToolbarState<C, M, L>, ToolbarEffect>} The state after
 */
function flipped(state, item, out) {
  const [expansion, effects] = selection.step(state.expansion, { item, type: 'toggle' })
  const [opened, made] = expansionChanges(
    state.opened,
    effects.map((effect) => effect.op),
    [],
  )
  const next = { ...state, expansion, opened }
  return made.length === 0 ? [next, out] : [next, [...out, ...made]]
}

/**
 * @param {OptimisticState<SetOp>} opened - The changes to the disclosure buttons expanded not yet settled
 * @param {readonly SetOp[]} ops - Changes made
 * @param {readonly ToolChangeEffect[]} made - The changes for the app so far
 * @returns {readonly [OptimisticState<SetOp>, readonly ToolChangeEffect[]]} The changes not settled after, and every
 *   change for the app
 */
function expansionChanges(opened, ops, made) {
  const [op] = ops
  if (op === undefined) {
    return [opened, made]
  }
  const [next, changes] = optimistic.step(opened, { op, type: 'change' })
  /** @type {readonly ToolChangeEffect[]} */
  const changed = changes.map((change) => ({ id: change.id, op: change.op, type: 'change', value: 'expanded' }))
  return expansionChanges(next, ops.slice(1), [...made, ...changed])
}

/**
 * The disclosure buttons expanded as they show changed (the app's, or a change settled)
 * @template C, M, L
 * @param {ToolbarImplementations<C, M, L>} impl - The implementations
 * @param {ToolbarState<C, M, L>} state - The state
 * @returns {ToolbarState<C, M, L>} The state after
 */
function expansionShown(impl, state) {
  const items = optimistic
    .unsettled(state.opened)
    .reduce((value, change) => impl.applySelection(value, change.op), state.expanded)
  const [expansion] = selection.step(state.expansion, { items, type: 'value' })
  return { ...state, expansion }
}

/**
 * @template C, M, L
 * @param {ToolbarState<C, M, L>} state - The state
 * @param {CommandInput<ToolbarCommand>} input - A command
 * @returns {boolean} Whether it can take effect now: moves queue in navigation; a press, or a menu button opening,
 *   waits for a move out; the menus' moves are theirs to queue
 */
function ready(state, input) {
  if (menuMove(input.command) !== null) {
    return true
  }
  const moves =
    input.command !== 'press' &&
    input.command !== 'arm' &&
    input.command !== 'openFirst' &&
    input.command !== 'openLast'
  return navigationReady(state, moves)
}

/**
 * Presses a button: a toggle button flips, a disclosure button shows or hides what it controls, a menu button opens
 * its menu or closes it, a plain one tells the app; a disabled one does nothing
 * @template C, M, L
 * @param {ToolbarImplementations<C, M, L>} impl - The implementations
 * @param {ToolbarState<C, M, L>} state - The state
 * @param {ItemId | null} item - The button (`null`: none)
 * @param {readonly ToolbarEffect[]} out - Effects so far
 * @returns {Result<ToolbarState<C, M, L>, ToolbarEffect>} The state after
 */
function pressed(impl, state, item, out) {
  if (item === null || impl.disabled(state.shown, item)) {
    return [state, out]
  }
  if (state.toggles.includes(item)) {
    return toSelection(state, { item, type: 'toggle' }, out)
  }
  if (state.disclosures.includes(item)) {
    return flipped(state, item, out)
  }
  if (opensMenu(impl, state, item)) {
    return toolMenu(impl, state, item, 'press', out)
  }
  return [state, [...out, { item, type: 'press' }]]
}

/**
 * @template C, M, L
 * @param {ToolbarWiring<C, M, L>} w - The wiring
 * @param {ToolbarImplementations<C, M, L>} impl - The implementations
 * @param {ToolbarState<C, M, L>} state - The state
 * @param {CommandInput<ToolbarCommand>} input - The command
 * @returns {Result<ToolbarState<C, M, L>, ToolbarEffect>} The state after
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
    case 'openFirst':
    case 'openLast': {
      const active = navigation.active(state.navigation)
      if (active === null || !opensMenu(impl, state, active) || impl.disabled(state.shown, active)) {
        return [state, []]
      }
      return toolMenu(impl, state, active, input.command, [])
    }
    case 'arm': {
      return [state, []]
    }
    case 'menuActivate':
    case 'menuClose':
    case 'menuFirst':
    case 'menuInto':
    case 'menuLast':
    case 'menuNext':
    case 'menuOut':
    case 'menuPick':
    case 'menuPrevious':
    case 'menuToggle':
    case 'menuType': {
      const move = menuMove(input.command)
      return move === null || !menuOpen(state.menu)
        ? [state, []]
        : toMenu(
            impl,
            state,
            { command: move, item: input.item, now: input.now, text: input.text, type: 'command' },
            [],
          )
    }
    default: {
      return [state, []]
    }
  }
}

/**
 * Focus moved by the platform: onto a button not active, it makes that one active
 * @template C, M, L
 * @param {ToolbarWiring<C, M, L>} w - The wiring
 * @param {ToolbarImplementations<C, M, L>} impl - The implementations
 * @param {ToolbarState<C, M, L>} state - The state
 * @param {Ref | null} at - Where focus is
 * @returns {Result<ToolbarState<C, M, L>, ToolbarEffect>} The state after
 */
function focused(w, impl, state, at) {
  const inMenus = at === null ? null : menusRef(impl, state, at.part, at.item)
  const item = at?.item ?? null
  const button = (at?.part ?? '') === ITEM && isButton(impl, state, item)
  const moved = { ...state, focus: at }
  if (item === null || !button || item === navigation.active(state.navigation)) {
    return toMenu(impl, moved, { part: inMenus, type: 'focused' }, [])
  }
  const [navigated, made] = w.navigate(w, impl, { ...moved, waiting: [] }, { item, type: 'toItem' }, [])
  return toMenu(impl, navigated, { part: inMenus, type: 'focused' }, made)
}

/**
 * @template C, M, L
 * @param {ToolbarWiring<C, M, L>} w - The wiring
 * @param {ToolbarImplementations<C, M, L>} impl - The implementations
 * @param {ToolbarState<C, M, L>} state - The state
 * @param {ToolbarInput<C, M>} input - An input
 * @returns {Result<ToolbarState<C, M, L>, ToolbarEffect>} The state after, before the commands waiting take effect
 */
function stepped(w, impl, state, input) {
  if ('answer' in input || 'failed' in input || 'ended' in input) {
    const id = repliedTo(input)
    if (state.menu.routes.some((one) => one.id === id)) {
      return toMenu(impl, state, input, [])
    }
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
    case 'expanded': {
      return [expansionShown(impl, { ...state, expanded: input.items }), []]
    }

    case 'checked': {
      return toMenu(impl, state, { items: input.items, type: 'selected' }, [])
    }
    case 'confirmed':
    case 'rejected': {
      const settle = { id: input.id, type: input.type }
      if (input.value === 'checked') {
        return toMenu(impl, state, { ...settle, value: 'checked' }, [])
      }
      if (input.value === 'expanded') {
        const [opened] = optimistic.step(state.opened, settle)
        return [expansionShown(impl, { ...state, opened }), []]
      }
      return selectionSettled(impl, state, settle, [])
    }
    case 'params': {
      const { disclosures, menus, toggles } = input.params
      const told = { ...state, disclosures, toggles }
      return toMenu(impl, told, { collection: { ...state.menu.collection, menus }, type: 'collection' }, [])
    }
    case 'pointer': {
      const at = menusRef(impl, state, input.part, input.item)
      return toMenu(
        impl,
        state,
        { item: at?.item ?? null, part: at?.part ?? null, phase: input.phase, type: 'pointer' },
        [],
      )
    }
    case 'time': {
      return toMenu(impl, state, input, [])
    }
    case 'edited':
    case 'composing':
    case 'textSelected':
    case 'stop': {
      const [navigated, made] = toNavigation(w, impl, { ...state, waiting: [] }, { type: 'stop' }, [])
      return toMenu(impl, navigated, { type: 'stop' }, made)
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

/** The toolbar's wiring */
const WIRING = { commanded, navigate: toNavigation, ready }

/**
 * @template C, M, L
 * @param {ToolbarImplementations<C, M, L>} impl - The implementations
 * @param {ToolbarState<C, M, L>} state - The state
 * @param {ToolbarInput<C, M>} input - An input
 * @returns {Result<ToolbarState<C, M, L>, ToolbarEffect>} The state after, and what leaves the toolbar
 */
function step(impl, state, input) {
  /** @type {ToolbarWiring<C, M, L>} */
  const w = WIRING
  const [next, out] = stepped(w, impl, state, input)
  return drain(w, impl, next, out)
}

/**
 * @template C, M, L
 * @param {ToolbarImplementations<C, M, L>} impl - The implementations
 * @param {ToolbarParams<C, M>} params - What it starts from
 * @returns {Result<ToolbarState<C, M, L>, ToolbarEffect>} The first state
 */
function init(impl, params) {
  const [menu] = menuInit(impl.menu, menuParamsOf(params, { menus: params.menus, tool: null }))
  return [
    {
      chosen: optimistic.init({ last: 0 })[0],
      count: params.count,
      disclosures: params.disclosures,
      expanded: params.expanded,
      expansion: selection.init({ multiple: true, selected: params.expanded })[0],
      focus: null,
      last: 0,
      menu,
      navigation: navigation.init({ active: null })[0],
      opened: optimistic.init({ last: 0 })[0],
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
 * @template C, M
 * @param {ToolbarParams<C, M>} params - The toolbar's parameters
 * @param {ToolMenus<M>} collection - The menus, and the tool whose menu is the first
 * @returns {MenuParams<ToolMenus<M>>} The menus' parameters: a menu button's, named by the tool
 */
function menuParamsOf(params, collection) {
  return {
    bar: false,
    checked: params.checked,
    collection,
    direction: params.direction,
    label: null,
    pause: params.pause,
  }
}

/**
 * The view: the toolbar holding its buttons, the one active in the tab order (the first, while none is), focus on it
 * while focus is on a button; each toggle button says whether it is pressed, each disclosure button whether what it
 * controls is shown, and each menu button whether its menu is; then the menus shown, against their tool, focus in them
 * while they have it
 * @template C, M, L
 * @param {ToolbarImplementations<C, M, L>} impl - The implementations
 * @param {ToolbarState<C, M, L>} state - The state
 * @param {ToolbarParams<C, M>} params - What it started from: its orientation, direction and label
 * @returns {View} The view
 */
function viewOf(impl, state, params) {
  const items = impl.itemsAt(state.shown, 0, state.count)
  const active = navigation.active(state.navigation)
  const stop = rovingStop(items, active, null)
  const { tool } = state.menu.collection
  const ids = params.controls
  const open = menuOpen(state.menu)
  /** @type {readonly Part[]} */
  const buttons = items.map((item) => {
    const toggle = state.toggles.includes(item)
    const on = toggle && selection.isSelected(state.selection, item)
    const disabled = impl.disabled(state.shown, item)
    const disclosure = state.disclosures.includes(item)
    const shows = disclosure && selection.isSelected(state.expansion, item)
    const menu = opensMenu(impl, state, item)
    const own = menu && tool === item
    const key = String(item)
    const named = Object.hasOwn(ids, key) ? (ids[key] ?? null) : null
    const controls = disclosure ? named : null
    /** @type {Ref | null} */
    const menuRef = own ? { item: null, part: 'menu' } : null
    return {
      ...part(ITEM, 'item', item),
      aria: {
        controls: menu ? menuRef : controls,
        disabled: disabled ? true : null,
        expanded: disclosure ? shows : menu ? own && open : null,
        haspopup: menu ? 'menu' : null,
        pressed: toggle ? on : null,
      },
      content: [{ collection: ITEMS, item }],
      role: 'button',
      states: {
        active: item === active,
        disclosure,
        disabled,
        expanded: shows || (own && open),
        menu,
        pressed: on,
        toggle,
      },
      tabindex: rovingTabindex(stop, item),
    }
  })
  const menus = menuView(impl.menu, state.menu, menuParamsOf(params, state.menu.collection))
  /** @type {readonly Content[]} */
  const popups =
    tool === null
      ? []
      : menus.root.content.flatMap((one) =>
          'part' in one && one.part.id !== MENUS_TRIGGER ? [{ part: toolMenuPart(one.part, tool) }] : [],
        )
  /** @type {Part} */
  const root = {
    ...part(TOOLBAR, 'toolbar', null),
    aria: { label: params.label, orientation: params.vertical ? 'vertical' : 'horizontal' },
    content: [...buttons.map((button) => ({ part: button })), ...popups],
    role: 'toolbar',
    states: {
      onMenu: opensMenu(impl, state, stop),
      rtl: params.direction === 'rtl' && !params.vertical,
      vertical: params.vertical,
    },
  }
  const inMenu = open && menus.focus !== null ? toolbarRef(menus.focus, tool) : null
  /** @type {Ref | null} */
  const revealed = open && menus.reveal !== null ? toolbarRef(menus.reveal, tool) : null
  return { focus: inMenu ?? rovingFocus(stop, ITEM, state.focus), reveal: revealed, root }
}

/**
 * A toolbar wired with implementations
 * @template C, M, L
 * @typedef {Readonly<{
 *   init: (params: ToolbarParams<C, M>) => Result<ToolbarState<C, M, L>, ToolbarEffect>,
 *   step: (state: ToolbarState<C, M, L>, input: ToolbarInput<C, M>) => Result<ToolbarState<C, M, L>, ToolbarEffect>,
 *   view: (state: ToolbarState<C, M, L>, params: ToolbarParams<C, M>) => View,
 *   active: (state: ToolbarState<C, M, L>) => ItemId | null,
 *   pressed: (state: ToolbarState<C, M, L>) => readonly ItemId[],
 *   expanded: (state: ToolbarState<C, M, L>) => readonly ItemId[],
 *   checked: (state: ToolbarState<C, M, L>) => readonly ItemId[],
 *   menuShown: (state: ToolbarState<C, M, L>) => ItemId | null,
 * }>} Toolbar
 */

/**
 * @template C, M, L
 * @param {ToolbarState<C, M, L>} state - The state
 * @returns {readonly ItemId[]} The disclosure buttons expanded, as it shows
 */
function expandedButtons(state) {
  return selection.selected(state.expansion)
}

/**
 * @template C, M, L
 * @param {ToolbarState<C, M, L>} state - The state
 * @returns {readonly ItemId[]} The menus' items checked, as they show
 */
function checkedItems(state) {
  return selection.selected(state.menu.selection)
}

/**
 * @template C, M, L
 * @param {ToolbarState<C, M, L>} state - The state
 * @returns {ItemId | null} The menu button whose menu is shown, if one is
 */
function menuShown(state) {
  return menuOpen(state.menu) ? state.menu.collection.tool : null
}

/**
 * @template C, M, L
 * @param {ToolbarState<C, M, L>} state - The state
 * @returns {ItemId | null} The button active
 */
function activeButton(state) {
  return navigation.active(state.navigation)
}

/**
 * @template C, M, L
 * @param {ToolbarState<C, M, L>} state - The state
 * @returns {readonly ItemId[]} The toggle buttons pressed, as it shows
 */
function pressedButtons(state) {
  return selection.selected(state.selection)
}

/**
 * The toolbar, wired with its implementations
 * @template C, M, L
 * @param {ToolbarImplementations<C, M, L>} implementations - The listbox's: how Neighbor questions are answered in place
 *   (`null`: they leave the widget), the buttons of the collection, which are disabled, and the `apply` of the toggle
 *   buttons pressed and of the disclosure buttons expanded; and the menus'
 * @returns {Toolbar<C, M, L>} The widget
 */
function toolbar(implementations) {
  return {
    active: activeButton,
    checked: checkedItems,
    expanded: expandedButtons,
    init: (params) => init(implementations, params),
    menuShown,
    pressed: pressedButtons,
    step: (state, input) => step(implementations, state, input),
    view: (state, params) => viewOf(implementations, state, params),
  }
}

export { toolbar }
