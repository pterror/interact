/**
 * Changes to the order of items in groups: each change puts one item next to another, in the other's group. A group's
 * header as the target puts the item first in that group, so an empty group can take an item.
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
 * Puts `item` just after `target` (`after`) or just before it
 * @typedef {Readonly<{ type: 'reorder', item: ItemId, target: ItemId, after: boolean }>} OrderOp
 */

/**
 * An `apply` (docs/architecture.md, Pending values): a value `V` with one change `O` applied
 * @template V, O
 * @typedef {(value: V, op: O) => V} Apply
 */

/**
 * @param {readonly Group[]} value - The groups before, in order
 * @param {OrderOp} op - The change
 * @returns {readonly Group[]} The groups after. Unchanged when `item` or `target` isn't in any group, `item` is a
 *   header, or they are the same
 */
function applyGroupOrder(value, op) {
  const into = value.find((group) => group.header === op.target || group.items.includes(op.target))
  const from = value.some((group) => group.items.includes(op.item))
  if (into === undefined || !from || op.item === op.target) {
    return value
  }
  const header = into.header === op.target
  return value.map((group) => {
    const rest = group.items.filter((one) => one !== op.item)
    if (group.header !== into.header) {
      return { header: group.header, items: rest }
    }
    const at = header ? 0 : rest.indexOf(op.target) + (op.after ? 1 : 0)
    return { header: group.header, items: [...rest.slice(0, at), op.item, ...rest.slice(at)] }
  })
}

export { applyGroupOrder }
