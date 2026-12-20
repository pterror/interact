/**
 * Parsing a text as lines and nothing else: a top `Document` node over the whole text, holding a `Line` node per line
 * (a line break ends the line it is on and isn't in it). It parses the text whole each time, taking no notice of the
 * edits a `parse` question carries: a text of lines needs nothing more. Rules over `Line` style each line.
 */

/** @typedef {number} i32 */

/**
 * The text from `from` to `to` (UTF-16 offsets into the text before the change) replaced by `insert`
 * @typedef {Readonly<{ from: i32, to: i32, insert: string }>} Replacement
 */

/**
 * A change to a text (apply-text.js): replacements that don't overlap, in the order of their offsets, all against the
 * text before the change
 * @typedef {readonly Replacement[]} TextOp
 */

/**
 * A node of a syntax tree (syntax-tree.js): its kind, where it is in the text (UTF-16 offsets), and the node it is in,
 * by its place among the nodes (`-1`: none)
 * @typedef {Readonly<{ name: string, from: i32, to: i32, parent: i32 }>} SyntaxNode
 */

/**
 * A local Parse implementation: the tree of a text, from the edits made since the tree an implementation answered
 * last, which it may use or not
 * @typedef {(text: string, edits: readonly TextOp[]) => readonly SyntaxNode[]} Parse
 */

/**
 * @param {string} text - The text
 * @param {readonly TextOp[]} _edits - The edits since the last tree, which lines don't need
 * @returns {readonly SyntaxNode[]} The document and its lines
 */
function lineParse(text, _edits) {
  const lines = text.split('\n').reduce(
    (/** @type {Readonly<{ nodes: readonly SyntaxNode[], from: i32 }>} */ done, line) => {
      /** @type {i32} */
      const end = (done.from + line.length) | 0
      /** @type {SyntaxNode} */
      const node = { from: done.from, name: 'Line', parent: 0, to: end }
      return { from: (end + 1) | 0, nodes: [...done.nodes, node] }
    },
    { from: 0, nodes: [] },
  )
  // Exact: a string's length is below 2^31 on every target
  return [{ from: 0, name: 'Document', parent: -1, to: text.length | 0 }, ...lines.nodes]
}

export { lineParse }
