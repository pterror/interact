/**
 * A layout where each item is wherever it was put, by key, kept in memory: a freeform canvas. It is a Place by key,
 * for place() with each key as its own position (`rank: { rank: (key) => key, ... }`) and `unsized: 'content'`. An app that keeps positions
 * elsewhere (on its server) gives its own implementation of the same shape.
 */

/**
 * Where an item goes, in pixels in its container; no width or height means its own size
 * @typedef {Readonly<{ x: number, y: number, width?: number, height?: number }>} Rect
 */

/**
 * Holds positions
 * @template K
 * @param {Iterable<readonly [K, Rect]>} [initial] - Each item's position to start with
 * @returns {Readonly<{
 *   place: (key: K) => Rect,
 *   watch: (listener: (keys?: readonly K[]) => void) => () => void,
 *   set: (key: K, rect: Rect) => void,
 *   moveTo: (key: K, point: Readonly<{ x: number, y: number }>) => void,
 *   moveBy: (key: K, dx: number, dy: number) => void,
 *   delete: (key: K) => void,
 * }>} The Place (an item put nowhere is at the origin); putting an item; moving it to a point or by an amount, its
 *   size kept; and forgetting it. Listeners hear the keys that moved
 */
function freeform(initial = []) {
  /** @type {Map<K, Rect>} */
  const rects = new Map(initial)
  /** @type {Set<(keys?: readonly K[]) => void>} */
  const listeners = new Set()
  /**
   * @param {K} key - What moved
   * @returns {void}
   */
  const tell = (key) => {
    for (const listener of listeners) {
      listener([key])
    }
  }
  /**
   * @param {K} key - The item
   * @param {Rect} rect - Where it goes
   * @returns {void}
   */
  const set = (key, rect) => {
    rects.set(key, rect)
    tell(key)
  }
  /** @type {(key: K) => Rect} */
  const place = (key) => rects.get(key) ?? { x: 0, y: 0 }
  return {
    delete(key) {
      if (rects.delete(key)) {
        tell(key)
      }
    },
    moveBy(key, dx, dy) {
      const rect = place(key)
      set(key, { ...rect, x: rect.x + dx, y: rect.y + dy })
    },
    moveTo(key, { x, y }) {
      set(key, { ...place(key), x, y })
    },
    place,
    set,
    watch(listener) {
      listeners.add(listener)
      return () => {
        listeners.delete(listener)
      }
    },
  }
}

export { freeform }
