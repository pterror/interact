/**
 * Places each element where the layout puts its position, so no element moves another. A position is whatever the
 * layout places by: a rank (rows, cards, radial), or the key itself (freeform, dock: `rank: (key) => key`). A list counted from its bottom (rank
 * 0 lowest, as a chat is) places from the container's bottom edge.
 */

/**
 * Where an item goes, in pixels: `y` from the container's edge the list is counted from to the item's edge on that
 * side; no width means as wide as `unsized` says, no height as tall as its content
 * @typedef {Readonly<{ x: number, y: number, width?: number, height?: number }>} Rect
 */

/**
 * @template K
 * @template [R=number]
 * @typedef {Readonly<{
 *   rank: Readonly<{ rank: (key: K) => R | undefined, watchRanks: (listener: () => void) => () => void }>,
 *   layout: Readonly<{ place: (rank: R) => Rect, watch: (listener: () => void) => () => void }>,
 *   edge?: 'top' | 'bottom',
 *   unsized?: 'stretch' | 'content',
 * }>} PlaceOptions
 */

/**
 * Places elements by position. The container is their containing block
 * @template K
 * @template [R=number]
 * @param {PlaceOptions<K, R>} options - Each drawn key's position (its rank, or the key), the layout, and the edge the list is counted from (`top`
 *   by default; `bottom`, the layout's `y` read up from the container's bottom); and what a place with no width means:
 *   as wide as the container (`stretch`, the default, a list's rows) or as its content (`content`, a freeform canvas)
 * @returns {Readonly<{ apply: (key: K, element: Element) => void,
 *   watch: (listener: (keys?: readonly K[]) => void) => () => void }>} The facet
 */
function place({ edge = 'top', layout, rank, unsized = 'stretch' }) {
  return {
    apply(key, element) {
      const at = rank.rank(key)
      if (at === undefined || !(element instanceof HTMLElement)) {
        return
      }
      const { height, width, x, y } = layout.place(at)
      const { style } = element
      style.position = 'absolute'
      style.boxSizing = 'border-box'
      style.setProperty(edge, `${String(y)}px`)
      style.left = `${String(x)}px`
      if (height === undefined) {
        style.removeProperty('height')
      } else {
        style.height = `${String(height)}px`
      }
      if (width === undefined) {
        if (unsized === 'stretch') {
          style.right = '0'
        } else {
          style.removeProperty('right')
        }
        style.removeProperty('width')
      } else {
        style.removeProperty('right')
        style.width = `${String(width)}px`
      }
    },
    watch(listener) {
      const stops = [
        rank.watchRanks(() => {
          listener()
        }),
        layout.watch(() => {
          listener()
        }),
      ]
      return () => {
        for (const stop of stops) {
          stop()
        }
      }
    },
  }
}

export { place }
