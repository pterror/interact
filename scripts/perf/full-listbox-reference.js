/**
 * C10's handwritten JavaScript reference (docs/architecture.md) for the full listbox ready to use
 * (packages/widgets/src/indexed-full-listbox.js), written by hand for speed from the listbox's source, its modules' and
 * its implementations' sources, without reading the generated code.
 *
 * Every question is answered in place, so nothing ever leaves the widget but changes, announcements, the typeahead
 * timer and the drag's requests of the renderer, and no module is ever left waiting: no route, queue or question id is
 * kept. The state is one mutable record, changed in place by `step`. The collection is indexed items
 * (behavior's indexed-items.js) and the order as it shows is too, as the `order` reader gives it: the app's, with each
 * reorder not yet settled kept as a move over it, folded into a new index once there are `MOVES` of them. An item's
 * rank is looked up in the index and carried through the moves, so a move, a search or a reorder costs the same at any
 * size. Range selection keeps its comparisons as the module does, because which of them are known decides where
 * `isSelected` is `null`, and finds each by the two items it compares.
 *
 * It has the generated module's interface: `init(params, host)`, `step(state, input, host)` returning the state, the
 * readers, and `effects`, the table of host methods by the effect each makes. What a reader returns is the state's
 * own, valid until the next step.
 */

/** @import { IndexedItems } from '../../packages/behavior/src/indexed-items.js' */
/** @import { OrderOp } from '../../packages/behavior/src/apply-order.js' */
/** @import { Interval, IntervalOp } from '../../packages/behavior/src/range-selection.js' */
/** @import { ItemId, Part, Ref, View } from '../../packages/behavior/src/view.js' */
/** @import { Rows } from '../../packages/behavior/src/rows.js' */
/** @import { Placed } from '../../packages/behavior/src/windowing.js' */
/** @import { FullListboxInput, FullListboxParams } from '../../packages/widgets/src/full-listbox.js' */

/**
 * Where an item is relative to each of others, as range selection keeps it
 * @typedef {Readonly<{ item: ItemId, others: readonly ItemId[], orders: readonly number[] }>} Placement
 */

/**
 * Range selection's placements, in its order, and where each item is against each other they place it, by the item
 * and the other, with how many placements tell it (each tells it the same: the order hasn't changed since)
 * @typedef {{ list: Placement[], orders: Map<ItemId, Map<ItemId, { order: number, count: number }>> }} Known
 */

/**
 * One item moved, as indexed items keep it: the item at rank `from` taken out and `item` put at rank `to`
 * @typedef {Readonly<{ from: number, item: ItemId, to: number }>} Move
 */

/**
 * The host: one method per effect, taking its fields in order
 * @typedef {Readonly<{
 *   setTimer: (at: number) => void,
 *   changeOrder: (id: number, op: OrderOp) => void,
 *   changeSelection: (id: number, op: IntervalOp) => void,
 *   announceMoved: (values: Readonly<{ item: ItemId, target: ItemId, after: boolean }>) => void,
 *   announceSelectedAll: (values: Readonly<{ count: number }>) => void,
 *   setPointerCapture: (pointer: number) => void,
 *   suppressActivation: (pointer: number) => void,
 * }>} ReferenceHost
 */

/** @typedef {FullListboxParams<IndexedItems, Rows>} ReferenceParams */
/** @typedef {FullListboxInput<IndexedItems>} ReferenceInput */

/**
 * The listbox's state. `collection` is the app's, `shown` the order as it shows. `seen` is the items range selection
 * was told are drawn, and `seenSet` the same items. The drag's press and pointer are valid while `phase` isn't idle
 * @typedef {{
 *   collection: IndexedItems,
 *   count: number,
 *   selected: readonly Interval[],
 *   shown: IndexedItems,
 *   orderChanges: { id: number, op: OrderOp }[],
 *   orderLast: number,
 *   chosenChanges: { id: number, op: IntervalOp }[],
 *   chosenLast: number,
 *   active: ItemId | null,
 *   anchor: ItemId | null,
 *   pause: number,
 *   prefix: string,
 *   until: number,
 *   now: number,
 *   intervals: readonly Interval[],
 *   seen: readonly ItemId[],
 *   seenSet: Set<ItemId>,
 *   known: Known,
 *   unanswered: readonly ItemId[],
 *   extending: ItemId | null,
 *   beforeExtending: readonly Interval[],
 *   layout: Rows,
 *   start: number,
 *   end: number,
 *   width: number,
 *   ranksFrom: number,
 *   ranksTo: number,
 *   overscan: number,
 *   wantedFrom: number,
 *   wantedTo: number,
 *   held: Placed[],
 *   tracked: { item: ItemId, rank: number | null }[],
 *   drawn: Placed[],
 *   phase: number,
 *   pointer: number,
 *   pressed: ItemId | null,
 *   fromX: number,
 *   fromY: number,
 *   pointX: number,
 *   pointY: number,
 *   landed: boolean,
 *   landingTarget: ItemId | null,
 *   landingAfter: boolean,
 *   threshold: number,
 *   pressStart: number,
 *   focus: Ref | null,
 *   toldTracked: readonly ItemId[],
 *   toldFrom: number,
 *   toldTo: number,
 *   toldDrawn: readonly ItemId[],
 * }} ReferenceState
 */

/** How many moves the order as it shows keeps before they are folded into a new index (apply-indexed-order.js) */
const MOVES = 32

const IDLE = 0
const PRESSED = 1
const MOVING = 2
/** Released over a landing, while the drop is made */
const DROPPING = 3

/** No move waits in range selection */
const NO_MOVE = 0
const TOGGLE = 1
const EXTEND = 2

/** @type {readonly ItemId[]} */
const NO_ITEMS = []

/**
 * @param {ItemId} a - An item
 * @param {ItemId} b - An item
 * @returns {boolean} Whether they are the same, as `includes` tells
 */
function sameValueZero(a, b) {
  // oxlint-disable-next-line no-self-compare -- `NaN` is the one item not equal to itself
  return a === b || (a !== a && b !== b)
}

/**
 * @param {IndexedItems} indexed - Indexed items
 * @param {ItemId} item - An item
 * @returns {number} Its first rank in the order indexed, as `indexOf` finds it, or -1
 */
function rankOf(indexed, item) {
  const { items } = indexed
  // An inherited property is never a number, so this needs no `hasOwn`
  const at = indexed.ranks[item]
  if (typeof at !== 'number') {
    return -1
  }
  return items[at] === item ? at : items.indexOf(item)
}

/**
 * @param {IndexedItems} indexed - Indexed items
 * @param {ItemId} item - An item
 * @returns {boolean} Whether it is among them, as `includes` tells
 */
function contains(indexed, item) {
  return rankOf(indexed, item) !== -1 || (Object.hasOwn(indexed.ranks, item) && indexed.items.includes(item))
}

/** A move that moves nothing */
const STAY = { from: -1, item: 0, to: -1 }

/**
 * @param {readonly Move[]} moves - Moves, in turn
 * @param {number} rank - A rank before them
 * @returns {number} The rank the item there has after them
 */
function rankAfter(moves, rank) {
  let at = rank
  for (const { from, to } of moves) {
    if (at === from) {
      at = to
    } else if (from < to) {
      if (at > from && at <= to) {
        at -= 1
      }
    } else if (at >= to && at < from) {
      at += 1
    }
  }
  return at
}

/**
 * @param {readonly Move[]} moves - Moves, in turn
 * @param {number} rank - A rank after them
 * @returns {number} The rank the item there had before them
 */
function rankBefore(moves, rank) {
  let at = rank
  for (let turn = moves.length - 1; turn >= 0; turn -= 1) {
    const { from, to } = moves[turn] ?? STAY
    if (at === to) {
      at = from
    } else if (from < to) {
      if (at >= from && at < to) {
        at += 1
      }
    } else if (at > to && at <= from) {
      at -= 1
    }
  }
  return at
}

/**
 * @param {IndexedItems} indexed - Indexed items
 * @param {number} rank - A rank in the order now
 * @returns {ItemId | null} The item there, as the last move putting it there gave it; `null` past the ends
 */
function itemAt(indexed, rank) {
  const { items, moves } = indexed
  let at = rank
  for (let turn = moves.length - 1; turn >= 0; turn -= 1) {
    const move = moves[turn] ?? STAY
    const { from, to } = move
    if (at === to) {
      return move.item
    }
    if (from < to) {
      if (at >= from && at < to) {
        at += 1
      }
    } else if (at > to && at <= from) {
      at -= 1
    }
  }
  return items[at] ?? null
}

/**
 * @param {IndexedItems} indexed - Indexed items
 * @param {ItemId} item - An item
 * @returns {number} Its rank in the order now, or -1
 */
function rankNow(indexed, item) {
  const at = rankOf(indexed, item)
  return at === -1 || indexed.moves.length === 0 ? at : rankAfter(indexed.moves, at)
}

/**
 * The columns indexed items carry beside their identities, rank by rank
 * @typedef {Readonly<{ labels: readonly string[], texts: readonly string[], disabled: readonly boolean[], groups: readonly string[] }>} Columns
 */

/**
 * @param {readonly ItemId[]} items - Items, in order
 * @param {Columns} columns - Their labels, texts lowercased and whether each is disabled
 * @returns {IndexedItems} The items indexed, with no moves
 */
function indexOrder(items, columns) {
  const last = items.length - 1
  const ranks = Object.fromEntries(items.map((item, at) => [items[last - at] ?? item, last - at]))
  const { disabled, groups, labels, texts } = columns
  /** @type {IndexedItems} */
  const made = { disabled, groups, items, labels, moves: [], ranks, texts, unique: true }
  for (const [at, item] of items.entries()) {
    if (rankOf(made, item) !== at) {
      return { ...made, unique: false }
    }
  }
  return made
}

/**
 * @param {IndexedItems} value - Indexed items with moves
 * @returns {IndexedItems} The order now, indexed anew
 */
function settled(value) {
  const items = [...value.items]
  for (const { from, item, to } of value.moves) {
    if (from < to) {
      items.copyWithin(from, from + 1, to + 1)
    } else {
      items.copyWithin(to + 1, to, from)
    }
    items[to] = item
  }
  return indexOrder(items, {
    disabled: movedColumn(value.disabled, value.moves),
    groups: value.groups.length === 0 ? [] : movedColumn(value.groups, value.moves),
    labels: movedColumn(value.labels, value.moves),
    texts: movedColumn(value.texts, value.moves),
  })
}

/**
 * @template T
 * @param {readonly T[]} column - A column of indexed items, rank by rank
 * @param {IndexedItems['moves']} moves - The moves made over them
 * @returns {T[]} The column in the order after the moves
 */
function movedColumn(column, moves) {
  const made = [...column]
  for (const { from, to } of moves) {
    const one = made[from]
    if (from < to) {
      made.copyWithin(from, from + 1, to + 1)
    } else {
      made.copyWithin(to + 1, to, from)
    }
    if (one !== undefined) {
      made[to] = one
    }
  }
  return made
}

/**
 * A reorder of items some of which are there twice, as apply-indexed-order.js makes it
 * @param {IndexedItems} value - The items
 * @param {OrderOp} op - The reorder
 * @returns {IndexedItems} The items after, indexed
 */
function reorderedTwice(value, op) {
  const { items } = value
  const rest = items.filter((one) => one !== op.item)
  const from = items.findIndex((one) => [op.item].includes(one))
  const at = rest.indexOf(op.target) + (op.after ? 1 : 0)
  rest.splice(at, 0, op.item)
  /**
   * @template T
   * @param {readonly T[]} column - A column of the items
   * @param {T} missing - What the item has in it when it isn't there
   * @returns {T[]} The column in the order after
   */
  const moved = (column, missing) => {
    const kept = column.filter((_, rank) => items[rank] !== op.item)
    kept.splice(at, 0, column[from] ?? missing)
    return kept
  }
  return indexOrder(rest, {
    disabled: moved(value.disabled, false),
    groups: value.groups.length === 0 ? [] : moved(value.groups, ''),
    labels: moved(value.labels, ''),
    texts: moved(value.texts, ''),
  })
}

/**
 * Applies a reorder to indexed items, as apply-indexed-order.js does: as a move over them where no item is there twice
 * @param {IndexedItems} value - The items
 * @param {OrderOp} op - The reorder
 * @returns {IndexedItems} The items after
 */
function applyOrder(value, op) {
  if (op.item === op.target || !contains(value, op.item) || !contains(value, op.target)) {
    return value
  }
  if (!value.unique) {
    return reorderedTwice(value, op)
  }
  const { moves } = value
  const from = rankAfter(moves, rankOf(value, op.item))
  const there = rankAfter(moves, rankOf(value, op.target))
  const to = (there > from ? there - 1 : there) + (op.after ? 1 : 0)
  const moved = { ...value, moves: [...moves, { from, item: op.item, to }] }
  return moved.moves.length < MOVES ? moved : settled(moved)
}

/**
 * @param {ReferenceState} s - The state
 * @param {ItemId} item - An item
 * @returns {number} Its rank in the order as it shows, or -1
 */
function rankIn(s, item) {
  return rankNow(s.shown, item)
}

/**
 * The indexed Neighbor: the item `by` on from `from`, stopping at the ends
 * @param {ReferenceState} s - The state
 * @param {ItemId | null} from - Where from
 * @param {number} by - How far
 * @returns {ItemId | null} The item
 */
function neighbor(s, from, by) {
  const { shown } = s
  const { length } = shown.items
  const at = from === null ? -1 : rankIn(s, from)
  const start = at !== -1 ? at : by < 0 ? length : -1
  const rank = Math.min(Math.max(start + by, 0), length - 1)
  return shown.moves.length === 0 ? (shown.items[rank] ?? null) : itemAt(shown, rank)
}

/**
 * The indexed Find: the first item, going on and wrapping round, whose text starts with `prefix` lowercased
 * @param {ReferenceState} s - The state
 * @param {string} prefix - The prefix
 * @param {ItemId | null} from - Where to look from
 * @param {boolean} next - Whether to look from the item after it
 * @returns {ItemId | null} The item found
 */
function find(s, prefix, from, next) {
  const { shown } = s
  const { items, moves, texts } = shown
  const wanted = prefix.toLowerCase()
  const at = from === null ? -1 : rankIn(s, from)
  const start = at === -1 ? 0 : next ? at + 1 : at
  const { length } = items
  if (moves.length === 0) {
    for (let rank = start; rank < length; rank += 1) {
      if ((texts[rank] ?? '').startsWith(wanted)) {
        return items[rank] ?? null
      }
    }
    for (let rank = 0; rank < start && rank < length; rank += 1) {
      if ((texts[rank] ?? '').startsWith(wanted)) {
        return items[rank] ?? null
      }
    }
    return null
  }
  let rank = start
  for (let left = length; left > 0; left -= 1) {
    if (rank >= length) {
      rank = 0
    }
    if ((texts[rankBefore(moves, rank)] ?? '').startsWith(wanted)) {
      return itemAt(shown, rank)
    }
    rank += 1
  }
  return null
}

/**
 * The order as it shows again: the app's, with the changes not yet settled applied in order
 * @param {ReferenceState} s - The state
 */
function reshow(s) {
  let shown = s.collection
  for (const change of s.orderChanges) {
    shown = applyOrder(shown, change.op)
  }
  s.shown = shown
}

/**
 * The ranks in view, from the rows' layout
 * @param {ReferenceState} s - The state
 */
function askRanks(s) {
  const { height } = s.layout
  if (!(height > 0)) {
    s.ranksFrom = 0
    s.ranksTo = 0
    return
  }
  const first = s.start / height
  const last = s.end / height
  s.ranksFrom = first >= 0 ? Math.min(Math.floor(first), s.count) : 0
  s.ranksTo = last >= 0 ? Math.min(Math.ceil(last), s.count) : 0
}

/**
 * What windowing draws: the window, with each tracked item added at its rank unless its rank or the item is drawn
 * @param {ReferenceState} s - The state
 */
function redraw(s) {
  /** @type {Placed[]} */
  const drawn = []
  for (const one of s.held) {
    if (one.rank >= s.wantedFrom && one.rank < s.wantedTo) {
      drawn.push(one)
    }
  }
  for (const one of s.tracked) {
    const { item, rank } = one
    if (rank !== null && !drawn.some((placed) => placed.rank === rank || placed.item === item)) {
      const at = drawn.findIndex((placed) => placed.rank > rank)
      drawn.splice(at === -1 ? drawn.length : at, 0, { item, rank })
    }
  }
  s.drawn = drawn
}

/**
 * The window's items, from the order as it shows
 * @param {ReferenceState} s - The state
 */
function askWindow(s) {
  const { shown } = s
  const { items } = shown
  const end = Math.min(Math.max(s.wantedTo, 0), items.length)
  const moved = shown.moves.length > 0
  /** @type {Placed[]} */
  const held = []
  for (let rank = Math.max(s.wantedFrom, 0); rank < end; rank += 1) {
    const item = moved ? itemAt(shown, rank) : items[rank]
    if (item !== undefined && item !== null) {
      held.push({ item, rank })
    }
  }
  s.held = held
}

/**
 * The order changed: the window and every tracked rank asked again
 * @param {ReferenceState} s - The state
 */
function windowChanged(s) {
  askWindow(s)
  for (const one of s.tracked) {
    const rank = rankIn(s, one.item)
    one.rank = rank === -1 ? null : rank
  }
  redraw(s)
}

/**
 * @param {ReferenceState} s - The state
 * @param {readonly ItemId[]} items - The items windowing keeps drawn now
 */
function track(s, items) {
  /** @type {{ item: ItemId, rank: number | null }[]} */
  const tracked = []
  for (const item of items) {
    if (!tracked.some((one) => one.item === item)) {
      const before = s.tracked.find((one) => one.item === item)
      if (before === undefined) {
        const rank = rankIn(s, item)
        tracked.push({ item, rank: rank === -1 ? null : rank })
      } else {
        tracked.push(before)
      }
    }
  }
  s.tracked = tracked
  redraw(s)
}

/**
 * @param {ReferenceState} s - The state
 * @param {number} from - The first rank in view
 * @param {number} to - The rank after the last
 */
function inView(s, from, to) {
  const screen = Math.max(to - from, 0)
  const wantedFrom = Math.max(from - screen * s.overscan, 0)
  const wantedTo = Math.max(to + screen * s.overscan, 0)
  if (wantedFrom === s.wantedFrom && wantedTo === s.wantedTo) {
    return
  }
  s.wantedFrom = wantedFrom
  s.wantedTo = wantedTo
  askWindow(s)
  redraw(s)
}

/**
 * @param {ReferenceState} s - The state
 * @param {ItemId} item - An item
 * @returns {number | null} Its rank, if it is drawn
 */
function drawnRank(s, item) {
  const found = s.drawn.find((one) => one.item === item)
  return found === undefined ? null : found.rank
}

/**
 * @param {readonly Interval[]} given - Intervals, latest last
 * @returns {readonly Interval[]} The intervals that select something of their own
 */
function trimmed(given) {
  let all = -1
  for (let at = given.length - 1; at >= 0; at -= 1) {
    const one = given[at]
    if (one?.from === null && one.to === null) {
      all = at
      break
    }
  }
  /** @type {Interval[]} */
  const kept = []
  for (let at = Math.max(all, 0); at < given.length; at += 1) {
    const one = given[at]
    if (one !== undefined) {
      let overridden = false
      for (let later = at + 1; later < given.length; later += 1) {
        const that = given[later]
        if (that !== undefined && that.from === one.from && that.to === one.to) {
          overridden = true
          break
        }
      }
      if (!overridden && (kept.length > 0 || one.selected)) {
        kept.push(one)
      }
    }
  }
  return kept
}

/**
 * @param {readonly Interval[]} one - Intervals
 * @param {readonly Interval[]} other - Intervals
 * @returns {boolean} Whether they are the same
 */
function sameIntervals(one, other) {
  if (one.length !== other.length) {
    return false
  }
  for (let at = 0; at < one.length; at += 1) {
    const a = one[at]
    const b = other[at]
    if (a === undefined || b === undefined || a.selected !== b.selected || a.from !== b.from || a.to !== b.to) {
      return false
    }
  }
  return true
}

/**
 * Adds a placement: where its item is against each of its others
 * @param {Known} known - Placements
 * @param {Placement} placed - The placement
 */
function place(known, placed) {
  known.list.push(placed)
  let mine = known.orders.get(placed.item)
  if (mine === undefined) {
    mine = new Map()
    known.orders.set(placed.item, mine)
  }
  for (const [at, other] of placed.others.entries()) {
    const pair = mine.get(other)
    if (pair === undefined) {
      mine.set(other, { count: 1, order: placed.orders[at] ?? 0 })
    } else {
      pair.count += 1
    }
  }
}

/**
 * Takes out what a placement dropped from the placements told
 * @param {Known} known - Placements
 * @param {Placement} dropped - The placement
 */
function unplace(known, dropped) {
  const mine = known.orders.get(dropped.item)
  for (const other of dropped.others) {
    const pair = mine?.get(other)
    if (pair !== undefined) {
      pair.count -= 1
      if (pair.count === 0) {
        mine?.delete(other)
      }
    }
  }
}

/**
 * Keeps the placements of the items given against any of the others given, in order
 * @param {Known} known - Placements
 * @param {(item: ItemId) => boolean} given - Whether an item is given
 * @param {readonly ItemId[]} against - The others
 */
function keepPlaced(known, given, against) {
  const others = new Set(against)
  /** @type {Map<readonly ItemId[], boolean>} */
  const meets = new Map()
  const { list } = known
  let kept = 0
  for (const one of list) {
    let meet = meets.get(one.others)
    if (meet === undefined) {
      meet = one.others.some((other) => others.has(other))
      meets.set(one.others, meet)
    }
    if (meet && given(one.item)) {
      list[kept] = one
      kept += 1
    } else {
      unplace(known, one)
    }
  }
  list.length = kept
}

/** @returns {Known} No placements */
function noPlacements() {
  return { list: [], orders: new Map() }
}

/**
 * @param {Known} known - Placements
 * @param {ItemId} a - An item
 * @param {ItemId} b - An item
 * @returns {number | null} Where `a` is relative to `b`, if known: as the first placement of either against the other
 *   tells, `a`'s first
 */
function orderOf(known, a, b) {
  if (a === b) {
    return 0
  }
  // oxlint-disable-next-line no-self-compare -- `NaN` is never found in a placement, as `===` finds items there
  if (a !== a || b !== b) {
    return null
  }
  const mine = known.orders.get(a)?.get(b)
  if (mine !== undefined) {
    return mine.order
  }
  const theirs = known.orders.get(b)?.get(a)
  return theirs === undefined ? null : 0 - theirs.order
}

/**
 * @param {Known} known - Placements
 * @param {Interval} interval - An interval
 * @param {ItemId} item - An item
 * @returns {boolean | null} Whether the interval holds the item, if known
 */
function holds(known, interval, item) {
  const { from, to } = interval
  if (from === item || to === item) {
    return true
  }
  if (from !== null && from === to) {
    return false
  }
  const lower = from === null ? 0 : orderOf(known, from, item)
  const upper = to === null ? 0 : orderOf(known, item, to)
  if ((lower !== null && lower > 0) || (upper !== null && upper > 0)) {
    return false
  }
  return lower === null || upper === null ? null : true
}

/**
 * @param {readonly Interval[]} intervals - The selection
 * @param {Known} known - Placements
 * @param {ItemId} item - An item
 * @returns {boolean | null} Whether it is selected, if known
 */
function membership(intervals, known, item) {
  for (let at = intervals.length - 1; at >= 0; at -= 1) {
    const one = intervals[at]
    if (one !== undefined) {
      const held = holds(known, one, item)
      if (held !== false) {
        return held === null ? null : one.selected
      }
    }
  }
  return false
}

/**
 * The selection changed: the change goes through the optimistic selection to the app
 * @param {ReferenceState} s - The state
 * @param {readonly Interval[]} after - The selection after
 * @param {IntervalOp} op - The change
 * @param {ReferenceHost} host - The host
 */
function changed(s, after, op, host) {
  if (sameIntervals(s.intervals, after)) {
    return
  }
  s.intervals = after
  const id = s.chosenLast + 1
  s.chosenLast = id
  s.chosenChanges.push({ id, op })
  host.changeSelection(id, op)
}

/**
 * Range selection's move, made: a toggle of `item`, or an extend from `anchor` to it
 * @param {ReferenceState} s - The state
 * @param {number} move - Which
 * @param {ItemId} item - Its item
 * @param {ItemId | null} anchor - Its anchor
 * @param {ReferenceHost} host - The host
 */
function runMove(s, move, item, anchor, host) {
  if (move === TOGGLE || anchor === null) {
    const selected = membership(s.intervals, s.known, item) === true
    s.extending = null
    changed(
      s,
      trimmed([...s.intervals, { from: item, selected: !selected, to: item }]),
      { from: item, to: item, type: selected ? 'remove' : 'add' },
      host,
    )
    return
  }
  const anchorFirst = (orderOf(s.known, anchor, item) ?? 0) <= 0
  const from = anchorFirst ? anchor : item
  const to = anchorFirst ? item : anchor
  if (s.extending === anchor) {
    const after = trimmed([...s.beforeExtending, { from, selected: true, to }])
    changed(s, after, { intervals: after, type: 'replace' }, host)
    return
  }
  s.beforeExtending = s.intervals
  s.extending = anchor
  changed(s, trimmed([...s.intervals, { from, selected: true, to }]), { from, to, type: 'add' }, host)
}

/**
 * @param {readonly ItemId[]} items - Items
 * @param {ItemId} item - An item
 * @returns {readonly ItemId[]} The items, with the item after them if it isn't among them
 */
function withItem(items, item) {
  return items.includes(item) ? items : [...items, item]
}

/**
 * The items range selection places against the others: the endpoints of intervals of more than one item, and the
 * anchor of the move that waits
 * @param {ReferenceState} s - The state
 * @param {ItemId | null} anchor - The anchor
 * @returns {ItemId[]} The items, each once
 */
function againstOf(s, anchor) {
  /** @type {ItemId[]} */
  const against = []
  for (const one of s.intervals) {
    if ((one.from === null || one.from !== one.to) && one.from !== null && !against.includes(one.from)) {
      against.push(one.from)
    }
  }
  for (const one of s.intervals) {
    if ((one.from === null || one.from !== one.to) && one.to !== null && !against.includes(one.to)) {
      against.push(one.to)
    }
  }
  if (anchor !== null && !against.includes(anchor)) {
    against.push(anchor)
  }
  return against
}

/**
 * @param {Known} known - Placements
 * @param {readonly ItemId[]} against - The others
 * @param {ItemId} item - An item
 * @returns {boolean} Whether the item's place against some other isn't known
 */
function unplaced(known, against, item) {
  return against.some((other) => other !== item && orderOf(known, other, item) === null)
}

/**
 * Range selection's settle, every comparison answered by the index at once: makes the move that waits once what it
 * needs is known, drops it if that can't be known, and places the items drawn (and the move's) against the others
 * @param {ReferenceState} s - The state
 * @param {number} move - The move that waits, if any
 * @param {ItemId | null} item - Its item
 * @param {ItemId | null} anchor - Its anchor, for an extend
 * @param {ReferenceHost} host - The host
 */
function settle(s, move, item, anchor, host) {
  let waiting = item === null ? NO_MOVE : move
  for (;;) {
    if (waiting !== NO_MOVE && item !== null) {
      const ready =
        waiting === TOGGLE || anchor === null
          ? membership(s.intervals, s.known, item) !== null
          : orderOf(s.known, anchor, item) !== null
      if (ready) {
        runMove(s, waiting, item, anchor, host)
        waiting = NO_MOVE
      } else if (s.unanswered.includes(item)) {
        waiting = NO_MOVE
      }
    }
    const items = waiting === NO_MOVE || item === null ? s.seen : withItem(s.seen, item)
    const extra = items === s.seen ? null : item
    const against = againstOf(s, waiting === EXTEND ? anchor : null)
    keepPlaced(s.known, (one) => s.seenSet.has(one) || (extra !== null && sameValueZero(one, extra)), against)
    const missing = items.filter((one) => !s.unanswered.includes(one) && unplaced(s.known, against, one))
    if (missing.length === 0) {
      return
    }
    const ranks = against.map((other) => rankIn(s, other))
    const comparable = !ranks.includes(-1)
    for (const one of missing) {
      const rank = rankIn(s, one)
      if (comparable && rank !== -1) {
        place(s.known, { item: one, orders: ranks.map((other) => Math.sign(rank - other)), others: against })
      }
    }
    s.unanswered = missing.filter((one) => unplaced(s.known, against, one))
  }
}

/**
 * The selection as it shows changed: the app's, with the changes not yet settled applied
 * @param {ReferenceState} s - The state
 * @param {ReferenceHost} host - The host
 */
function selectionShown(s, host) {
  /** @type {readonly Interval[]} */
  let value = s.selected
  for (const { op } of s.chosenChanges) {
    value =
      op.type === 'replace'
        ? trimmed(op.intervals)
        : trimmed([...value, { from: op.from, selected: op.type === 'add', to: op.to }])
  }
  s.unanswered = NO_ITEMS
  s.extending = null
  s.intervals = trimmed(value)
  settle(s, NO_MOVE, null, null, host)
}

/**
 * Selects from the anchor to the active option; with no anchor, the active option becomes it
 * @param {ReferenceState} s - The state
 * @param {ReferenceHost} host - The host
 */
function extendToActive(s, host) {
  const { active } = s
  if (active === null) {
    return
  }
  const anchor = s.anchor ?? active
  s.anchor = anchor
  s.unanswered = NO_ITEMS
  settle(s, EXTEND, active, anchor, host)
}

/**
 * Selects the option, or unselects it, and makes it the anchor
 * @param {ReferenceState} s - The state
 * @param {ItemId | null} item - The option
 * @param {ReferenceHost} host - The host
 */
function toggle(s, item, host) {
  if (item === null) {
    return
  }
  s.anchor = item
  s.unanswered = NO_ITEMS
  settle(s, TOGGLE, item, null, host)
}

/**
 * Where the drag would land, by halves of the option drawn topmost under the pointer
 * @param {ReferenceState} s - The state
 */
function aim(s) {
  if (s.phase !== MOVING) {
    return
  }
  const { height } = s.layout
  const x = s.pointX
  const y = s.pointY
  if (!(x >= 0 && x < s.width)) {
    return
  }
  for (let at = s.drawn.length - 1; at >= 0; at -= 1) {
    const one = s.drawn[at]
    if (one !== undefined) {
      const top = one.rank * height - s.start
      if (y >= top && y < top + height) {
        if (one.item === s.pressed) {
          s.landed = false
        } else {
          s.landed = true
          s.landingTarget = one.item
          s.landingAfter = y > top + height / 2
        }
        return
      }
    }
  }
}

/**
 * The order as it shows may have changed: windowing asks again, range selection forgets its comparisons, a drag aims
 * again
 * @param {ReferenceState} s - The state
 * @param {ReferenceHost} host - The host
 */
function orderChanged(s, host) {
  windowChanged(s)
  s.unanswered = NO_ITEMS
  s.known = noPlacements()
  settle(s, NO_MOVE, null, null, host)
  aim(s)
}

/**
 * An option is put next to another: the change goes to the app, and the order as it shows changes
 * @param {ReferenceState} s - The state
 * @param {OrderOp} op - The change
 * @param {ReferenceHost} host - The host
 */
function reordered(s, op, host) {
  const id = s.orderLast + 1
  s.orderLast = id
  s.orderChanges.push({ id, op })
  host.changeOrder(id, op)
  host.announceMoved({ after: op.after, item: op.item, target: op.target })
  s.shown = applyOrder(s.shown, op)
  orderChanged(s, host)
}

/**
 * Reorders the active option
 * @param {ReferenceState} s - The state
 * @param {boolean} edge - Whether it goes to an edge
 * @param {number} by - How far, or which edge
 * @param {ReferenceHost} host - The host
 */
function moveActive(s, edge, by, host) {
  const item = s.active
  if (item === null) {
    return
  }
  const target = neighbor(s, edge ? null : item, by)
  if (target === null || target === item) {
    return
  }
  reordered(s, { after: edge ? by < 0 : by > 0, item, target, type: 'reorder' }, host)
}

/**
 * Ends the press or drag now; a drag suppresses its pointer's activation
 * @param {ReferenceState} s - The state
 * @param {ReferenceHost} host - The host
 */
function letGo(s, host) {
  if (s.phase === MOVING) {
    host.suppressActivation(s.pointer)
  }
  s.phase = IDLE
  s.pressed = null
  s.landed = false
}

/**
 * @param {ReferenceState} s - The state
 * @param {number} now - The time
 * @returns {boolean} Whether a prefix is being typed
 */
function typingAt(s, now) {
  return s.prefix !== '' && now < s.until
}

/**
 * Text typed: the prefix after it, the item it finds made active, and the timer for the pause
 * @param {ReferenceState} s - The state
 * @param {string} text - The text
 * @param {number} now - When
 * @param {ReferenceHost} host - The host
 */
function typed(s, text, now, host) {
  if (text === '') {
    return
  }
  const prefix = typingAt(s, now) ? `${s.prefix}${text}` : text
  let repeated = prefix.length % text.length === 0
  for (let at = 0; repeated && at < prefix.length; at += text.length) {
    repeated = prefix.startsWith(text, at)
  }
  s.prefix = prefix
  s.until = now + s.pause
  const found = find(s, repeated ? text : prefix, s.active, repeated)
  if (found !== null) {
    s.active = found
  }
  host.setTimer(s.until)
}

/**
 * @param {ReferenceState} s - The state
 * @param {Extract<ReferenceInput, { type: 'command' }>} input - A command
 * @param {ReferenceHost} host - The host
 */
function commanded(s, input, host) {
  switch (input.command) {
    case 'next':
    case 'previous': {
      s.active = neighbor(s, s.active, input.command === 'next' ? 1 : -1)
      return
    }
    case 'first':
    case 'last': {
      s.active = neighbor(s, null, input.command === 'first' ? 1 : -1)
      return
    }
    case 'pageNext':
    case 'pagePrevious': {
      const page = Math.min(Math.max(s.ranksTo - s.ranksFrom, 1), 2_147_483_647)
      s.active = neighbor(s, s.active, input.command === 'pageNext' ? page : -page)
      return
    }
    case 'toggle': {
      toggle(s, s.active, host)
      return
    }
    case 'extendNext':
    case 'extendPrevious': {
      s.anchor ??= s.active
      s.active = neighbor(s, s.active, input.command === 'extendNext' ? 1 : -1)
      extendToActive(s, host)
      return
    }
    case 'extendFirst':
    case 'extendLast': {
      s.anchor ??= s.active
      s.active = neighbor(s, null, input.command === 'extendFirst' ? 1 : -1)
      extendToActive(s, host)
      return
    }
    case 'extendToActive': {
      extendToActive(s, host)
      return
    }
    case 'selectAll': {
      host.announceSelectedAll({ count: s.count })
      s.unanswered = NO_ITEMS
      s.extending = null
      const after = [{ from: null, selected: true, to: null }]
      changed(s, after, { intervals: after, type: 'replace' }, host)
      settle(s, NO_MOVE, null, null, host)
      return
    }
    case 'moveNext':
    case 'movePrevious': {
      moveActive(s, false, input.command === 'moveNext' ? 1 : -1, host)
      return
    }
    case 'moveFirst':
    case 'moveLast': {
      moveActive(s, true, input.command === 'moveFirst' ? 1 : -1, host)
      return
    }
    case 'type': {
      typed(s, input.text, input.now, host)
      return
    }
    case 'pick': {
      if (input.item !== null) {
        s.active = input.item
        toggle(s, input.item, host)
      }
      return
    }
    case 'extendPick': {
      if (input.item !== null) {
        s.active = input.item
        extendToActive(s, host)
      }
      return
    }
    case 'cancel': {
      letGo(s, host)
      s.prefix = ''
      return
    }
    case 'retry': {
      askRanks(s)
      windowChanged(s)
      break
    }
    default:
  }
}

/**
 * @param {ReferenceState} s - The state
 * @param {Extract<ReferenceInput, { type: 'pointer' }>} input - Pointer input
 * @param {ReferenceHost} host - The host
 */
function pointed(s, input, host) {
  if (input.phase === 'down') {
    s.pressStart = s.start
    if (input.button !== 0 || input.item === null) {
      return
    }
    if ((s.phase === PRESSED || s.phase === MOVING) && input.pointer !== s.pointer) {
      return
    }
    letGo(s, host)
    s.phase = PRESSED
    s.pointer = input.pointer
    s.pressed = input.item
    s.fromX = input.x
    s.fromY = input.y
    s.pointX = input.x
    s.pointY = input.y
    host.setPointerCapture(input.pointer)
    return
  }
  if ((s.phase !== PRESSED && s.phase !== MOVING) || input.pointer !== s.pointer) {
    return
  }
  switch (input.phase) {
    case 'move': {
      if (s.phase === PRESSED) {
        const dx = input.x - s.fromX
        const dy = input.y - s.fromY
        if (dx * dx + dy * dy < s.threshold * s.threshold) {
          return
        }
        s.phase = MOVING
        s.landed = false
      }
      s.pointX = input.x
      s.pointY = input.y
      aim(s)
      return
    }
    case 'up': {
      const item = s.pressed
      const target = s.landingTarget
      if (s.phase !== MOVING || item === null || !s.landed || target === null) {
        letGo(s, host)
        return
      }
      host.suppressActivation(s.pointer)
      s.phase = DROPPING
      if (contains(s.shown, item) && contains(s.shown, target)) {
        reordered(s, { after: s.landingAfter, item, target, type: 'reorder' }, host)
      }
      s.phase = IDLE
      s.pressed = null
      s.landed = false
      return
    }
    case 'cancel':
    case 'lost': {
      letGo(s, host)
      break
    }
    default:
  }
}

/**
 * The pixels in view changed: the ranks in view asked again, and a drag aims again
 * @param {ReferenceState} s - The state
 * @param {number} start - The first pixel in view
 * @param {number} end - The pixel after the last
 */
function viewMoved(s, start, end) {
  if (start !== s.start || end !== s.end) {
    s.start = start
    s.end = end
    askRanks(s)
  }
  aim(s)
}

/**
 * @param {readonly Placed[]} drawn - The options drawn
 * @param {readonly ItemId[]} told - Items
 * @returns {boolean} Whether they are the same items in the same order
 */
function sameDrawn(drawn, told) {
  if (drawn.length !== told.length) {
    return false
  }
  for (let at = 0; at < drawn.length; at += 1) {
    if (drawn[at]?.item !== told[at]) {
      return false
    }
  }
  return true
}

/**
 * Tells windowing the items it tracks and the ranks in view, and range selection the options drawn, until nothing
 * more changes
 * @param {ReferenceState} s - The state
 * @param {ReferenceHost} host - The host
 */
function follow(s, host) {
  for (;;) {
    const { active } = s
    const dragged = s.phase === MOVING || s.phase === DROPPING ? s.pressed : null
    const told = s.toldTracked
    const first = active ?? dragged
    const second = active !== null && dragged !== null && dragged !== active ? dragged : null
    const length = (first === null ? 0 : 1) + (second === null ? 0 : 1)
    if (length !== told.length || (first !== null && told[0] !== first) || (second !== null && told[1] !== second)) {
      const items = first === null ? NO_ITEMS : second === null ? [first] : [first, second]
      s.toldTracked = items
      track(s, items)
    } else if (s.ranksFrom !== s.toldFrom || s.ranksTo !== s.toldTo) {
      s.toldFrom = s.ranksFrom
      s.toldTo = s.ranksTo
      inView(s, s.ranksFrom, s.ranksTo)
    } else if (sameDrawn(s.drawn, s.toldDrawn)) {
      return
    } else {
      const items = s.drawn.map((one) => one.item)
      /** @type {ItemId[]} */
      const seen = []
      /** @type {Set<ItemId>} */
      const seenSet = new Set()
      for (const item of items) {
        // oxlint-disable-next-line no-self-compare -- `NaN` is never where `indexOf` finds it
        if (!seenSet.has(item) && item === item) {
          seenSet.add(item)
          seen.push(item)
        }
      }
      s.toldDrawn = items
      s.seen = seen
      s.seenSet = seenSet
      s.unanswered = NO_ITEMS
      settle(s, NO_MOVE, null, null, host)
    }
  }
}

/**
 * @param {ReferenceParams} params - What it starts from
 * @param {ReferenceHost} host - The host
 * @returns {ReferenceState} The first state
 */
function init(params, host) {
  /** @type {ReferenceState} */
  const s = {
    active: params.active,
    anchor: null,
    beforeExtending: [],
    chosenChanges: [],
    chosenLast: 0,
    collection: params.collection,
    count: params.count,
    drawn: [],
    end: params.end,
    extending: null,
    focus: null,
    fromX: 0,
    fromY: 0,
    held: [],
    intervals: trimmed(params.selected),
    known: noPlacements(),
    landed: false,
    landingAfter: false,
    landingTarget: null,
    layout: params.layout,
    now: 0,
    orderChanges: [],
    orderLast: 0,
    overscan: params.overscan,
    pause: params.pause,
    phase: IDLE,
    pointX: 0,
    pointY: 0,
    pointer: 0,
    prefix: '',
    pressStart: params.start,
    pressed: null,
    ranksFrom: 0,
    ranksTo: 0,
    seen: [],
    seenSet: new Set(),
    selected: params.selected,
    shown: params.collection,
    start: params.start,
    threshold: params.threshold,
    toldDrawn: [],
    toldFrom: 0,
    toldTo: 0,
    toldTracked: [],
    tracked: [],
    unanswered: [],
    until: 0,
    wantedFrom: 0,
    wantedTo: 0,
    width: params.width,
  }
  askRanks(s)
  follow(s, host)
  return s
}

/**
 * @param {ReferenceState} s - The state
 * @param {ReferenceInput} input - An input
 * @param {ReferenceHost} host - The host
 * @returns {ReferenceState} The same state, changed
 */
function step(s, input, host) {
  if (!('type' in input)) {
    return s
  }
  switch (input.type) {
    case 'command': {
      s.now = Math.max(s.now, input.now)
      commanded(s, input, host)
      break
    }
    case 'pointer': {
      pointed(s, input, host)
      break
    }
    case 'focused': {
      s.focus = input.part
      break
    }
    case 'scrolled': {
      if (input.part === 'listbox' && input.item === null) {
        viewMoved(s, input.y, input.y + s.end - s.start)
      }
      break
    }
    case 'measured': {
      if (input.part === 'listbox' && input.item === null) {
        s.width = input.width
        viewMoved(s, s.start, s.start + input.height)
      }
      break
    }
    case 'time': {
      s.now = Math.max(s.now, input.now)
      if (!typingAt(s, input.now)) {
        s.prefix = ''
      }
      break
    }
    case 'collection': {
      s.collection = input.collection
      if (input.count !== s.count) {
        s.count = input.count
        askRanks(s)
      }
      reshow(s)
      orderChanged(s, host)
      break
    }
    case 'selected': {
      s.selected = input.intervals
      selectionShown(s, host)
      break
    }
    case 'confirmed':
    case 'rejected': {
      const { id } = input
      if (input.value === 'order') {
        const at = s.orderChanges.findIndex((one) => one.id === id)
        if (at !== -1) {
          s.orderChanges.splice(at, 1)
        }
        reshow(s)
        orderChanged(s, host)
      } else {
        const at = s.chosenChanges.findIndex((one) => one.id === id)
        if (at !== -1) {
          s.chosenChanges.splice(at, 1)
        }
        selectionShown(s, host)
      }
      break
    }
    case 'stop': {
      s.prefix = ''
      letGo(s, host)
      break
    }
    case 'edited':
    case 'composing':
    case 'textSelected': {
      break
    }
    default:
  }
  follow(s, host)
  return s
}

/**
 * A part with nothing but its id, name and item
 * @param {string} id - Its id
 * @param {string} name - Its name
 * @param {ItemId | null} item - Its item
 * @returns {Part} The part
 */
function part(id, name, item) {
  return {
    aria: {},
    content: [],
    field: null,
    geometry: null,
    hidden: false,
    id,
    inline: false,
    item,
    name,
    popup: null,
    role: null,
    states: {},
    tabindex: null,
  }
}

/**
 * How far an option is shifted while one is dragged
 * @param {ReferenceState} s - The state
 * @param {ItemId} item - The option
 * @param {number} rank - Its rank
 * @returns {Readonly<{ x: number, y: number }> | null} The shift
 */
function shiftOf(s, item, rank) {
  if (s.phase !== MOVING && s.phase !== DROPPING) {
    return null
  }
  const dragged = s.pressed
  if (dragged === null) {
    return null
  }
  if (item === dragged) {
    return { x: s.pointX - s.fromX, y: s.pointY - s.fromY + s.start - s.pressStart }
  }
  const target = s.landingTarget
  if (!s.landed || target === null) {
    return null
  }
  const from = drawnRank(s, dragged)
  const to = drawnRank(s, target)
  if (from === null || to === null) {
    return null
  }
  const lands = (s.landingAfter ? to + 1 : to) - (to > from ? 1 : 0)
  const by = from < rank && rank <= lands ? -1 : lands <= rank && rank < from ? 1 : 0
  if (by === 0) {
    return null
  }
  return { x: 0, y: (by > 0 ? rank + 1 : rank - 1) * s.layout.height - rank * s.layout.height }
}

/**
 * @param {ReferenceState} s - The state
 * @param {Readonly<{ label: string | null }>} params - What it started from: its label
 * @returns {View} The view
 */
function view(s, params) {
  const { active, drawn } = s
  const { height } = s.layout
  const dragged = s.phase === MOVING || s.phase === DROPPING ? s.pressed : null
  const activeRef =
    active !== null && drawn.some((one) => one.item === active) ? { item: active, part: 'option' } : null
  /** @type {Part['content'][number][]} */
  const content = [
    {
      part: {
        ...part('sizer', 'sizer', null),
        geometry: { rect: { height: s.count * height, width: 0, x: 0, y: 0 }, span: null, translate: null },
        role: 'none',
      },
    },
  ]
  for (const { item, rank } of drawn) {
    const translate = shiftOf(s, item, rank)
    const selected = membership(s.intervals, s.known, item)
    content.push({
      part: {
        ...part('option', 'option', item),
        // The workloads disable no option
        aria: { disabled: null, posinset: rank + 1, selected, setsize: s.count },
        content: [{ collection: 'options', item }],
        geometry: { rect: { height, width: null, x: 0, y: rank * height }, span: null, translate },
        role: 'option',
        states: {
          active: item === active,
          disabled: false,
          displaced: translate !== null && item !== dragged,
          dragging: item === dragged,
          selected,
        },
      },
    })
  }
  return {
    focus: s.focus,
    reveal: activeRef,
    root: {
      ...part('listbox', 'listbox', null),
      aria: { activedescendant: activeRef, busy: null, label: params.label, multiselectable: true },
      content,
      role: 'listbox',
      states: { dragging: s.phase === MOVING, failed: false, typing: typingAt(s, s.now) },
      tabindex: 0,
    },
  }
}

const fullListboxReference = {
  active: (/** @type {ReferenceState} */ s) => s.active,
  drawn: (/** @type {ReferenceState} */ s) => s.drawn,
  effects: {
    announceMoved: { fields: ['values'], message: 'moved', type: 'announce' },
    announceSelectedAll: { fields: ['values'], message: 'selectedAll', type: 'announce' },
    changeOrder: { fields: ['id', 'op'], type: 'change', value: 'order' },
    changeSelection: { fields: ['id', 'op'], type: 'change', value: 'selection' },
    setPointerCapture: { fields: ['pointer'], type: 'setPointerCapture' },
    setTimer: { fields: ['at'], type: 'setTimer' },
    suppressActivation: { fields: ['pointer'], type: 'suppressActivation' },
  },
  failed: (/** @type {ReferenceState} */ _s) => null,
  init,
  isSelected: (/** @type {ReferenceState} */ s, /** @type {ItemId} */ item) => membership(s.intervals, s.known, item),
  order: (/** @type {ReferenceState} */ s) => s.shown,
  selection: (/** @type {ReferenceState} */ s) => s.intervals,
  step,
  typing: (/** @type {ReferenceState} */ s) => typingAt(s, s.now),
  view,
}

export { fullListboxReference }
