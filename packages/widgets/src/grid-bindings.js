/**
 * The layout grid's default bindings, as data: the keyboard table of the WAI-ARIA APG grid pattern
 * (https://www.w3.org/WAI/ARIA/apg/patterns/grid/#keyboardinteraction, its layout grids), every row, and the pointer.
 * Its scopes are the grid's part names: the grid, and an item's actions cell. Where the APG leaves a choice open:
 *
 * - Right and Left run on across rows, from a row's last cell to the next row's first and back.
 * - Page Down and Page Up move by the rows in view, as the full listbox's do.
 * - Space selects or unselects the active item; Enter activates it, or, on its actions cell, opens its menu.
 * - Shift with an arrow, Home or End (Ctrl with Shift and Home or End: the grid's first or last item) moves as it does
 *   alone and selects from the anchor (the item last toggled) to the item it lands on, as the listbox's range
 *   selection does.
 * - Escape calls off the moves under way.
 * - A press on an item's own cell acts on release (`Click:up`) and makes the item active: while nothing is selected it
 *   activates the item, as Enter does, and while anything is, it selects or unselects it, so selecting is a mode a
 *   first selection starts and an empty selection ends. Ctrl (Meta on a Mac) with a press, or a long touch
 *   (`Touch:hold`), always selects or unselects it, which starts the mode on a touch screen; Shift with a press selects
 *   from the anchor to it. A long touch's release does nothing more, as it comes before the press in the table.
 * - A press on an item's actions cell opens its menu as it goes down (`Click`), as a native menu button's does: the
 *   release that ends it over a menu item activates the item, and anywhere else leaves the menu open.
 *
 * Ctrl with A selects all only while the grid is `multiselectable`. Typeahead's come first, so that Space types while
 * text is typed. A menu an actions cell shows is bound by the menu's own table, its commands renamed the grid's
 * (held-menu-bindings.js). The app uses the tables as they are, rebinds them through `rebinding` (by each binding's
 * id), or replaces them.
 */

import { heldMenuBindings } from './held-menu-bindings.js'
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
    bind('extendNext', ['shift+arrowright'], [], []),
    bind('extendPrevious', ['shift+arrowleft'], [], []),
    bind('extendDown', ['shift+arrowdown'], [], []),
    bind('extendUp', ['shift+arrowup'], [], []),
    bind('extendRowStart', ['shift+home'], [], []),
    bind('extendRowEnd', ['shift+end'], [], []),
    bind('extendFirst', ['$mod+shift+home'], [], []),
    bind('extendLast', ['$mod+shift+end'], [], []),
    bind('toggle', ['space'], [], []),
    bind('activate', ['enter'], [], []),
    bind('selectAll', ['$mod+a'], [], ['multiselectable']),
    bind('cancel', ['escape'], [], []),
    bind('togglePick', [], ['$mod+Click:up', 'Touch:hold'], []),
    bind('extendPick', [], ['shift+Click:up'], []),
    bind('pick', [], ['Click:up'], []),
  ],
  scope: 'grid',
}

/**
 * An actions cell's bindings, in its scope
 * @type {GridTable}
 */
const gridActionsBindings = {
  bindings: [bind('pickActions', [], ['Click'], [])],
  scope: 'actions',
}

/**
 * The tables the ready grid is bound by: its own, and its menus'
 * @type {readonly GridTable[]}
 */
const gridTables = [heldMenuBindings, gridActionsBindings, gridBindings]

/** The key syntax the tables are written in: `printable` for typeahead */
const gridSyntax = { aliases: false, printable: true, symbols: false }

export { gridActionsBindings, gridBindings, gridSyntax, gridTables }
