/**
 * The listbox's default bindings, as data: the keyboard table of the WAI-ARIA APG listbox pattern for a listbox with
 * any number of options selected (https://www.w3.org/WAI/ARIA/apg/patterns/listbox/#keyboardinteraction, the
 * recommended model, where moving the active option doesn't select), and the pointer. Its scope is the listbox's part
 * name, and `typing` is the listbox's state while text is typed for typeahead, under which Space is typed rather than
 * toggling. Where the APG leaves a choice open:
 *
 * - Page Up and Page Down move by the options in view (the APG makes them optional).
 * - Shift with an arrow, Home or End selects from the anchor (the option last toggled) to the option it moves to, as
 *   desktop lists do, rather than toggling the option moved to.
 * - Alt with an arrow moves the active option one place, and Alt with Home or End to an edge: the APG names no keys
 *   for reordering.
 * - Escape calls off a drag and the text typed.
 * - A press activates on release (`Click:up`), so a press that becomes a drag selects nothing: the drag suppresses the
 *   activation its release makes. Ctrl (Meta on a Mac) with a press toggles too, and Shift with a press selects from
 *   the anchor.
 *
 * The app uses the table as it is, rebinds it through `rebinding` (by each binding's id), or replaces it.
 */

/** @import { ListboxCommand } from './listbox.js' */

/**
 * A binding, in the shape of bindings' `Binding`
 * @typedef {Readonly<{
 *   id: string,
 *   command: ListboxCommand,
 *   keys: readonly string[],
 *   mouse: readonly string[],
 *   pad: readonly string[],
 *   when: readonly string[],
 *   unless: readonly string[],
 *   typing: boolean,
 *   anyModifiers: boolean,
 * }>} ListboxBinding
 */

/**
 * @param {ListboxCommand} command - The command, which is also the binding's id
 * @param {readonly string[]} keys - Its keys
 * @param {readonly string[]} mouse - Its pointer buttons
 * @param {readonly string[]} unless - The listbox's states under which it doesn't apply
 * @returns {ListboxBinding} The binding
 */
function bind(command, keys, mouse, unless) {
  return { anyModifiers: false, command, id: command, keys, mouse, pad: [], typing: false, unless, when: [] }
}

/**
 * The listbox's bindings, in its scope. Earlier bindings come first, so `type` takes only what nothing else does
 * @type {Readonly<{ scope: string, bindings: readonly ListboxBinding[] }>}
 */
const listboxBindings = {
  bindings: [
    bind('next', ['arrowdown'], [], []),
    bind('previous', ['arrowup'], [], []),
    bind('first', ['home'], [], []),
    bind('last', ['end'], [], []),
    bind('pageNext', ['pagedown'], [], []),
    bind('pagePrevious', ['pageup'], [], []),
    bind('toggle', ['space'], [], ['typing']),
    bind('extendToActive', ['shift+space'], [], ['typing']),
    bind('extendNext', ['shift+arrowdown'], [], []),
    bind('extendPrevious', ['shift+arrowup'], [], []),
    bind('extendFirst', ['$mod+shift+home'], [], []),
    bind('extendLast', ['$mod+shift+end'], [], []),
    bind('selectAll', ['$mod+a'], [], []),
    bind('moveNext', ['alt+arrowdown'], [], []),
    bind('movePrevious', ['alt+arrowup'], [], []),
    bind('moveFirst', ['alt+home'], [], []),
    bind('moveLast', ['alt+end'], [], []),
    bind('cancel', ['escape'], [], []),
    bind('pick', [], ['Click:up', '$mod+Click:up'], []),
    bind('extendPick', [], ['shift+Click:up'], []),
    bind('type', ['printable'], [], []),
  ],
  scope: 'listbox',
}

/** The key syntax the table is written in: `printable` for typeahead */
const listboxSyntax = { aliases: false, printable: true, symbols: false }

export { listboxBindings, listboxSyntax }
