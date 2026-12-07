/**
 * Items at ranks, from a list that never changes whose items are worked out from their ranks rather than stored: as
 * long as you like, and nothing is made for an item until it is asked for.
 */

/** @typedef {number} i53 */

/**
 * An item's identity. Opaque: compared with `===`, never read into
 * @typedef {string | number} ItemId
 */

/**
 * A local ItemsAt implementation over a collection `C`: the items from rank `from` up to `to`, fewer where it ends
 * @template C
 * @typedef {(collection: C, from: i53, to: i53) => readonly ItemId[]} ItemsAt
 */

/**
 * @param {(rank: i53) => ItemId} itemAt - The item at a rank
 * @returns {ItemsAt<i53>} The ItemsAt over a list of that many items
 */
function computedItemsAt(itemAt) {
  return (count, from, to) => {
    const end = Math.min(to, count)
    /** @type {ItemId[]} */
    const items = []
    let rank = Math.max(from, 0)
    while (rank < end) {
      items.push(itemAt(rank))
      rank += 1
    }
    return items
  }
}

export { computedItemsAt }
