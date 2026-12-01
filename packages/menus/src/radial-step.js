/**
 * Moving through a radial menu's slots, some of which may be empty: round the filled slots, as a Step (Tab and
 * Shift+Tab), and toward a direction (an arrow, a stroke), to the filled slot nearest it.
 */

/**
 * Steps over the slots
 * @template K
 * @param {() => readonly (K | undefined)[]} slots - The slots now, from the top on clockwise, an empty one undefined;
 *   their count is the circle's
 * @returns {Readonly<{ step: (from: K | undefined, by: number) => Promise<K | undefined>,
 *   toward: (slot: number) => K | undefined }>} The Step: `step(none, 1)` is the first filled slot, `step(none, -1)` the
 *   last, `step(k, n)` the filled slot `n` on round from `k`; and the filled slot nearest a slot, clockwise first at
 *   each distance
 */
function radialStep(slots) {
  return {
    step(from, by) {
      /** @type {K[]} */
      const filled = []
      for (const key of slots()) {
        if (key !== undefined) {
          filled.push(key)
        }
      }
      const at = from === undefined ? -1 : filled.indexOf(from)
      const start = at === -1 ? (by < 0 ? 0 : -1) : at
      return Promise.resolve(
        filled.length === 0 ? undefined : filled[(((start + by) % filled.length) + filled.length) % filled.length],
      )
    },
    toward(slot) {
      const all = slots()
      const count = all.length
      for (let distance = 0; distance <= count / 2; distance += 1) {
        const found = all[(slot + distance) % count] ?? all[(((slot - distance) % count) + count) % count]
        if (found !== undefined) {
          return found
        }
      }
      return undefined
    },
  }
}

export { radialStep }
