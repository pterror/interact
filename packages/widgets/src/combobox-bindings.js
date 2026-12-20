/**
 * The combobox's default bindings, as data: the keyboard tables of the WAI-ARIA APG combobox
 * (https://www.w3.org/WAI/ARIA/apg/patterns/combobox/#keyboardinteraction), for the field and for its listbox popup,
 * every row, and the pointer. Its scope is the combobox's part name, the conditions its `open` and `in-list` states. Each
 * runs while text is typed, since the field is where they are pressed. Where the APG leaves a choice open:
 *
 * - Down and Up on the last or first option do nothing.
 * - Home and End in the listbox give visual focus back to the field and move the caret there (an editable combobox),
 *   as Left and Right do; typing, Backspace and Delete are edits, which give it back too.
 * - Escape with the listbox closed clears the field.
 * - A press on an option accepts it as it comes up (`Click:up`).
 *
 * The app uses the table as it is, rebinds it through `rebinding` (by each binding's id), or replaces it.
 */

import { bind } from './listbox-bindings.js'

/** @import { ComboboxCommand } from './combobox.js' */
/** @import { ListboxBinding } from './listbox-bindings.js' */

/**
 * @param {string} id - The binding's id
 * @param {ComboboxCommand} command - Its command
 * @param {readonly string[]} keys - Its keys
 * @param {readonly string[]} when - The conditions that must hold
 * @returns {ListboxBinding<ComboboxCommand>} The binding, which runs where text is typed
 */
function typing(id, command, keys, when) {
  return { ...bind(command, keys, [], when), id, typing: true }
}

/**
 * The combobox's bindings, in its scope
 * @type {Readonly<{ scope: string, bindings: readonly ListboxBinding<ComboboxCommand>[] }>}
 */
const comboboxBindings = {
  bindings: [
    typing('show', 'show', ['alt+arrowdown'], []),
    typing('hide', 'hide', ['alt+arrowup'], ['open']),
    typing('next', 'next', ['arrowdown'], []),
    typing('previous', 'previous', ['arrowup'], []),
    typing('accept', 'accept', ['enter'], ['open']),
    typing('escape', 'escape', ['escape'], []),
    typing('toField', 'toField', ['arrowleft', 'arrowright', 'home', 'end'], ['in-list']),
    { ...bind('press', [], ['Click:up'], []), id: 'press' },
  ],
  scope: 'combobox',
}

/** The key syntax the table is written in */
const comboboxSyntax = { aliases: false, printable: false, symbols: false }

export { comboboxBindings, comboboxSyntax }
