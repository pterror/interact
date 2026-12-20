/**
 * The rich text field's default bindings, as data. WAI-ARIA's textbox leaves its keys to the platform's editing, which
 * keeps every key not here: moving the caret, selecting, typing and deleting. Its scope is the field's root part name,
 * the conditions its `multiline` and `suggesting` states; each runs while text is typed, since the field is where they
 * are pressed. Where the platform and editors leave a choice open:
 *
 * - Enter commits a single-line field's text, as it submits HTML's; a multiline field's Enter is a new line.
 * - Undo is Ctrl+Z (Cmd+Z on a Mac), redo Ctrl+Shift+Z or Ctrl+Y (Cmd+Shift+Z or Cmd+Y), as the platform's are.
 * - Ctrl+Space asks for suggestions, as CodeMirror's and VS Code's do.
 * - While suggestions are shown, Down and Up move the active one and stop at the ends, Enter takes it, and Escape
 *   hides them, as CodeMirror's completions do; a press on one takes it as it comes up (`Click:up`).
 *
 * The app uses the table as it is, rebinds it through `rebinding` (by each binding's id), or replaces it.
 */

import { bind } from './listbox-bindings.js'

/** @import { RichTextFieldCommand } from './rich-text-field.js' */
/** @import { ListboxBinding } from './listbox-bindings.js' */

/**
 * @param {RichTextFieldCommand} command - The command, which is also the binding's id
 * @param {readonly string[]} keys - Its keys
 * @param {readonly string[]} when - The conditions that must hold
 * @param {readonly string[]} unless - The conditions that mustn't
 * @returns {ListboxBinding<RichTextFieldCommand>} The binding, which runs where text is typed
 */
function typing(command, keys, when, unless) {
  return { ...bind(command, keys, [], when), typing: true, unless }
}

/**
 * The rich text field's bindings, in its scope
 * @type {Readonly<{ scope: string, bindings: readonly ListboxBinding<RichTextFieldCommand>[] }>}
 */
const richTextFieldBindings = {
  bindings: [
    typing('commit', ['enter'], [], ['multiline', 'suggesting']),
    typing('undo', ['$mod+z'], [], []),
    typing('redo', ['$mod+shift+z', '$mod+y'], [], []),
    typing('suggest', ['ctrl+space'], [], []),
    typing('next', ['arrowdown'], ['suggesting'], []),
    typing('previous', ['arrowup'], ['suggesting'], []),
    typing('accept', ['enter'], ['suggesting'], []),
    typing('close', ['escape'], ['suggesting'], []),
    bind('press', [], ['Click:up'], []),
  ],
  scope: 'richTextField',
}

/** The key syntax the table is written in */
const richTextFieldSyntax = { aliases: false, printable: false, symbols: false }

export { richTextFieldBindings, richTextFieldSyntax }
