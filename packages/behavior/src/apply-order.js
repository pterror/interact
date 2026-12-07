/**
 * Changes to the order of a collection of items: each change puts one item next to another.
 */

/**
 * An item's identity. Opaque: compared with `===`, never read into
 * @typedef {string | number} ItemId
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
 * @param {readonly ItemId[]} value - The items before, in order
 * @param {OrderOp} op - The change
 * @returns {readonly ItemId[]} The items after. Unchanged when `item` or `target` isn't among them, or they are the same
 */
function applyOrder(value, op) {
  if (op.item === op.target || !value.includes(op.item) || !value.includes(op.target)) {
    return value
  }
  const rest = value.filter((one) => one !== op.item)
  const at = rest.indexOf(op.target) + (op.after ? 1 : 0)
  return [...rest.slice(0, at), op.item, ...rest.slice(at)]
}

export { applyOrder }
