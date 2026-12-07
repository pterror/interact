/**
 * Changes to a text: each change is a set of replacements, as editors' change sets are.
 */

/** @typedef {number} i32 */

/**
 * The text from `from` to `to` (UTF-16 offsets into the text before the change) replaced by `insert`
 * @typedef {Readonly<{ from: i32, to: i32, insert: string }>} Replacement
 */

/**
 * Replacements that don't overlap, in the order of their offsets, all against the text before the change
 * @typedef {readonly Replacement[]} TextOp
 */

/**
 * An `apply` (docs/architecture.md, Pending values): a value `V` with one change `O` applied
 * @template V, O
 * @typedef {(value: V, op: O) => V} Apply
 */

/**
 * @param {string} value - The text before
 * @param {TextOp} op - The change
 * @returns {string} The text after
 */
function applyText(value, op) {
  const done = op.reduce(
    (/** @type {Readonly<{ at: i32, text: string }>} */ before, one) => ({
      at: one.to,
      text: `${before.text}${value.slice(before.at, one.from)}${one.insert}`,
    }),
    { at: 0, text: '' },
  )
  return `${done.text}${value.slice(done.at)}`
}

export { applyText }
