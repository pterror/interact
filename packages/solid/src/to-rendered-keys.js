/**
 * A Solid signal or memo of keys as RenderedKeys, for a list whose keys Solid holds.
 */

/** @import { Accessor } from 'solid-js' */
/** @import { Adapter } from './adapter.js' */

import { toObservableWith } from './to-observable.js'

/**
 * Keys now, and hearing them change
 * @template K
 * @typedef {Readonly<{ keys: () => readonly K[], watch: (listener: () => void) => () => void }>} RenderedKeys
 */

/**
 * `toRenderedKeys` for a version of Solid
 * @param {Adapter} solid - The version's adapter
 * @returns {<K>(accessor: Accessor<readonly K[]>) => RenderedKeys<K>} Keys in a signal or memo as RenderedKeys
 */
function toRenderedKeysWith(solid) {
  const toObservable = toObservableWith(solid)
  /**
   * Keys in a signal or memo as RenderedKeys
   * @template K
   * @param {Accessor<readonly K[]>} accessor - The keys, in order, each once
   * @returns {RenderedKeys<K>} The keys now, and hearing them change
   */
  const toRenderedKeys = (accessor) => {
    const observable = toObservable(accessor)
    return { keys: observable.get, watch: observable.watch }
  }
  return toRenderedKeys
}

export { toRenderedKeysWith }
