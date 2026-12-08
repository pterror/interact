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
 * `selected` is in the order items joined it, without repeats. `members` holds, by an item's text (`3` and `'3'`
 * share it), the item selected with that text, or `null` once none is. `mixed` is whether `members` can't tell: two
 * items selected share a text, or `NaN` is selected; then the items are looked for in `selected`
 * @typedef {Readonly<{
 *   multiple: boolean,
 *   selected: readonly ItemId[],
 *   members: Readonly<Record<string, ItemId | null>>,
 *   mixed: boolean,
 * }>} SelectionState
 */

/** @typedef {readonly [SelectionState, readonly SelectionEffect[]]} SelectionResult */

/**
 * @param {Readonly<{ multiple: boolean, selected: readonly ItemId[] }>} params - Whether any number of items can be
 *   selected (or one at most), and the items selected at first
 * @returns {SelectionResult} The first state
 */
function init(params) {
  return [withMembers(params.multiple, once(params.selected)), []]
}

/**
 * @param {readonly ItemId[]} items - Items
 * @returns {readonly ItemId[]} The items, each only where it first is, as `indexOf` finds it
 */
function once(items) {
  const last = items.length - 1
  const ranks = Object.fromEntries(items.map((item, at) => [items[last - at] ?? item, last - at]))
  return items.filter((item, at) => {
    const first = Object.hasOwn(ranks, item) ? (ranks[item] ?? -1) : -1
    return (items[first] ?? null) === item ? first === at : items.indexOf(item) === at
  })
}

/**
 * @param {boolean} multiple - Whether any number of items can be selected
 * @param {readonly ItemId[]} items - The items selected, without repeats
 * @returns {SelectionState} The state
 */
function withMembers(multiple, items) {
  /** @type {Readonly<Record<string, ItemId | null>>} */
  const members = Object.fromEntries(items.map((item) => [item, item]))
  const mixed = !items.every((item) => Object.hasOwn(members, item) && (members[item] ?? null) === item)
  return { members, mixed, multiple, selected: items }
}

/**
 * @param {SelectionState} state - The state
 * @param {ItemId} item - An item
 * @returns {boolean} Whether it is selected, as `includes` tells
 */
function has(state, item) {
  if (state.mixed) {
    return state.selected.includes(item)
  }
  const { members } = state
  return Object.hasOwn(members, item) && (members[item] ?? null) === item
}

/**
 * Makes a change, if it changes anything
 * @param {SelectionState} state - The state
 * @param {readonly ItemId[]} items - The selection after, without repeats
 * @param {SetOp} op - The change, as an operation on the selection before
 * @returns {SelectionResult} The state after, and the change
 */
function changed(state, items, op) {
  const after = withMembers(state.multiple, items)
  if (state.selected.length === items.length && state.selected.every((item) => has(after, item))) {
    return [state, []]
  }
  return [after, [{ op, type: 'change' }]]
}

/**
 * @param {SelectionState} state - The state
 * @param {ItemId} item - The item toggled
 * @returns {SelectionResult} The state after, and the change
 */
function toggled(state, item) {
  if (state.mixed) {
    if (state.selected.includes(item)) {
      return changed(
        state,
        state.selected.filter((one) => one !== item),
        { items: [item], type: 'remove' },
      )
    }
    return changed(state, state.multiple ? [...state.selected, item] : [item], {
      items: [item],
      type: state.multiple ? 'add' : 'replace',
    })
  }
  const { members } = state
  if (has(state, item)) {
    return [
      { ...state, members: { ...members, [item]: null }, selected: state.selected.filter((one) => one !== item) },
      [{ op: { items: [item], type: 'remove' }, type: 'change' }],
    ]
  }
  if (!state.multiple) {
    return [withMembers(false, [item]), [{ op: { items: [item], type: 'replace' }, type: 'change' }]]
  }
  // oxlint-disable-next-line no-self-compare -- `NaN` is the one item not equal to itself
  const shared = item !== item || (Object.hasOwn(members, item) && (members[item] ?? null) !== null)
  return [
    {
      ...state,
      members: shared ? members : { ...members, [item]: item },
      mixed: shared,
      selected: [...state.selected, item],
    },
    [{ op: { items: [item], type: 'add' }, type: 'change' }],
  ]
}

/**
 * @param {readonly ItemId[]} one - Items
 * @param {readonly ItemId[]} other - Items
 * @returns {boolean} Whether they are the same items in the same order
 */
function sameItems(one, other) {
  return one.length === other.length && one.every((item, at) => (other[at] ?? null) === item)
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
      if (sameItems(state.selected, input.items)) {
        return [{ ...state, selected: input.items }, []]
      }
      return [withMembers(state.multiple, once(input.items)), []]
    }
    case 'removed': {
      const { removals } = input
      const kept = state.selected.filter((item) => !removals.some((one) => one.item === item))
      return [withMembers(state.multiple, kept), []]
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
  return has(state, item)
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
