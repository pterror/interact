/**
 * The select's default bindings, as data: the keyboard table of the WAI-ARIA APG select-only combobox
 * (https://www.w3.org/WAI/ARIA/apg/patterns/combobox/examples/combobox-select-only/#kbd_label), and the pointer. Its
 * scope is the select's part name, the conditions its `open` state. Where the APG leaves a choice open:
 *
 * - There is no typeahead, and no Alt with the arrows, and Tab closes without choosing (focus leaving the trigger).
 * - A press acts on release (`Click:up`): on an option it chooses it, on the trigger it opens or closes the listbox.
 *
 * The app uses the table as it is, rebinds it through `rebinding` (by each binding's id), or replaces it.
 */

import { bind } from './listbox-bindings.js'

/** @import { SelectCommand } from './select.js' */
/** @import { ListboxBinding } from './listbox-bindings.js' */

/**
 * @param {string} id - The binding's id
 * @param {SelectCommand} command - Its command
 * @param {readonly string[]} keys - Its keys
 * @param {boolean} open - Whether it applies while the listbox is open (or while it is closed)
 * @returns {ListboxBinding<SelectCommand>} The binding
 */
function bindWhile(id, command, keys, open) {
  const binding = { ...bind(command, keys, [], []), id }
  return open ? { ...binding, when: ['open'] } : { ...binding, unless: ['open'] }
}

/**
 * The select's bindings, in its scope
 * @type {Readonly<{ scope: string, bindings: readonly ListboxBinding<SelectCommand>[] }>}
 */
const selectBindings = {
  bindings: [
    bindWhile('open', 'open', ['arrowdown', 'arrowup', 'enter', 'space'], false),
    bindWhile('openFirst', 'openFirst', ['home'], false),
    bindWhile('openLast', 'openLast', ['end'], false),
    bindWhile('next', 'next', ['arrowdown'], true),
    bindWhile('previous', 'previous', ['arrowup'], true),
    bindWhile('first', 'first', ['home'], true),
    bindWhile('last', 'last', ['end'], true),
    bindWhile('choose', 'choose', ['enter', 'space'], true),
    bindWhile('close', 'close', ['escape'], true),
    bind('press', [], ['Click:up'], []),
  ],
  scope: 'select',
}

/** The key syntax the table is written in */
const selectSyntax = { aliases: false, printable: false, symbols: false }

export { selectBindings, selectSyntax }
