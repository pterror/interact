/**
 * The tree's default bindings, as data: the keyboard table of the WAI-ARIA APG tree view pattern
 * (https://www.w3.org/WAI/ARIA/apg/patterns/treeview/#keyboardinteraction, the recommended selection model, where
 * moving the active node doesn't select), and the pointer. Its scopes are the tree's part names: the tree, and a
 * branch's toggle, and a treegrid's actions cell. Where the APG leaves a choice open:
 *
 * - Space selects or unselects the active node in a tree selecting one at most, too.
 * - Page Up and Page Down move by the nodes in view, as the full listbox's do.
 * - Ctrl with Home and End go to the first and last nodes, as the treegrid's do
 *   (https://www.w3.org/WAI/ARIA/apg/patterns/treegrid/#keyboardinteraction), where Home and End alone keep to the
 *   row while focus is on a cell.
 * - Escape calls off the moves under way.
 * - A press activates on release (`Click:up`): on a node it makes it active and selects or unselects it, Ctrl (Meta
 *   on a Mac) with it too, and Shift with it selects from the anchor; on a branch's toggle it opens or closes the
 *   branch. A press on an actions cell makes the node active there and opens its menu as it goes down (`Click`), as
 *   the layout grid's does: the release that ends it over a menu item activates the item, and anywhere else leaves
 *   the menu open.
 *
 * The multiple-selection keys apply only while the tree is `multiselectable`. Typeahead's come first, so that Space
 * types while text is typed, and `*` is written in the symbols syntax so the key that types it, with Shift or on the
 * keypad, opens the siblings rather than typing.
 *
 * A menu an actions cell shows is bound by the menu's own table, its commands renamed the tree's
 * (held-menu-bindings.js). The app uses the tables as they are, rebinds them through `rebinding` (by each binding's
 * id), or replaces them.
 */

import { heldMenuBindings } from './held-menu-bindings.js'
import { bind } from './listbox-bindings.js'
import { listboxTypeaheadBindings } from './listbox-typeahead-bindings.js'

/** @import { ListboxBinding } from './listbox-bindings.js' */
/** @import { TreeCommand } from './tree.js' */

/** @typedef {Readonly<{ scope: string, bindings: readonly ListboxBinding<TreeCommand>[] }>} TreeTable */

/**
 * @param {TreeCommand} command - The command, which is also the binding's id
 * @param {readonly string[]} keys - Its keys
 * @returns {ListboxBinding<TreeCommand>} The binding, applying only while the tree is multiselectable
 */
function multiple(command, keys) {
  return bind(command, keys, [], ['multiselectable'])
}

/**
 * The tree's bindings, in its scope
 * @type {TreeTable}
 */
const treeBindings = {
  bindings: [
    ...listboxTypeaheadBindings,
    bind('next', ['arrowdown'], [], []),
    bind('previous', ['arrowup'], [], []),
    bind('open', ['arrowright'], [], []),
    bind('close', ['arrowleft'], [], []),
    bind('first', ['home'], [], []),
    bind('last', ['end'], [], []),
    bind('firstRow', ['$mod+home'], [], []),
    bind('lastRow', ['$mod+end'], [], []),
    bind('pageNext', ['pagedown'], [], []),
    bind('pagePrevious', ['pageup'], [], []),
    bind('activate', ['enter'], [], []),
    bind('toggle', ['space'], [], []),
    bind('expandSiblings', ['*'], [], []),
    multiple('extendNext', ['shift+arrowdown']),
    multiple('extendPrevious', ['shift+arrowup']),
    multiple('extendToActive', ['shift+space']),
    multiple('extendFirst', ['$mod+shift+home']),
    multiple('extendLast', ['$mod+shift+end']),
    multiple('selectAll', ['$mod+a']),
    bind('cancel', ['escape'], [], []),
    bind('pick', [], ['Click:up', '$mod+Click:up'], []),
    bind('extendPick', [], ['shift+Click:up'], ['multiselectable']),
  ],
  scope: 'tree',
}

/**
 * A branch's toggle's bindings, in its scope
 * @type {TreeTable}
 */
const treeToggleBindings = {
  bindings: [bind('toggleOpen', [], ['Click:up'], [])],
  scope: 'toggle',
}

/**
 * A treegrid's actions cell's bindings, in its scope
 * @type {TreeTable}
 */
const treeActionsBindings = {
  bindings: [bind('pickActions', [], ['Click'], [])],
  scope: 'actions',
}

/**
 * The tables the ready tree is bound by: its own, and a treegrid's menus'
 * @type {readonly TreeTable[]}
 */
const treeTables = [heldMenuBindings, treeActionsBindings, treeToggleBindings, treeBindings]

/** The key syntax the tables are written in: `printable` for typeahead, and symbols for `*` */
const treeSyntax = { aliases: false, printable: true, symbols: true }

export { treeActionsBindings, treeBindings, treeSyntax, treeTables, treeToggleBindings }
