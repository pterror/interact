/**
 * The spinbutton's default bindings, as data: the keyboard table of the WAI-ARIA APG spinbutton
 * (https://www.w3.org/WAI/ARIA/apg/patterns/spinbutton/#keyboardinteraction), every row: Up and Down step, Page Up and
 * Page Down page, Home and End go to the minimum and the maximum where the scale has them (otherwise they are the
 * field's own, moving the caret), and every other key is the platform's text editing. Enter commits typed text. Each
 * runs while text is typed, since the field is where they are pressed. Its scope is the field's part name, the
 * conditions its `minimum` and `maximum` states.
 *
 * The app uses the table as it is, rebinds it through `rebinding` (by each binding's id), or replaces it.
 */

import { bind } from './listbox-bindings.js'

/** @import { SpinbuttonCommand } from './spinbutton.js' */
/** @import { ListboxBinding } from './listbox-bindings.js' */

/**
 * @param {SpinbuttonCommand} command - The binding's command, and its id
 * @param {readonly string[]} keys - Its keys
 * @param {readonly string[]} when - The conditions that must hold
 * @returns {ListboxBinding<SpinbuttonCommand>} The binding, which runs where text is typed
 */
function typing(command, keys, when) {
  return { ...bind(command, keys, [], when), typing: true }
}

/**
 * The spinbutton's bindings, in its scope
 * @type {Readonly<{ scope: string, bindings: readonly ListboxBinding<SpinbuttonCommand>[] }>}
 */
const spinbuttonBindings = {
  bindings: [
    typing('increase', ['arrowup'], []),
    typing('decrease', ['arrowdown'], []),
    typing('increasePage', ['pageup'], []),
    typing('decreasePage', ['pagedown'], []),
    typing('toMinimum', ['home'], ['minimum']),
    typing('toMaximum', ['end'], ['maximum']),
    typing('commit', ['enter'], []),
  ],
  scope: 'field',
}

/** The key syntax the table is written in */
const spinbuttonSyntax = { aliases: false, printable: false, symbols: false }

export { spinbuttonBindings, spinbuttonSyntax }
