/**
 * Drops into items held in groups, such as cards under headings: a drop next to an item puts the dragged item there,
 * in that item's group, and a drop on a group's header puts it first in that group, as a `reorder` change (the change
 * applyGroupOrder applies).
 */

/**
 * An item's identity. Opaque: compared with `===`, never read into
 * @typedef {string | number} ItemId
 */

/**
 * A group: its header, an item of its own, and its items in order
 * @typedef {Readonly<{ header: ItemId, items: readonly ItemId[] }>} Group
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
 * @param {readonly Group[]} groups - The groups, in order
 * @param {ItemId} item - The item dropped
 * @param {ListLanding} landing - Where it lands: by an item, or on a group's header
 * @returns {OrderOp | null} The change putting it there; `null` when the item is a header or in no group, the
 *   landing's target is in no group, or they are the same
 */
function groupsDrop(groups, item, landing) {
  const { after, target } = landing
  const held = groups.some((group) => group.items.includes(item))
  const into = groups.some((group) => group.header === target || group.items.includes(target))
  if (item === target || !held || !into) {
    return null
  }
  return { after, item, target, type: 'reorder' }
}

export { groupsDrop }
