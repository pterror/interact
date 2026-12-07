/**
 * Seeded random numbers for property tests, so that every run of a seed is the same.
 */

/**
 * mulberry32
 * @param {number} seed - The seed
 * @returns {() => number} Numbers in [0, 1)
 */
function random(seed) {
  let a = seed >>> 0
  return () => {
    a = (a + 1_831_565_813) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4_294_967_296
  }
}

/**
 * @param {() => number} draw - Random numbers
 * @param {number} count - How many to choose from
 * @returns {number} An integer in [0, count)
 */
function below(draw, count) {
  return Math.floor(draw() * count)
}

/**
 * @template T
 * @param {() => number} draw - Random numbers
 * @param {readonly T[]} items - Items, at least one
 * @returns {T} One of them
 */
function pick(draw, items) {
  const item = items[below(draw, items.length)]
  if (item === undefined) {
    throw new Error('nothing to pick from')
  }
  return item
}

export { below, pick, random }
