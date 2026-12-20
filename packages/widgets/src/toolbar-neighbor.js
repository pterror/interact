/**
 * The Neighbor the ready toolbar is wired with: over indexed items (behavior's indexed-items.js) that are never
 * reordered, wrapping at the ends, as the APG's toolbar example does, and going round as many times as a longer move
 * takes. A disabled item is moved to like the rest: in a toolbar it stays focusable, so a person finds it and learns it
 * doesn't apply now. From no item, it counts from an edge and stops there, as `edge` moves ask.
 */

/** @import { IndexedItems } from '@pterror/interact-behavior/indexed-items' */
/** @import { ItemId } from '@pterror/interact-behavior/view' */

/** @typedef {number} i32 */
/** @typedef {number} i53 */

/**
 * @param {IndexedItems} indexed - The items, in order
 * @param {ItemId | null} from - Where to count from
 * @param {i32} by - How far, back if negative
 * @returns {ItemId | null} The neighbor; `null` only when there are no items
 */
function toolbarNeighbor(indexed, from, by) {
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
    const far = Math.min(Math.max(Math.abs(by), 1), count)
    return (by < 0 ? items[count - far] : items[far - 1]) ?? null
  }
  /** @type {i53} */
  const turned = (((at + by) % count) + count) % count
  return items[turned] ?? null
}

export { toolbarNeighbor }
