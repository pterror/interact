/**
 * A collection none of whose items is disabled: what a collection that holds no such thing (an array of identities)
 * answers.
 */

/**
 * An item's identity. Opaque: compared with `===`, never read into
 * @typedef {string | number} ItemId
 */

/**
 * @template C
 * @param {C} _collection - The collection
 * @param {ItemId} _item - An item
 * @returns {boolean} Whether it is disabled: never
 */
function noneDisabled(_collection, _item) {
  return false
}

export { noneDisabled }
