/**
 * The tabs' default bindings, as data: the keyboard table of the WAI-ARIA APG tabs pattern
 * (https://www.w3.org/WAI/ARIA/apg/patterns/tabs/#keyboardinteraction), every row, and the pointer. Its scope is the
 * tablist's part name, the conditions its states: a tablist across the page moves with Left and Right (turned round
 * where it is written right to left, its `rtl` state), one down it with Up and Down (`vertical`); Delete removes a
 * tab only where the app lets it (`removable`). Where the APG leaves a choice open:
 *
 * - Enter and Space select the tab active, which, with automatic activation, is already selected.
 * - A press selects on release (`Click:up`).
 *
 * The app uses the table as it is, rebinds it through `rebinding` (by each binding's id), or replaces it.
 */

import { bind } from './listbox-bindings.js'

/** @import { TabsCommand } from './tabs.js' */
/** @import { ListboxBinding } from './listbox-bindings.js' */

/**
 * @param {string} id - The binding's id
 * @param {TabsCommand} command - Its command
 * @param {readonly string[]} keys - Its keys
 * @param {readonly string[]} when - The states it applies in
 * @param {readonly string[]} unless - The states it doesn't
 * @returns {ListboxBinding<TabsCommand>} The binding
 */
function bindIn(id, command, keys, when, unless) {
  return { ...bind(command, keys, [], []), id, unless, when }
}

/**
 * The tabs' bindings, in the tablist's scope
 * @type {Readonly<{ scope: string, bindings: readonly ListboxBinding<TabsCommand>[] }>}
 */
const tabsBindings = {
  bindings: [
    bindIn('next', 'next', ['arrowright'], [], ['vertical', 'rtl']),
    bindIn('previous', 'previous', ['arrowleft'], [], ['vertical', 'rtl']),
    bindIn('nextLeft', 'next', ['arrowleft'], ['rtl'], []),
    bindIn('previousRight', 'previous', ['arrowright'], ['rtl'], []),
    bindIn('down', 'next', ['arrowdown'], ['vertical'], []),
    bindIn('up', 'previous', ['arrowup'], ['vertical'], []),
    bind('first', ['home'], [], []),
    bind('last', ['end'], [], []),
    bind('activate', ['enter', 'space'], [], []),
    bindIn('remove', 'remove', ['delete'], ['removable'], []),
    bind('pick', [], ['Click:up'], []),
  ],
  scope: 'tablist',
}

/** The key syntax the table is written in */
const tabsSyntax = { aliases: false, printable: false, symbols: false }

export { tabsBindings, tabsSyntax }
