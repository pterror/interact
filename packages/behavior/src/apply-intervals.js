/**
 * Changes to a selection held as intervals between items, as range selection holds it. Each interval selects or
 * unselects every item from `from` to `to` (`null`: from the first item, to the last); a later interval overrides the
 * ones before it where they overlap. Applying a change needs no item order, so it is a pure function like any other
 * `apply`: an interval's endpoints are only compared with `===`.
 */

/**
 * An item's identity. Opaque: compared with `===`, never read into
 * @typedef {string | number} ItemId
 */

/**
 * Every item from `from` to `to`, both included, selected or unselected. `from` is not after `to`
 * @typedef {Readonly<{ selected: boolean, from: ItemId | null, to: ItemId | null }>} Interval
 */

/**
 * `add` selects the items of an interval and `remove` unselects them, over what is there; `replace` makes the
 * selection exactly the intervals
 * @typedef {Readonly<{ type: 'add' | 'remove', from: ItemId | null, to: ItemId | null }>
 *   | Readonly<{ type: 'replace', intervals: readonly Interval[] }>} IntervalOp
 */

/**
 * The same selection without intervals that select nothing of their own: one that a later interval with the same
 * endpoints overrides, one before an interval of every item, and unselecting intervals with nothing selected under them
 * @param {readonly Interval[]} intervals - Intervals, latest last
 * @returns {readonly Interval[]} The intervals that remain, in the same order
 */
function trimmed(intervals) {
  const all = intervals.findLastIndex((one) => one.from === null && one.to === null)
  const kept = intervals.filter(
    (one, at) =>
      at >= all && !intervals.some((later, after) => after > at && later.from === one.from && later.to === one.to),
  )
  const first = kept.findIndex((one) => one.selected)
  return first === -1 ? [] : kept.slice(first)
}

/**
 * An `apply` (docs/architecture.md, Pending values): a value `V` with one change `O` applied
 * @template V, O
 * @typedef {(value: V, op: O) => V} Apply
 */

/**
 * @param {readonly Interval[]} value - The selection before
 * @param {IntervalOp} op - The change
 * @returns {readonly Interval[]} The selection after
 */
function applyIntervals(value, op) {
  switch (op.type) {
    case 'add':
    case 'remove': {
      return trimmed([...value, { from: op.from, selected: op.type === 'add', to: op.to }])
    }
    case 'replace': {
      return trimmed(op.intervals)
    }
    default: {
      return value
    }
  }
}

export { applyIntervals }
