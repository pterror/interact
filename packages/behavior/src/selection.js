/**
 * Which items are selected, as a set of items: one at most (`multiple: false`), or any number. A move that changes the
 * selection changes it at once and makes a `change` effect: the same change as an operation on the set (`add`,
 * `remove` or `replace`), which a widget hands to the app, or to an optimistic value that the app settles. The
 * operation is the move's result: applying it to the selection before gives the selection after. What the selection
 * shows is the module's state; a widget that keeps the selection as an optimistic value tells it what shows whenever
 * that changes (`value`), and no change is made for that.
 */

/** @typedef {number} i53 */

/**
 * An item's identity. Opaque: compared with `===`, never read into
 * @typedef {string | number} ItemId
 */

/**
 * A removed item and its neighbors before the edit (`null`: an end). The collection reports its removals inside the
 * edit that makes them, so that the selection never names a removed item
 * @typedef {Readonly<{ item: ItemId, next: ItemId | null, previous: ItemId | null }>} Removal
 */

/**
 * A move: `toggle` selects `item` if it isn't selected and unselects it if it is (with one at most, selecting it
 * unselects the rest); `replace` makes the selection exactly `items` (with one at most, the first of them); `clear`
 * unselects every item
 * @typedef {Readonly<{ type: 'toggle', item: ItemId }>
 *   | Readonly<{ type: 'replace', items: readonly ItemId[] }>
 *   | Readonly<{ type: 'clear' }>} SelectionMove
 */

/**
 * `value`: the selection that shows now, from the widget (the app's value with the changes not yet settled applied);
 * `removed`: items the collection removed, which leave the selection
 * @typedef {SelectionMove
 *   | Readonly<{ type: 'value', items: readonly ItemId[] }>
 *   | Readonly<{ type: 'removed', removals: readonly Removal[] }>} SelectionInput
 */

/**
 * A change to a set of items: `add` puts in the items not yet in it (after the rest), `remove` takes the items out,
 * `replace` makes it exactly the items
 * @typedef {Readonly<{ type: 'add' | 'remove' | 'replace', items: readonly ItemId[] }>} SetOp
 */

/**
 * The change a move made, for the app (or an optimistic value) to take
 * @typedef {Readonly<{ type: 'change', op: SetOp }>} SelectionChange
 */

/** @typedef {SelectionChange} SelectionEffect */

/**
 * `selected` is in the order items joined it, without repeats; `ranks` is each item's rank there, by the item's text
 * (`3` and `'3'` share it, and `selected` tells them apart), the first where two share a text
 * @typedef {Readonly<{ multiple: boolean, selected: readonly ItemId[], ranks: Readonly<Record<string, i53>> }>}
 *   SelectionState
 */

/** @typedef {readonly [SelectionState, readonly SelectionEffect[]]} SelectionResult */

/**
 * @param {Readonly<{ multiple: boolean, selected: readonly ItemId[] }>} params - Whether any number of items can be
 *   selected (or one at most), and the items selected at first
 * @returns {SelectionResult} The first state
 */
function init(params) {
  return [withRanks(params.multiple, once(params.selected)), []]
}

/**
 * @param {readonly ItemId[]} items - Items
 * @returns {Readonly<Record<string, i53>>} Each item's first rank, by its text
 */
function ranksOf(items) {
  const last = items.length - 1
  return Object.fromEntries(items.map((item, at) => [items[last - at] ?? item, last - at]))
}

/**
 * @param {boolean} multiple - Whether any number of items can be selected
 * @param {readonly ItemId[]} items - The items selected, without repeats
 * @returns {SelectionState} The state
 */
function withRanks(multiple, items) {
  return { multiple, ranks: ranksOf(items), selected: items }
}

/**
 * @param {Readonly<Record<string, i53>>} ranks - Items' first ranks, by text
 * @param {ItemId} item - An item
 * @returns {i53} The rank of the first item with its text, or -1
 */
function firstOf(ranks, item) {
  return Object.hasOwn(ranks, item) ? (ranks[item] ?? -1) : -1
}

/**
 * @param {readonly ItemId[]} items - Items
 * @param {Readonly<Record<string, i53>>} ranks - Their first ranks, by text
 * @param {ItemId} item - An item
 * @returns {boolean} Whether it is one of them, as `includes` tells
 */
function has(items, ranks, item) {
  const first = firstOf(ranks, item)
  return first !== -1 && ((items[first] ?? null) === item || items.includes(item))
}

/**
 * @param {readonly ItemId[]} items - Items
 * @returns {readonly ItemId[]} The items, each only where it first is, as `indexOf` finds it
 */
function once(items) {
  const ranks = ranksOf(items)
  return items.filter((item, at) => {
    const first = firstOf(ranks, item)
    return (items[first] ?? null) === item ? first === at : items.indexOf(item) === at
  })
}

/**
 * Makes a change, if it changes anything
 * @param {SelectionState} state - The state
 * @param {readonly ItemId[]} after - The selection after
 * @param {SetOp} op - The change, as an operation on the selection before
 * @returns {SelectionResult} The state after, and the change
 */
function changed(state, after, op) {
  const ranks = ranksOf(after)
  if (state.selected.length === after.length && state.selected.every((item) => has(after, ranks, item))) {
    return [state, []]
  }
  return [{ ...state, ranks, selected: after }, [{ op, type: 'change' }]]
}

/**
 * @param {SelectionState} state - The state
 * @param {ItemId} item - The item toggled
 * @returns {SelectionResult} The state after, and the change
 */
function toggled(state, item) {
  if (has(state.selected, state.ranks, item)) {
    return changed(
      state,
      state.selected.filter((one) => one !== item),
      { items: [item], type: 'remove' },
    )
  }
  if (state.multiple) {
    return changed(state, [...state.selected, item], { items: [item], type: 'add' })
  }
  return changed(state, [item], { items: [item], type: 'replace' })
}

/**
 * @param {SelectionState} state - The state
 * @param {SelectionInput} input - A move, what shows, or removals
 * @returns {SelectionResult} The state after, and the change a move made
 */
function step(state, input) {
  switch (input.type) {
    case 'toggle': {
      return toggled(state, input.item)
    }
    case 'replace': {
      const items = state.multiple ? once(input.items) : input.items.slice(0, 1)
      return changed(state, items, { items, type: 'replace' })
    }
    case 'clear': {
      return changed(state, [], { items: [], type: 'replace' })
    }
    case 'value': {
      return [withRanks(state.multiple, once(input.items)), []]
    }
    case 'removed': {
      const { removals } = input
      const kept = state.selected.filter((item) => !removals.some((one) => one.item === item))
      return [withRanks(state.multiple, kept), []]
    }
    default: {
      return [state, []]
    }
  }
}

/**
 * @param {SelectionState} state - The state
 * @param {ItemId} item - An item
 * @returns {boolean} Whether it is selected
 */
function isSelected(state, item) {
  return has(state.selected, state.ranks, item)
}

/**
 * @param {SelectionState} state - The state
 * @returns {readonly ItemId[]} The items selected, in the order they joined the selection
 */
function selected(state) {
  return state.selected
}

const selection = { init, isSelected, selected, step }

export { selection }
