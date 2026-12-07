/**
 * Neighbors that wrap: a step that would stay where it is because it is at the edge it goes towards goes to the other
 * edge instead.
 */

/** @typedef {number} i32 */

/**
 * An item's identity. Opaque: compared with `===`, never read into
 * @typedef {string | number} ItemId
 */

/**
 * A local Neighbor implementation over a collection `C`: the item `by` items on from `from`, stopping at the edges
 * @template C
 * @typedef {(collection: C, from: ItemId | null, by: i32) => ItemId | null} Neighbor
 */

/**
 * A Neighbor that wraps
 * @template C
 * @param {Neighbor<C>} neighbor - The Neighbor it wraps, which stops at the edges
 * @returns {Neighbor<C>} As `neighbor`, except that from an item at the edge it goes towards, it goes to the other edge
 *   (the first item going on, the last going back)
 */
function wrapNeighbor(neighbor) {
  return (collection, from, by) => {
    const found = neighbor(collection, from, by)
    if (from === null || by === 0 || found !== from) {
      return found
    }
    return neighbor(collection, null, by > 0 ? 1 : -1)
  }
}

export { wrapNeighbor }
