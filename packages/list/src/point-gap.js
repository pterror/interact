/**
 * Where a drop at a point lands in a container whose items go anywhere (a freeform canvas): at the point, in the
 * container's own coordinates (its Frame), by the container. `innermostGap` picks, for a point, the container under it
 * that holds the others (a canvas inside a canvas), and asks that container's Gap.
 */

/** @typedef {Readonly<{ x: number, y: number }>} Point */

/**
 * @template K
 * @typedef {Readonly<{ key: K, from: Point }>} Pressed
 */

/**
 * A drop at a point in a container
 * @template K
 * @typedef {Readonly<{ target: K, point: Point }>} PointLanding
 */

/**
 * A point where it is
 * @param {Point} point - The point
 * @returns {Point} It
 */
function unsnapped(point) {
  return point
}

/**
 * Lands at the point
 * @template K
 * @param {Readonly<{ frame: Readonly<{ toLocal: (point: Point) => Point }>, target: K,
 *   snap?: (point: Point) => Point }>} options - The container's coordinates; its key; and where a point snaps to (a
 *   grid; default: where it is)
 * @returns {(point: Point) => PointLanding<K>} The Gap
 */
function pointGap({ frame, snap = unsnapped, target }) {
  return (point) => ({ point: snap(frame.toLocal(point)), target })
}

/**
 * Asks the Gap of the innermost container under the point
 * @template K
 * @template L
 * @param {Readonly<{ containerOf: (target: EventTarget | null) => K | undefined,
 *   gapIn: (container: K) => ((point: Point, drag: Pressed<K>) => L | undefined) | undefined }>} options - The
 *   innermost container an element is in (none outside every one); and a container's Gap
 * @returns {(point: Point, drag: Pressed<K>) => L | undefined} The Gap: none away from every container. The dragged
 *   item is passed over only if it takes no pointer hits while dragged (`pointer-events: none`, the app's)
 */
function innermostGap({ containerOf, gapIn }) {
  return (point, drag) => {
    const container = containerOf(document.elementFromPoint(point.x, point.y))
    return container === undefined ? undefined : gapIn(container)?.(point, drag)
  }
}

export { innermostGap, pointGap }
