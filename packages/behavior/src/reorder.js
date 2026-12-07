/**
 * Reordering an item in a collection by moves: a number of places on or back, or to an edge. Where it goes is a
 * Neighbor question about the order as it shows, answered now or later; the answer becomes a reorder change, which the
 * widget makes optimistic and sends to the app. A move made while a question is out queues, and runs once the change
 * before it is made, so it counts from where that change put the item. The Neighbor stops at the edges: an item already
 * at the edge it goes towards stays.
 */

/** @typedef {number} i32 */
/** @typedef {number} i53 */

/**
 * An item's identity. Opaque: compared with `===`, never read into
 * @typedef {string | number} ItemId
 */

/**
 * A move: `by` takes `item` `by` places on (back, if negative), `edge` takes it to an edge (1: first, -1: last),
 * `stop` gives up the question out and what is queued
 * @typedef {Readonly<{ type: 'by', item: ItemId, by: i32 }>
 *   | Readonly<{ type: 'edge', item: ItemId, edge: i32 }>
 *   | Readonly<{ type: 'stop' }>} ReorderMove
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

/** @typedef {ReorderMove | NeighborAnswer | Failed | Ended} ReorderInput */

/**
 * The item `by` items on from `from` (`null`: from before the first item going on, from after the last going back),
 * stopping at the edges; `null` only when there are no items
 * @typedef {Readonly<{ question: 'neighbor', id: i53, from: ItemId | null, by: i32 }>} NeighborQuestion
 */

/** @typedef {Readonly<{ cancel: i53 }>} Cancel */

/**
 * Puts `item` just after `target` (`after`) or just before it
 * @typedef {Readonly<{ type: 'reorder', item: ItemId, target: ItemId, after: boolean }>} ReorderChange
 */

/** @typedef {NeighborQuestion | Cancel | ReorderChange} ReorderEffect */

/**
 * A move: `item` taken `by` places on, from an edge if `edge`
 * @typedef {Readonly<{ item: ItemId, edge: boolean, by: i32 }>} Queued
 */

/**
 * `asked` is the question out (0: none) and `move` the move it is for; `part` the latest part of its answer
 * @typedef {Readonly<{
 *   asked: i53,
 *   move: Queued | null,
 *   part: ItemId | null,
 *   last: i53,
 *   queue: readonly Queued[],
 *   failed: string | null,
 * }>} ReorderState
 */

/** @typedef {readonly [ReorderState, readonly ReorderEffect[]]} ReorderResult */

/**
 * @param {Readonly<{ last: i53 }>} params - The id of the last question asked before (0 for none): ids go on from it
 * @returns {ReorderResult} The first state
 */
function init(params) {
  return [{ asked: 0, failed: null, last: params.last, move: null, part: null, queue: [] }, []]
}

/**
 * Asks where a move takes its item
 * @param {ReorderState} state - The state, with no question out
 * @param {Queued} move - The move
 * @returns {ReorderResult} The state, asking
 */
function ask(state, move) {
  const id = state.last + 1
  return [
    { ...state, asked: id, failed: null, last: id, move, part: null },
    [{ by: move.by, from: move.edge ? null : move.item, id, question: 'neighbor' }],
  ]
}

/**
 * Runs the next queued move, if any
 * @param {ReorderState} state - The state, with no question out
 * @param {readonly ReorderEffect[]} made - Effects made before it
 * @returns {ReorderResult} The state after
 */
function next(state, made) {
  const first = state.queue[0]
  if (first === undefined) {
    return [state, made]
  }
  const [asking, effects] = ask({ ...state, queue: state.queue.slice(1) }, first)
  return [asking, [...made, ...effects]]
}

/**
 * The question out is done: its move's item goes next to `target`, unless that is the item itself (it is at the edge)
 * @param {ReorderState} state - The state
 * @param {ItemId | null} target - The neighbor answered, if any
 * @returns {ReorderResult} The state after, with the change made
 */
function done(state, target) {
  const { move } = state
  const settled = { ...state, asked: 0, move: null, part: null }
  if (move === null || target === null || target === move.item) {
    return next(settled, [])
  }
  // From an edge, `by` 1 is the first item, which the item goes before; otherwise it takes the neighbor's place.
  const after = move.edge ? move.by < 0 : move.by > 0
  return next(settled, [{ after, item: move.item, target, type: 'reorder' }])
}

/**
 * Makes a move, or queues it behind the question out
 * @param {ReorderState} state - The state
 * @param {Queued} move - The move
 * @returns {ReorderResult} The state after
 */
function moved(state, move) {
  if (state.asked !== 0) {
    return [{ ...state, queue: [...state.queue, move] }, []]
  }
  return ask(state, move)
}

/**
 * @param {ReorderState} state - The state
 * @param {ReorderInput} input - A move, or an answer
 * @returns {ReorderResult} The state after, the questions asked or canceled, and the changes made
 */
function step(state, input) {
  if ('answer' in input) {
    if (input.answer !== state.asked || state.asked === 0) {
      return [state, []]
    }
    if (input.more) {
      return [{ ...state, part: input.value }, []]
    }
    return done(state, input.value)
  }
  if ('failed' in input) {
    if (input.failed !== state.asked || state.asked === 0) {
      return [state, []]
    }
    return [{ ...state, asked: 0, failed: input.error, move: null, part: null, queue: [] }, []]
  }
  if ('ended' in input) {
    if (input.ended !== state.asked || state.asked === 0) {
      return [state, []]
    }
    return done(state, state.part)
  }
  switch (input.type) {
    case 'by': {
      return moved(state, { by: input.by, edge: false, item: input.item })
    }
    case 'edge': {
      return moved(state, { by: input.edge, edge: true, item: input.item })
    }
    case 'stop': {
      const cancel = state.asked === 0 ? [] : [{ cancel: state.asked }]
      return [{ ...state, asked: 0, move: null, part: null, queue: [] }, cancel]
    }
    default: {
      return [state, []]
    }
  }
}

/**
 * @param {ReorderState} state - The state
 * @returns {boolean} Whether a move is under way (a question is out)
 */
function moving(state) {
  return state.asked !== 0
}

/**
 * @param {ReorderState} state - The state
 * @returns {string | null} Why the last move failed, until the next move; `null` if it didn't
 */
function failed(state) {
  return state.failed
}

const reorder = { failed, init, moving, step }

export { reorder }
