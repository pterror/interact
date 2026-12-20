/**
 * The Neighbor the ready tabs are wired with: over indexed items (behavior's indexed-items.js) that are never
 * reordered, wrapping at the ends, as the APG's tabs do: on from the last is the first, and back from the first the
 * last, and a longer move goes round as many times as it takes. From no item, it counts from an edge and stops there,
 * as `edge` moves ask. A disabled tab is passed over: it is never a neighbor.
 */

/** @import { IndexedItems } from '@pterror/interact-behavior/indexed-items' */
/** @import { ItemId } from '@pterror/interact-behavior/view' */

/** @typedef {number} i32 */
/** @typedef {number} i53 */

/**
 * @param {IndexedItems} indexed - The tabs, in order
 * @param {ItemId | null} from - Where to count from
 * @param {i32} by - How far, back if negative, counting only the tabs that aren't disabled
 * @returns {ItemId | null} The neighbor; `null` only when every tab is disabled (or there are none)
 */
function tabsNeighbor(indexed, from, by) {
  const { items, disabled } = indexed
  /** @type {i53} */
  const count = items.length
  /** @type {i53} */
  const enabled = disabled.filter((one) => !one).length
  if (enabled === 0) {
    return null
  }
  /** @type {i53} */
  const at = from === null ? -1 : items.indexOf(from)
  if (by === 0 && at !== -1) {
    return items[at] ?? null
  }
  /** @type {i32} */
  const toward = by < 0 ? -1 : 1
  if (at === -1) {
    // From no tab: count from the edge (a move of none lands on the first), stopping at the last tab there is
    /** @type {i53} */
    const wanted = Math.min(Math.max(Math.abs(by), 1), enabled)
    /** @type {i53} */
    let seen = 0
    /** @type {i53} */
    let rank = toward < 0 ? count : -1
    while (seen < wanted) {
      rank = Math.min(Math.max(rank + toward, 0), count - 1)
      if (!(disabled[rank] ?? false)) {
        seen = Math.min(seen + 1, wanted)
      }
    }
    return items[rank] ?? null
  }
  // Round as many times as it takes: a whole turn over the enabled tabs comes back where it started
  /** @type {i53} */
  const wanted = ((Math.abs(by) - 1) % enabled) + 1
  /** @type {i53} */
  let seen = 0
  /** @type {i53} */
  let rank = at
  while (seen < wanted) {
    /** @type {i53} */
    const stepped = Math.min(Math.max(rank + toward, -1), count)
    rank = stepped === count ? 0 : stepped === -1 ? count - 1 : stepped
    if (!(disabled[rank] ?? false)) {
      seen = Math.min(seen + 1, wanted)
    }
  }
  return items[rank] ?? null
}

export { tabsNeighbor }
