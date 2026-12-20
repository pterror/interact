/**
 * Items at ranks, from indexed items (indexed-items.js).
 */

/** @typedef {number} u32 */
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
 * A local ItemsAt implementation over a collection `C`: the items from rank `from` up to `to`
 * @template C
 * @typedef {(collection: C, from: i53, to: i53) => readonly ItemId[]} ItemsAt
 */

/** A move that moves nothing */
const STAY = { from: -1, item: 0, to: -1 }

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
 * @param {IndexedItems} indexed - The items
 * @param {i53} from - The first rank
 * @param {i53} to - The rank after the last
 * @returns {readonly ItemId[]} The items in the order now from rank `from` up to `to`; fewer where the items end
 */
function indexedItemsAt(indexed, from, to) {
  const { items, moves } = indexed
  const first = Math.min(Math.max(from, 0), items.length)
  const ranked = items.slice(first, Math.max(to, 0))
  if (moves.length === 0) {
    return ranked
  }
  return ranked.map((item, /** @type {u32} */ at) => itemAt(indexed, first + at) ?? item)
}

export { indexedItemsAt }
