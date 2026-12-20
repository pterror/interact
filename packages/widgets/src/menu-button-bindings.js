/**
 * The menu button's default bindings, as data: the WAI-ARIA APG's menu button keyboard table
 * (https://www.w3.org/WAI/ARIA/apg/patterns/menu-button/#keyboardinteraction), every row, in the button's scope (Enter,
 * Space and Down open its menu on the first item, and Up on the last), a press on the button opening or closing it
 * (on release), and the menu's own (menu-bindings.js) in each menu's scope.
 *
 * The app uses the tables as they are, rebinds them through `rebinding` (by each binding's id), or replaces them.
 */

import { bind } from './listbox-bindings.js'
import { menuBindings, menuSyntax } from './menu-bindings.js'

/** @import { MenuTable } from './menu-bindings.js' */

/**
 * The button's bindings, in its scope
 * @type {MenuTable}
 */
const menuButtonBindings = {
  bindings: [
    bind('openFirst', ['enter', 'space', 'arrowdown'], [], []),
    bind('openLast', ['arrowup'], [], []),
    bind('press', [], ['Click:up'], []),
  ],
  scope: 'trigger',
}

/**
 * Both tables: what the ready menu button is bound by
 * @type {readonly MenuTable[]}
 */
const menuButtonTables = [menuButtonBindings, menuBindings]

/** The key syntax the tables are written in */
const menuButtonSyntax = menuSyntax

export { menuButtonBindings, menuButtonSyntax, menuButtonTables }
