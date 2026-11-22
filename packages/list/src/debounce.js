/**
 * A value handed on once it has stopped changing for a while, so a change made in many small steps (typing) is handed
 * on once, after a pause. `flush` hands on a change still waiting now (a field losing focus); `stop` drops it.
 */

/** How long a value rests before it is handed on, in milliseconds **(P)** */
const DELAY_MS = 800

/**
 * @template T
 * @typedef {Readonly<{ get: () => T, watch: (listener: () => void) => () => void }>} Observable
 */

/**
 * @template T
 * @typedef {Readonly<{ value: Observable<T>, set: (value: T) => void, delay?: number }>} DebounceOptions
 */

/**
 * Hands on a value once it rests
 * @template T
 * @param {DebounceOptions<T>} options - The value, where it goes, and how long it rests first (default 800 ms)
 * @returns {Readonly<{ flush: () => void, pending: () => boolean, stop: () => void }>} Handing on what waits now,
 *   whether a change waits, and stopping
 */
function debounce({ delay = DELAY_MS, set, value }) {
  /** @type {ReturnType<typeof setTimeout> | undefined} */
  let timer = undefined
  const cancel = () => {
    clearTimeout(timer)
    timer = undefined
  }
  const flush = () => {
    if (timer === undefined) {
      return
    }
    cancel()
    set(value.get())
  }
  const unwatch = value.watch(() => {
    cancel()
    timer = setTimeout(flush, delay)
  })
  return {
    flush,
    stop() {
      cancel()
      unwatch()
    },
    pending: () => timer !== undefined,
  }
}

export { debounce }
