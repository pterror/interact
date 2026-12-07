/**
 * Changes to a single value: each change sets it.
 */

/**
 * @template V
 * @typedef {Readonly<{ set: V }>} ScalarOp
 */

/**
 * An `apply` (docs/architecture.md, Pending values): a value `V` with one change `O` applied
 * @template V, O
 * @typedef {(value: V, op: O) => V} Apply
 */

/**
 * @template V
 * @param {V} _value - The value before
 * @param {ScalarOp<V>} op - The change
 * @returns {V} The value after
 */
function applyScalar(_value, op) {
  return op.set
}

export { applyScalar }
