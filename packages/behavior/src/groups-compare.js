/**
 * The order of items held in groups, such as cards under headings: the groups in order, and the items in order within
 * each group.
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
 * Where `a` is in `groups` relative to `b`
 * @param {readonly (readonly ItemId[])[]} groups - The groups in order, each its items in order
 * @param {ItemId} a - An item
 * @param {ItemId} b - An item
 * @returns {i32 | null} -1 if `a` comes before `b`, 0 if they are the same item, 1 if after; `null` if either is in no
 *   group
 */
function groupsCompare(groups, a, b) {
  const groupOfA = groups.findIndex((group) => group.includes(a))
  const groupOfB = groups.findIndex((group) => group.includes(b))
  if (groupOfA === -1 || groupOfB === -1) {
    return null
  }
  if (groupOfA !== groupOfB) {
    return Math.sign(groupOfA - groupOfB)
  }
  const group = groups[groupOfA] ?? []
  return Math.sign(group.indexOf(a) - group.indexOf(b))
}

export { groupsCompare }
