/**
 * An item's rank, from a list that never changes whose items are worked out from their ranks rather than stored.
 */

/** @typedef {number} i53 */

/**
 * An item's identity. Opaque: compared with `===`, never read into
 * @typedef {string | number} ItemId
 */

/**
 * A local Locate implementation over a collection `C`: an item's rank, `null` if it doesn't hold it
 * @template C
 * @typedef {(collection: C, item: ItemId) => i53 | null} Locate
 */

/**
 * @param {(item: ItemId) => i53 | null} rankOf - The rank an item would have, worked out from the item (`null`: no
 *   item of this list's would be it)
 * @returns {Locate<i53>} The Locate over a list of that many items
 */
function computedLocate(rankOf) {
  return (count, item) => {
    const rank = rankOf(item)
    return rank !== null && rank >= 0 && rank < count ? rank : null
  }
}

export { computedLocate }
