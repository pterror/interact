/**
 * Neighbors in indexed items (indexed-items.js), stopping at the ends: the item counted from is looked up rather than
 * looked for.
 */

/** @typedef {number} i32 */
/** @typedef {number} i53 */

/**
 * An item's identity. Opaque: compared with `===`, never read into
 * @typedef {string | number} ItemId
 */

/**
 * One item moved: the item at rank `from` taken out and `item` put in its place at rank `to`, the items between
 * closing up behind it. `item` is the item as the change gave it, which is the one taken out, though maybe written
 * otherwise (`-0` for `0`)
 * @typedef {Readonly<{ from: i53, to: i53, item: ItemId }>} Move
 */

/**
 * Items in an order, with what makes finding one cheap. `items` is the order it was indexed in, `labels` each of those
 * items' text as written, `texts` the same lowercased, `disabled` whether each is disabled (the indexed Neighbor and
 * Find pass over a disabled item), and `ranks` each item's first rank there, by the item's text (`3` and `'3'` share
 * it, and `items` tells them apart). `unique` is whether each item is found at its own rank, as `indexOf` finds it: no
 * item in `items` twice, and no `NaN`. The order now is `items` with `moves` made after, in turn; only a `unique`
 * index has moves
 * @typedef {Readonly<{
 *   items: readonly ItemId[],
 *   labels: readonly string[],
 *   texts: readonly string[],
 *   disabled: readonly boolean[],
 *   ranks: Readonly<Record<string, i53>>,
 *   unique: boolean,
 *   moves: readonly Move[],
 * }>} IndexedItems
 */

/**
 * A local Neighbor implementation over a collection `C`: the item `by` items on from `from`
 * @template C
 * @typedef {(collection: C, from: ItemId | null, by: i32) => ItemId | null} Neighbor
 */

/** A move that moves nothing */
const STAY = { from: -1, item: 0, to: -1 }

/**
 * @param {IndexedItems} indexed - The items
 * @param {ItemId} item - An item
 * @returns {i53} Its first rank in the order indexed, or -1 if it isn't there
 */
function indexedRank(indexed, item) {
  const { items, ranks } = indexed
  /** @type {i53} */
  const at = Object.hasOwn(ranks, item) ? (ranks[item] ?? -1) : -1
  return at === -1 || (items[at] ?? null) === item ? at : items.indexOf(item)
}

/**
 * @param {readonly Move[]} moves - Moves, in turn
 * @param {i53} rank - A rank before them
 * @returns {i53} The rank the item there has after them
 */
function rankAfter(moves, rank) {
  /** @type {i53} */
  let at = rank
  /** @type {i53} */
  let step = 0
  while (step < moves.length) {
    const { from, to } = moves[step] ?? STAY
    if (at === from) {
      at = to
    } else if (from < to) {
      at = at > from && at <= to ? at - 1 : at
    } else {
      at = at >= to && at < from ? at + 1 : at
    }
    step += 1
  }
  return at
}

/**
 * @param {IndexedItems} indexed - The items
 * @param {i53} rank - A rank in the order now
 * @returns {ItemId | null} The item there, as the last move putting it there gave it; `null` past the ends
 */
function itemAt(indexed, rank) {
  const { items, moves } = indexed
  /** @type {i53} */
  let at = rank
  /** @type {i53} */
  let step = moves.length - 1
  while (step >= 0) {
    const { from, item, to } = moves[step] ?? STAY
    if (at === to) {
      return item
    }
    if (from < to) {
      at = at >= from && at < to ? at + 1 : at
    } else {
      at = at > to && at <= from ? at - 1 : at
    }
    step -= 1
  }
  return items[at] ?? null
}

/**
 * @param {readonly Move[]} moves - Moves, in turn
 * @param {i53} rank - A rank after them
 * @returns {i53} The rank the item there had before them
 */
function rankBefore(moves, rank) {
  /** @type {i53} */
  let at = rank
  /** @type {i53} */
  let step = moves.length - 1
  while (step >= 0) {
    const { from, to } = moves[step] ?? STAY
    if (at === to) {
      at = from
    } else if (from < to) {
      at = at >= from && at < to ? at + 1 : at
    } else {
      at = at > to && at <= from ? at - 1 : at
    }
    step -= 1
  }
  return at
}

/**
 * @param {IndexedItems} indexed - The items
 * @param {i53} rank - A rank in the order now, within the items
 * @returns {boolean} Whether the item there can be made active
 */
function enabledAt(indexed, rank) {
  const { disabled, moves } = indexed
  return !(disabled[moves.length === 0 ? rank : rankBefore(moves, rank)] ?? false)
}

/**
 * The item `by` enabled items on from `from`, over the order now: as `arrayNeighbor` gives it where no item is
 * disabled, passing over disabled items and stopping at the last enabled one toward the end. Where none is enabled
 * that way, `from` itself if it is enabled, else the nearest enabled item the other way; `null` only where no item is
 * enabled
 * @param {IndexedItems} indexed - The items
 * @param {ItemId | null} from - Where to count from
 * @param {i32} by - How far, back if negative
 * @returns {ItemId | null} The neighbor
 */
function indexedNeighbor(indexed, from, by) {
  const count = indexed.items.length
  const at = from === null ? -1 : indexedRank(indexed, from)
  const start = at !== -1 ? rankAfter(indexed.moves, at) : by < 0 ? count : -1
  /** @type {i32} */
  const toward = by < 0 ? -1 : 1
  /** @type {i53} */
  let left = by < 0 ? -by : by
  /** @type {i53} */
  let found = at !== -1 && enabledAt(indexed, start) ? start : -1
  /** @type {i53} */
  let rank = Math.min(Math.max(start + toward, -1), count)
  while (left > 0 && rank >= 0 && rank < count) {
    if (enabledAt(indexed, rank)) {
      found = rank
      left -= 1
    }
    rank = Math.min(Math.max(rank + toward, -1), count)
  }
  rank = Math.min(Math.max(start - toward, 0), count - 1)
  while (found === -1 && rank >= 0 && rank < count) {
    if (enabledAt(indexed, rank)) {
      found = rank
    }
    rank = Math.min(Math.max(rank - toward, -1), count)
  }
  return found === -1 ? null : itemAt(indexed, found)
}

export { indexedNeighbor }
