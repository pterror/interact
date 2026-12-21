/**
 * An item's actions cell, as the layout grid and the treegrid have it: a `gridcell` that is a menu button, whose
 * activation (Enter, or a press) asks the app for the item's actions (`actions`), which the app opens anchored to the
 * cell. It is `aria-haspopup=menu`, and `aria-expanded` while the app has that item's actions open. A disabled item's
 * actions aren't asked for.
 */

import { part } from '@pterror/interact-behavior/view'

/** @import { ItemId, Part } from '@pterror/interact-behavior/view' */

/** @typedef {number} i32 */

/** The id of an item's actions cell, and the name it is drawn and bound by */
const ACTIONS = 'actions'

/**
 * The app is asked to open an item's actions
 * @typedef {Readonly<{ type: 'actions', item: ItemId }>} ActionsEffect
 */

/**
 * @param {ItemId} item - The item
 * @param {boolean} disabled - Whether it is disabled
 * @returns {readonly ActionsEffect[]} The app asked for its actions, unless it is disabled
 */
function actionsAsked(item, disabled) {
  return disabled ? [] : [{ item, type: 'actions' }]
}

/**
 * @param {Readonly<{
 *   item: ItemId,
 *   label: string,
 *   column: i32,
 *   open: boolean,
 *   active: boolean,
 *   disabled: boolean,
 * }>} cell - The item; the cell's text; its column (`aria-colindex`, from 1); whether the app has the item's actions
 *   open; whether the cell is active; whether the item is disabled
 * @returns {Part} The cell
 */
function actionsCell(cell) {
  return {
    ...part(ACTIONS, ACTIONS, cell.item),
    aria: { colindex: cell.column, disabled: cell.disabled ? true : null, expanded: cell.open, haspopup: 'menu' },
    content: [{ text: cell.label }],
    role: 'gridcell',
    states: { active: cell.active, disabled: cell.disabled, expanded: cell.open },
  }
}

export { ACTIONS, actionsAsked, actionsCell }
