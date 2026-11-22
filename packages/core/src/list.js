/**
 * A listbox over a collection the host holds (on a server, say): the WAI-ARIA listbox
 * (https://www.w3.org/WAI/ARIA/apg/patterns/listbox/), single selection, selection not following focus. It draws a
 * window of `rows` options and holds one more key each side of it, so every drawn option's neighbours are known. Keys
 * come from the host by `request` about its `source`; only the answer to the latest ask is used, and `changed` asks again.
 * The window follows the active option, and, once an option's size is `measured`, the list's `scroll` offset.
 * Characters typed are typeahead: the host finds the option they start (`request` with `find`), and only the answer to the
 * latest find is used. Shown with nothing selected and nothing active, or focused so, the first option is active.
 * Given a visible label outside it (`label`), it is named by it. With `hover`, the option under the pointer becomes
 * active.
 *
 * Selection is the value, by the contract's rule: with `selected` in its props (not `null`), a choice shows at once and is pending
 * until the props confirm it or the app refuses it. The list emits `active` whenever the active option it draws
 * changes, so a parent can name it (`aria-activedescendant`) without reading the list's state.
 */

import { part, ref } from './contract.js'
import { change, optimisticValue, pending, reject, syncFromProps } from './pending.js'
import { isTyped, typed, typing } from './typeahead.js'

/** @import { Change, Changed, Click, Focused, Found, i32, i53, Key, KeyDown, Measured, Part, Pointer, PreventDefault, PropsInput, Rejected, Request, Response, Result, Scroll, SetTimer, SourceName, Time, View, Widget } from './contract.js' */
/** @import { Pending } from './pending.js' */

/**
 * `hover`: the option under the pointer becomes active
 * @typedef {Readonly<{
 *   label: string,
 *   rows: i32,
 *   source: SourceName,
 *   visible: boolean,
 *   focusable: boolean,
 *   hover: boolean,
 *   selected: Readonly<{ value: Key | null }> | null,
 * }>} ListProps
 */

/**
 * What the latest ask asked for: a window from a rank, or a window holding a key (whose rank isn't known yet), of the
 * collection as it was at `revision` (how many `changed` the list has heard)
 * @typedef {Readonly<{ top: i32, rows: i32, revision: i53 }>
 *   | Readonly<{ locate: Key, rows: i32, revision: i53 }>} ListRequest
 */

/**
 * `top` is the first rank drawn; `keys` the keys held, from rank `from`. `active` is the active key; `activeRank`
 * its rank, which leads while `follow` is `rank` (a move to a rank not held yet) and follows the key otherwise;
 * `last` is a move to the last option before the count is known. `rowSize` is an option's measured size. `prefix` is
 * what typeahead has typed, kept until `until` (ms, on the inputs' clock); `findRequestId` is the latest find's id
 * @typedef {Readonly<{
 *   label: string,
 *   rows: i32,
 *   source: string,
 *   visible: boolean,
 *   focusable: boolean,
 *   hover: boolean,
 *   selection: Pending<Key | null>,
 *   revision: i53,
 *   count: i32 | null,
 *   top: i32,
 *   from: i32,
 *   keys: readonly Key[],
 *   requestId: i53,
 *   pendingRequest: ListRequest | null,
 *   active: Key | null,
 *   activeRank: i32 | null,
 *   follow: 'key' | 'rank' | 'last',
 *   rowSize: number | null,
 *   prefix: string,
 *   until: number,
 *   findRequestId: i53,
 * }>} ListState
 */

/** @typedef {Readonly<{ type: 'active', item: Key | null }>} Active */
/** @typedef {KeyDown | Click | Focused | Pointer | Scroll | Measured | PropsInput<ListProps> | Response | Found | Changed | Rejected | Time} ListInput */
/** @typedef {Request | Change<Key | null> | PreventDefault | SetTimer | Active} ListEffect */

/** @type {readonly ListEffect[]} */
const NONE = []

/**
 * The rank of a held key
 * @param {ListState} state - The list
 * @param {Key} key - The key
 * @returns {i32 | null} Its rank, or `null` if it isn't held
 */
function rankOf(state, key) {
  const index = state.keys.indexOf(key)
  return index === -1 ? null : (state.from + index) | 0
}

/**
 * The key held at a rank
 * @param {ListState} state - The list
 * @param {i32} rank - The rank
 * @returns {Key | null} The key, or `null` if it isn't held
 */
function keyAt(state, rank) {
  return state.keys[rank - state.from] ?? null
}

/**
 * The keys drawn: the held keys whose ranks are in the window
 * @param {ListState} state - The list
 * @returns {readonly Key[]} The keys, in order
 */
function renderedKeys(state) {
  return state.keys.slice(Math.max(0, state.top - state.from), state.top + state.rows - state.from)
}

/**
 * The active key, if the list draws it
 * @param {ListState} state - The list
 * @returns {Key | null} The key
 */
function renderedActive(state) {
  const { active } = state
  return state.visible && active !== null && renderedKeys(state).includes(active) ? active : null
}

/**
 * Asks for what the list needs and doesn't have: the window (with one key either side) for the collection as it is,
 * or, when it is shown with a selected key and nothing active, a window holding that key
 * @param {ListState} state - The list
 * @returns {Result<ListState, ListEffect>} The list, and the ask, if any
 */
function ensure(state) {
  if (!state.visible) {
    return [state, NONE]
  }
  const { pendingRequest, revision, rows, source, top } = state
  if (
    pendingRequest !== null &&
    ('locate' in pendingRequest || pendingRequest.top === top) &&
    pendingRequest.revision === revision &&
    pendingRequest.rows === rows
  ) {
    return [state, NONE]
  }
  const selected = optimisticValue(state.selection)
  const id = state.requestId + 1
  if (state.count === null && state.active === null && selected !== null) {
    return [
      {
        ...state,
        active: selected,
        requestId: id,
        pendingRequest: { locate: selected, revision, rows },
        follow: 'key',
      },
      [{ id, locate: selected, rows: (rows + 2) | 0, source, type: 'request' }],
    ]
  }
  return [
    { ...state, requestId: id, pendingRequest: { revision, rows, top } },
    [{ id, ranks: [Math.max(0, top - 1), (top + rows + 1) | 0], source, type: 'request' }],
  ]
}

/**
 * Takes the answer to the latest ask; drops any other
 * @param {ListState} state - The list
 * @param {Response} response - The answer
 * @returns {Result<ListState, ListEffect>} The list, and any ask it needs now
 */
function applyResponse(state, response) {
  if (response.id !== state.requestId || state.pendingRequest === null) {
    return [state, NONE]
  }
  const { count, from, keys } = response
  const located = 'locate' in state.pendingRequest ? keys.indexOf(state.pendingRequest.locate) : -1
  const top =
    located === -1
      ? Math.max(0, Math.min(state.top, count - state.rows))
      : Math.max(0, Math.min(from + located - Math.floor(state.rows / 2), (count - state.rows) | 0))
  /** @type {ListState} */
  const held = {
    ...state,
    pendingRequest:
      'locate' in state.pendingRequest
        ? { revision: state.pendingRequest.revision, rows: state.rows, top }
        : state.pendingRequest,
    count,
    from,
    keys,
    top,
  }
  if (state.follow === 'last') {
    return moveTo({ ...held, follow: 'key' }, count - 1)
  }
  return ensure(withActive(held))
}

/**
 * The active key made to agree with the keys held: a move to a rank takes the key now held there; an active key held
 * takes its rank; an active key no longer held gives way to the key at its rank
 * @param {ListState} state - The list
 * @returns {ListState} The list
 */
function withActive(state) {
  const { active, activeRank } = state
  if (state.follow === 'rank' && activeRank !== null) {
    const key = keyAt(state, activeRank)
    return key === null ? state : { ...state, active: key, follow: 'key' }
  }
  if (active === null) {
    return state
  }
  const rank = rankOf(state, active)
  if (rank !== null) {
    return { ...state, activeRank: rank }
  }
  return { ...state, active: activeRank === null ? null : keyAt(state, activeRank) }
}

/**
 * The window's first rank, moved as little as shows a rank
 * @param {ListState} state - The list
 * @param {i32} rank - The rank to show
 * @returns {i32} The first rank
 */
function topFor(state, rank) {
  return rank < state.top ? rank : rank >= state.top + state.rows ? (rank - state.rows + 1) | 0 : state.top
}

/**
 * Makes the option at a rank active, moving the window to show it
 * @param {ListState} state - The list
 * @param {i53} wanted - The rank, clamped to the list
 * @returns {Result<ListState, ListEffect>} The list, and any ask it needs
 */
function moveTo(state, wanted) {
  if (state.count === null) {
    return [wanted === 0 ? { ...state, activeRank: 0, follow: 'rank' } : state, NONE]
  }
  if (state.count === 0) {
    return [state, NONE]
  }
  const rank = Math.max(0, Math.min(wanted, state.count - 1))
  const top = topFor(state, rank)
  const key = keyAt(state, rank)
  /** @type {ListState} */
  const moved =
    key === null
      ? { ...state, activeRank: rank, follow: 'rank', top }
      : { ...state, active: key, activeRank: rank, follow: 'key', top }
  return ensure(moved)
}

/**
 * Makes a key active, moving the window to show it: at once if it is held, else by asking for a window holding it
 * @param {ListState} state - The list
 * @param {Key} key - The key
 * @returns {Result<ListState, ListEffect>} The list, and any ask it needs
 */
function moveToKey(state, key) {
  const rank = rankOf(state, key)
  if (rank !== null) {
    return moveTo(state, rank)
  }
  const { revision, rows, source } = state
  const id = state.requestId + 1
  return [
    {
      ...state,
      active: key,
      activeRank: null,
      requestId: id,
      pendingRequest: { locate: key, revision, rows },
      follow: 'key',
    },
    [{ id, locate: key, rows: (rows + 2) | 0, source, type: 'request' }],
  ]
}

/**
 * Starts on the first option when nothing is active or selected
 * @param {ListState} state - The list
 * @returns {Result<ListState, ListEffect>} The list, and any ask it needs
 */
function startFirst(state) {
  if (state.active !== null || optimisticValue(state.selection) !== null) {
    return ensure(state)
  }
  return state.count === null ? ensure({ ...state, activeRank: 0, follow: 'rank' }) : moveTo(state, 0)
}

/**
 * A character typed: asks the host for the option it and those before it start
 * @param {ListState} state - The list
 * @param {KeyDown} input - The character
 * @returns {Result<ListState, ListEffect>} The list, and its effects
 */
function type(state, input) {
  const made = typed(state.prefix, state.until, input)
  const id = state.findRequestId + 1
  return [
    { ...state, prefix: made.prefix, findRequestId: id, until: made.until },
    [
      { type: 'preventDefault' },
      { at: state.active, find: made.find, id, next: made.next, source: state.source, type: 'request' },
      { at: made.until, type: 'setTimer' },
    ],
  ]
}

/**
 * Chooses a key: the list's value
 * @param {ListState} state - The list
 * @param {Key | null} key - The key
 * @returns {Result<ListState, ListEffect>} The list, and `change` if the value is another
 */
function choose(state, key) {
  if (key === optimisticValue(state.selection)) {
    return [state, NONE]
  }
  const [selection, id] = change(state.selection, key)
  return [{ ...state, selection }, [{ id, type: 'change', value: key }]]
}

/**
 * The rank a key moves the active option to
 * @param {ListState} state - The list
 * @param {string} key - The UI Events key value
 * @returns {i53 | null} The rank, or `null` if the key doesn't move it
 */
function rankFor(state, key) {
  const { activeRank, count, rows } = state
  const last = (count ?? 0) - 1
  switch (key) {
    case 'ArrowDown': {
      return activeRank === null ? 0 : activeRank + 1
    }
    case 'ArrowUp': {
      return activeRank === null ? last : activeRank - 1
    }
    case 'Home': {
      return 0
    }
    case 'End': {
      return last
    }
    case 'PageDown': {
      return (activeRank ?? 0) + rows - 1
    }
    case 'PageUp': {
      return (activeRank ?? 0) - rows + 1
    }
    default: {
      return null
    }
  }
}

/**
 * Handles a key: arrows, Home, End and the page keys move; Enter and Space choose the active option; a character
 * is typeahead, Space too while a prefix is being typed
 * @param {ListState} state - The list
 * @param {KeyDown} input - The key
 * @returns {Result<ListState, ListEffect>} The list, and its effects
 */
function keydown(state, input) {
  if (input.altKey || input.ctrlKey || input.metaKey) {
    return [state, NONE]
  }
  /** @type {readonly ListEffect[]} */
  const prevent = [{ type: 'preventDefault' }]
  if (isTyped(input) && (input.key !== ' ' || typing(state.until, input.timeStamp))) {
    return type(state, input)
  }
  if (input.key === 'Enter' || input.key === ' ') {
    const [next, effects] = choose(state, state.active)
    return [next, [...prevent, ...effects]]
  }
  if (input.key === 'End' && state.count === null) {
    return [{ ...state, follow: 'last' }, prevent]
  }
  const rank = rankFor(state, input.key)
  if (rank === null) {
    return [state, NONE]
  }
  const [next, effects] = moveTo(state, rank)
  return [next, [...prevent, ...effects]]
}

/**
 * Takes new props
 * @param {ListState} state - The list
 * @param {ListProps} props - The props
 * @returns {Result<ListState, ListEffect>} The list, and any ask it needs
 */
function propsChanged(state, props) {
  const controlled = props.selected !== null
  /** @type {ListState} */
  const next = {
    ...state,
    focusable: props.focusable,
    hover: props.hover,
    label: props.label,
    rows: props.rows,
    selection: syncFromProps(
      state.selection,
      controlled,
      props.selected === null ? state.selection.app : props.selected.value,
    ),
    visible: props.visible,
    source: props.source,
  }
  if (!props.visible) {
    return [{ ...next, active: null, activeRank: null, pendingRequest: null, count: null, follow: 'key' }, NONE]
  }
  return state.visible ? ensure(next) : startFirst(next)
}

/**
 * The list's own step, before `active` is told
 * @param {ListState} state - The list
 * @param {ListInput} input - The input
 * @returns {Result<ListState, ListEffect>} The list, and its effects
 */
function stepOwn(state, input) {
  switch (input.type) {
    case 'props': {
      return propsChanged(state, input.props)
    }
    case 'response': {
      return applyResponse(state, input)
    }
    case 'changed': {
      return ensure({ ...state, revision: state.revision + 1 })
    }
    case 'rejected': {
      return [{ ...state, selection: reject(state.selection, input.id) }, NONE]
    }
    case 'found': {
      return input.id === state.findRequestId && input.key !== null && state.visible
        ? moveToKey(state, input.key)
        : [state, NONE]
    }
    case 'time': {
      return [typing(state.until, input.now) ? state : { ...state, prefix: '' }, NONE]
    }
    case 'focus': {
      return input.part === 'root' && state.visible ? startFirst(state) : [state, NONE]
    }
    case 'pointermove': {
      return state.hover && input.part === 'option' && input.item !== null && input.item !== state.active
        ? moveToKey(state, input.item)
        : [state, NONE]
    }
    case 'keydown': {
      return keydown(state, input)
    }
    case 'scroll': {
      if (state.rowSize === null || state.count === null) {
        return [state, NONE]
      }
      const top = Math.max(0, Math.min(Math.floor(input.offset / state.rowSize) | 0, state.count - state.rows))
      return ensure({ ...state, top })
    }
    case 'measured': {
      return [{ ...state, rowSize: input.size }, NONE]
    }
    case 'click': {
      if (input.part !== 'option' || input.item === null) {
        return [state, NONE]
      }
      const rank = rankOf(state, input.item)
      return choose({ ...state, active: input.item, activeRank: rank, follow: 'key' }, input.item)
    }
    case 'pointerdown':
    case 'pointerup':
    case 'pointercancel': {
      return [state, NONE]
    }
    default: {
      return [state, NONE]
    }
  }
}

/**
 * Emits `active` when the active option drawn changed between two states
 * @template {ListState} S
 * @template E
 * @param {S} before - The list before
 * @param {Result<S, E>} result - The step's result
 * @returns {Result<S, E | Active>} The result, `active` added if it changed
 */
function tellActive(before, [after, effects]) {
  const item = renderedActive(after)
  return item === renderedActive(before) ? [after, effects] : [after, [...effects, { item, type: 'active' }]]
}

/**
 * The step
 * @param {ListState} state - The list
 * @param {ListInput} input - The input
 * @returns {Result<ListState, ListEffect>} The list, and its effects
 */
function step(state, input) {
  return tellActive(state, stepOwn(state, input))
}

/**
 * The view
 * @param {ListState} state - The list
 * @returns {View} Its parts
 */
function view(state) {
  const keys = renderedKeys(state)
  const active = renderedActive(state)
  return {
    option: (key) => optionPart(state, key),
    root: part({
      aria: {
        activedescendant: state.focusable && active !== null ? ref(['option'], active) : null,
        label: state.label,
        labelledby: { outside: 'label' },
      },
      content: [{ each: 'option', keys }],
      hidden: !state.visible,
      listens: state.focusable ? ['keydown', 'focus', 'scroll'] : ['scroll'],
      role: 'listbox',
      tabindex: state.focusable ? 0 : null,
    }),
  }
}

/**
 * An option
 * @param {ListState} state - The list
 * @param {Key} key - Its key
 * @returns {Part} The part
 */
function optionPart(state, key) {
  const rank = rankOf(state, key)
  return part({
    aria: {
      posinset: rank === null ? null : rank + 1,
      selected: key === optimisticValue(state.selection),
      setsize: state.count ?? -1,
    },
    content: [{ item: key, source: state.source }],
    data: { active: key === state.active },
    listens: state.hover ? ['click', 'measured', 'pointermove'] : ['click', 'measured'],
    role: 'option',
  })
}

/** @type {Widget<ListProps, ListState, ListInput, ListEffect>} */
const list = {
  init: (props) =>
    ensure({
      active: null,
      activeRank: null,
      requestId: 0,
      pendingRequest: null,
      count: null,
      focusable: props.focusable,
      follow: 'key',
      hover: props.hover,
      from: 0,
      keys: [],
      label: props.label,
      prefix: '',
      revision: 0,
      rowSize: null,
      rows: props.rows,
      selection: pending(props.selected !== null, props.selected === null ? null : props.selected.value),
      visible: props.visible,
      findRequestId: 0,
      source: props.source,
      top: 0,
      until: 0,
    }),
  step,
  view,
}

export { renderedKeys, list, rankOf, tellActive, topFor, view as listView, withActive }
