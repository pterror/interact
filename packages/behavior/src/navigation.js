/**
 * Which item is active, moved by steps that a Neighbor implementation answers, now or later. A move made while a
 * question is out queues, and runs from the item the answer makes active. Setting the item directly (`toItem`)
 * cancels the question and drops what is queued.
 *
 * The active item is a tracked item: when the collection removes it (`removed`, told inside the edit), the item that
 * came after it becomes active, or where none is kept after it, the one before it. Its neighbors are named by identity,
 * so an item added in the same edit takes nothing from them.
 */

/** @typedef {number} i32 */
/** @typedef {number} i53 */

/**
 * An item's identity. Opaque: compared with `===`, never read into
 * @typedef {string | number} ItemId
 */

/**
 * A removed item and its neighbors before the edit (`null`: an end). A neighbor removed in the same edit is passed
 * over, whatever order the removals come in
 * @typedef {Readonly<{ item: ItemId, next: ItemId | null, previous: ItemId | null }>} Removal
 */

/**
 * A move: `by` goes `by` items on (back, if negative) from the active item, `edge` goes to the item `edge` from an
 * edge (1: the first, -1: the last), `toItem` makes `item` active, `stop` gives up the question out and what is queued
 * @typedef {Readonly<{ type: 'by', by: i32 }>
 *   | Readonly<{ type: 'edge', edge: i32 }>
 *   | Readonly<{ type: 'toItem', item: ItemId | null }>
 *   | Readonly<{ type: 'stop' }>} NavigationMove
 */

/**
 * The answer to a `neighbor` question, or one part of it (`more`: another part follows)
 * @typedef {Readonly<{ answer: i53, value: ItemId | null, more: boolean }>} NeighborAnswer
 */

/**
 * A question failed: `error` is why, as the implementation words it
 * @typedef {Readonly<{ failed: i53, error: string }>} Failed
 */
/** @typedef {Readonly<{ ended: i53 }>} Ended */

/**
 * `removed`: items the collection removed, told inside the edit that removes them
 * @typedef {NavigationMove
 *   | Readonly<{ type: 'removed', removals: readonly Removal[] }>
 *   | NeighborAnswer
 *   | Failed
 *   | Ended} NavigationInput
 */

/**
 * The item `by` items on from `from` (`null`: from before the first item going on, from after the last going back),
 * stopping at the edges; `null` only when there are no items
 * @typedef {Readonly<{ question: 'neighbor', id: i53, from: ItemId | null, by: i32 }>} NeighborQuestion
 */

/** @typedef {Readonly<{ cancel: i53 }>} Cancel */

/** @typedef {NeighborQuestion | Cancel} NavigationEffect */

/**
 * A move waiting for the question before it: from the active item, or from an edge
 * @typedef {Readonly<{ edge: boolean, by: i32 }>} Queued
 */

/**
 * @typedef {Readonly<{
 *   active: ItemId | null,
 *   asked: i53,
 *   last: i53,
 *   queue: readonly Queued[],
 *   failed: string | null,
 * }>} NavigationState
 */

/** @typedef {readonly [NavigationState, readonly NavigationEffect[]]} NavigationResult */

/**
 * @param {Readonly<{ active: ItemId | null }>} params - The item active at first
 * @returns {NavigationResult} The first state
 */
function init(params) {
  return [{ active: params.active, asked: 0, failed: null, last: 0, queue: [] }, []]
}

/**
 * Asks the question for a move
 * @param {NavigationState} state - The state, with no question out
 * @param {Queued} move - The move
 * @returns {NavigationResult} The state, asking
 */
function ask(state, move) {
  const id = state.last + 1
  return [
    { ...state, asked: id, failed: null, last: id },
    [{ by: move.by, from: move.edge ? null : state.active, id, question: 'neighbor' }],
  ]
}

/**
 * Runs the next queued move, if any, once the question before it is done
 * @param {NavigationState} state - The state, with no question out
 * @returns {NavigationResult} The state after
 */
function next(state) {
  const first = state.queue[0]
  if (first === undefined) {
    return [state, []]
  }
  return ask({ ...state, queue: state.queue.slice(1) }, first)
}

/**
 * Makes a move, or queues it behind the question out
 * @param {NavigationState} state - The state
 * @param {Queued} move - The move
 * @returns {NavigationResult} The state after
 */
function moved(state, move) {
  if (state.asked !== 0) {
    return [{ ...state, queue: [...state.queue, move] }, []]
  }
  return ask(state, move)
}

/**
 * Gives up the question out, if any
 * @param {NavigationState} state - The state
 * @returns {readonly NavigationEffect[]} The cancel, or nothing
 */
function cancelOut(state) {
  return state.asked === 0 ? [] : [{ cancel: state.asked }]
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
 * The active item once the collection has removed items: kept, or if it is removed, the item kept after it, else the
 * one kept before it
 * @param {NavigationState} state - The state
 * @param {readonly Removal[]} removals - The edit's removals
 * @returns {NavigationResult} The state after
 */
function removed(state, removals) {
  const was = state.active
  if (was === null || !removals.some((one) => one.item === was)) {
    return [state, []]
  }
  return [{ ...state, active: keptFrom(removals, was, 'next') ?? keptFrom(removals, was, 'previous') }, []]
}

/**
 * @param {NavigationState} state - The state
 * @param {NavigationInput} input - A move, removals, or an answer
 * @returns {NavigationResult} The state after, and the questions asked or canceled
 */
function step(state, input) {
  if ('answer' in input) {
    if (input.answer !== state.asked) {
      return [state, []]
    }
    if (input.more) {
      return [{ ...state, active: input.value }, []]
    }
    return next({ ...state, active: input.value, asked: 0 })
  }
  if ('failed' in input) {
    if (input.failed !== state.asked) {
      return [state, []]
    }
    return [{ ...state, asked: 0, failed: input.error, queue: [] }, []]
  }
  if ('ended' in input) {
    if (input.ended !== state.asked) {
      return [state, []]
    }
    return next({ ...state, asked: 0 })
  }
  switch (input.type) {
    case 'by': {
      return moved(state, { by: input.by, edge: false })
    }
    case 'edge': {
      return moved(state, { by: input.edge, edge: true })
    }
    case 'toItem': {
      return [{ ...state, active: input.item, asked: 0, failed: null, queue: [] }, cancelOut(state)]
    }
    case 'stop': {
      return [{ ...state, asked: 0, queue: [] }, cancelOut(state)]
    }
    case 'removed': {
      return removed(state, input.removals)
    }
    default: {
      return [state, []]
    }
  }
}

/**
 * @param {NavigationState} state - The state
 * @returns {ItemId | null} The active item
 */
function active(state) {
  return state.active
}

/**
 * @param {NavigationState} state - The state
 * @returns {boolean} Whether a move is under way (a question is out)
 */
function moving(state) {
  return state.asked !== 0
}

/**
 * @param {NavigationState} state - The state
 * @returns {string | null} Why the last move failed, until the next move; `null` if it didn't
 */
function failed(state) {
  return state.failed
}

const navigation = { active, failed, init, moving, step }

export { navigation }
