/**
 * Measures each drawn element's height and hands it on with its key and rank, when it changes size and when ranks
 * change, so heights follow their items.
 */

/**
 * @template K
 * @typedef {Readonly<{
 *   rank: Readonly<{ rank: (key: K) => number | undefined, watchRanks: (listener: () => void) => () => void }>,
 *   measure: (key: K, rank: number, height: number) => void,
 * }>} MeasureOptions
 */

/**
 * Measures elements that have a rank
 * @template K
 * @param {MeasureOptions<K>} options - Each drawn key's rank, and where heights go
 * @returns {Readonly<{ apply: (key: K, element: Element) => void, destroy: (key: K, element: Element) => void,
 *   watch: () => () => void }>} The facet; it never asks render to apply it again
 */
function measure({ measure: measured, rank }) {
  /** @type {Map<Element, K>} */
  const watched = new Map()
  /** @type {number | undefined} */
  let frame = undefined
  const report = () => {
    frame = undefined
    for (const [element, key] of watched) {
      const at = rank.rank(key)
      if (at !== undefined && element instanceof HTMLElement && element.isConnected) {
        measured(key, at, element.offsetHeight)
      }
    }
  }
  const schedule = () => {
    frame ??= requestAnimationFrame(report)
  }
  // Heights are handed on in the next frame: changing the layout inside the observer's callback would make it observe
  // again in the same frame, which browsers report as an error
  const observer =
    typeof ResizeObserver === 'undefined'
      ? undefined
      : new ResizeObserver(() => {
          schedule()
        })
  return {
    apply(key, element) {
      if (rank.rank(key) !== undefined && !watched.has(element)) {
        watched.set(element, key)
        observer?.observe(element)
      }
    },
    destroy(_key, element) {
      watched.delete(element)
      observer?.unobserve(element)
    },
    watch: () => rank.watchRanks(schedule),
  }
}

export { measure }
