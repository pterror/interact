/**
 * The layout grid's default bindings, as data: the keyboard table of the WAI-ARIA APG grid pattern
 * (https://www.w3.org/WAI/ARIA/apg/patterns/grid/#keyboardinteraction, its layout grids), every row, and the pointer.
 * Its scopes are the grid's part names: the grid, and an item's actions cell. Where the APG leaves a choice open:
 *
 * - Right and Left run on across rows, from a row's last cell to the next row's first and back.
 * - Page Down and Page Up move by the rows in view, as the full listbox's do.
 * - Space selects or unselects the active item; Enter activates it, or, on its actions cell, opens its actions.
 * - Escape calls off the moves under way.
 * - A press activates on release (`Click:up`): on an item's own cell it makes it active and selects or unselects it,
 *   Ctrl (Meta on a Mac) with it too; on its actions cell it opens its actions.
 *
 * Ctrl with A selects all only while the grid is `multiselectable`. Typeahead's come first, so that Space types while
 * text is typed. The app uses the tables as they are, rebinds them through `rebinding` (by each binding's id), or
 * replaces them.
 */

import { bind } from './listbox-bindings.js'
import { listboxTypeaheadBindings } from './listbox-typeahead-bindings.js'

/** @import { GridCommand } from './grid.js' */
/** @import { ListboxBinding } from './listbox-bindings.js' */

/** @typedef {Readonly<{ scope: string, bindings: readonly ListboxBinding<GridCommand>[] }>} GridTable */

/**
 * The grid's bindings, in its scope
 * @type {GridTable}
 */
const gridBindings = {
  bindings: [
    ...listboxTypeaheadBindings,
    bind('next', ['arrowright'], [], []),
    bind('previous', ['arrowleft'], [], []),
    bind('down', ['arrowdown'], [], []),
    bind('up', ['arrowup'], [], []),
    bind('rowStart', ['home'], [], []),
    bind('rowEnd', ['end'], [], []),
    bind('first', ['$mod+home'], [], []),
    bind('last', ['$mod+end'], [], []),
    bind('pageNext', ['pagedown'], [], []),
    bind('pagePrevious', ['pageup'], [], []),
    bind('toggle', ['space'], [], []),
    bind('activate', ['enter'], [], []),
    bind('selectAll', ['$mod+a'], [], ['multiselectable']),
    bind('cancel', ['escape'], [], []),
    bind('pick', [], ['Click:up', '$mod+Click:up'], []),
  ],
  scope: 'grid',
}

/**
 * An actions cell's bindings, in its scope
 * @type {GridTable}
 */
const gridActionsBindings = {
  bindings: [bind('pickActions', [], ['Click:up'], [])],
  scope: 'actions',
}

/**
 * Both tables: what the ready grid is bound by
 * @type {readonly GridTable[]}
 */
const gridTables = [gridActionsBindings, gridBindings]

/** The key syntax the tables are written in: `printable` for typeahead */
const gridSyntax = { aliases: false, printable: true, symbols: false }

export { gridActionsBindings, gridBindings, gridSyntax, gridTables }
