/**
 * The toolbar's default bindings, as data: the keyboard table of the WAI-ARIA APG toolbar
 * (https://www.w3.org/WAI/ARIA/apg/patterns/toolbar/#keyboardinteraction), every row, and the pointer. Its scope is
 * the toolbar's part name, the conditions its states: a toolbar across the page moves with Left and Right (turned
 * round where it is written right to left, its `rtl` state), one down it with Up and Down (`vertical`). Tab and
 * Shift+Tab aren't bound: the toolbar is one stop in the tab order (the roving tabindex). Where the APG leaves a
 * choice open:
 *
 * - The arrows wrap at the ends (the ready Neighbor's).
 * - A button presses as its own button would: Enter as it goes down, Space as it comes up (its going down arms the
 *   press, and is kept from the platform), and the pointer on release (`Click:up`).
 * - On a menu button of a toolbar across the page (its `onMenu` state), Down and Up open its menu on its first or last
 *   item, as the APG's menu button has them; down the page they move, and Enter and Space open it.
 *
 * A menu a menu button shows is bound by the menu's own table (menu-bindings.js), its commands renamed the toolbar's
 * (`menuNext` for `next`, and so on), in the menu's scope.
 *
 * The app uses the tables as they are, rebinds them through `rebinding` (by each binding's id), or replaces them.
 */

import { bind } from './listbox-bindings.js'
import { menuBindings } from './menu-bindings.js'

/** @import { ToolbarCommand } from './toolbar.js' */
/** @import { ListboxBinding } from './listbox-bindings.js' */
/** @import { MenuCommand } from './menu.js' */

/**
 * @param {string} id - The binding's id
 * @param {ToolbarCommand} command - Its command
 * @param {readonly string[]} keys - Its keys
 * @param {readonly string[]} when - The states it applies in
 * @param {readonly string[]} unless - The states it doesn't
 * @returns {ListboxBinding<ToolbarCommand>} The binding
 */
function bindIn(id, command, keys, when, unless) {
  return { ...bind(command, keys, [], []), id, unless, when }
}

/**
 * The toolbar's bindings, in its scope
 * @type {Readonly<{ scope: string, bindings: readonly ListboxBinding<ToolbarCommand>[] }>}
 */
const toolbarBindings = {
  bindings: [
    bindIn('next', 'next', ['arrowright'], [], ['vertical', 'rtl']),
    bindIn('previous', 'previous', ['arrowleft'], [], ['vertical', 'rtl']),
    bindIn('nextLeft', 'next', ['arrowleft'], ['rtl'], []),
    bindIn('previousRight', 'previous', ['arrowright'], ['rtl'], []),
    bindIn('down', 'next', ['arrowdown'], ['vertical'], []),
    bindIn('up', 'previous', ['arrowup'], ['vertical'], []),
    bind('first', ['home'], [], []),
    bind('last', ['end'], [], []),
    bind('press', ['enter', 'space:up'], [], []),
    bind('arm', ['space'], [], []),
    bind('pick', [], ['Click:up'], []),
    bindIn('openFirst', 'openFirst', ['arrowdown'], ['onMenu'], ['vertical']),
    bindIn('openLast', 'openLast', ['arrowup'], ['onMenu'], ['vertical']),
  ],
  scope: 'toolbar',
}

/**
 * The toolbar's command each of the menu's names
 * @type {Readonly<Record<MenuCommand, ToolbarCommand>>}
 */
const MENU_COMMANDS = {
  activate: 'menuActivate',
  arm: 'arm',
  close: 'menuClose',
  first: 'menuFirst',
  into: 'menuInto',
  last: 'menuLast',
  next: 'menuNext',
  openFirst: 'openFirst',
  openLast: 'openLast',
  out: 'menuOut',
  pick: 'menuPick',
  press: 'press',
  previous: 'menuPrevious',
  toggle: 'menuToggle',
  type: 'menuType',
}

/**
 * The menu's bindings, in the menu's scope, their commands the toolbar's
 * @type {Readonly<{ bindings: readonly ListboxBinding<ToolbarCommand>[], scope: string }>}
 */
const toolbarMenuBindings = {
  bindings: menuBindings.bindings.map((binding) => ({ ...binding, command: MENU_COMMANDS[binding.command] })),
  scope: menuBindings.scope,
}

/**
 * Both tables: what the ready toolbar is bound by
 * @type {readonly Readonly<{ bindings: readonly ListboxBinding<ToolbarCommand>[], scope: string }>[]}
 */
const toolbarTables = [toolbarBindings, toolbarMenuBindings]

/** The key syntax the tables are written in: printable keys for the menus' typeahead */
const toolbarSyntax = { aliases: false, printable: true, symbols: false }

export { toolbarBindings, toolbarMenuBindings, toolbarSyntax, toolbarTables }
