/**
 * A Gap for a container whose items go anywhere (a freeform canvas): a drag lands at the point, in the container's own
 * coordinates.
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
 * The affine map from the renderer's units to a container's own coordinates: a point (x, y) is at
 * (a·x + c·y + e, b·x + d·y + f) in the container
 * @typedef {Readonly<{ a: number, b: number, c: number, d: number, e: number, f: number }>} ToLocal
 */

/**
 * At `point` in `target`, in `target`'s coordinates
 * @typedef {Readonly<{ target: ItemId, point: Point }>} PointLanding
 */

/**
 * This Gap: a drag lands at the point, in the coordinates of the container `target`
 * @typedef {(toLocal: ToLocal, target: ItemId, point: Point) => PointLanding} Gap
 */

/**
 * @param {ToLocal} toLocal - The container's coordinates
 * @param {ItemId} target - The container
 * @param {Point} point - The pointer
 * @returns {PointLanding} At the point, in the container
 */
function pointGap(toLocal, target, point) {
  return {
    point: {
      x: toLocal.a * point.x + toLocal.c * point.y + toLocal.e,
      y: toLocal.b * point.x + toLocal.d * point.y + toLocal.f,
    },
    target,
  }
}

export { pointGap }
