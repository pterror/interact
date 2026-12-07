/**
 * Changes to a set of items, such as a selection, held as an array in the order items joined it.
 */

/**
 * An item's identity. Opaque: compared with `===`, never read into
 * @typedef {string | number} ItemId
 */

/**
 * `add` puts in the items not yet in the set (after the rest), `remove` takes the items out, `replace` makes the set
 * exactly the items
 * @typedef {Readonly<{ type: 'add' | 'remove' | 'replace', items: readonly ItemId[] }>} SetOp
 */

/**
 * An `apply` (docs/architecture.md, Pending values): a value `V` with one change `O` applied
 * @template V, O
 * @typedef {(value: V, op: O) => V} Apply
 */

/**
 * @param {readonly ItemId[]} value - The set before, without repeats
 * @param {SetOp} op - The change
 * @returns {readonly ItemId[]} The set after, without repeats
 */
function applySet(value, op) {
  switch (op.type) {
    case 'add': {
      return [...value, ...op.items.filter((item, at) => !value.includes(item) && op.items.indexOf(item) === at)]
    }
    case 'remove': {
      return value.filter((item) => !op.items.includes(item))
    }
    case 'replace': {
      return op.items.filter((item, at) => op.items.indexOf(item) === at)
    }
    default: {
      return value
    }
  }
}

export { applySet }
