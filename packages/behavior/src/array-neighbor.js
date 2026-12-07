/**
 * Neighbors in items held in an array, stopping at the ends.
 */

/** @typedef {number} i32 */

/**
 * An item's identity. Opaque: compared with `===`, never read into
 * @typedef {string | number} ItemId
 */

/**
 * A local Neighbor implementation over a collection `C`: the item `by` items on from `from`
 * @template C
 * @typedef {(collection: C, from: ItemId | null, by: i32) => ItemId | null} Neighbor
 */

/**
 * The item `by` items on from `from` in `items`, stopping at the ends. From `null`, going on starts before the first
 * item and going back after the last, so `by: 1` is the first and `by: -1` the last. An item not in the array counts
 * as `null`. `null` only for an empty array
 * @param {readonly ItemId[]} items - The items, in order
 * @param {ItemId | null} from - Where to count from
 * @param {i32} by - How far, back if negative
 * @returns {ItemId | null} The neighbor
 */
function arrayNeighbor(items, from, by) {
  const at = from === null ? -1 : items.indexOf(from)
  const start = at !== -1 ? at : by < 0 ? items.length : -1
  return items[Math.min(Math.max(start + by, 0), items.length - 1)] ?? null
}

export { arrayNeighbor }
