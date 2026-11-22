/**
 * An Observable as a Solid accessor, owned by the Solid owner it is made in: it stops listening when that owner is
 * disposed.
 */

/** @import { Accessor } from 'solid-js' */
/** @import { Adapter } from './adapter.js' */

import { onCleanup, untrack } from 'solid-js'

/**
 * `fromObservable` for a version of Solid
 * @param {Adapter} solid - The version's adapter
 * @returns {<T>(observable: Readonly<{ get: () => T, watch: (listener: () => void) => () => void }>) => Accessor<T>} A
 *   Observable as an accessor
 */
function fromObservableWith(solid) {
  /**
   * An Observable as an accessor
   * @template T
   * @param {Readonly<{ get: () => T, watch: (listener: () => void) => () => void }>} observable - The value, and hearing
   *   it change
   * @returns {Accessor<T>} The value, tracked; computations rerun only when it is another value
   */
  const fromObservable = (observable) => {
    const [value, setValue] = solid.signal(untrack(() => observable.get()))
    onCleanup(
      observable.watch(() => {
        setValue(untrack(() => observable.get()))
      }),
    )
    return value
  }
  return fromObservable
}

export { fromObservableWith }
