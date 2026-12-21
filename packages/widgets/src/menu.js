/**
 * The menus of the WAI-ARIA APG (https://www.w3.org/WAI/ARIA/apg/patterns/menubar/): a menu button
 * (https://www.w3.org/WAI/ARIA/apg/patterns/menu-button/), whose button opens a menu in a popup against it, or a
 * menubar, a row of items always shown, one stop in the tab order by the roving tabindex. An item is a plain item, a
 * checkbox item, a radio item or a separator, and any item but a separator may open a submenu, each shown in a popup
 * against the item that opens it. Consecutive items of one group are drawn in a `group` part named by its label.
 *
 * The menus open are a path: the item opening each submenu shown, outermost first. Focus is on the active item of the
 * deepest menu shown, and navigation (listbox-navigation.js) and typeahead (listbox-typeahead.js) work in that menu,
 * over its items as the implementations give them (`level`), wrapping at its ends and passing over separators, not
 * over disabled items, which stay focusable and do nothing. The checkbox and radio items checked are a set held
 * optimistically until the app settles each change, as a listbox's selection is (listbox-selection.js); checking a
 * radio item unchecks the others of its group. A plain item activated is the `action` effect, its `item` the item.
 *
 * Activating an item (`activate`) opens its submenu, or toggles it or tells its action and closes every menu, giving
 * focus to the menu button or the menubar's item; `toggle` toggles a checkbox or radio item and leaves the menus open,
 * and is `activate` on any other item. `into` opens the active item's submenu, and in a menubar's submenu on an item
 * with none goes on to the menubar's next item, opening its submenu; `out` closes the deepest submenu, and in one of a
 * menubar's goes back to the menubar's previous item, opening its submenu. `close` closes the deepest menu, focus going
 * to the item that opened it (or the button). A menu button whose menu has no items opens none, as a `menu` holds at
 * least one item. Focus leaving the widget, or going to the menu button, and a press outside close every menu. Which input makes which command is the bindings' (menu-bindings.js); nothing here names a
 * key.
 */

import { navigation } from '@pterror/interact-behavior/navigation'
import { optimistic } from '@pterror/interact-behavior/optimistic'
import { rovingFocus, rovingStop, rovingTabindex } from '@pterror/interact-behavior/roving-tabindex'
import { selection } from '@pterror/interact-behavior/selection'
import { typeahead } from '@pterror/interact-behavior/typeahead'
import { part } from '@pterror/interact-behavior/view'

import { drain } from './listbox-commands.js'
import { navigationReady, navigationReply, toNavigation } from './listbox-navigation.js'
import { toTypeahead, typeaheadReady, typeaheadReply, typing } from './listbox-typeahead.js'
import { taken } from './routes.js'

/** @import { NavigationEffect, NavigationInput, NavigationState } from '@pterror/interact-behavior/navigation' */
/** @import { OptimisticState } from '@pterror/interact-behavior/optimistic' */
/** @import { SelectionInput, SelectionState, SetOp } from '@pterror/interact-behavior/selection' */
/** @import { TypeaheadState } from '@pterror/interact-behavior/typeahead' */
/** @import { ItemId, Part, Ref, View } from '@pterror/interact-behavior/view' */
/** @import { CommandInput } from './listbox-commands.js' */

/** @import { TypeaheadOut } from './listbox-typeahead.js' */
/** @import { Reply, Result, Route } from './routes.js' */

/** @typedef {number} i32 */
/** @typedef {number} i53 */

/**
 * What an item is: a plain item, a checkbox item, a radio item, or a separator
 * @typedef {'item' | 'checkbox' | 'radio' | 'separator'} MenuItemKind
 */

/**
 * The implementations menus over a collection `C`, whose menus are each a collection `L`, are wired with: the items of
 * the menu an item opens (`null`: the menubar's, or the menu button's menu), how many there are, and those of ranks
 * `from` up to `to` (every item is drawn); its Neighbor and Find over a menu, answered in place, or `null`, which lets
 * each question leave the widget; and, over the collection, what an item is, whether it is disabled, whether it opens
 * a submenu, its group (`null`: none) and a group's label; and the `apply` of the items checked
 * @template C, L
 * @typedef {Readonly<{
 *   level: (collection: C, parent: ItemId | null) => L,
 *   size: (level: L) => i53,
 *   itemsAt: (level: L, from: i53, to: i53) => readonly ItemId[],
 *   neighbor: ((level: L, from: ItemId | null, by: i32) => ItemId | null) | null,
 *   find: ((level: L, prefix: string, from: ItemId | null, next: boolean) => ItemId | null) | null,
 *   kind: (collection: C, item: ItemId) => MenuItemKind,
 *   disabled: (collection: C, item: ItemId) => boolean,
 *   submenu: (collection: C, item: ItemId) => boolean,
 *   group: (collection: C, item: ItemId) => string | null,
 *   groupLabel: (collection: C, group: string) => string | null,
 *   applySelection: (items: readonly ItemId[], op: SetOp) => readonly ItemId[],
 * }>} MenuImplementations
 */

/**
 * What menus start from: the app's collection; the items checked; whether they are a menubar (or a menu button); the
 * accessible name of the menubar, or of the menu button where its content gives none; the writing direction; and how
 * long typed text is kept for typeahead (ms); and the namespace of the parts' ids and the collections they draw, a
 * prefix that puts them apart from another widget's that draws the menus inside it (empty: none)
 * @template C
 * @typedef {Readonly<{
 *   collection: C,
 *   checked: readonly ItemId[],
 *   bar: boolean,
 *   label: string | null,
 *   direction: 'ltr' | 'rtl',
 *   pause: number,
 *   namespace: string,
 * }>} MenuParams
 */

/**
 * The menus' moves, which bindings give them. `next`, `previous`, `first` and `last` move the active item of the
 * deepest menu shown; `openFirst` and `openLast` open the menu button's menu, or the submenu of the menubar's active
 * item, on its first or last item; `press` (on the menu button) opens its menu or closes it; `pick` activates the
 * command's item; `activate`, `toggle`, `into`, `out` and `close` are as the module says; `type` types the command's
 * text for typeahead; `arm` is a key going down that does nothing, kept from the platform
 * @typedef {'next' | 'previous' | 'first' | 'last' | 'openFirst' | 'openLast' | 'press' | 'pick' | 'activate'
 *   | 'toggle' | 'into' | 'out' | 'close' | 'type' | 'arm'} MenuCommand
 */

/**
 * The moves of a menu shown, which a menu's table (menu-bindings.js) binds in its scope: not the menu button's
 * @typedef {Exclude<MenuCommand, 'openFirst' | 'openLast' | 'press' | 'arm'>} MenuShownCommand
 */

/**
 * The menus' input: a command; focus moved by the platform; a raw pointer press (one outside closes every menu); the
 * app's values when they change (the collection, the items checked, as a selection); a change settled, by its id; its
 * parameters when they change (which the view reads, the state not);
 * `stop`, which gives up every question out; replies; and the runner's other input, which menus take no notice of
 * @template C
 * @typedef {CommandInput<MenuCommand>
 *   | Readonly<{ type: 'focused', part: Ref | null }>
 *   | Readonly<{ type: 'pointer', phase: string, part: string | null, item: ItemId | null }>
 *   | Readonly<{ type: 'collection', collection: C }>
 *   | Readonly<{ type: 'selected', items: readonly ItemId[] }>
 *   | Readonly<{ type: 'confirmed' | 'rejected', value: 'checked', id: i53 }>
 *   | Readonly<{ type: 'stop' }>
 *   | Reply<ItemId | null>
 *   | Readonly<{ type: 'time', now: number }>
 *   | Readonly<{ type: 'params', params: MenuParams<C> }>
 *   | Readonly<{ type: 'scrolled' | 'measured' | 'edited' | 'composing' | 'textSelected' }>} MenuInput
 */

/**
 * What leaves the menus: the questions they let out and their cancels, the changes to the items checked (as a
 * selection), and a plain item's action
 * @typedef {NavigationEffect | CheckedChangeEffect | TypeaheadOut | Readonly<{ type: 'action', item: ItemId }>}
 *   MenuEffect
 */

/**
 * The menus' state: the listbox's fields (listbox.js) over the deepest menu shown (`shown`, and `count` its items),
 * typeahead's and the time last told; the whole collection; the items opening the submenus shown (`path`); whether
 * the menu button's menu is shown; the menubar move that opens the submenu of the item it lands on, once it lands
 * (`0` none, else the edge to open it on); and the part a pointer press went down on (the menu button, or an item),
 * with whether what it opens was shown then: focus going there closes it, and the press, coming up, is not to open it
 * again
 * @template C, L
 * @typedef {Readonly<{
 *   navigation: NavigationState,
 *   selection: SelectionState,
 *   chosen: OptimisticState<SetOp>,
 *   shown: L,
 *   count: i53,
 *   selected: readonly ItemId[],
 *   waiting: readonly CommandInput<MenuCommand>[],
 *   focus: Ref | null,
 *   routes: readonly Route[],
 *   last: i53,
 *   typeahead: TypeaheadState,
 *   now: number,
 *   collection: C,
 *   path: readonly ItemId[],
 *   open: boolean,
 *   bar: boolean,
 *   reopen: i32,
 *   down: Readonly<{ part: string, item: ItemId | null, open: boolean }> | null,
 * }>} MenuState
 */

/**
 * The menus' wiring: where their parts hand on
 * @template C, L
 * @typedef {Readonly<{
 *   navigate(
 *     w: MenuWiring<C, L>,
 *     impl: MenuImplementations<C, L>,
 *     state: MenuState<C, L>,
 *     input: NavigationInput,
 *     out: readonly MenuEffect[],
 *   ): Result<MenuState<C, L>, MenuEffect>,
 *   ready(state: MenuState<C, L>, input: CommandInput<MenuCommand>): boolean,
 *   commanded(
 *     w: MenuWiring<C, L>,
 *     impl: MenuImplementations<C, L>,
 *     state: MenuState<C, L>,
 *     input: CommandInput<MenuCommand>,
 *   ): Result<MenuState<C, L>, MenuEffect>,
 * }>} MenuWiring
 */

/** The id of the root part, which holds the button or the menubar, and the menus shown */
const ROOT = 'menus'
/** The id of the menu button */
const TRIGGER = 'trigger'
/** The id of the menubar */
const BAR = 'menubar'
/** The id of a menu, one per menu shown, its item the item opening it (`null`: the menu button's) */
const MENU = 'menu'
/** The id of the items, one drawn per item */
const ITEM = 'item'
/** The id of a group's part, its item the group */
const GROUP = 'group'
/** The collection the host draws items' content from */
const ITEMS = 'items'

/** @type {Ref} */
const TRIGGER_REF = { item: null, part: 'trigger' }
/**
 * Focus on the active item of the deepest menu shown, whichever it is
 * @type {Ref}
 */
const ITEM_FOCUS = { item: null, part: 'item' }

/**
 * @template C, L
 * @param {MenuState<C, L>} state - The state
 * @returns {i53} The depth of the deepest menu shown (the menubar, or the menu button's menu, is `0`), or `-1` while
 *   the menu button's menu is closed
 */
function depthOf(state) {
  return state.bar || state.open ? state.path.length : -1
}

/**
 * @template C, L
 * @param {MenuImplementations<C, L>} impl - The implementations
 * @param {L} level - A menu
 * @returns {readonly ItemId[]} Its items
 */
function itemsOf(impl, level) {
  return impl.itemsAt(level, 0, impl.size(level))
}

/**
 * @template C, L
 * @param {MenuImplementations<C, L>} impl - The implementations
 * @param {MenuState<C, L>} state - The state
 * @returns {boolean} Whether the menu button's menu has no items
 */
function buttonEmpty(impl, state) {
  return impl.size(impl.level(state.collection, null)) === 0
}

/**
 * Gives up the questions out and starts navigation and typeahead over again in the menu `parent` opens
 * @template C, L
 * @param {MenuWiring<C, L>} w - The wiring
 * @param {MenuImplementations<C, L>} impl - The implementations
 * @param {MenuState<C, L>} state - The state, its path and `open` already the new ones
 * @param {ItemId | null} parent - The item opening the menu now deepest
 * @param {readonly MenuEffect[]} out - What left before
 * @returns {Result<MenuState<C, L>, MenuEffect>} The state after
 */
function toLevel(w, impl, state, parent, out) {
  const [stopped, made] = toNavigation(w, impl, { ...state, waiting: [] }, { type: 'stop' }, out)
  const [quiet, left] = toTypeahead(w, impl, stopped, { type: 'stop' }, made)
  const shown = impl.level(state.collection, parent)
  return [
    {
      ...quiet,
      count: impl.size(shown),
      navigation: navigation.init({ active: null })[0],
      reopen: 0,
      shown,
    },
    left,
  ]
}

/**
 * Opens the submenu `item` opens, its first or last item active
 * @template C, L
 * @param {MenuWiring<C, L>} w - The wiring
 * @param {MenuImplementations<C, L>} impl - The implementations
 * @param {MenuState<C, L>} state - The state
 * @param {ItemId} item - The item
 * @param {i32} edge - `1` its first item, `-1` its last
 * @param {readonly MenuEffect[]} out - What left before
 * @returns {Result<MenuState<C, L>, MenuEffect>} The state after
 */
function entered(w, impl, state, item, edge, out) {
  const [level, made] = toLevel(w, impl, { ...state, focus: ITEM_FOCUS, path: [...state.path, item] }, item, out)
  return toNavigation(w, impl, level, { edge, type: 'edge' }, made)
}

/**
 * Closes the menus shown below depth `depth`, the item that opened the first of them active
 * @template C, L
 * @param {MenuWiring<C, L>} w - The wiring
 * @param {MenuImplementations<C, L>} impl - The implementations
 * @param {MenuState<C, L>} state - The state
 * @param {i53} depth - The depth that is to be deepest (below the depth shown)
 * @param {Ref | null} focus - Where focus is to be
 * @param {readonly MenuEffect[]} out - What left before
 * @returns {Result<MenuState<C, L>, MenuEffect>} The state after
 */
function leftTo(w, impl, state, depth, focus, out) {
  const item = state.path[depth] ?? null
  const path = state.path.slice(0, depth)
  const [level, made] = toLevel(w, impl, { ...state, focus, path }, path.at(-1) ?? null, out)
  return toNavigation(w, impl, level, { item, type: 'toItem' }, made)
}

/**
 * Closes every menu that closes: the menu button's, or the menubar's submenus, the menubar's item that opened them
 * active
 * @template C, L
 * @param {MenuWiring<C, L>} w - The wiring
 * @param {MenuImplementations<C, L>} impl - The implementations
 * @param {MenuState<C, L>} state - The state
 * @param {Ref | null} focus - Where focus is to be (an item: the menubar's active item)
 * @param {readonly MenuEffect[]} out - What left before
 * @returns {Result<MenuState<C, L>, MenuEffect>} The state after
 */
function closedAll(w, impl, state, focus, out) {
  if (depthOf(state) <= 0 && !state.open) {
    return [{ ...state, focus }, out]
  }
  if (state.bar) {
    return state.path.length === 0 ? [{ ...state, focus }, out] : leftTo(w, impl, state, 0, focus, out)
  }
  return toLevel(w, impl, { ...state, focus, open: false, path: [] }, null, out)
}

/**
 * Where focus goes as every menu closes on an item activated: the menu button, or the menubar's item
 * @template C, L
 * @param {MenuState<C, L>} state - The state
 * @returns {Ref} Where focus goes
 */
function homeOf(state) {
  return state.bar ? ITEM_FOCUS : TRIGGER_REF
}

/**
 * The items of the deepest menu shown that are radio items of `item`'s group
 * @template C, L
 * @param {MenuImplementations<C, L>} impl - The implementations
 * @param {MenuState<C, L>} state - The state
 * @param {ItemId} item - A radio item
 * @returns {readonly ItemId[]} Its group's radio items, itself among them
 */
function radiosWith(impl, state, item) {
  const group = impl.group(state.collection, item)
  return itemsOf(impl, state.shown).filter(
    (one) => impl.kind(state.collection, one) === 'radio' && impl.group(state.collection, one) === group,
  )
}

/**
 * A change to the items checked, for the app, with its id. It names its value `checked`, not the listbox's
 * `selection`, so menus a widget holds beside a selection of its own (a toolbar's menu buttons beside its toggle
 * buttons pressed) tell their changes apart from the widget's
 * @typedef {Readonly<{ type: 'change', value: 'checked', id: i53, op: SetOp }>} CheckedChangeEffect
 */

/**
 * Hands selection an input: each change it makes to the items checked becomes optimistic, and goes to the app
 * @template C, L
 * @param {MenuState<C, L>} state - The state
 * @param {SelectionInput} input - The input
 * @param {readonly MenuEffect[]} out - Effects so far
 * @returns {Result<MenuState<C, L>, MenuEffect>} The state after
 */
function toChecked(state, input, out) {
  const [next, effects] = selection.step(state.selection, input)
  const [chosen, made] = checkedChanges(
    state.chosen,
    effects.map((effect) => effect.op),
    [],
  )
  const checked = { ...state, chosen, selection: next }
  return made.length === 0 ? [checked, out] : [checked, [...out, ...made]]
}

/**
 * @param {OptimisticState<SetOp>} chosen - The changes not yet settled
 * @param {readonly SetOp[]} ops - Changes made
 * @param {readonly CheckedChangeEffect[]} made - The changes for the app so far
 * @returns {readonly [OptimisticState<SetOp>, readonly CheckedChangeEffect[]]} The changes not settled after, and every
 *   change for the app
 */
function checkedChanges(chosen, ops, made) {
  const [op] = ops
  if (op === undefined) {
    return [chosen, made]
  }
  const [next, changes] = optimistic.step(chosen, { op, type: 'change' })
  /** @type {readonly CheckedChangeEffect[]} */
  const changed = changes.map((change) => ({ id: change.id, op: change.op, type: 'change', value: 'checked' }))
  return checkedChanges(next, ops.slice(1), [...made, ...changed])
}

/**
 * The items checked as they show changed (the app's, or a change settled)
 * @template C, L
 * @param {MenuImplementations<C, L>} impl - The implementations
 * @param {MenuState<C, L>} state - The state
 * @returns {MenuState<C, L>} The state after
 */
function checkedShown(impl, state) {
  const items = optimistic
    .unsettled(state.chosen)
    .reduce((value, change) => impl.applySelection(value, change.op), state.selected)
  const [next] = selection.step(state.selection, { items, type: 'value' })
  return { ...state, selection: next }
}

/**
 * Checks or unchecks an item: a checkbox item flips, a radio item not checked is checked and the rest of its group
 * unchecked
 * @template C, L
 * @param {MenuImplementations<C, L>} impl - The implementations
 * @param {MenuState<C, L>} state - The state
 * @param {ItemId} item - A checkbox or radio item
 * @param {readonly MenuEffect[]} out - What left before
 * @returns {Result<MenuState<C, L>, MenuEffect>} The state after
 */
function checkedOne(impl, state, item, out) {
  if (impl.kind(state.collection, item) === 'checkbox') {
    return toChecked(state, { item, type: 'toggle' }, out)
  }
  if (selection.isSelected(state.selection, item)) {
    return [state, out]
  }
  const peers = radiosWith(impl, state, item)
  const kept = selection.selected(state.selection).filter((one) => !peers.includes(one))
  return toChecked(state, { items: [...kept, item], type: 'replace' }, out)
}

/**
 * Activates an item of the deepest menu shown: a submenu opens, a checkbox or radio item toggles, a plain item tells
 * its action; but for a submenu, and a toggle that keeps them (`stay`), every menu then closes
 * @template C, L
 * @param {MenuWiring<C, L>} w - The wiring
 * @param {MenuImplementations<C, L>} impl - The implementations
 * @param {MenuState<C, L>} state - The state
 * @param {ItemId | null} item - The item
 * @param {boolean} stay - Whether toggling a checkbox or radio item leaves the menus shown
 * @returns {Result<MenuState<C, L>, MenuEffect>} The state after
 */
function activated(w, impl, state, item, stay) {
  if (item === null || impl.disabled(state.collection, item)) {
    return [state, []]
  }
  const kind = impl.kind(state.collection, item)
  if (kind === 'separator') {
    return [state, []]
  }
  if (impl.submenu(state.collection, item)) {
    return entered(w, impl, state, item, 1, [])
  }
  if (kind === 'checkbox' || kind === 'radio') {
    const [checked, out] = checkedOne(impl, state, item, [])
    return stay ? [checked, out] : closedAll(w, impl, checked, homeOf(state), out)
  }
  /** @type {readonly MenuEffect[]} */
  const action = [{ item, type: 'action' }]
  return state.bar && state.path.length === 0 ? [state, action] : closedAll(w, impl, state, homeOf(state), action)
}

/**
 * In a menubar, goes to its item `by` on from the one whose submenu is shown, every submenu closing, and opens the
 * submenu of the item it lands on (`reopen`)
 * @template C, L
 * @param {MenuWiring<C, L>} w - The wiring
 * @param {MenuImplementations<C, L>} impl - The implementations
 * @param {MenuState<C, L>} state - The state
 * @param {i32} by - `1` the next item, `-1` the previous
 * @returns {Result<MenuState<C, L>, MenuEffect>} The state after
 */
function across(w, impl, state, by) {
  const [bar, out] = leftTo(w, impl, state, 0, ITEM_FOCUS, [])
  return toNavigation(w, impl, { ...bar, reopen: 1 }, { by, type: 'by' }, out)
}

/**
 * @param {MenuCommand} command - A command
 * @returns {boolean} Whether it moves the active item, which queues in navigation itself
 */
function moves(command) {
  return command === 'next' || command === 'previous' || command === 'first' || command === 'last'
}

/**
 * @template C, L
 * @param {MenuState<C, L>} state - The state
 * @param {CommandInput<MenuCommand>} input - A command
 * @returns {boolean} Whether it can take effect now: no find is out, nor a move unless it is one, nor a menubar move
 *   still to open a submenu
 */
function ready(state, input) {
  return (
    input.command === 'arm' ||
    (state.reopen === 0 && typeaheadReady(state) && navigationReady(state, moves(input.command)))
  )
}

/**
 * @template C, L
 * @param {MenuWiring<C, L>} w - The wiring
 * @param {MenuImplementations<C, L>} impl - The implementations
 * @param {MenuState<C, L>} state - The state
 * @param {CommandInput<MenuCommand>} input - The command
 * @returns {Result<MenuState<C, L>, MenuEffect>} The state after
 */
function commanded(w, impl, state, input) {
  const depth = depthOf(state)
  const active = navigation.active(state.navigation)
  switch (input.command) {
    case 'next':
    case 'previous': {
      return depth === -1
        ? [state, []]
        : toNavigation(w, impl, state, { by: input.command === 'next' ? 1 : -1, type: 'by' }, [])
    }
    case 'first':
    case 'last': {
      return depth === -1
        ? [state, []]
        : toNavigation(w, impl, state, { edge: input.command === 'first' ? 1 : -1, type: 'edge' }, [])
    }
    case 'openFirst':
    case 'openLast': {
      const edge = input.command === 'openFirst' ? 1 : -1
      if (!state.bar && buttonEmpty(impl, state)) {
        return [state, []]
      }
      if (!state.bar) {
        const [level, out] = toLevel(w, impl, { ...state, focus: ITEM_FOCUS, open: true, path: [] }, null, [])
        return toNavigation(w, impl, level, { edge, type: 'edge' }, out)
      }
      if (depth !== 0 || active === null || !impl.submenu(state.collection, active)) {
        return [state, []]
      }
      return impl.disabled(state.collection, active) ? [state, []] : entered(w, impl, state, active, edge, [])
    }
    case 'press': {
      if (state.bar) {
        return [state, []]
      }
      const settled = { ...state, down: null }
      if (state.open || ((state.down?.part ?? '') === TRIGGER && (state.down?.open ?? false))) {
        return closedAll(w, impl, settled, TRIGGER_REF, [])
      }
      if (buttonEmpty(impl, state)) {
        return [settled, []]
      }
      const [level, out] = toLevel(w, impl, { ...settled, focus: ITEM_FOCUS, open: true, path: [] }, null, [])
      return toNavigation(w, impl, level, { edge: 1, type: 'edge' }, out)
    }
    case 'pick': {
      const { item } = input
      const down = state.down
      const settled = { ...state, down: null }
      if (item === null || depth === -1 || !itemsOf(impl, state.shown).includes(item)) {
        return [settled, []]
      }
      if ((down?.part ?? '') === ITEM && (down?.item ?? null) === item && (down?.open ?? false)) {
        return [settled, []]
      }
      const [moved, out] = toNavigation(w, impl, settled, { item, type: 'toItem' }, [])
      const [done, made] = activated(w, impl, { ...moved, focus: ITEM_FOCUS }, item, false)
      return [done, [...out, ...made]]
    }
    case 'activate':
    case 'toggle': {
      return depth === -1 ? [state, []] : activated(w, impl, state, active, input.command === 'toggle')
    }
    case 'into': {
      if (depth === -1 || active === null) {
        return [state, []]
      }
      if (impl.submenu(state.collection, active) && !impl.disabled(state.collection, active)) {
        return entered(w, impl, state, active, 1, [])
      }
      return state.bar && depth >= 1 ? across(w, impl, state, 1) : [state, []]
    }
    case 'out': {
      if (state.bar) {
        if (depth === 1) {
          return across(w, impl, state, -1)
        }
        return depth >= 2 ? leftTo(w, impl, state, depth - 1, ITEM_FOCUS, []) : [state, []]
      }
      return depth >= 1 ? leftTo(w, impl, state, depth - 1, ITEM_FOCUS, []) : [state, []]
    }
    case 'close': {
      if (depth >= 1) {
        return leftTo(w, impl, state, depth - 1, ITEM_FOCUS, [])
      }
      return state.bar || depth === -1 ? [state, []] : closedAll(w, impl, state, TRIGGER_REF, [])
    }
    case 'type': {
      if (depth === -1) {
        return [state, []]
      }
      return toTypeahead(w, impl, state, { from: active, now: input.now, text: input.text, type: 'type' }, [])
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
 * The depth of the menu shown that holds an item, searched from the deepest out
 * @template C, L
 * @param {MenuImplementations<C, L>} impl - The implementations
 * @param {MenuState<C, L>} state - The state
 * @param {ItemId} item - The item
 * @returns {i53} Its depth, or `-1` where no menu shown holds it
 */
function depthHolding(impl, state, item) {
  const depth = depthOf(state)
  const inSubmenu = state.path
    .slice(0, Math.max(depth, 0))
    .findLastIndex((parent) => itemsOf(impl, impl.level(state.collection, parent)).includes(item))
  if (inSubmenu !== -1) {
    return inSubmenu + 1
  }
  return depth >= 0 && itemsOf(impl, impl.level(state.collection, null)).includes(item) ? 0 : -1
}

/**
 * Focus moved by the platform: leaving the widget, or going to the menu button, closes every menu; going to an item
 * makes it active, closing the menus below its own
 * @template C, L
 * @param {MenuWiring<C, L>} w - The wiring
 * @param {MenuImplementations<C, L>} impl - The implementations
 * @param {MenuState<C, L>} state - The state
 * @param {Ref | null} at - Where focus is
 * @returns {Result<MenuState<C, L>, MenuEffect>} The state after
 */
function focusedOn(w, impl, state, at) {
  const moved = { ...state, focus: at }
  if (at === null || at.part === TRIGGER) {
    return closedAll(w, impl, moved, at, [])
  }
  const { item } = at
  if (at.part !== ITEM || item === null || item === navigation.active(state.navigation)) {
    return [moved, []]
  }
  const depth = depthHolding(impl, state, item)
  if (depth === -1) {
    return [moved, []]
  }
  if (depth < depthOf(state)) {
    const [level, out] = toLevel(
      w,
      impl,
      { ...moved, path: state.path.slice(0, depth) },
      state.path[depth - 1] ?? null,
      [],
    )
    return toNavigation(w, impl, level, { item, type: 'toItem' }, out)
  }
  return toNavigation(w, impl, { ...moved, waiting: [] }, { item, type: 'toItem' }, [])
}

/**
 * @template C, L
 * @param {MenuWiring<C, L>} w - The wiring
 * @param {MenuImplementations<C, L>} impl - The implementations
 * @param {MenuState<C, L>} state - The state
 * @param {MenuInput<C>} input - An input
 * @returns {Result<MenuState<C, L>, MenuEffect>} The state after, before the commands waiting take effect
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
      if (!ready(timed, input)) {
        return [{ ...timed, waiting: [...timed.waiting, input] }, []]
      }
      return commanded(w, impl, timed, input)
    }
    case 'focused': {
      return focusedOn(w, impl, state, input.part)
    }
    case 'pointer': {
      if (input.phase !== 'down') {
        return [state, []]
      }
      if (input.part === null) {
        return depthOf(state) <= 0 && !state.open ? [state, []] : closedAll(w, impl, state, null, [])
      }
      if (input.part === TRIGGER) {
        return [{ ...state, down: { item: null, open: state.open, part: TRIGGER } }, []]
      }
      if (input.part === ITEM && input.item !== null) {
        return [{ ...state, down: { item: input.item, open: state.path.includes(input.item), part: ITEM } }, []]
      }
      return [state, []]
    }
    case 'collection': {
      const depth = Math.max(depthOf(state), 0)
      const shown = impl.level(input.collection, depth === 0 ? null : (state.path[depth - 1] ?? null))
      return [{ ...state, collection: input.collection, count: impl.size(shown), shown }, []]
    }
    case 'selected': {
      return [checkedShown(impl, { ...state, selected: input.items }), []]
    }
    case 'confirmed':
    case 'rejected': {
      const [chosen] = optimistic.step(state.chosen, { id: input.id, type: input.type })
      return [checkedShown(impl, { ...state, chosen }), []]
    }
    case 'stop': {
      const [navigated, out] = toNavigation(w, impl, { ...state, reopen: 0, waiting: [] }, { type: 'stop' }, [])
      return toTypeahead(w, impl, navigated, { type: 'stop' }, out)
    }
    case 'time': {
      const timed = { ...state, now: Math.max(state.now, input.now) }
      return timed.waiting.length > 0 ? [timed, []] : toTypeahead(w, impl, timed, { now: input.now, type: 'time' }, [])
    }
    case 'params':
    case 'edited':
    case 'composing':
    case 'textSelected':
    case 'scrolled':
    case 'measured': {
      return [state, []]
    }
    default: {
      return [state, []]
    }
  }
}

/**
 * A menubar move that was to open the submenu of the item it lands on, once it has landed
 * @template C, L
 * @param {MenuWiring<C, L>} w - The wiring
 * @param {MenuImplementations<C, L>} impl - The implementations
 * @param {MenuState<C, L>} state - The state
 * @param {readonly MenuEffect[]} out - What left before
 * @returns {Result<MenuState<C, L>, MenuEffect>} The state after
 */
function reopened(w, impl, state, out) {
  if (state.reopen === 0 || navigation.moving(state.navigation)) {
    return [state, out]
  }
  const active = navigation.active(state.navigation)
  const landed = { ...state, reopen: 0 }
  if (active === null || !impl.submenu(state.collection, active) || impl.disabled(state.collection, active)) {
    return [landed, out]
  }
  return entered(w, impl, landed, active, state.reopen, out)
}

/** The menus' wiring */
const WIRING = { commanded, navigate: toNavigation, ready }

/**
 * @template C, L
 * @param {MenuImplementations<C, L>} impl - The implementations
 * @param {MenuState<C, L>} state - The state
 * @param {MenuInput<C>} input - An input
 * @returns {Result<MenuState<C, L>, MenuEffect>} The state after, and what leaves the menus
 */
function step(impl, state, input) {
  /** @type {MenuWiring<C, L>} */
  const w = WIRING
  const [next, out] = stepped(w, impl, state, input)
  const [landed, made] = reopened(w, impl, next, out)
  const [drained, left] = drain(w, impl, landed, made)
  const [settled, told] = reopened(w, impl, drained, left)
  // Once the commands that waited have all taken effect, typeahead is told the time it was held back from.
  if (next.waiting.length > 0 && settled.waiting.length === 0) {
    return toTypeahead(w, impl, settled, { now: settled.now, type: 'time' }, told)
  }
  return [settled, told]
}

/**
 * @template C, L
 * @param {MenuImplementations<C, L>} impl - The implementations
 * @param {MenuParams<C>} params - What they start from
 * @returns {Result<MenuState<C, L>, MenuEffect>} The first state
 */
function init(impl, params) {
  const shown = impl.level(params.collection, null)
  const items = itemsOf(impl, shown)
  const first = items.find((item) => impl.kind(params.collection, item) !== 'separator') ?? null
  return [
    {
      bar: params.bar,
      chosen: optimistic.init({ last: 0 })[0],
      collection: params.collection,
      count: impl.size(shown),
      down: null,
      focus: null,
      last: 0,
      navigation: navigation.init({ active: params.bar ? first : null })[0],
      now: 0,
      open: false,
      path: [],
      reopen: 0,
      routes: [],
      selected: params.checked,
      selection: selection.init({ multiple: true, selected: params.checked })[0],
      shown,
      typeahead: typeahead.init({ pause: params.pause })[0],
      waiting: [],
    },
    [],
  ]
}

/**
 * @template C, L
 * @param {MenuState<C, L>} state - The state
 * @returns {readonly ItemId[]} The items checked, as they show
 */
function checkedOf(state) {
  return selection.selected(state.selection)
}

/**
 * @template C, L
 * @param {MenuState<C, L>} state - The state
 * @returns {ItemId | null} The active item of the deepest menu shown
 */
function activeItem(state) {
  return navigation.active(state.navigation)
}

/**
 * @template C, L
 * @param {MenuState<C, L>} state - The state
 * @returns {readonly ItemId[]} The items opening the submenus shown, outermost first
 */
function pathOf(state) {
  return state.path
}

/**
 * @template C, L
 * @param {MenuState<C, L>} state - The state
 * @returns {boolean} Whether a menu that closes is shown: the menu button's, or a submenu of the menubar's
 */
function isOpen(state) {
  return state.open || (state.bar && state.path.length > 0)
}

/**
 * An item's part: a separator, or an item of its kind, saying whether it is checked, disabled, and whether its
 * submenu is shown
 * @template C, L
 * @param {MenuImplementations<C, L>} impl - The implementations
 * @param {MenuState<C, L>} state - The state
 * @param {ItemId} item - The item
 * @param {ItemId | null} active - The active item of its menu (`null` where none is)
 * @param {i32} tabindex - Its tabindex: a menubar's roving one, `-1` in a menu
 * @param {string} space - The namespace of the parts' ids
 * @returns {Part} Its part
 */
function itemOf(impl, state, item, active, tabindex, space) {
  const kind = impl.kind(state.collection, item)
  if (kind === 'separator') {
    return { ...part(`${space}${ITEM}`, 'separator', item), role: 'separator', states: { separator: true } }
  }
  const disabled = impl.disabled(state.collection, item)
  const submenu = impl.submenu(state.collection, item)
  const expanded = state.path.includes(item)
  const toggles = kind === 'checkbox' || kind === 'radio'
  const checked = toggles && selection.isSelected(state.selection, item)
  return {
    ...part(`${space}${ITEM}`, 'item', item),
    aria: {
      checked: toggles ? checked : null,
      disabled: disabled ? true : null,
      expanded: submenu ? expanded : null,
      haspopup: submenu ? 'menu' : null,
    },
    content: [{ collection: `${space}${ITEMS}`, item }],
    role: kind === 'checkbox' ? 'menuitemcheckbox' : kind === 'radio' ? 'menuitemradio' : 'menuitem',
    states: { active: item === active, checked, disabled, expanded, submenu },
    tabindex,
  }
}

/**
 * A group's part, holding its items' parts
 * @template C, L
 * @param {MenuImplementations<C, L>} impl - The implementations
 * @param {MenuState<C, L>} state - The state
 * @param {string} group - The group
 * @param {readonly Part[]} parts - Its items' parts
 * @param {string} space - The namespace of the parts' ids
 * @returns {Readonly<{ part: Part }>} The group's part, as content
 */
function groupOf(impl, state, group, parts, space) {
  return {
    part: {
      ...part(`${space}${GROUP}`, 'group', group),
      aria: { label: impl.groupLabel(state.collection, group) },
      content: parts.map((one) => ({ part: one })),
      role: 'group',
    },
  }
}

/**
 * @template C, L
 * @param {MenuImplementations<C, L>} impl - The implementations
 * @param {MenuState<C, L>} state - The state
 * @param {ItemId} item - An item
 * @returns {string} The group it is drawn in (empty: none, as for a separator, so a group named empty is none)
 */
function drawnGroup(impl, state, item) {
  return impl.kind(state.collection, item) === 'separator' ? '' : (impl.group(state.collection, item) ?? '')
}

/**
 * What a menu's content holds for its item at a rank: the item's part, or for the first of a group's run the group's
 * part holding the run, or for the rest of the run nothing
 * @template C, L
 * @param {MenuImplementations<C, L>} impl - The implementations
 * @param {MenuState<C, L>} state - The state
 * @param {readonly string[]} groups - The group each item is drawn in (empty: none)
 * @param {readonly Part[]} parts - Each item's part
 * @param {i53} at - The rank
 * @param {string} space - The namespace of the parts' ids
 * @returns {readonly Readonly<{ part: Part }>[]} What the content holds for it
 */
function pieceAt(impl, state, groups, parts, at, space) {
  const group = groups[at] ?? ''
  const drawn = parts[at]
  if (group === '') {
    return drawn === undefined ? [] : [{ part: drawn }]
  }
  if (at > 0 && (groups[at - 1] ?? '') === group) {
    return []
  }
  const after = groups.slice(at).findIndex((one) => one !== group)
  return [groupOf(impl, state, group, parts.slice(at, after === -1 ? parts.length : at + after), space)]
}

/**
 * A menu's content: its items, those of one group in a row held by the group's part
 * @template C, L
 * @param {MenuImplementations<C, L>} impl - The implementations
 * @param {MenuState<C, L>} state - The state
 * @param {readonly ItemId[]} items - The menu's items
 * @param {ItemId | null} active - The menu's active item (`null` where none is)
 * @param {boolean} bar - Whether the menu is the menubar
 * @param {ItemId | null} stop - The menubar's item in the tab sequence
 * @param {string} space - The namespace of the parts' ids
 * @returns {readonly Readonly<{ part: Part }>[]} The content
 */
function grouped(impl, state, items, active, bar, stop, space) {
  const groups = items.map((item) => drawnGroup(impl, state, item))
  const parts = items.map((item) => itemOf(impl, state, item, active, bar ? rovingTabindex(stop, item) : -1, space))
  return parts.flatMap((_part, /** @type {i53} */ at) => pieceAt(impl, state, groups, parts, at, space))
}

/**
 * A menu shown, in a popup against the item that opens it
 * @template C, L
 * @param {MenuImplementations<C, L>} impl - The implementations
 * @param {MenuState<C, L>} state - The state
 * @param {ItemId | null} parent - The item opening it (`null`: the menu button's)
 * @param {i53} level - Its depth
 * @param {MenuParams<C>} params - What the menus started from
 * @returns {Readonly<{ part: Part }>} Its part, as content
 */
function menuOf(impl, state, parent, level, params) {
  const deepest = level === depthOf(state)
  const active = deepest ? navigation.active(state.navigation) : null
  const items = itemsOf(impl, impl.level(state.collection, parent))
  const space = params.namespace
  /** @type {Ref} */
  const anchor = { item: parent, part: `${space}${parent === null ? TRIGGER : ITEM}` }
  const below = parent === null || (state.bar && level === 1)
  return {
    part: {
      ...part(`${space}${MENU}`, 'menu', parent),
      aria: { labelledby: anchor },
      content: grouped(impl, state, items, active, false, null, space),
      hidden: parent === null && !state.open,
      popup: below
        ? { anchor, fallbacks: ['block-start'], modal: false, side: 'block-end' }
        : { anchor, fallbacks: ['inline-start'], modal: false, side: 'inline-end' },
      role: 'menu',
      states: { rtl: params.direction === 'rtl', typing: deepest && typing(state) },
    },
  }
}

/**
 * The view: the menu button, or the menubar, and each menu shown, in a popup against the item that opens it (the menu
 * button's below it, and the menubar's submenus below their item, above where they don't fit; a submenu of a menu at
 * the end of its item along the line, at the start where it doesn't fit). The menu button's menu is drawn while
 * closed too, hidden, for the button to control.
 * @template C, L
 * @param {MenuImplementations<C, L>} impl - The implementations
 * @param {MenuState<C, L>} state - The state
 * @param {MenuParams<C>} params - What they started from: the name and the writing direction
 * @returns {View} The view
 */
function viewOf(impl, state, params) {
  const space = params.namespace
  const depth = depthOf(state)
  const active = navigation.active(state.navigation)
  const top = itemsOf(impl, impl.level(state.collection, null))
  const stop = rovingStop(
    top.filter((item) => impl.kind(state.collection, item) !== 'separator'),
    depth === 0 ? active : (state.path[0] ?? null),
    null,
  )
  /** @type {Part} */
  const head = state.bar
    ? {
        ...part(`${space}${BAR}`, 'menubar', null),
        aria: { label: params.label },
        content: grouped(impl, state, top, depth === 0 ? active : null, true, stop, space),
        role: 'menubar',
        states: { rtl: params.direction === 'rtl', typing: depth === 0 && typing(state) },
      }
    : {
        ...part(`${space}${TRIGGER}`, 'trigger', null),
        aria: {
          controls: { item: null, part: `${space}${MENU}` },
          expanded: state.open,
          haspopup: 'menu',
          label: params.label,
        },
        content: [{ slot: 'default' }],
        role: 'button',
        states: { open: state.open },
      }
  const submenus = (state.bar || state.open ? state.path : []).map((parent, /** @type {i53} */ at) =>
    menuOf(impl, state, parent, at + 1, params),
  )
  const own = state.bar ? [] : [menuOf(impl, state, null, 0, params)]
  const menus = [...own, ...submenus]
  /** @type {Part} */
  const root = {
    ...part(`${space}${ROOT}`, 'menus', null),
    content: [{ part: head }, ...menus],
    states: { open: isOpen(state) },
  }
  const shownActive = depth === -1 ? null : active
  /** @type {Ref | null} */
  const reveal = shownActive === null || depth === 0 ? null : { item: shownActive, part: `${space}${ITEM}` }
  const focus = rovingFocus(shownActive, ITEM, state.focus)
  return { focus: focus === null ? null : { item: focus.item, part: `${space}${focus.part}` }, reveal, root }
}

/**
 * Menus wired with implementations
 * @template C, L
 * @typedef {Readonly<{
 *   init: (params: MenuParams<C>) => Result<MenuState<C, L>, MenuEffect>,
 *   step: (state: MenuState<C, L>, input: MenuInput<C>) => Result<MenuState<C, L>, MenuEffect>,
 *   view: (state: MenuState<C, L>, params: MenuParams<C>) => View,
 *   active: (state: MenuState<C, L>) => ItemId | null,
 *   checked: (state: MenuState<C, L>) => readonly ItemId[],
 *   path: (state: MenuState<C, L>) => readonly ItemId[],
 *   isOpen: (state: MenuState<C, L>) => boolean,
 *   typing: (state: MenuState<C, L>) => boolean,
 * }>} Menu
 */

/**
 * The menus, wired with their implementations
 * @template C, L
 * @param {MenuImplementations<C, L>} implementations - How the collection gives each menu and its items, and how
 *   Neighbor and Find questions are answered in place (`null`: they leave the widget)
 * @returns {Menu<C, L>} The widget
 */
function menu(implementations) {
  return {
    active: activeItem,
    checked: checkedOf,
    init: (params) => init(implementations, params),
    isOpen,
    path: pathOf,
    step: (state, input) => step(implementations, state, input),
    typing: (state) => typing(state),
    view: (state, params) => viewOf(implementations, state, params),
  }
}

export { ITEMS as menuCollection, menu, init as menuInit, isOpen as menuOpen, step as menuStep, viewOf as menuView }
