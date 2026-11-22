/**
 * Whether each key continues the run of the key before it: the two belong together by the app's own measure (one
 * author, close in time). A run has no header and no element of its own; this is a Test, for `mark`.
 */

/**
 * A key's neighbour (`undefined`: not known yet; a key of none: there is none), and hearing the keys whose neighbour
 * changed (none: any)
 * @template K
 * @typedef {Readonly<{
 *   of: (key: K) => Readonly<{ key: K | undefined }> | undefined,
 *   watch: (listener: (keys?: readonly K[]) => void) => () => void,
 * }>} Adjacent
 */

/**
 * Whether a key belongs with the key before it, now (false while what it depends on isn't known), and hearing the
 * keys whose item changed (none: any)
 * @template K
 * @typedef {Readonly<{
 *   sameRun: (before: K, key: K) => boolean,
 *   watch: (listener: (keys?: readonly K[]) => void) => () => void,
 * }>} SameRun
 */

/**
 * @template K
 * @typedef {Readonly<{ before: Adjacent<K>, sameRun: SameRun<K> }>} RunsOptions
 */

/**
 * Tests whether a key continues a run
 * @template K
 * @param {RunsOptions<K>} options - Each key's neighbour before it, and whether two keys belong together
 * @returns {Readonly<{ has: (key: K) => boolean, watch: (listener: (keys?: readonly K[]) => void) => () => void }>}
 *   The test
 */
function runs({ before, sameRun }) {
  return {
    has(key) {
      const near = before.of(key)?.key
      return near !== undefined && sameRun.sameRun(near, key)
    },
    watch(listener) {
      const stops = [
        before.watch((keys) => {
          listener(keys)
        }),
        // An item that changed changes the answer for the key after it too, which isn't known here
        sameRun.watch(() => {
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

export { runs }
