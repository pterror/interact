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
 *
 * The app uses the table as it is, rebinds it through `rebinding` (by each binding's id), or replaces it.
 */

import { bind } from './listbox-bindings.js'

/** @import { ToolbarCommand } from './toolbar.js' */
/** @import { ListboxBinding } from './listbox-bindings.js' */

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
  ],
  scope: 'toolbar',
}

/** The key syntax the table is written in */
const toolbarSyntax = { aliases: false, printable: false, symbols: false }

export { toolbarBindings, toolbarSyntax }
