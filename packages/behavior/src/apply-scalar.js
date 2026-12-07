/**
 * Changes to a single value: each change sets it.
 */

/**
 * @template V
 * @typedef {Readonly<{ set: V }>} ScalarOp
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
