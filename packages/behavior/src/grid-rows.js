/**
 * A layout of items in rows of `columns` each, every row the same height, filling the rows in rank order: RanksIn,
 * Place and Extent over the items' ranks, so windowing draws whole rows. An item's place is its row's: what lays the
 * items out along the row is the row's own flow.
 */

/** @typedef {number} i53 */

/**
 * Each row's height, in pixels, and how many items a row holds (taken as 1 when it is less)
 * @typedef {Readonly<{ height: number, columns: i53 }>} GridRows
 */

/**
 * Where an item goes, in pixels from the first row's edge; a `null` size is the container's (width) or the content's
 * (height)
 * @typedef {Readonly<{ x: number, y: number, width: number | null, height: number | null }>} Rect
 */

/**
 * @param {GridRows} layout - The rows
 * @returns {i53} How many items a row holds
 */
function columnsOf(layout) {
  return Math.max(layout.columns, 1)
}

/**
 * @param {GridRows} layout - The rows
 * @param {number} start - The first pixel in view
 * @param {number} end - The pixel after the last in view
 * @param {i53} count - How many items there are
 * @returns {Readonly<{ from: i53, to: i53 }>} The ranks of the items in the rows in view, from `from` up to `to`,
 *   within `[0, count]`. Rows of no height (or a height that isn't a number) are none in view
 */
function ranksIn(layout, start, end, count) {
  if (!(layout.height > 0)) {
    return { from: 0, to: 0 }
  }
  const columns = columnsOf(layout)
  const first = start / layout.height
  const last = end / layout.height
  return {
    from: first >= 0 ? Math.max(Math.min(Math.floor(first) * columns, count), 0) : 0,
    to: last >= 0 ? Math.max(Math.min(Math.ceil(last) * columns, count), 0) : 0,
  }
}

/**
 * @param {GridRows} layout - The rows
 * @param {i53} rank - An item
 * @returns {Rect} Where its row goes
 */
function place(layout, rank) {
  return { height: layout.height, width: null, x: 0, y: Math.floor(rank / columnsOf(layout)) * layout.height }
}

/**
 * @param {GridRows} layout - The rows
 * @param {i53} count - How many items there are
 * @returns {Readonly<{ height: number }>} The size of all their rows
 */
function extent(layout, count) {
  return { height: Math.ceil(count / columnsOf(layout)) * layout.height }
}

const gridRows = { extent, place, ranksIn }

export { gridRows }
