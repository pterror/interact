/**
 * C10's handwritten JavaScript reference (docs/architecture.md) for the listbox ready to use
 * (packages/widgets/src/indexed-listbox.js), written by hand for speed from the listbox's source, its modules' and its
 * implementations' sources, without reading the generated code.
 *
 * Every Neighbor question is answered in place, so no move is ever under way, no command waits and no reply is ever
 * taken: what leaves the listbox is changes to the selection and the announcement of selecting all. The state is one
 * mutable record, changed in place by `step`. The collection is indexed items (behavior's indexed-items.js), and the
 * active option's rank is looked up in it. The selection is kept as an array in the order options joined it with a
 * `Map` of its items beside it, and is computed anew from the app's selection only when that differs from what shows.
 *
 * It has the generated module's interface: `init(params, host)`, `step(state, input, host)` returning the state, the
 * readers, and `effects`, the table of host methods by the effect each makes. What a reader returns is the state's
 * own, valid until the next step.
 */

/** @import { IndexedItems } from '../../packages/behavior/src/indexed-items.js' */
/** @import { SetOp } from '../../packages/behavior/src/selection.js' */
/** @import { ItemId, Part, Ref, View } from '../../packages/behavior/src/view.js' */
/** @import { ListboxInput, ListboxParams } from '../../packages/widgets/src/listbox.js' */

/**
 * One item moved, as indexed items keep it: the item at rank `from` taken out and `item` put at rank `to`
 * @typedef {Readonly<{ from: number, item: ItemId, to: number }>} Move
 */

/**
 * The host: one method per effect, taking its fields in order
 * @typedef {Readonly<{
 *   changeSelection: (id: number, op: SetOp) => void,
 *   announceSelectedAll: (values: Readonly<{ count: number }>) => void,
 * }>} ReferenceHost
 */

/** @typedef {ListboxParams<IndexedItems>} ReferenceParams */
/** @typedef {ListboxInput<IndexedItems>} ReferenceInput */

/**
 * The listbox's state. `shown` is the app's collection; `selected` the app's selection, and `changes` the changes to
 * it not yet settled. `selection` is the selection as it shows, without repeats, and `members` its items; `odd` is
 * whether a toggle put `NaN` in it, which only a toggle does, and `shared` whether a change made holds it, so that it
 * is copied before it changes
 * @typedef {{
 *   shown: IndexedItems,
 *   count: number,
 *   multiple: boolean,
 *   selected: readonly ItemId[],
 *   changes: { id: number, op: SetOp }[],
 *   last: number,
 *   selection: ItemId[],
 *   members: Map<ItemId, true>,
 *   odd: boolean,
 *   shared: boolean,
 *   active: ItemId | null,
 *   focus: Ref | null,
 * }} ReferenceState
 */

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
 * The indexed Neighbor: the item `by` on from `from`, stopping at the ends
 * @param {IndexedItems} shown - The collection
 * @param {ItemId | null} from - Where from
 * @param {number} by - How far
 * @returns {ItemId | null} The item
 */
function neighbor(shown, from, by) {
  const { items, moves } = shown
  const at = from === null ? -1 : rankOf(shown, from)
  const start = at !== -1 ? (moves.length === 0 ? at : rankAfter(moves, at)) : by < 0 ? items.length : -1
  const rank = Math.min(Math.max(start + by, 0), items.length - 1)
  return moves.length === 0 ? (items[rank] ?? null) : itemAt(shown, rank)
}

/**
 * The indexed ItemsAt from the first rank: the options drawn
 * @param {IndexedItems} shown - The collection
 * @param {number} count - How many it has, as the app says
 * @returns {readonly ItemId[]} The items of ranks 0 up to `count`; fewer where the items end
 */
function allItems(shown, count) {
  const { items, moves } = shown
  const ranked = items.slice(0, Math.max(count, 0))
  return moves.length === 0 ? ranked : ranked.map((item, rank) => itemAt(shown, rank) ?? item)
}

/**
 * Items without repeats, each where it first is (`once` in selection.js: as `indexOf` finds it, so `NaN` never)
 * @param {readonly ItemId[]} items - Items
 * @param {ItemId[]} into - Where they go
 * @param {Map<ItemId, true>} members - The items in `into`
 */
function addOnce(items, into, members) {
  for (const item of items) {
    // oxlint-disable-next-line no-self-compare -- `NaN` is never where `indexOf` finds it
    if (!members.has(item) && item === item) {
      members.set(item, true)
      into.push(item)
    }
  }
}

/**
 * @param {ReferenceState} s - The state
 * @param {readonly ItemId[]} items - The selection now
 */
function selectionOf(s, items) {
  /** @type {ItemId[]} */
  const selection = []
  /** @type {Map<ItemId, true>} */
  const members = new Map()
  addOnce(items, selection, members)
  s.selection = selection
  s.members = members
  s.odd = false
  s.shared = false
}

/**
 * @param {ReferenceState} s - The state
 * @param {SetOp} op - A change not yet settled
 * @returns {boolean} Whether applying it to the selection as it shows changes nothing
 */
function changesNothing(s, op) {
  switch (op.type) {
    case 'add': {
      return op.items.every((item) => s.members.has(item))
    }
    case 'remove': {
      return !op.items.some((item) => s.members.has(item))
    }
    case 'replace': {
      return false
    }
    default: {
      return false
    }
  }
}

/**
 * The selection as it shows changed (the app's, or a change settled): the app's, with the changes not yet settled
 * applied as apply-indexed-set.js does, without repeats. When the app's is the selection as it shows and every change
 * not yet settled already holds in it, nothing changes
 * @param {ReferenceState} s - The state
 */
function selectionShown(s) {
  const { changes, selected, selection } = s
  let same = !s.odd && selected.length === selection.length
  for (let at = 0; same && at < selected.length; at += 1) {
    same = Object.is(selected[at], selection[at])
  }
  for (let at = 0; same && at < changes.length; at += 1) {
    const change = changes[at]
    same = change !== undefined && changesNothing(s, change.op)
  }
  if (same) {
    return
  }
  selectionOf(s, selected)
  for (const { op } of changes) {
    switch (op.type) {
      case 'add': {
        addOnce(op.items, s.selection, s.members)
        break
      }
      case 'remove': {
        const gone = new Map(op.items.map((item) => [item, true]))
        const kept = s.selection.filter((item) => !gone.has(item))
        if (kept.length !== s.selection.length) {
          selectionOf(s, kept)
        }
        break
      }
      case 'replace': {
        selectionOf(s, op.items)
        break
      }
      default:
    }
  }
}

/**
 * A change to the selection, made: it goes through the optimistic selection to the app
 * @param {ReferenceState} s - The state
 * @param {SetOp} op - The change
 * @param {ReferenceHost} host - The host
 */
function changed(s, op, host) {
  const id = s.last + 1
  s.last = id
  s.changes.push({ id, op })
  host.changeSelection(id, op)
}

/**
 * Selects the option, or unselects it if it is selected
 * @param {ReferenceState} s - The state
 * @param {ItemId} item - The option
 * @param {ReferenceHost} host - The host
 */
function toggle(s, item, host) {
  const { members } = s
  if (s.shared) {
    s.selection = [...s.selection]
    s.shared = false
  }
  const { selection } = s
  if (members.has(item)) {
    // `NaN` is found as a member but never taken out, so it changes nothing
    const at = selection.indexOf(item)
    if (at !== -1) {
      selection.splice(at, 1)
      members.delete(item)
      changed(s, { items: [item], type: 'remove' }, host)
    }
    return
  }
  // oxlint-disable-next-line no-self-compare -- `NaN`, which only a toggle puts in the selection
  s.odd ||= item !== item
  if (s.multiple) {
    selection.push(item)
    members.set(item, true)
    changed(s, { items: [item], type: 'add' }, host)
    return
  }
  s.selection = [item]
  s.members = new Map([[item, true]])
  changed(s, { items: [item], type: 'replace' }, host)
}

/**
 * Selects every option
 * @param {ReferenceState} s - The state
 * @param {ReferenceHost} host - The host
 */
function selectAll(s, host) {
  host.announceSelectedAll({ count: s.count })
  /** @type {ItemId[]} */
  const after = []
  /** @type {Map<ItemId, true>} */
  const members = new Map()
  addOnce(allItems(s.shown, s.count), after, members)
  const { selection } = s
  if (selection.length === after.length && selection.every((item) => members.has(item))) {
    return
  }
  s.selection = after
  s.members = members
  s.odd = false
  s.shared = true
  changed(s, { items: after, type: 'replace' }, host)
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
      s.active = neighbor(s.shown, s.active, input.command === 'next' ? 1 : -1)
      return
    }
    case 'first':
    case 'last': {
      s.active = neighbor(s.shown, null, input.command === 'first' ? 1 : -1)
      return
    }
    case 'toggle': {
      if (s.active !== null) {
        toggle(s, s.active, host)
      }
      return
    }
    case 'selectAll': {
      if (s.multiple) {
        selectAll(s, host)
      }
      return
    }
    case 'pick': {
      if (input.item !== null) {
        s.active = input.item
        toggle(s, input.item, host)
      }
      break
    }
    case 'cancel': {
      break
    }
    default:
  }
}

/**
 * @param {ReferenceParams} params - What it starts from
 * @param {ReferenceHost} _host - The host
 * @returns {ReferenceState} The first state
 */
function init(params, _host) {
  /** @type {ReferenceState} */
  const s = {
    active: params.active,
    changes: [],
    count: params.count,
    focus: null,
    last: 0,
    members: new Map(),
    multiple: params.multiple,
    odd: false,
    shared: false,
    selected: params.selected,
    selection: [],
    shown: params.collection,
  }
  selectionOf(s, params.selected)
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
      commanded(s, input, host)
      break
    }
    case 'focused': {
      s.focus = input.part
      break
    }
    case 'collection': {
      s.count = input.count
      s.shown = input.collection
      break
    }
    case 'selected': {
      s.selected = input.items
      selectionShown(s)
      break
    }
    case 'confirmed':
    case 'rejected': {
      const { id } = input
      const at = s.changes.findIndex((one) => one.id === id)
      if (at !== -1) {
        s.changes.splice(at, 1)
      }
      selectionShown(s)
      break
    }
    case 'stop':
    case 'time':
    case 'pointer':
    case 'scrolled':
    case 'measured':
    case 'edited':
    case 'composing':
    case 'textSelected': {
      break
    }
    default:
  }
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
 * @param {ReferenceState} s - The state
 * @param {Readonly<{ label: string | null }>} params - What it started from: its label
 * @returns {View} The view
 */
function view(s, params) {
  const { active, count, members } = s
  const items = allItems(s.shown, count)
  /** @type {Part['content'][number][]} */
  const content = []
  let shown = false
  for (const [rank, item] of items.entries()) {
    const isActive = item === active
    // `includes`, as the source tells whether the active option is drawn: `NaN` is found too
    // oxlint-disable-next-line no-self-compare -- `NaN` is the one item not equal to itself
    shown ||= isActive || (active !== null && active !== active && item !== item)
    const selected = members.has(item)
    content.push({
      part: {
        ...part('option', 'option', item),
        // The workloads disable no option
        aria: { disabled: null, posinset: rank + 1, selected, setsize: count },
        content: [{ collection: 'options', item }],
        role: 'option',
        states: { active: isActive, disabled: false, selected },
      },
    })
  }
  /** @type {Ref | null} */
  const activeRef = shown && active !== null ? { item: active, part: 'option' } : null
  return {
    focus: s.focus,
    reveal: activeRef,
    root: {
      ...part('listbox', 'listbox', null),
      aria: { activedescendant: activeRef, label: params.label, multiselectable: s.multiple },
      content,
      role: 'listbox',
      states: { failed: false },
      tabindex: 0,
    },
  }
}

const listboxReference = {
  active: (/** @type {ReferenceState} */ s) => s.active,
  effects: {
    announceSelectedAll: { fields: ['values'], message: 'selectedAll', type: 'announce' },
    changeSelection: { fields: ['id', 'op'], type: 'change', value: 'selection' },
  },
  failed: (/** @type {ReferenceState} */ _s) => null,
  init,
  isSelected: (/** @type {ReferenceState} */ s, /** @type {ItemId} */ item) => s.members.has(item),
  selection: (/** @type {ReferenceState} */ s) => s.selection,
  step,
  view,
}

export { listboxReference }
