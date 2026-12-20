/**
 * Opening and closing branches (list's collapse, as a pure module). Closing a branch that holds the active item first
 * makes the branch itself active, so the active item is never one no longer shown. Whether an item is under a branch
 * is a Contains question, answered now or later; a close waits for its answer, and what is opened or closed meanwhile
 * waits behind it, in order.
 */

/** @typedef {number} i53 */

/**
 * An item's identity. Opaque: compared with `===`, never read into
 * @typedef {string | number} ItemId
 */

/**
 * `open` opens a branch; `close` closes one, `active` being the item active as it is asked (`null`: none); `stop`
 * gives up the question out and what waits behind it
 * @typedef {Readonly<{ type: 'open', branch: ItemId }>
 *   | Readonly<{ type: 'close', branch: ItemId, active: ItemId | null }>
 *   | Readonly<{ type: 'stop' }>} CollapseMove
 */

/**
 * The answer to a `contains` question: whether the item is under the branch (`more`: another part follows, the last
 * one counting)
 * @typedef {Readonly<{ answer: i53, value: boolean, more: boolean }>} ContainsAnswer
 */

/**
 * A question failed: `error` is why, as the implementation words it
 * @typedef {Readonly<{ failed: i53, error: string }>} Failed
 */
/** @typedef {Readonly<{ ended: i53 }>} Ended */

/** @typedef {CollapseMove | ContainsAnswer | Failed | Ended} CollapseInput */

/**
 * Whether `item` is under `branch`, at any depth
 * @typedef {Readonly<{ question: 'contains', id: i53, branch: ItemId, item: ItemId }>} ContainsQuestion
 */

/** @typedef {Readonly<{ cancel: i53 }>} Cancel */

/**
 * `activate`: the branch is to be the active item, as the active item is under it. `opened` and `closed`: the branch
 * is to be shown open, or closed
 * @typedef {Readonly<{ type: 'activate', item: ItemId }>
 *   | Readonly<{ type: 'opened' | 'closed', branch: ItemId }>} CollapseChange
 */

/** @typedef {ContainsQuestion | Cancel | CollapseChange} CollapseEffect */

/**
 * An open or a close waiting: the branch, whether it opens, and the item active as it was asked
 * @typedef {Readonly<{ branch: ItemId, open: boolean, active: ItemId | null }>} Closing
 */

/**
 * `asked` is the question out (0: none) and `closing` the close it is for; `queue` what waits behind it;
 * `failed` why the last question failed
 * @typedef {Readonly<{
 *   asked: i53,
 *   closing: Closing | null,
 *   queue: readonly Closing[],
 *   last: i53,
 *   failed: string | null,
 * }>} CollapseState
 */

/** @typedef {readonly [CollapseState, readonly CollapseEffect[]]} CollapseResult */

/**
 * @param {Readonly<{ last: i53 }>} params - The id of the last question asked before (0 for none): ids go on from it
 * @returns {CollapseResult} The first state: nothing closing
 */
function init(params) {
  return [{ asked: 0, closing: null, failed: null, last: params.last, queue: [] }, []]
}

/**
 * Opens or closes the next branch waiting, if no question is out: an open at once, and a close at once if no item is
 * active or the branch is, and once Contains answers otherwise
 * @param {CollapseState} state - The state
 * @param {readonly CollapseEffect[]} out - Effects so far
 * @returns {CollapseResult} The state after
 */
function next(state, out) {
  const [first] = state.queue
  if (state.asked !== 0 || first === undefined) {
    return [state, out]
  }
  const rest = { ...state, queue: state.queue.slice(1) }
  const { active, branch } = first
  if (first.open) {
    return next(rest, [...out, { branch, type: 'opened' }])
  }
  if (active === null || active === branch) {
    return next(rest, [...out, { branch, type: 'closed' }])
  }
  const id = state.last + 1
  return [
    { ...rest, asked: id, closing: first, failed: null, last: id },
    [...out, { branch, id, item: active, question: 'contains' }],
  ]
}

/**
 * The question for the close out was answered: the branch is made active first if it holds the active item, then
 * closed, and the next close waiting goes on
 * @param {CollapseState} state - The state
 * @param {boolean} inside - Whether the active item is under the branch
 * @returns {CollapseResult} The state after
 */
function answered(state, inside) {
  const waited = state.closing
  if (waited === null) {
    return [{ ...state, asked: 0 }, []]
  }
  const { branch } = waited
  /** @type {readonly CollapseEffect[]} */
  const made = inside
    ? [
        { item: branch, type: 'activate' },
        { branch, type: 'closed' },
      ]
    : [{ branch, type: 'closed' }]
  return next({ ...state, asked: 0, closing: null }, made)
}

/**
 * @param {CollapseState} state - The state
 * @param {CollapseInput} input - A move, or a reply
 * @returns {CollapseResult} The state after, and the changes to make and questions asked or given up
 */
function step(state, input) {
  if ('answer' in input) {
    if (input.answer !== state.asked || input.more) {
      return [state, []]
    }
    return answered(state, input.value)
  }
  if ('failed' in input) {
    if (input.failed !== state.asked) {
      return [state, []]
    }
    return next({ ...state, asked: 0, closing: null, failed: input.error }, [])
  }
  if ('ended' in input) {
    return input.ended === state.asked ? answered(state, false) : [state, []]
  }
  switch (input.type) {
    case 'open': {
      return next({ ...state, queue: [...state.queue, { active: null, branch: input.branch, open: true }] }, [])
    }
    case 'close': {
      return next(
        { ...state, queue: [...state.queue, { active: input.active, branch: input.branch, open: false }] },
        [],
      )
    }
    case 'stop': {
      /** @type {readonly CollapseEffect[]} */
      const cancels = state.asked === 0 ? [] : [{ cancel: state.asked }]
      return [{ ...state, asked: 0, closing: null, queue: [] }, cancels]
    }
    default: {
      return [state, []]
    }
  }
}

/**
 * @param {CollapseState} state - The state
 * @returns {boolean} Whether a close is waiting for its answer
 */
function closing(state) {
  return state.asked !== 0
}

/**
 * @param {CollapseState} state - The state
 * @returns {string | null} Why the last question failed, its close given up, until the next is asked; `null` if none
 *   did
 */
function failed(state) {
  return state.failed
}

const collapse = { closing, failed, init, step }

export { collapse }
