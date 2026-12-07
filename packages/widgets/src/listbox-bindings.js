/**
 * The listbox's default bindings, as data: the keyboard table of the WAI-ARIA APG listbox pattern
 * (https://www.w3.org/WAI/ARIA/apg/patterns/listbox/#keyboardinteraction, the recommended model, where moving the
 * active option doesn't select), and the pointer. Its scope is the listbox's part name. Where the APG leaves a choice
 * open:
 *
 * - Escape calls off the moves under way.
 * - A press activates on release (`Click:up`). Ctrl (Meta on a Mac) with a press toggles too.
 *
 * Each feature composed into a listbox brings its own bindings (`listbox-<feature>-bindings.js`), and a composed
 * listbox's table lists them with these (full-listbox-bindings.js). The app uses a table as it is, rebinds it through
 * `rebinding` (by each binding's id), or replaces it.
 */

/** @import { ListboxCommand } from './listbox.js' */

/**
 * A binding, in the shape of bindings' `Binding`, to a command `K`
 * @template K
 * @typedef {Readonly<{
 *   id: string,
 *   command: K,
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
 * @template K
 * @param {K & string} command - The command, which is also the binding's id
 * @param {readonly string[]} keys - Its keys
 * @param {readonly string[]} mouse - Its pointer buttons
 * @param {readonly string[]} when - The listbox's states under which alone it applies
 * @returns {ListboxBinding<K>} The binding
 */
function bind(command, keys, mouse, when) {
  return { anyModifiers: false, command, id: command, keys, mouse, pad: [], typing: false, unless: [], when }
}

/**
 * The listbox's bindings, in its scope
 * @type {Readonly<{ scope: string, bindings: readonly ListboxBinding<ListboxCommand>[] }>}
 */
const listboxBindings = {
  bindings: [
    bind('next', ['arrowdown'], [], []),
    bind('previous', ['arrowup'], [], []),
    bind('first', ['home'], [], []),
    bind('last', ['end'], [], []),
    bind('toggle', ['space'], [], []),
    bind('selectAll', ['$mod+a'], [], []),
    bind('cancel', ['escape'], [], []),
    bind('pick', [], ['Click:up', '$mod+Click:up'], []),
  ],
  scope: 'listbox',
}

/** The key syntax the table is written in */
const listboxSyntax = { aliases: false, printable: false, symbols: false }

export { bind, listboxBindings, listboxSyntax }
