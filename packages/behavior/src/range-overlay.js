/**
 * An overlay (overlays.js) of ranges found elsewhere, in the text as it is when they are given (the lore entries an
 * activation reports in the text it read): each range in the place asked about, and within the text, drawn with its
 * classes. The app gives new ranges with a new overlay; edits made since move them (overlays.js). As every offset into
 * a text, each range's ends lie between code points.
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
 * The ranges among some that lie between two places in a text
 * @param {readonly OverlayRange[]} ranges - The ranges
 * @param {string} text - The text
 * @param {i32} from - Where the place looked in starts
 * @param {i32} to - Where it ends
 * @returns {readonly OverlayRange[]} Those wholly in it and in the text, not empty
 */
function rangesWithin(ranges, text, from, to) {
  return ranges.filter(
    (range) => range.from >= from && range.to <= to && range.to <= text.length && range.from < range.to,
  )
}

/**
 * @param {readonly OverlayRange[]} ranges - The ranges, in the text as it is
 * @returns {Overlay} The overlay of them
 */
function rangeOverlay(ranges) {
  return (text, _nodes, from, to) => rangesWithin(ranges, text, from, to)
}

export { rangeOverlay, rangesWithin }
