/**
 * The text field's default bindings, as data: Enter commits a single-line field's text, as it submits HTML's (a
 * multiline field's Enter is a new line, the platform's). Every other key is the platform's editing. Its scope is the
 * field's part name, the condition its `multiline` state.
 *
 * The app uses the table as it is, rebinds it through `rebinding` (by each binding's id), or replaces it.
 */

import { bind } from './listbox-bindings.js'

/** @import { TextFieldCommand } from './text-field.js' */
/** @import { ListboxBinding } from './listbox-bindings.js' */

/**
 * The text field's bindings, in its scope
 * @type {Readonly<{ scope: string, bindings: readonly ListboxBinding<TextFieldCommand>[] }>}
 */
const textFieldBindings = {
  bindings: [{ ...bind('commit', ['enter'], [], []), typing: true, unless: ['multiline'] }],
  scope: 'field',
}

/** The key syntax the table is written in */
const textFieldSyntax = { aliases: false, printable: false, symbols: false }

export { textFieldBindings, textFieldSyntax }
