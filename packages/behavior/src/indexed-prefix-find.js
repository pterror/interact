/**
 * Finding indexed items (indexed-items.js) by the start of their text, ignoring case: the item looked from is looked
 * up, and the texts were lowercased when indexed, so looking makes nothing.
 */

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
 * items' text as written, `texts` the same lowercased, `disabled` whether each is disabled (which the indexed Neighbor
 * and Find count as any other: none is chosen, selected or activated), `groups` each one's group (`''`, or no entry:
 * none; listbox-groups.js), and `ranks` each item's first rank there, by the item's text (`3` and `'3'` share it, and
 * `items` tells them apart). `unique` is whether each item is found at its own rank, as `indexOf` finds it: no
 * item in `items` twice, and no `NaN`. The order now is `items` with `moves` made after, in turn; only a `unique`
 * index has moves
 * @typedef {Readonly<{
 *   items: readonly ItemId[],
 *   labels: readonly string[],
 *   texts: readonly string[],
 *   disabled: readonly boolean[],
 *   groups: readonly string[],
 *   ranks: Readonly<Record<string, i53>>,
 *   unique: boolean,
 *   moves: readonly Move[],
 * }>} IndexedItems
 */

/**
 * A local Find implementation over a collection `C`: the first item, going on and wrapping round, whose text matches
 * `prefix`, looking from `from` (from the item after it when `next`); `null` when none matches
 * @template C
 * @typedef {(collection: C, prefix: string, from: ItemId | null, next: boolean) => ItemId | null} Find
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
 * The first item, going on and wrapping round, whose text starts with `prefix`, ignoring case: looking from `from`
 * (from the item after it when `next`), or from the first item when `from` is `null` or not among the items. The
 * text is the one the items were indexed with: an item's identity (`indexItems`, as `idPrefixFind`) or its own
 * (`indexTextItems`, as `prefixFind`; `indexOptions`, its label). A disabled item is found as any other, the
 * APG keeping disabled items in a composite focusable
 * @param {IndexedItems} indexed - The items
 * @param {string} prefix - What the text starts with
 * @param {ItemId | null} from - Where to look from
 * @param {boolean} next - Whether to look from the item after `from`
 * @returns {ItemId | null} The item found; `null` when none matches
 */
function indexedPrefixFind(indexed, prefix, from, next) {
  const { items, moves, texts } = indexed
  const wanted = prefix.toLowerCase()
  const at = from === null ? -1 : indexedRank(indexed, from)
  /** @type {i53} */
  let rank = at === -1 ? 0 : next ? rankAfter(moves, at) + 1 : rankAfter(moves, at)
  /** @type {i53} */
  let left = items.length
  while (left > 0) {
    if (rank >= items.length) {
      rank = 0
    }
    const indexedAt = moves.length === 0 ? rank : rankBefore(moves, rank)
    if ((texts[indexedAt] ?? '').startsWith(wanted)) {
      return itemAt(indexed, rank)
    }
    rank += 1
    left -= 1
  }
  return null
}

export { indexedPrefixFind }
