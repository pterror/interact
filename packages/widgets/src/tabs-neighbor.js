/**
 * The Neighbor the ready tabs are wired with: over indexed items (behavior's indexed-items.js) that are never
 * reordered, wrapping at the ends, as the APG's tabs do: on from the last is the first, and back from the first the
 * last, and a longer move goes round as many times as it takes. From no item, it counts from an edge and stops there,
 * as `edge` moves ask.
 */

/** @import { IndexedItems } from '@pterror/interact-behavior/indexed-items' */
/** @import { ItemId } from '@pterror/interact-behavior/view' */

/** @typedef {number} i32 */
/** @typedef {number} i53 */

/**
 * @param {IndexedItems} indexed - The tabs, in order
 * @param {ItemId | null} from - Where to count from
 * @param {i32} by - How far, back if negative
 * @returns {ItemId | null} The neighbor; `null` only when there are no tabs
 */
function tabsNeighbor(indexed, from, by) {
  const { items } = indexed
  /** @type {i53} */
  const count = items.length
  if (count === 0) {
    return null
  }
  /** @type {i53} */
  const at = from === null ? -1 : items.indexOf(from)
  if (at === -1) {
    /** @type {i53} */
    const start = by < 0 ? count : -1
    return items[Math.min(Math.max(start + by, 0), count - 1)] ?? null
  }
  /** @type {i53} */
  const wrapped = (((at + by) % count) + count) % count
  return items[wrapped] ?? null
}

export { tabsNeighbor }
