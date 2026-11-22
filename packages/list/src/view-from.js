/**
 * A view counted from an edge that moves: the part of a scroll container's view that falls on a list placed somewhere
 * in its content, in pixels from the list's top, so several lists can share one scroller; or, for a list counted from
 * its bottom (a chat), in pixels up from the list's bottom.
 */

/**
 * @template T
 * @typedef {Readonly<{ get: () => T, watch: (listener: () => void) => () => void }>} Observable
 */

/**
 * @typedef {Readonly<{ start: number, end: number }>} Visible
 */

/**
 * @param {Readonly<{
 *   visible: Observable<Visible> & Readonly<{ scrollBy: (pixels: number) => void }>,
 *   top: Observable<number>,
 *   edge?: 'top' | 'bottom',
 * }>} options - The container's view, in pixels from its content's top; the list's edge in its content, its top or
 *   its bottom (`topIn`); and which edge that is (`top` by default)
 * @returns {Observable<Visible> & Readonly<{ scrollBy: (pixels: number) => void }>} The view from the list's edge, heard
 *   when either moves, and scrolling the container (counted from the bottom, a positive amount scrolls up)
 */
function viewFrom({ edge = 'top', top, visible }) {
  const up = edge === 'bottom'
  return {
    get() {
      const { end, start } = visible.get()
      const from = top.get()
      return up ? { end: from - start, start: from - end } : { end: end - from, start: start - from }
    },
    scrollBy: (pixels) => {
      visible.scrollBy(up ? -pixels : pixels)
    },
    watch(listener) {
      const stops = [visible.watch(listener), top.watch(listener)]
      return () => {
        for (const stop of stops) {
          stop()
        }
      }
    },
  }
}

export { viewFrom }
