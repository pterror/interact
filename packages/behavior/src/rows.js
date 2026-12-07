/**
 * A layout of rows, each the same height, as wide as their container: RanksIn, Place and Extent over it.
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
 * @param {Rows} layout - The rows
 * @param {number} start - The first pixel in view
 * @param {number} end - The pixel after the last in view
 * @param {i53} count - How many rows there are
 * @returns {Readonly<{ from: i53, to: i53 }>} The ranks of the rows in view, from `from` up to `to`, within `[0, count]`
 */
function ranksIn(layout, start, end, count) {
  return {
    from: Math.min(Math.max(Math.floor(start / layout.height), 0), count),
    to: Math.min(Math.max(Math.ceil(end / layout.height), 0), count),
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
 * @param {i53} count - How many rows there are
 * @returns {Readonly<{ height: number }>} The size of them all
 */
function extent(layout, count) {
  return { height: count * layout.height }
}

const rows = { extent, place, ranksIn }

export { rows }
