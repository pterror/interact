/**
 * The default bindings of a menu shown (the menu button's, or any submenu), as data: the menu rows of the WAI-ARIA
 * APG's menu and menubar keyboard table (https://www.w3.org/WAI/ARIA/apg/patterns/menubar/#keyboardinteraction), and
 * the pointer, in the scope of a menu's part, the conditions its `rtl` and `typing` states. Typeahead's bindings come
 * first, so Space types a space while text is being typed. Where the APG leaves a choice open:
 *
 * - Space on a checkbox or radio item toggles it and leaves the menu shown; on any other item it is Enter.
 * - Home and End go to the first and last item, and the arrows wrap.
 * - Right to left, the arrows that open and close a submenu swap.
 * - A press acts on release (`Click:up`). Tab isn't bound: focus leaving the menus closes them.
 *
 * The app uses the table as it is, rebinds it through `rebinding` (by each binding's id), or replaces it.
 */

import { bind } from './listbox-bindings.js'
import { listboxTypeaheadBindings } from './listbox-typeahead-bindings.js'

/** @import { MenuCommand, MenuShownCommand } from './menu.js' */
/** @import { ListboxBinding } from './listbox-bindings.js' */

/** @typedef {Readonly<{ scope: string, bindings: readonly ListboxBinding<MenuCommand>[] }>} MenuTable */

/**
 * @param {string} id - The binding's id
 * @param {MenuShownCommand} command - Its command
 * @param {readonly string[]} keys - Its keys
 * @param {readonly string[]} when - The conditions that must hold
 * @param {readonly string[]} unless - The conditions that must not
 * @returns {ListboxBinding<MenuShownCommand>} The binding
 */
function bindIn(id, command, keys, when, unless) {
  return { ...bind(command, keys, [], []), id, unless, when }
}

/**
 * A menu's bindings, in the scope of its part: only the moves of a menu shown, which a widget holding menus renames
 * its own (held-menu-bindings.js)
 * @type {Readonly<{ scope: string, bindings: readonly ListboxBinding<MenuShownCommand>[] }>}
 */
const menuBindings = {
  bindings: [
    ...listboxTypeaheadBindings,
    bind('next', ['arrowdown'], [], []),
    bind('previous', ['arrowup'], [], []),
    bind('first', ['home'], [], []),
    bind('last', ['end'], [], []),
    bindIn('into', 'into', ['arrowright'], [], ['rtl']),
    bindIn('out', 'out', ['arrowleft'], [], ['rtl']),
    bindIn('intoLeft', 'into', ['arrowleft'], ['rtl'], []),
    bindIn('outRight', 'out', ['arrowright'], ['rtl'], []),
    bind('activate', ['enter'], [], []),
    bind('toggle', ['space'], [], []),
    bind('close', ['escape'], [], []),
    bind('pick', [], ['Click:up'], []),
  ],
  scope: 'menu',
}

/** The key syntax the menus' tables are written in: `printable` for typeahead */
const menuSyntax = { aliases: false, printable: true, symbols: false }

export { menuBindings, menuSyntax }
