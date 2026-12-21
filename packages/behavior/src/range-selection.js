/**
 * A selection held as intervals between items, so that it costs nothing per item: selecting all of a billion items is
 * one interval. Each interval selects or unselects every item from one endpoint to the other, and a later interval
 * overrides earlier ones where they overlap. Applying a change needs no item order, which is what lets the selection be
 * an optimistic value like any other: every move that changes it makes a `change` effect, an operation on the intervals
 * (`add`, `remove` or `replace`) that gives the selection after when applied to the selection before. A widget that
 * keeps the selection as an optimistic value tells the module what shows whenever that changes (`value`).
 *
 * Telling whether an item is selected needs its order against the endpoints, which a Compare implementation answers,
 * now or later. The module asks about the items the widget draws (`drawn`) and the items its moves name; until the
 * answer comes, `isSelected` is `null` for an item whose answer is missing, and a move that needs it waits, with the
 * moves made after it queued behind it. Answers hold for the order they were given in: `reordered` forgets them.
 *
 * Endpoints are tracked items: when the collection removes an endpoint (`removed`), a start moves to the next item
 * kept and an end to the previous one, and an interval whose items are all removed goes. That is a change like any
 * other (a `replace`), so a selection the app keeps names no removed item either.
 */

/** @typedef {number} i32 */
/** @typedef {number} i53 */

/**
 * An item's identity. Opaque: compared with `===`, never read into
 * @typedef {string | number} ItemId
 */

/**
 * Every item from `from` to `to`, both included, selected or unselected (`null`: from the first item, to the last).
 * `from` is not after `to`
 * @typedef {Readonly<{ selected: boolean, from: ItemId | null, to: ItemId | null }>} Interval
 */

/**
 * `add` selects the items of an interval and `remove` unselects them, over what is there; `replace` makes the
 * selection exactly the intervals
 * @typedef {Readonly<{ type: 'add' | 'remove', from: ItemId | null, to: ItemId | null }>
 *   | Readonly<{ type: 'replace', intervals: readonly Interval[] }>} IntervalOp
 */

/**
 * A removed item and its neighbors before the edit (`null`: an end). A neighbor removed in the same edit is passed
 * over, whatever order the removals come in
 * @typedef {Readonly<{ item: ItemId, next: ItemId | null, previous: ItemId | null }>} Removal
 */

/**
 * A move that may wait for comparisons: `toggle` selects `item` if it isn't selected and unselects it if it is;
 * `choose` is a toggle that, selecting `item`, unselects every other item (a selection of one at most);
 * `extend` selects the items from `anchor` to `item` but those in `except` (the disabled ones among them), over what
 * is selected; extends from the same anchor one after another each replace what the one before added, so a range
 * shrinks as well as grows
 * @typedef {Readonly<{ type: 'toggle' | 'choose', item: ItemId }>
 *   | Readonly<{ type: 'extend', anchor: ItemId, item: ItemId, except: readonly ItemId[] }>} Waiting
 */

/**
 * A move: `all` selects every item but those in `except` (the disabled ones), and `none` unselects every item, each
 * dropping the moves that wait; `stop` gives up the question out and the moves that wait
 * @typedef {Waiting
 *   | Readonly<{ type: 'all', except: readonly ItemId[] }>
 *   | Readonly<{ type: 'none' }>
 *   | Readonly<{ type: 'stop' }>} RangeSelectionMove
 */

/**
 * Where `item` is relative to each of `others`: `orders[at]` is -1 if it comes before `others[at]`, 0 if it is that
 * item, 1 if after
 * @typedef {Readonly<{ item: ItemId, others: readonly ItemId[], orders: readonly i32[] }>} Placement
 */

/**
 * The answer to a `compare` question, or one part of it (`more`: another part follows). It may place any of the
 * question's items against any of its others, and leave the rest to a later part
 * @typedef {Readonly<{ answer: i53, value: readonly Placement[], more: boolean }>} CompareAnswer
 */

/**
 * A question failed: `error` is why, as the implementation words it
 * @typedef {Readonly<{ failed: i53, error: string }>} Failed
 */
/** @typedef {Readonly<{ ended: i53 }>} Ended */

/**
 * `drawn`: the items whose selection the widget reads; `value`: the selection that shows now, from the widget (the
 * app's value with the changes not yet settled applied); `removed`: items the collection removed, reported inside the
 * edit; `reordered`: the collection's order changed, so earlier comparisons no longer hold
 * @typedef {RangeSelectionMove
 *   | Readonly<{ type: 'drawn', items: readonly ItemId[] }>
 *   | Readonly<{ type: 'value', intervals: readonly Interval[] }>
 *   | Readonly<{ type: 'removed', removals: readonly Removal[] }>
 *   | Readonly<{ type: 'reordered' }>
 *   | CompareAnswer
 *   | Failed
 *   | Ended} RangeSelectionInput
 */

/**
 * Where each of `items` is relative to each of `others`
 * @typedef {Readonly<{ question: 'compare', id: i53, items: readonly ItemId[], others: readonly ItemId[] }>} CompareQuestion
 */

/** @typedef {Readonly<{ cancel: i53 }>} Cancel */

/**
 * The change a move made, for the app (or an optimistic value) to take
 * @typedef {Readonly<{ type: 'change', op: IntervalOp }>} IntervalChange
 */

/** @typedef {CompareQuestion | Cancel | IntervalChange} RangeSelectionEffect */

/**
 * `known` holds placements of the items still needed. `knownMerged` holds them merged by item, in the order each item
 * is first placed, its others and orders those of its placements one after another; `knownAt` is each merged
 * placement's place by its item's text (`3` and `'3'` share it), and `knownPlaces` the first place of each of its
 * others by text. `knownExact` is whether the merged placements tell every order as `known` does: no two items
 * placed share a text, none is `NaN`, and each placement has an order for each of its others. `askedItems` and `askedOthers` are the question out's;
 * `unanswered` holds the items the last question to finish left unplaced, which aren't asked about again before the
 * next input that isn't an answer; `extending` is the anchor the last move extended from (`null`:
 * the last move didn't extend), and `beforeExtending` the selection before the moves that extended from it, one after
 * another, began
 * @typedef {Readonly<{
 *   intervals: readonly Interval[],
 *   drawn: readonly ItemId[],
 *   queue: readonly Waiting[],
 *   known: readonly Placement[],
 *   knownExact: boolean,
 *   knownMerged: readonly Placement[],
 *   knownAt: Readonly<Record<string, i53>>,
 *   knownPlaces: readonly Readonly<Record<string, i53>>[],
 *   asked: i53,
 *   askedItems: readonly ItemId[],
 *   askedOthers: readonly ItemId[],
 *   unanswered: readonly ItemId[],
 *   last: i53,
 *   extending: ItemId | null,
 *   beforeExtending: readonly Interval[],
 *   failed: string | null,
 * }>} RangeSelectionState
 */

/** @typedef {readonly [RangeSelectionState, readonly RangeSelectionEffect[]]} RangeSelectionResult */

/**
 * @param {Readonly<{ intervals: readonly Interval[] }>} params - The selection at first
 * @returns {RangeSelectionResult} The first state
 */
function init(params) {
  return [
    {
      asked: 0,
      askedItems: [],
      askedOthers: [],
      drawn: [],
      beforeExtending: [],
      extending: null,
      failed: null,
      intervals: trimmed(params.intervals),
      known: [],
      knownAt: {},
      knownExact: true,
      knownMerged: [],
      knownPlaces: [],
      last: 0,
      queue: [],
      unanswered: [],
    },
    [],
  ]
}

/**
 * The same selection without intervals that select nothing of their own: one that a later interval with the same
 * endpoints overrides, one before an interval of every item, and unselecting intervals with nothing selected under them
 * @param {readonly Interval[]} given - Intervals, latest last
 * @returns {readonly Interval[]} The intervals that remain, in the same order
 */
function trimmed(given) {
  const all = given.findLastIndex((one) => one.from === null && one.to === null)
  const kept = given.filter(
    (one, at) =>
      at >= all && !given.some((later, after) => after > at && later.from === one.from && later.to === one.to),
  )
  const first = kept.findIndex((one) => one.selected)
  return first === -1 ? [] : kept.slice(first)
}

/**
 * The intervals that keep a range from selecting items it passes over: one for each of them not selected already (an
 * item whose selection isn't known yet counts as not selected)
 * @param {RangeSelectionState} state - The state
 * @param {readonly ItemId[]} except - The items the range passes over
 * @returns {readonly Interval[]} An unselecting interval of each
 */
function holesFor(state, except) {
  return except
    .filter((one) => membership(state.intervals, state, one) !== true)
    .map((one) => ({ from: one, selected: false, to: one }))
}

/**
 * @param {readonly Interval[]} one - Intervals
 * @param {readonly Interval[]} other - Intervals
 * @returns {boolean} Whether they are the same, in the same order
 */
function sameIntervals(one, other) {
  return (
    one.length === other.length &&
    one.every((interval, at) => {
      const that = other[at]
      return (
        that !== undefined &&
        that.selected === interval.selected &&
        that.from === interval.from &&
        that.to === interval.to
      )
    })
  )
}

/**
 * @param {readonly ItemId[]} items - Items
 * @returns {readonly ItemId[]} The items, each only where it first is
 */
function once(items) {
  return items.filter((item, at) => items.indexOf(item) === at)
}

/**
 * What of the state tells items' order: the placements, and the same merged by item, to look an order up
 * @typedef {Readonly<{
 *   known: readonly Placement[],
 *   knownExact: boolean,
 *   knownMerged: readonly Placement[],
 *   knownAt: Readonly<Record<string, i53>>,
 *   knownPlaces: readonly Readonly<Record<string, i53>>[],
 * }>} Known
 */

/**
 * @template {Known} S
 * @param {S} state - A state
 * @param {readonly Placement[]} known - Its placements now
 * @returns {S} The state with them, and them merged by item
 */
function withKnown(state, known) {
  const firsts = firstPlaces(known.map((one) => one.item))
  const exact = known.every((one) => {
    const { item } = one
    const first = Object.hasOwn(firsts, item) ? (known[firsts[item] ?? -1] ?? NOWHERE) : NOWHERE
    return first.item === item && one.orders.length === one.others.length
  })
  /** @type {readonly Placement[]} */
  const knownMerged = known
    .filter((one, /** @type {i53} */ at) => {
      const { item } = one
      return Object.hasOwn(firsts, item) && (firsts[item] ?? -1) === at
    })
    .map((first) => {
      const mine = known.filter((one) => one.item === first.item)
      return { item: first.item, orders: mine.flatMap((one) => one.orders), others: mine.flatMap((one) => one.others) }
    })
  return {
    ...state,
    known,
    knownAt: firstPlaces(knownMerged.map((one) => one.item)),
    knownExact: exact,
    knownMerged,
    knownPlaces: knownMerged.map((one) => firstPlaces(one.others)),
  }
}

/**
 * @param {readonly ItemId[]} items - Items
 * @returns {Readonly<Record<string, i53>>} Each item's first place, by its text
 */
function firstPlaces(items) {
  const last = items.length - 1
  return Object.fromEntries(items.map((item, at) => [items[last - at] ?? item, last - at]))
}

/**
 * The order an item's placements, merged, give it against another, as the first of them to have the other among its
 * others gives it (`includes` choosing that placement and `indexOf` the place in it)
 * @param {Known} state - The placements, merged exactly
 * @param {ItemId} item - An item
 * @param {ItemId} other - Another
 * @returns {i32} The order; `UNORDERED` if a placement has the other and no order for it; `UNPLACED` if none has it
 */
function mergedOrder(state, item, other) {
  const { knownAt } = state
  /** @type {i53} */
  const at = Object.hasOwn(knownAt, item) ? (knownAt[item] ?? -1) : -1
  const merged = state.knownMerged[at] ?? NOWHERE
  if (at === -1 || merged.item !== item) {
    return UNPLACED
  }
  /** @type {Readonly<Record<string, i53>>} */
  const places = state.knownPlaces[at] ?? {}
  /** @type {i53} */
  const first = Object.hasOwn(places, other) ? (places[other] ?? -1) : -1
  if (first === -1) {
    return UNPLACED
  }
  const { orders, others: against } = merged
  if ((against[first] ?? null) === other) {
    const order = orders[first]
    return order === undefined ? UNORDERED : order | 0
  }
  if (!against.includes(other)) {
    return UNPLACED
  }
  const order = orders[against.indexOf(other)]
  return order === undefined ? UNORDERED : order | 0
}

/** What `mergedOrder` gives for an item no placement places against the other */
const UNPLACED = 2
/** What `mergedOrder` gives for a placement with the other and no order for it */
const UNORDERED = 3

/**
 * The placement of no item against no others
 * @type {Placement}
 */
const NOWHERE = { item: 0, orders: [], others: [] }

/**
 * @param {Known} state - The placements
 * @param {ItemId} a - An item
 * @param {ItemId} b - An item
 * @returns {i32 | null} Where `a` is relative to `b`, if known
 */
function orderOf(state, a, b) {
  if (a === b) {
    return 0
  }
  if (state.knownExact) {
    const ours = mergedOrder(state, a, b)
    if (ours !== UNPLACED) {
      return ours === UNORDERED ? null : ours
    }
    const theirs = mergedOrder(state, b, a)
    return theirs === UNPLACED || theirs === UNORDERED ? null : -theirs | 0
  }
  const { known } = state
  const own = known.find((one) => one.item === a && one.others.includes(b))
  if (own !== undefined) {
    const order = own.orders[own.others.indexOf(b)]
    return order === undefined ? null : order | 0
  }
  const theirs = known.find((one) => one.item === b && one.others.includes(a))
  if (theirs === undefined) {
    return null
  }
  const order = theirs.orders[theirs.others.indexOf(a)]
  return order === undefined ? null : -order | 0
}

/**
 * @param {Known} known - The placements
 * @param {ItemId} a - An item
 * @param {ItemId} b - An item
 * @returns {boolean | null} Whether `a` is not after `b`, if known
 */
function notAfter(known, a, b) {
  const order = orderOf(known, a, b)
  return order === null ? null : order <= 0
}

/**
 * @param {Known} known - The placements
 * @param {Interval} interval - An interval
 * @param {ItemId} item - An item
 * @returns {boolean | null} Whether the interval holds the item, if known
 */
function holds(known, interval, item) {
  if (interval.from === item || interval.to === item) {
    return true
  }
  if (interval.from !== null && interval.from === interval.to) {
    return false
  }
  const lower = interval.from === null ? true : notAfter(known, interval.from, item)
  const upper = interval.to === null ? true : notAfter(known, item, interval.to)
  if (lower === false || upper === false) {
    return false
  }
  return lower === null || upper === null ? null : true
}

/**
 * @param {readonly Interval[]} selection - The selection
 * @param {Known} known - The placements
 * @param {ItemId} item - An item
 * @returns {boolean | null} Whether it is selected, if known: the latest interval that holds it decides
 */
function membership(selection, known, item) {
  const deciding = selection.findLast((one) => holds(known, one, item) !== false)
  if (deciding === undefined) {
    return false
  }
  return holds(known, deciding, item) === null ? null : deciding.selected
}

/**
 * @param {RangeSelectionState} state - The state
 * @returns {readonly ItemId[]} The items to place against the others: the drawn items and the first waiting move's
 */
function placed(state) {
  const head = state.queue[0]
  return once(head === undefined ? state.drawn : [...state.drawn, head.item])
}

/**
 * @param {Waiting} move - A waiting move
 * @returns {ItemId | null} The anchor it extends from, if it extends
 */
function anchorOf(move) {
  return move.type === 'extend' ? move.anchor : null
}

/**
 * @param {RangeSelectionState} state - The state
 * @returns {readonly ItemId[]} The items to place them against: the endpoints of intervals of more than one item, and
 *   the anchor the first waiting move extends from
 */
function others(state) {
  const spanning = state.intervals.filter((one) => one.from === null || one.from !== one.to)
  const head = state.queue[0]
  const anchor = head === undefined ? null : anchorOf(head)
  return once(
    [...spanning.map((one) => one.from), ...spanning.map((one) => one.to), anchor].filter((one) => one !== null),
  )
}

/**
 * @param {RangeSelectionState} state - The state
 * @returns {boolean} Whether a move waits, and what it needs is known
 */
function canRun(state) {
  const head = state.queue[0]
  if (head === undefined) {
    return false
  }
  return head.type === 'extend'
    ? orderOf(state, head.anchor, head.item) !== null
    : membership(state.intervals, state, head.item) !== null
}

/**
 * @param {RangeSelectionState} state - The state
 * @param {readonly Interval[]} after - The selection after
 * @param {IntervalOp} op - The change, as an operation on the selection before
 * @param {readonly RangeSelectionEffect[]} effects - Effects made before
 * @returns {RangeSelectionResult} The state after, and the effects with the change if it changes anything
 */
function changed(state, after, op, effects) {
  if (sameIntervals(state.intervals, after)) {
    return [state, effects]
  }
  return [{ ...state, intervals: after }, [...effects, { op, type: 'change' }]]
}

/**
 * Makes the first waiting move, if what it needs is known
 * @param {RangeSelectionState} state - The state
 * @param {readonly RangeSelectionEffect[]} effects - Effects made before
 * @returns {RangeSelectionResult} The state after, and the effects with its change
 */
function runFirst(state, effects) {
  const head = state.queue[0]
  if (head === undefined || !canRun(state)) {
    return [state, effects]
  }
  const rest = { ...state, queue: state.queue.slice(1) }
  if (head.type !== 'extend') {
    const { item } = head
    const selected = membership(state.intervals, state, item) === true
    if (head.type === 'choose' && !selected) {
      const alone = [{ from: item, selected: true, to: item }]
      return changed({ ...rest, extending: null }, alone, { intervals: alone, type: 'replace' }, effects)
    }
    return changed(
      { ...rest, extending: null },
      trimmed([...state.intervals, { from: item, selected: !selected, to: item }]),
      { from: item, to: item, type: selected ? 'remove' : 'add' },
      effects,
    )
  }
  const { anchor, item } = head
  const anchorFirst = (orderOf(state, anchor, item) ?? 0) <= 0
  const from = anchorFirst ? anchor : item
  const to = anchorFirst ? item : anchor
  const holes = holesFor(state, head.except)
  if (state.extending === anchor) {
    const after = trimmed([...state.beforeExtending, { from, selected: true, to }, ...holes])
    return changed(rest, after, { intervals: after, type: 'replace' }, effects)
  }
  const after = trimmed([...state.intervals, { from, selected: true, to }, ...holes])
  /** @type {IntervalOp} */
  const op = holes.length === 0 ? { from, to, type: 'add' } : { intervals: after, type: 'replace' }
  return changed({ ...rest, beforeExtending: state.intervals, extending: anchor }, after, op, effects)
}

/**
 * @param {RangeSelectionState} state - The state
 * @returns {readonly RangeSelectionEffect[]} The cancel of the question out, or nothing
 */
function cancelOut(state) {
  return state.asked === 0 ? [] : [{ cancel: state.asked }]
}

/**
 * Makes the waiting moves whose comparisons are known, in order, and drops the rest if what the first needs won't
 * come; then asks for the placements still missing, keeping the question out if it already asks for them all
 * @param {RangeSelectionState} state - The state
 * @param {readonly RangeSelectionEffect[]} effects - Effects made so far
 * @returns {RangeSelectionResult} The state after, and the effects
 */
function settle(state, effects) {
  /** @type {RangeSelectionResult} */
  let now = [state, effects]
  while (canRun(now[0])) {
    now = runFirst(now[0], now[1])
  }
  const [ready, made] = now
  const head = ready.queue[0]
  const stuck = head !== undefined && ready.unanswered.includes(head.item)
  const settled = stuck ? { ...ready, queue: [] } : ready
  const items = placed(settled)
  const against = others(settled)
  const needed = settled.known.filter(
    (one) => items.includes(one.item) && one.others.some((other) => against.includes(other)),
  )
  const kept = needed.length === settled.known.length ? settled : withKnown(settled, needed)
  const missing = items.filter(
    (item) =>
      !kept.unanswered.includes(item) && against.some((other) => other !== item && orderOf(kept, other, item) === null),
  )
  if (missing.length === 0) {
    return [{ ...kept, asked: 0, askedItems: [], askedOthers: [] }, [...made, ...cancelOut(kept)]]
  }
  if (
    kept.asked !== 0 &&
    missing.every((item) => kept.askedItems.includes(item)) &&
    against.every((other) => kept.askedOthers.includes(other))
  ) {
    return [kept, made]
  }
  const id = kept.last + 1
  return [
    { ...kept, asked: id, askedItems: missing, askedOthers: against, failed: null, last: id },
    [...made, ...cancelOut(kept), { id, items: missing, others: against, question: 'compare' }],
  ]
}

/**
 * Ends the question out: the items it left unplaced aren't asked about again until the next input
 * @param {RangeSelectionState} state - The state, with the question's answers taken in
 * @returns {RangeSelectionResult} The state after
 */
function finished(state) {
  const unanswered = state.askedItems.filter((item) =>
    state.askedOthers.some((other) => other !== item && orderOf(state, other, item) === null),
  )
  return settle({ ...state, asked: 0, askedItems: [], askedOthers: [], unanswered }, [])
}

/**
 * @param {readonly Removal[]} removals - An edit's removals
 * @param {ItemId | null} item - An item, or none
 * @returns {boolean} Whether the edit removes it
 */
function isRemoved(removals, item) {
  return item !== null && removals.some((one) => one.item === item)
}

/**
 * The first item from `start` the edit keeps, going by `side`
 * @param {readonly Removal[]} removals - The edit's removals
 * @param {ItemId | null} start - Where to start
 * @param {'next' | 'previous'} side - Which way to go
 * @returns {ItemId | null} The item, or none
 */
function keptFrom(removals, start, side) {
  let item = start
  let steps = 0
  while (item !== null && steps <= removals.length) {
    const at = item
    const removal = removals.find((one) => one.item === at)
    if (removal === undefined) {
      return item
    }
    item = side === 'next' ? removal.next : removal.previous
    steps += 1
  }
  return null
}

/**
 * Whether going on from `from` through removed items reaches `to`
 * @param {readonly Removal[]} removals - The edit's removals
 * @param {ItemId | null} from - A removed item
 * @param {ItemId | null} to - A removed item
 * @returns {boolean} Whether it reaches `to`
 */
function removedThrough(removals, from, to) {
  let item = from
  let steps = 0
  while (item !== null && steps <= removals.length) {
    if (item === to) {
      return true
    }
    const at = item
    const removal = removals.find((one) => one.item === at)
    if (removal === undefined) {
      return false
    }
    item = removal.next
    steps += 1
  }
  return false
}

/**
 * @param {readonly Removal[]} removals - An edit's removals
 * @param {Interval} interval - An interval
 * @returns {boolean} Whether the edit removes all of its items
 */
function emptied(removals, interval) {
  const fromGone = isRemoved(removals, interval.from)
  const toGone = isRemoved(removals, interval.to)
  return (
    (fromGone && toGone && removedThrough(removals, interval.from, interval.to)) ||
    (fromGone && keptFrom(removals, interval.from, 'next') === null) ||
    (toGone && keptFrom(removals, interval.to, 'previous') === null)
  )
}

/**
 * @param {readonly Removal[]} removals - An edit's removals
 * @param {Interval} interval - An interval with an item the edit keeps
 * @returns {Interval} The interval with its removed endpoints moved inwards
 */
function movedIn(removals, interval) {
  return {
    from: isRemoved(removals, interval.from) ? keptFrom(removals, interval.from, 'next') : interval.from,
    selected: interval.selected,
    to: isRemoved(removals, interval.to) ? keptFrom(removals, interval.to, 'previous') : interval.to,
  }
}

/**
 * @param {RangeSelectionState} state - The state
 * @param {readonly Removal[]} removals - An edit's removals
 * @returns {RangeSelectionState} The state with no removed item in it
 */
function removed(state, removals) {
  return {
    ...state,
    drawn: state.drawn.filter((item) => !isRemoved(removals, item)),
    extending: null,
    intervals: trimmed(state.intervals.filter((one) => !emptied(removals, one)).map((one) => movedIn(removals, one))),
    queue: state.queue.filter(
      (move) => !isRemoved(removals, move.item) && (move.type !== 'extend' || !isRemoved(removals, move.anchor)),
    ),
  }
}

/**
 * Selects or unselects every item, dropping the moves that wait
 * @param {RangeSelectionState} state - The state
 * @param {readonly Interval[]} after - The selection after
 * @returns {RangeSelectionResult} The state after
 */
function replaced(state, after) {
  const [next, made] = changed(
    { ...state, extending: null, queue: [] },
    after,
    { intervals: after, type: 'replace' },
    [],
  )
  return settle(next, made)
}

/**
 * @param {RangeSelectionState} state - The state
 * @param {RangeSelectionInput} input - A move, an answer, or news of the widget or the collection
 * @returns {RangeSelectionResult} The state after, the questions asked or canceled, and the changes made
 */
function step(state, input) {
  if ('answer' in input) {
    if (input.answer !== state.asked) {
      return [state, []]
    }
    const given = input.value.filter((one) => state.askedItems.includes(one.item))
    const taken = withKnown(state, [...state.known, ...given])
    return input.more ? settle(taken, []) : finished(taken)
  }
  if ('failed' in input) {
    if (input.failed !== state.asked) {
      return [state, []]
    }
    return settle(
      {
        ...state,
        asked: 0,
        askedItems: [],
        askedOthers: [],
        failed: input.error,
        queue: [],
        unanswered: state.askedItems,
      },
      [],
    )
  }
  if ('ended' in input) {
    return input.ended === state.asked ? finished(state) : [state, []]
  }
  const fresh = { ...state, unanswered: [] }
  switch (input.type) {
    case 'toggle':
    case 'choose':
    case 'extend': {
      return settle({ ...fresh, queue: [...fresh.queue, input] }, [])
    }
    case 'all': {
      return replaced(fresh, [{ from: null, selected: true, to: null }, ...holesFor(fresh, input.except)])
    }
    case 'none': {
      return replaced(fresh, [])
    }
    case 'stop': {
      return [{ ...fresh, asked: 0, askedItems: [], askedOthers: [], queue: [] }, cancelOut(state)]
    }
    case 'drawn': {
      return settle({ ...fresh, drawn: once(input.items) }, [])
    }
    case 'value': {
      return settle({ ...fresh, extending: null, intervals: trimmed(input.intervals) }, [])
    }
    case 'removed': {
      const kept = removed(fresh, input.removals)
      const after = kept.intervals
      const [next, made] = changed(
        { ...kept, intervals: fresh.intervals },
        after,
        { intervals: after, type: 'replace' },
        [],
      )
      return settle(next, made)
    }
    case 'reordered': {
      return settle(withKnown({ ...fresh, asked: 0, askedItems: [], askedOthers: [] }, []), cancelOut(state))
    }
    default: {
      return [state, []]
    }
  }
}

/**
 * @param {RangeSelectionState} state - The state
 * @param {ItemId} item - An item
 * @returns {boolean | null} Whether it is selected; `null` while the comparisons that tell are missing (they are asked
 *   for the drawn items)
 */
function isSelected(state, item) {
  return membership(state.intervals, state, item)
}

/**
 * @param {RangeSelectionState} state - The state
 * @returns {readonly Interval[]} The selection, latest interval last
 */
function intervals(state) {
  return state.intervals
}

/**
 * @param {RangeSelectionState} state - The state
 * @returns {boolean} Whether a question is out
 */
function comparing(state) {
  return state.asked !== 0
}

/**
 * @param {RangeSelectionState} state - The state
 * @returns {string | null} Why the last question failed, until the next is asked; `null` if it didn't
 */
function failed(state) {
  return state.failed
}

const rangeSelection = { comparing, failed, init, intervals, isSelected, step }

export { rangeSelection }
