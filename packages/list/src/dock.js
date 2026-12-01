/**
 * A layout docking items to the sides of a container, in order: each takes its extent along its side from what the
 * items before it left, and an item docked to `fill` takes what is left (a dock of panels, a window manager's struts).
 * It is a Place by key, for place() with each key as its own position.
 */

/** @typedef {'left' | 'right' | 'top' | 'bottom' | 'fill'} Side */

/**
 * @typedef {Readonly<{ x: number, y: number, width: number, height: number }>} Rect
 */

/**
 * @template K
 * @typedef {Readonly<{
 *   keys: () => readonly K[],
 *   size: () => Readonly<{ width: number, height: number }>,
 *   sideOf: (key: K) => Side,
 *   extentOf: (key: K) => number,
 *   watch: (listener: () => void) => () => void,
 * }>} DockOptions
 */

/**
 * Docks items
 * @template K
 * @param {DockOptions<K>} options - The items, in docking order; the container's size; each item's side, and its
 *   extent across that side in px (ignored for `fill`); and hearing any of these change
 * @returns {Readonly<{ place: (key: K) => Rect, watch: (listener: () => void) => () => void }>} The Place: an item
 *   docked nowhere, or past the space, is empty at the corner it would have had
 */
function dock({ extentOf, keys, sideOf, size, watch }) {
  /**
   * @returns {Map<K, Rect>} Every item's place now
   */
  const layout = () => {
    const { height, width } = size()
    let left = 0
    let top = 0
    let right = width
    let bottom = height
    /** @type {Map<K, Rect>} */
    const placed = new Map()
    for (const key of keys()) {
      const side = sideOf(key)
      const room = { across: right - left, down: bottom - top }
      const extent = Math.max(
        0,
        side === 'fill' ? 0 : Math.min(extentOf(key), side === 'left' || side === 'right' ? room.across : room.down),
      )
      if (side === 'left') {
        placed.set(key, { height: room.down, width: extent, x: left, y: top })
        left += extent
      } else if (side === 'right') {
        right -= extent
        placed.set(key, { height: room.down, width: extent, x: right, y: top })
      } else if (side === 'top') {
        placed.set(key, { height: extent, width: room.across, x: left, y: top })
        top += extent
      } else if (side === 'bottom') {
        bottom -= extent
        placed.set(key, { height: extent, width: room.across, x: left, y: bottom })
      } else {
        placed.set(key, { height: room.down, width: room.across, x: left, y: top })
      }
    }
    return placed
  }
  return {
    place: (key) => layout().get(key) ?? { height: 0, width: 0, x: 0, y: 0 },
    watch,
  }
}

export { dock }
