/**
 * A layout of rows, each the same height, as wide as their container: RanksIn, Place, PlaceStarts and Extent over it.
 */

/** @typedef {number} i53 */

/**
 * Each row's height, in pixels
 * @typedef {Readonly<{ height: number }>} Rows
 */

/**
 * Where an item goes, in pixels from the list's first rank's edge; a `null` size is the container's (width) or the
 * content's (height)
 * @typedef {Readonly<{ x: number, y: number, width: number | null, height: number | null }>} Rect
 */

/**
 * A layout over its data `L`: the ranks whose places lie in some pixels (RanksIn), where a rank goes, and how far they
 * all reach
 * @template L
 * @typedef {Readonly<{
 *   ranksIn: RanksIn<L>,
 *   place: (layout: L, rank: i53) => Rect,
 *   extent: (layout: L, count: i53) => Readonly<{ height: number }>,
 * }>} Layout
 */

/**
 * A local RanksIn implementation over a layout's data `L`: the ranks of the places in view, from `from` up to `to`
 * @template L
 * @typedef {(layout: L, start: number, end: number, count: i53) => Readonly<{ from: i53, to: i53 }>} RanksIn
 */

/**
 * The pixel a rank's place starts at
 * @typedef {Readonly<{ rank: i53, start: number }>} PlaceStart
 */

/**
 * A local PlaceStarts implementation over a layout's data `L`: where the places of `ranks` start along the list, each
 * with its rank
 * @template L
 * @typedef {(layout: L, ranks: readonly i53[]) => readonly PlaceStart[]} PlaceStarts
 */

/**
 * @param {Rows} layout - The rows
 * @param {number} start - The first pixel in view
 * @param {number} end - The pixel after the last in view
 * @param {i53} count - How many rows there are
 * @returns {Readonly<{ from: i53, to: i53 }>} The ranks of the rows in view, from `from` up to `to`, within `[0, count]`.
 *   Rows of no height (or a height that isn't a number) are none in view; a pixel that isn't a number is the first
 */
function ranksIn(layout, start, end, count) {
  if (!(layout.height > 0)) {
    return { from: 0, to: 0 }
  }
  const first = start / layout.height
  const last = end / layout.height
  return {
    from: first >= 0 ? Math.min(Math.floor(first), count) : 0,
    to: last >= 0 ? Math.min(Math.ceil(last), count) : 0,
  }
}

/**
 * @param {Rows} layout - The rows
 * @param {i53} rank - A row
 * @returns {Rect} Where it goes
 */
function place(layout, rank) {
  return { height: layout.height, width: null, x: 0, y: rank * layout.height }
}

/**
 * @param {Rows} layout - The rows
 * @param {readonly i53[]} ranks - Rows
 * @returns {readonly PlaceStart[]} Where each starts, in pixels
 */
function placeStarts(layout, ranks) {
  return ranks.map((rank) => ({ rank, start: rank * layout.height }))
}

/**
 * @param {Rows} layout - The rows
 * @param {i53} count - How many rows there are
 * @returns {Readonly<{ height: number }>} The size of them all
 */
function extent(layout, count) {
  return { height: count * layout.height }
}

const rows = { extent, place, placeStarts, ranksIn }

export { rows }
