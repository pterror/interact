/**
 * A layout of rows as tall as their content: RanksIn, Place, PlaceStarts and Extent over it. Each row is taken to be
 * an estimated height until it is measured. Only measured rows cost anything; the rest are worked out from the
 * estimate, so the list can be any length. A height is kept with the item it was measured for, at the rank that item
 * was last seen at, so it moves with its item when the list changes; an item measured at a rank another held displaces
 * it.
 */

/** @typedef {number} i53 */

/**
 * An item's identity. Opaque: compared with `===`, never read into
 * @typedef {string | number} ItemId
 */

/**
 * A row measured: its item, rank and height, and how much taller than the estimate the rows measured before it are
 * in all (`before`, in pixels; negative if shorter)
 * @typedef {Readonly<{ item: ItemId, rank: i53, height: number, before: number }>} Measured
 */

/**
 * The estimated height, and the rows measured, in rank order
 * @typedef {Readonly<{ estimate: number, measured: readonly Measured[] }>} MeasuredRows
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
 * @param {number} estimate - The height, in pixels, a row is taken to be until it is measured
 * @returns {MeasuredRows} The layout, with nothing measured
 */
function empty(estimate) {
  return { estimate, measured: [] }
}

/**
 * @param {MeasuredRows} layout - The layout
 * @param {ItemId} item - The item measured
 * @param {i53} rank - Its rank now
 * @param {number} height - Its height, in pixels
 * @returns {MeasuredRows} The layout with it measured
 */
function measure(layout, item, rank, height) {
  if (layout.measured.some((one) => one.item === item && one.rank === rank && one.height === height)) {
    return layout
  }
  const rest = layout.measured.filter((one) => one.item !== item && one.rank !== rank)
  const at = rest.findIndex((one) => one.rank > rank)
  const entry = { before: 0, height, item, rank }
  const placed = at === -1 ? [...rest, entry] : [...rest.slice(0, at), entry, ...rest.slice(at)]
  const { estimate } = layout
  const summed = placed.reduce(
    (/** @type {Readonly<{ extra: number, rows: readonly Measured[] }>} */ done, one) => ({
      extra: done.extra + one.height - estimate,
      rows: [...done.rows, { ...one, before: done.extra }],
    }),
    { extra: 0, rows: [] },
  )
  return { estimate, measured: summed.rows }
}

/**
 * @param {MeasuredRows} layout - The layout
 * @param {i53} rank - A rank
 * @returns {number} How much taller than the estimate the rows measured before it are, in all
 */
function extraBefore(layout, rank) {
  const { measured } = layout
  let low = -1
  let high = measured.length - 1
  while (low < high) {
    const middle = Math.ceil((low + high) / 2)
    const row = measured[middle]
    if (row !== undefined && row.rank < rank) {
      low = middle
    } else {
      high = middle - 1
    }
  }
  const last = measured[low]
  return last === undefined ? 0 : last.before + last.height - layout.estimate
}

/**
 * @param {MeasuredRows} layout - The layout
 * @param {i53} rank - A row
 * @returns {number} Where it starts, in pixels
 */
function top(layout, rank) {
  return rank * layout.estimate + extraBefore(layout, rank)
}

/**
 * @param {MeasuredRows} layout - The layout
 * @param {number} y - A pixel
 * @param {i53} count - How many rows there are
 * @returns {i53} The first rank whose row ends after it, within `[0, count]`
 */
function rankAt(layout, y, count) {
  /** @type {i53} */
  let low = 0
  /** @type {i53} */
  let high = count
  while (low < high) {
    const middle = Math.floor((low + high) / 2)
    if (top(layout, middle + 1) <= y) {
      low = middle + 1
    } else {
      high = middle
    }
  }
  return low
}

/**
 * @param {MeasuredRows} layout - The layout
 * @param {number} start - The first pixel in view
 * @param {number} end - The pixel after the last in view
 * @param {i53} count - How many rows there are
 * @returns {Readonly<{ from: i53, to: i53 }>} The ranks of the rows in view, from `from` up to `to`, within `[0, count]`
 */
function ranksIn(layout, start, end, count) {
  return {
    from: rankAt(layout, Math.max(start, 0), count),
    to: Math.min(rankAt(layout, Math.max(end - 1, 0), count) + 1, count),
  }
}

/**
 * @param {MeasuredRows} layout - The layout
 * @param {i53} rank - A row
 * @returns {Rect} Where it goes: its height is its content's
 */
function place(layout, rank) {
  return { height: null, width: null, x: 0, y: top(layout, rank) }
}

/**
 * @param {MeasuredRows} layout - The layout
 * @param {readonly i53[]} ranks - Rows
 * @returns {readonly PlaceStart[]} Where each starts, in pixels
 */
function placeStarts(layout, ranks) {
  return ranks.map((/** @type {i53} */ rank) => ({ rank, start: top(layout, rank) }))
}

/**
 * @param {MeasuredRows} layout - The layout
 * @param {i53} count - How many rows there are
 * @returns {Readonly<{ height: number }>} The size of them all
 */
function extent(layout, count) {
  return { height: top(layout, count) }
}

const measuredRows = { empty, extent, measure, place, placeStarts, ranksIn }

export { measuredRows }
