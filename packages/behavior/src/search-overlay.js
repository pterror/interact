/**
 * An overlay (overlays.js) of a search's matches: every place the text holds the search's text, as written (case
 * kept), drawn with the search's classes. Matches don't overlap: each is looked for after the last.
 */

/** @typedef {number} i32 */

/**
 * A node of a syntax tree (syntax-tree.js)
 * @typedef {Readonly<{ name: string, from: i32, to: i32, parent: i32 }>} SyntaxNode
 */

/**
 * A range an overlay marks (overlays.js)
 * @typedef {Readonly<{ from: i32, to: i32, classes: readonly string[] }>} OverlayRange
 */

/**
 * A local Overlay implementation: the ranges it marks from `from` to `to` (UTF-16 offsets) in `text`, whose syntax
 * tree is `nodes`
 * @typedef {(text: string, nodes: readonly SyntaxNode[], from: i32, to: i32) => readonly OverlayRange[]} Overlay
 */

/**
 * What is searched for, and the classes its matches are drawn with
 * @typedef {Readonly<{ query: string, classes: readonly string[] }>} Search
 */

/**
 * The matches that follow the pieces a text splits into at its matches, from one of them on
 * @param {readonly string[]} pieces - The pieces, each but the last followed by a match
 * @param {i32} length - A match's length
 * @param {i32} next - The piece to start from
 * @param {i32} at - Where it starts in the text
 * @returns {readonly i32[]} Where each match after it starts
 */
function startsFrom(pieces, length, next, at) {
  const piece = pieces[next] ?? null
  if (piece === null || next >= pieces.length - 1) {
    return []
  }
  // Exact: a string's length is below 2^31 on every target
  /** @type {i32} */
  const start = (at + piece.length) | 0
  return [start, ...startsFrom(pieces, length, (next + 1) | 0, (start + length) | 0)]
}

/**
 * The matches of a search between two places in a text
 * @param {Search} search - The search
 * @param {string} text - The text
 * @param {i32} from - Where the place looked in starts
 * @param {i32} to - Where it ends
 * @returns {readonly OverlayRange[]} The matches wholly in it, in order (none for an empty search)
 */
function searchMatches(search, text, from, to) {
  const { classes, query } = search
  if (query === '') {
    return []
  }
  // Exact: a string's length is below 2^31 on every target
  const starts = startsFrom(text.split(query), query.length | 0, 0, 0)
  return starts.flatMap((start) => {
    // Exact: a string's length is below 2^31 on every target
    /** @type {i32} */
    const end = (start + query.length) | 0
    return start >= from && end <= to ? [{ classes, from: start, to: end }] : []
  })
}

/**
 * @param {Search} search - What is searched for, and the classes its matches are drawn with
 * @returns {Overlay} The overlay of its matches
 */
function searchOverlay(search) {
  return (text, _nodes, from, to) => searchMatches(search, text, from, to)
}

export { searchMatches, searchOverlay }
