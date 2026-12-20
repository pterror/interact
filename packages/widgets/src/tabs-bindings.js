/**
 * The tabs' default bindings, as data: the keyboard table of the WAI-ARIA APG tabs pattern
 * (https://www.w3.org/WAI/ARIA/apg/patterns/tabs/#keyboardinteraction), with automatic activation, and the pointer.
 * Its scope is the tablist's part name, the conditions its `vertical` state: a tablist across the page moves with
 * Left and Right, one down it with Up and Down. Where the APG leaves a choice open:
 *
 * - Left goes back and Right on, whatever the writing direction.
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
 * @param {boolean} vertical - Whether it applies to a tablist down the page (or to one across it)
 * @returns {ListboxBinding<TabsCommand>} The binding
 */
function oriented(id, command, keys, vertical) {
  const binding = { ...bind(command, keys, [], []), id }
  return vertical ? { ...binding, when: ['vertical'] } : { ...binding, unless: ['vertical'] }
}

/**
 * The tabs' bindings, in the tablist's scope
 * @type {Readonly<{ scope: string, bindings: readonly ListboxBinding<TabsCommand>[] }>}
 */
const tabsBindings = {
  bindings: [
    oriented('next', 'next', ['arrowright'], false),
    oriented('previous', 'previous', ['arrowleft'], false),
    oriented('down', 'next', ['arrowdown'], true),
    oriented('up', 'previous', ['arrowup'], true),
    bind('first', ['home'], [], []),
    bind('last', ['end'], [], []),
    bind('pick', [], ['Click:up'], []),
  ],
  scope: 'tablist',
}

/** The key syntax the table is written in */
const tabsSyntax = { aliases: false, printable: false, symbols: false }

export { tabsBindings, tabsSyntax }
