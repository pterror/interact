/**
 * Drops into items held in an array: a drop next to an item puts the dragged item there, as a `reorder` change.
 */

/**
 * An item's identity. Opaque: compared with `===`, never read into
 * @typedef {string | number} ItemId
 */

/**
 * Next to `target`, after it or before it
 * @typedef {Readonly<{ target: ItemId, after: boolean }>} ListLanding
 */

/**
 * Puts `item` just after `target` (`after`) or just before it
 * @typedef {Readonly<{ type: 'reorder', item: ItemId, target: ItemId, after: boolean }>} OrderOp
 */

/**
 * A local Drop implementation over a collection `C`, for landings `L`: the change that lands `item` at `landing`,
 * which the widget makes; `null` refuses the drop, which leaves the collection as it is
 * @template C, L
 * @typedef {(collection: C, item: ItemId, landing: L) => OrderOp | null} Drop
 */

/**
 * @param {readonly ItemId[]} items - The items, in order
 * @param {ItemId} item - The item dropped
 * @param {ListLanding} landing - Where it lands
 * @returns {OrderOp | null} The change putting it next to the landing's target; `null` when either isn't in the array,
 *   or they are the same
 */
function arrayDrop(items, item, landing) {
  const { after, target } = landing
  if (item === target || !items.includes(item) || !items.includes(target)) {
    return null
  }
  return { after, item, target, type: 'reorder' }
}

export { arrayDrop }
