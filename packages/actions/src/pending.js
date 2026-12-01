/**
 * What is pending, cancelled latest first: an argument being asked for, an action running, anything the app starts
 * that a person may call off. Escape is the app's: it binds a command that cancels, which applies only while something
 * is pending, so Escape goes on to whatever else takes it otherwise.
 */

/**
 * One piece of pending work: the signal it stops on, and saying it is done
 * @typedef {Readonly<{ signal: AbortSignal, done: () => void }>} Work
 */

/**
 * Keeps what is pending
 * @returns {Readonly<{
 *   start: () => Work,
 *   cancel: () => boolean,
 *   active: Readonly<{ get: () => boolean, watch: (listener: () => void) => () => void }>,
 * }>} Starting a piece of work; cancelling the latest still pending (whether there was one); and whether anything is
 *   pending, heard as it changes
 */
function pending() {
  /** @type {AbortController[]} */
  const stack = []
  /** @type {Set<() => void>} */
  const listeners = new Set()
  /**
   * @param {AbortController} work - Work no longer pending
   * @returns {void}
   */
  const remove = (work) => {
    const at = stack.indexOf(work)
    if (at === -1) {
      return
    }
    stack.splice(at, 1)
    if (stack.length === 0) {
      for (const listener of listeners) {
        listener()
      }
    }
  }
  return {
    active: {
      get: () => stack.length > 0,
      watch(listener) {
        listeners.add(listener)
        return () => {
          listeners.delete(listener)
        }
      },
    },
    cancel() {
      const latest = stack.at(-1)
      if (latest === undefined) {
        return false
      }
      remove(latest)
      latest.abort()
      return true
    },
    start() {
      const work = new AbortController()
      stack.push(work)
      if (stack.length === 1) {
        for (const listener of listeners) {
          listener()
        }
      }
      return {
        done() {
          remove(work)
        },
        signal: work.signal,
      }
    },
  }
}

export { pending }
