/**
 * An item's rank, from items held in an array.
 */

/** @typedef {number} i53 */

/**
 * An item's identity. Opaque: compared with `===`, never read into
 * @typedef {string | number} ItemId
 */

/**
 * @param {readonly ItemId[]} items - The items, in order
 * @param {ItemId} item - An item
 * @returns {i53 | null} Its rank, or `null` if the array doesn't hold it
 */
function arrayLocate(items, item) {
  const at = items.indexOf(item)
  return at === -1 ? null : at
}

export { arrayLocate }
