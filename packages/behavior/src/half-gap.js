/**
 * A Gap by halves: a drag lands before or after the item under the pointer, by which half of it the pointer is in.
 */

/**
 * An item's identity. Opaque: compared with `===`, never read into
 * @typedef {string | number} ItemId
 */

/**
 * A point, in the renderer's units
 * @typedef {Readonly<{ x: number, y: number }>} Point
 */

/**
 * Where an item is, in the same units as the point
 * @typedef {Readonly<{ item: ItemId, x: number, y: number, width: number, height: number }>} ItemRect
 */

/**
 * Next to `target`, after it or before it
 * @typedef {Readonly<{ target: ItemId, after: boolean }>} ListLanding
 */

/**
 * This Gap: a drag lands next to the item drawn topmost under the point, by `rects` and `axis`
 * @typedef {(rects: readonly ItemRect[], axis: 'x' | 'y', point: Point) => ListLanding | null} Gap
 */

/**
 * @param {readonly ItemRect[]} rects - Where the items are, in the order they are drawn (a later one over an earlier)
 * @param {'x' | 'y'} axis - Which way the items run: across (`x`) or down (`y`)
 * @param {Point} point - The pointer
 * @returns {ListLanding | null} Next to the item drawn topmost under the point: after it when the point is past its
 *   middle along `axis`. `null` away from every item
 */
function halfGap(rects, axis, point) {
  const under = rects.findLast(
    (one) => point.x >= one.x && point.x < one.x + one.width && point.y >= one.y && point.y < one.y + one.height,
  )
  if (under === undefined) {
    return null
  }
  const after = axis === 'y' ? point.y > under.y + under.height / 2 : point.x > under.x + under.width / 2
  return { after, target: under.item }
}

export { halfGap }
