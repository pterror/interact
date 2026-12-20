/**
 * The Neighbor the ready tabs are wired with: over indexed items (behavior's indexed-items.js) that are never
 * reordered, wrapping at the ends, as the APG's tabs do: on from the last is the first, and back from the first the
 * last, and a longer move goes round as many times as it takes. From no item, it counts from an edge and stops there,
 * as `edge` moves ask. A disabled tab is counted as any other, the APG keeping disabled tabs focusable: the toolbar's
 * Neighbor (toolbar-neighbor.js).
 */

import { toolbarNeighbor } from './toolbar-neighbor.js'

/** @import { IndexedItems } from '@pterror/interact-behavior/indexed-items' */
/** @import { ItemId } from '@pterror/interact-behavior/view' */

/** @typedef {number} i32 */

/**
 * @param {IndexedItems} indexed - The tabs, in order
 * @param {ItemId | null} from - Where to count from
 * @param {i32} by - How far, back if negative
 * @returns {ItemId | null} The neighbor; `null` only when there are no tabs
 */
function tabsNeighbor(indexed, from, by) {
  return toolbarNeighbor(indexed, from, by)
}

export { tabsNeighbor }
