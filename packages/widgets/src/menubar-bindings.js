/**
 * The menubar's default bindings, as data: the menubar rows of the WAI-ARIA APG's menubar keyboard table
 * (https://www.w3.org/WAI/ARIA/apg/patterns/menubar/#keyboardinteraction), every row, in the menubar's scope, the
 * conditions its `rtl` and `typing` states; and the menu's own (menu-bindings.js) in each submenu's scope. Typeahead's
 * bindings come first. The arrows along the menubar wrap and swap right to left; Down and Up open an item's submenu on
 * its first or last item; Enter and Space open it on its first, or activate an item without one.
 *
 * The app uses the tables as they are, rebinds them through `rebinding` (by each binding's id), or replaces them.
 */

import { bind } from './listbox-bindings.js'
import { listboxTypeaheadBindings } from './listbox-typeahead-bindings.js'
import { menuBindings, menuSyntax } from './menu-bindings.js'

/** @import { MenuCommand } from './menu.js' */
/** @import { MenuTable } from './menu-bindings.js' */
/** @import { ListboxBinding } from './listbox-bindings.js' */

/**
 * @param {string} id - The binding's id
 * @param {MenuCommand} command - Its command
 * @param {readonly string[]} keys - Its keys
 * @param {readonly string[]} when - The conditions that must hold
 * @param {readonly string[]} unless - The conditions that must not
 * @returns {ListboxBinding<MenuCommand>} The binding
 */
function bindIn(id, command, keys, when, unless) {
  return { ...bind(command, keys, [], []), id, unless, when }
}

/**
 * The menubar's bindings, in its scope
 * @type {MenuTable}
 */
const menubarBindings = {
  bindings: [
    ...listboxTypeaheadBindings,
    bindIn('next', 'next', ['arrowright'], [], ['rtl']),
    bindIn('previous', 'previous', ['arrowleft'], [], ['rtl']),
    bindIn('nextLeft', 'next', ['arrowleft'], ['rtl'], []),
    bindIn('previousRight', 'previous', ['arrowright'], ['rtl'], []),
    bind('first', ['home'], [], []),
    bind('last', ['end'], [], []),
    bind('openFirst', ['arrowdown'], [], []),
    bind('openLast', ['arrowup'], [], []),
    bind('activate', ['enter', 'space'], [], []),
    bind('pick', [], ['Click:up'], []),
  ],
  scope: 'menubar',
}

/**
 * Both tables: what the ready menubar is bound by
 * @type {readonly MenuTable[]}
 */
const menubarTables = [menubarBindings, menuBindings]

/** The key syntax the tables are written in */
const menubarSyntax = menuSyntax

export { menubarBindings, menubarSyntax, menubarTables }
