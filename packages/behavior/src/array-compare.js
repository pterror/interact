/**
 * The order of items held in an array.
 */

/** @typedef {number} i32 */

/**
 * An item's identity. Opaque: compared with `===`, never read into
 * @typedef {string | number} ItemId
 */

/**
 * A local Compare implementation over a collection `C`: where `a` is relative to `b`, -1 before, 0 the same, 1
 * after; `null` if the collection doesn't hold either
 * @template C
 * @typedef {(collection: C, a: ItemId, b: ItemId) => i32 | null} Compare
 */

/**
 * Where `a` is in `items` relative to `b`
 * @param {readonly ItemId[]} items - The items, in order
 * @param {ItemId} a - An item
 * @param {ItemId} b - An item
 * @returns {i32 | null} -1 if `a` comes before `b`, 0 if they are the same item, 1 if after; `null` if either isn't in
 *   the array
 */
function arrayCompare(items, a, b) {
  const at = items.indexOf(a)
  const other = items.indexOf(b)
  if (at === -1 || other === -1) {
    return null
  }
  return Math.sign(at - other)
}

export { arrayCompare }
