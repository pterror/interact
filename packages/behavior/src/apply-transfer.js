/**
 * Changes to a collection of items that an item moved between collections makes: in the one it leaves, it goes out;
 * in the one it enters, it comes in next to an item there.
 */

/**
 * An item's identity. Opaque: compared with `===`, never read into
 * @typedef {string | number} ItemId
 */

/**
 * `leave`: `item` goes out. `enter`: `item` comes in just after `target` (`after`) or just before it, or at the end
 * where `target` is `null` or not among the items; with it come its label and whether it is disabled, which a
 * collection indexing them keeps (apply-indexed-transfer.js)
 * @typedef {Readonly<{ type: 'leave', item: ItemId }>
 *   | Readonly<{
 *     type: 'enter',
 *     item: ItemId,
 *     label: string,
 *     disabled: boolean,
 *     target: ItemId | null,
 *     after: boolean,
 *   }>} TransferOp
 */

/**
 * @param {readonly ItemId[]} value - The items before, in order
 * @param {TransferOp} op - The change
 * @returns {readonly ItemId[]} The items after. Unchanged when the item leaving isn't among them, or the one entering
 *   is already
 */
function applyTransfer(value, op) {
  if (op.type === 'leave') {
    return value.includes(op.item) ? value.filter((one) => one !== op.item) : value
  }
  if (value.includes(op.item)) {
    return value
  }
  const there = op.target === null ? -1 : value.indexOf(op.target)
  const at = there === -1 ? value.length : there + (op.after ? 1 : 0)
  return [...value.slice(0, at), op.item, ...value.slice(at)]
}

export { applyTransfer }
