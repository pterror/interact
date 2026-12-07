/**
 * Items at ranks, from items held in an array.
 */

/** @typedef {number} i53 */

/**
 * An item's identity. Opaque: compared with `===`, never read into
 * @typedef {string | number} ItemId
 */

/**
 * @param {readonly ItemId[]} items - The items, in order
 * @param {i53} from - The first rank
 * @param {i53} to - The rank after the last
 * @returns {readonly ItemId[]} The items from rank `from` up to `to`; fewer where the array ends
 */
function arrayItemsAt(items, from, to) {
  return items.slice(Math.max(from, 0), Math.max(to, 0))
}

export { arrayItemsAt }
