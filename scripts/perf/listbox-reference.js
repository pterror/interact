/**
 * C10's handwritten JavaScript reference (docs/architecture.md): the array listbox (packages/widgets/src/array-full-listbox.js)
 * written by hand for speed, from the listbox's source and its modules' sources, without reading the generated code.
 *
 * Every question is answered by the arrays in place, so nothing ever leaves the widget but changes, announcements, the
 * typeahead timer and the drag's requests of the renderer, and no module is ever left waiting: no route, queue or
 * question id is kept. The state is one mutable record, changed in place by `step`. The order as it shows is the app's
 * array until a reorder is made; then it is the reference's own copy, moved in place, with a map from item to rank that
 * a move updates over the ranks it shifts. Range selection keeps its comparisons as the module does, because which of
 * them are known decides where `isSelected` is `null`.
 *
 * It has the generated module's interface: `init(params, host)`, `step(state, input, host)` returning the state, the
 * readers, and `effects`, the table of host methods by the effect each makes. The arrays a reader returns are the
 * state's own, valid until the next step.
 */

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

/** @typedef {FullListboxParams<readonly ItemId[], Rows>} ReferenceParams */
/** @typedef {FullListboxInput<readonly ItemId[]>} ReferenceInput */

/**
 * The listbox's state. `shown` is the order as it shows (`owned`: the reference's own copy, not the app's array), and
 * `index` its ranks by item once asked for (`unique`: no item is in it twice, so a move can update it). `seen` is the
 * items range selection was told are drawn. The drag's press and pointer are valid while `phase` isn't idle
 * @typedef {{
 *   collection: readonly ItemId[],
 *   count: number,
 *   selected: readonly Interval[],
 *   shown: readonly ItemId[],
 *   owned: ItemId[] | null,
 *   index: Map<ItemId, number> | null,
 *   unique: boolean,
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
 *   known: Placement[],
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

/** Below this many items, a rank is found by scanning rather than by the map */
const SMALL = 32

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
 * @param {ReferenceState} s - The state
 * @returns {Map<ItemId, number>} The ranks of the order as it shows, by item (an item's first)
 */
function indexed(s) {
  /** @type {Map<ItemId, number>} */
  const index = new Map()
  let unique = true
  const { shown } = s
  for (let at = 0; at < shown.length; at += 1) {
    const item = shown[at]
    if (item !== undefined) {
      if (index.has(item)) {
        unique = false
      } else {
        index.set(item, at)
      }
    }
  }
  s.index = index
  s.unique = unique
  return index
}

/**
 * @param {ReferenceState} s - The state
 * @param {ItemId} item - An item
 * @returns {number} Its rank in the order as it shows, or -1
 */
function rankIn(s, item) {
  const { shown } = s
  if (shown.length <= SMALL) {
    return shown.indexOf(item)
  }
  return (s.index ?? indexed(s)).get(item) ?? -1
}

/**
 * The array Neighbor: the item `by` on from `from`, stopping at the ends
 * @param {ReferenceState} s - The state
 * @param {ItemId | null} from - Where from
 * @param {number} by - How far
 * @returns {ItemId | null} The item
 */
function neighbor(s, from, by) {
  const { shown } = s
  const at = from === null ? -1 : rankIn(s, from)
  const start = at !== -1 ? at : by < 0 ? shown.length : -1
  return shown[Math.min(Math.max(start + by, 0), shown.length - 1)] ?? null
}

/**
 * Whether an item's text, lowercased, starts with `wanted`: compared code by code with ASCII letters folded, and only
 * lowercased whole when a code before the prefix's end isn't ASCII (lowercasing other letters may change the length)
 * @param {ItemId} item - The item
 * @param {string} wanted - The prefix, lowercased
 * @param {boolean} ascii - Whether the prefix is all ASCII
 * @returns {boolean} Whether it starts with it
 */
function startsFolded(item, wanted, ascii) {
  const text = typeof item === 'string' ? item : String(item)
  if (!ascii) {
    return text.toLowerCase().startsWith(wanted)
  }
  for (let at = 0; at < wanted.length; at += 1) {
    let code = text.codePointAt(at) ?? Number.NaN
    if (code > 127) {
      return text.toLowerCase().startsWith(wanted)
    }
    if (code >= 65 && code <= 90) {
      code += 32
    }
    if (code !== wanted.codePointAt(at)) {
      return false
    }
  }
  return true
}

/**
 * The array Find by identity: the first item, going on and wrapping round, whose text starts with `prefix`, ignoring
 * case
 * @param {ReferenceState} s - The state
 * @param {string} prefix - The prefix
 * @param {ItemId | null} from - Where to look from
 * @param {boolean} next - Whether to look from the item after it
 * @returns {ItemId | null} The item found
 */
function find(s, prefix, from, next) {
  const { shown } = s
  const wanted = prefix.toLowerCase()
  const ascii = /^\p{ASCII}*$/u.test(wanted)
  const at = from === null ? -1 : rankIn(s, from)
  const start = at === -1 ? 0 : next ? at + 1 : at
  for (let rank = start; rank < shown.length; rank += 1) {
    const item = shown[rank]
    if (item !== undefined && startsFolded(item, wanted, ascii)) {
      return item
    }
  }
  for (let rank = 0; rank < start && rank < shown.length; rank += 1) {
    const item = shown[rank]
    if (item !== undefined && startsFolded(item, wanted, ascii)) {
      return item
    }
  }
  return null
}

/**
 * Applies a reorder to the order as it shows: in place over the reference's own copy when no item is in it twice, as
 * the array's `applyOrder` does otherwise
 * @param {ReferenceState} s - The state
 * @param {OrderOp} op - The reorder
 */
function applyOrder(s, op) {
  const { item, target } = op
  if (item === target) {
    return
  }
  const { shown } = s
  if (shown.length > SMALL) {
    const index = s.index ?? indexed(s)
    if (s.unique) {
      const from = index.get(item)
      const at = index.get(target)
      if (from === undefined || at === undefined) {
        return
      }
      const to = (at > from ? at - 1 : at) + (op.after ? 1 : 0)
      const own = s.owned ?? [...shown]
      if (from < to) {
        own.copyWithin(from, from + 1, to + 1)
      } else {
        own.copyWithin(to + 1, to, from)
      }
      own[to] = item
      const low = Math.min(from, to)
      const high = Math.max(from, to)
      for (let rank = low; rank <= high; rank += 1) {
        const one = own[rank]
        if (one !== undefined) {
          index.set(one, rank)
        }
      }
      s.owned = own
      s.shown = own
      return
    }
  }
  if (!shown.includes(item) || !shown.includes(target)) {
    return
  }
  const rest = shown.filter((one) => one !== item)
  const at = rest.indexOf(target) + (op.after ? 1 : 0)
  rest.splice(at, 0, item)
  s.owned = rest
  s.shown = rest
  s.index = null
}

/**
 * The order as it shows again: the app's, with the changes not yet settled applied in order
 * @param {ReferenceState} s - The state
 */
function reshow(s) {
  s.shown = s.collection
  s.owned = null
  s.index = null
  for (const change of s.orderChanges) {
    applyOrder(s, change.op)
  }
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
 * The window's items, from the array
 * @param {ReferenceState} s - The state
 */
function askWindow(s) {
  const { shown } = s
  const end = Math.min(Math.max(s.wantedTo, 0), shown.length)
  /** @type {Placed[]} */
  const held = []
  for (let rank = Math.max(s.wantedFrom, 0); rank < end; rank += 1) {
    const item = shown[rank]
    if (item !== undefined) {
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
 * @param {readonly Placement[]} known - Placements
 * @param {ItemId} a - An item
 * @param {ItemId} b - An item
 * @returns {number | null} Where `a` is relative to `b`, if known
 */
function orderOf(known, a, b) {
  if (a === b) {
    return 0
  }
  for (const one of known) {
    if (one.item === a) {
      const at = one.others.indexOf(b)
      if (at !== -1) {
        return one.orders[at] ?? 0
      }
    }
  }
  for (const one of known) {
    if (one.item === b) {
      const at = one.others.indexOf(a)
      if (at !== -1) {
        return 0 - (one.orders[at] ?? 0)
      }
    }
  }
  return null
}

/**
 * @param {readonly Placement[]} known - Placements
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
 * @param {readonly Placement[]} known - Placements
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
 * @param {readonly Placement[]} known - Placements
 * @param {readonly ItemId[]} against - The others
 * @param {ItemId} item - An item
 * @returns {boolean} Whether the item's place against some other isn't known
 */
function unplaced(known, against, item) {
  return against.some((other) => other !== item && orderOf(known, other, item) === null)
}

/**
 * Range selection's settle, every comparison answered by the array at once: makes the move that waits once what it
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
    const against = againstOf(s, waiting === EXTEND ? anchor : null)
    s.known = s.known.filter((one) => items.includes(one.item) && one.others.some((other) => against.includes(other)))
    const missing = items.filter((one) => !s.unanswered.includes(one) && unplaced(s.known, against, one))
    if (missing.length === 0) {
      return
    }
    const ranks = against.map((other) => rankIn(s, other))
    const comparable = !ranks.includes(-1)
    for (const one of missing) {
      const rank = rankIn(s, one)
      if (comparable && rank !== -1) {
        s.known.push({ item: one, orders: ranks.map((other) => Math.sign(rank - other)), others: against })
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
  s.known = []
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
  applyOrder(s, op)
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
      if (rankIn(s, item) !== -1 && rankIn(s, target) !== -1) {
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
      s.toldDrawn = items
      s.seen = items.filter((item, at) => items.indexOf(item) === at)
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
    index: null,
    intervals: trimmed(params.selected),
    known: [],
    landed: false,
    landingAfter: false,
    landingTarget: null,
    layout: params.layout,
    now: 0,
    orderChanges: [],
    orderLast: 0,
    overscan: params.overscan,
    owned: null,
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
    unique: false,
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
    geometry: null,
    hidden: false,
    id,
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
        geometry: { rect: { height: s.count * height, width: 0, x: 0, y: 0 }, translate: null },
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
        aria: { posinset: rank + 1, selected, setsize: s.count },
        content: [{ collection: 'options', item }],
        geometry: { rect: { height, width: null, x: 0, y: rank * height }, translate },
        role: 'option',
        states: {
          active: item === active,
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

const listboxReference = {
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

export { listboxReference }
