/**
 * An item's actions cell, as the layout grid and the treegrid have it: a `gridcell` that is a menu button, whose
 * activation (Enter, or a press) opens the item's menu, the menus' own (held-menus.js), or closes it. It is
 * `aria-haspopup=menu`, `aria-expanded` while the item's menu is shown, and holds the menus shown then, as a `grid`
 * and a `treegrid` may own only rows and a cell may hold anything. A disabled item's menu doesn't open.
 */

import { part } from '@pterror/interact-behavior/view'

import { MENUS } from './held-menus.js'

/** @import { Content, ItemId, Part } from '@pterror/interact-behavior/view' */

/** @typedef {number} i32 */

/** The id of an item's actions cell, and the name it is drawn and bound by */
const ACTIONS = 'actions'

/**
 * @param {Readonly<{
 *   item: ItemId,
 *   label: string,
 *   column: i32,
 *   open: boolean,
 *   active: boolean,
 *   disabled: boolean,
 *   popups: readonly Content[],
 * }>} cell - The item; the cell's text; its column (`aria-colindex`, from 1); whether the item's menu is shown;
 *   whether the cell is active; whether the item is disabled; and the menus it holds
 * @returns {Part} The cell
 */
function actionsCell(cell) {
  return {
    ...part(ACTIONS, ACTIONS, cell.item),
    aria: {
      colindex: cell.column,
      controls: cell.open ? { item: null, part: `${MENUS}menu` } : null,
      disabled: cell.disabled ? true : null,
      expanded: cell.open,
      haspopup: 'menu',
    },
    content: [{ text: cell.label }, ...cell.popups],
    role: 'gridcell',
    states: { active: cell.active, disabled: cell.disabled, expanded: cell.open },
  }
}

export { ACTIONS, actionsCell }
