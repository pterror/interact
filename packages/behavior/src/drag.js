/**
 * Dragging an item with a pointer. A press on an item becomes a drag once the pointer has moved `threshold` from where
 * it was pressed. While it drags, where it would land is a Gap question, asked again whenever the pointer moves,
 * anything scrolls under it, or the widget says what is under it changed (`aim`); each question supersedes the one
 * before. On release it lands where the last answer said: a Drop question, and the drag stays `dropping` until the drop
 * is answered (whether it moved the item, refused, or failed), so what shows the drag holds it until the item is where
 * the drop left it, unless a new press comes first, which gives the drop up. Released with nowhere to land, canceled,
 * or stopped, it ends at once.
 *
 * A landing is whatever the Gap answers and the Drop takes: next to an item in a list (`{ target, after }`), at a point
 * in a container (`{ target, point }`), and so on. The gesture reads only its `target`, the item or container it lands
 * by; a landing by the dragged item itself is nowhere.
 *
 * A press lasts only while its button is held: its pointer going up ends it (dropping a drag), and the pointer being
 * canceled or lost lets it go (canceling a drag). The gesture asks the renderer to capture the pointer at the press,
 * so the rest of the press comes to it wherever the pointer goes, and, when a drag ends with the pointer's release or
 * while the pointer is down, to suppress the activation that release makes, so ending a drag doesn't also activate
 * the item.
 */

/** @typedef {number} i32 */
/** @typedef {number} i53 */

/**
 * An item's identity. Opaque: compared with `===`, never read into
 * @typedef {string | number} ItemId
 */

/**
 * A point, in the renderer's units
 * @typedef {Readonly<{ x: number, y: number }>} Point
 */

/**
 * Where a drag lands: by `target`, an item or container, and whatever else the Drop reads
 * @typedef {Readonly<{ target: ItemId }>} Landing
 */

/**
 * Pointer input, as much of it as the gesture reads: `pointer` tells pointers apart, `button` 0 is the primary button,
 * and `item` is the item hit, if any
 * @typedef {Readonly<{
 *   type: 'pointer',
 *   phase: 'down' | 'move' | 'up' | 'cancel' | 'lost',
 *   pointer: i32,
 *   button: i32,
 *   x: number,
 *   y: number,
 *   item: ItemId | null,
 * }>} PointerInput
 */

/**
 * `scroll`: something scrolled under the pointer. `aim`: what is under the pointer changed otherwise (items added,
 * taken out or laid out again), so where the drag lands is asked again. `stop`: the drag or press is called off (the
 * app's cancel, the dragged item taken out, the widget stopped)
 * @typedef {Readonly<{ type: 'scroll' }> | Readonly<{ type: 'aim' }> | Readonly<{ type: 'stop' }>} DragMove
 */

/**
 * The answer to a `gap` question, or one part of it (`more`: another part follows): the landing, or `null` for no
 * answer at that point (the landing before stands)
 * @template L
 * @typedef {Readonly<{ answer: i53, value: L | null, more: boolean }>} GapAnswer
 */

/**
 * The answer to a `drop` question: whether it moved the item
 * @typedef {Readonly<{ answer: i53, value: boolean, more: boolean }>} DropAnswer
 */

/**
 * Answers are told apart by the id of the question they answer
 * @template L
 * @typedef {GapAnswer<L> | DropAnswer} DragAnswer
 */

/**
 * A question failed: `error` is why, as the implementation words it
 * @typedef {Readonly<{ failed: i53, error: string }>} Failed
 */
/** @typedef {Readonly<{ ended: i53 }>} Ended */

/**
 * @template L
 * @typedef {PointerInput | DragMove | DragAnswer<L> | Failed | Ended} DragInput
 */

/**
 * Where a drag would land with the pointer at `point`. `drag` is the same for every question of one drag and differs
 * between drags; `item` is the dragged item and `from` where it was pressed
 * @typedef {Readonly<{ question: 'gap', id: i53, drag: i53, item: ItemId, from: Point, point: Point }>} GapQuestion
 */

/**
 * Land `item` at `landing`. Answered once the item is where the drop leaves it, or the drop won't move it
 * @template L
 * @typedef {Readonly<{ question: 'drop', id: i53, item: ItemId, landing: L }>} DropQuestion
 */

/** @typedef {Readonly<{ cancel: i53 }>} Cancel */

/**
 * Requests of the renderer: `setPointerCapture` sends the rest of this pointer's input to the gesture until it goes up,
 * is canceled or is lost (Pointer Events' pointer capture); `suppressActivation`: the activation this pointer's release
 * makes, or made, is not one
 * @typedef {Readonly<{ type: 'setPointerCapture', pointer: i32 }>
 *   | Readonly<{ type: 'suppressActivation', pointer: i32 }>} PointerEffect
 */

/**
 * @template L
 * @typedef {GapQuestion | DropQuestion<L> | Cancel | PointerEffect} DragEffect
 */

/**
 * `idle`: nothing pressed. `pressed`: an item is pressed and the pointer hasn't gone far. `moving`: it is dragged.
 * `dropping`: released over a landing, waiting for the drop's answer
 * @typedef {'idle' | 'pressed' | 'moving' | 'dropping'} DragPhase
 */

/**
 * `drag` is the id of the latest drag; `asked` the Gap question out and `dropped` the Drop question out (0: none);
 * `last` the last question id. `item`, `from` and `point` are the press's (`null` while idle), `landing` where the drag
 * would land, or lands while dropping
 * @template L
 * @typedef {Readonly<{
 *   phase: DragPhase,
 *   pointer: i32,
 *   item: ItemId | null,
 *   from: Point | null,
 *   point: Point | null,
 *   landing: L | null,
 *   threshold: number,
 *   drag: i53,
 *   asked: i53,
 *   dropped: i53,
 *   last: i53,
 *   failed: string | null,
 * }>} DragState
 */

/**
 * @template L
 * @typedef {readonly [DragState<L>, readonly DragEffect<L>[]]} DragResult
 */

/**
 * @template {Landing} L
 * @param {Readonly<{ threshold: number }>} params - How far, in the renderer's units, the pointer moves before a press
 *   is a drag
 * @returns {DragResult<L>} Nothing pressed
 */
function init(params) {
  return [
    {
      asked: 0,
      drag: 0,
      dropped: 0,
      failed: null,
      from: null,
      item: null,
      landing: null,
      last: 0,
      phase: 'idle',
      point: null,
      pointer: 0,
      threshold: params.threshold,
    },
    [],
  ]
}

/**
 * Gives up the questions out, if any
 * @template L
 * @param {DragState<L>} state - The state
 * @returns {readonly DragEffect<L>[]} The cancels
 */
function cancelOut(state) {
  /** @type {readonly DragEffect<L>[]} */
  const gap = state.asked === 0 ? [] : [{ cancel: state.asked }]
  /** @type {readonly DragEffect<L>[]} */
  const drop = state.dropped === 0 ? [] : [{ cancel: state.dropped }]
  return [...gap, ...drop]
}

/**
 * Nothing pressed, every question given up
 * @template L
 * @param {DragState<L>} state - The state
 * @returns {DragState<L>} The state, idle
 */
function idle(state) {
  return { ...state, asked: 0, dropped: 0, from: null, item: null, landing: null, phase: 'idle', point: null }
}

/**
 * Ends the press or drag now, giving up its questions; a drag also suppresses its pointer's activation
 * @template L
 * @param {DragState<L>} state - The state
 * @returns {DragResult<L>} The state, idle
 */
function letGo(state) {
  /** @type {readonly DragEffect<L>[]} */
  const suppress = state.phase === 'moving' ? [{ pointer: state.pointer, type: 'suppressActivation' }] : []
  return [idle(state), [...cancelOut(state), ...suppress]]
}

/**
 * Asks where the drag would land with the pointer where it is, giving up the question before
 * @template L
 * @param {DragState<L>} state - The state, moving
 * @returns {DragResult<L>} The state, asking
 */
function aim(state) {
  const { from, item, point } = state
  if (state.phase !== 'moving' || item === null || from === null || point === null) {
    return [state, []]
  }
  const id = state.last + 1
  /** @type {readonly DragEffect<L>[]} */
  const cancel = state.asked === 0 ? [] : [{ cancel: state.asked }]
  return [{ ...state, asked: id, last: id }, [...cancel, { drag: state.drag, from, id, item, point, question: 'gap' }]]
}

/**
 * A press starts
 * @template L
 * @param {DragState<L>} state - The state
 * @param {PointerInput} input - The pointer going down
 * @returns {DragResult<L>} The state after
 */
function down(state, input) {
  if (input.button !== 0 || input.item === null) {
    return [state, []]
  }
  if (state.phase === 'pressed' || state.phase === 'moving') {
    if (input.pointer !== state.pointer) {
      return [state, []]
    }
  }
  const [gone, effects] = letGo(state)
  const point = { x: input.x, y: input.y }
  return [
    { ...gone, failed: null, from: point, item: input.item, phase: 'pressed', point, pointer: input.pointer },
    [...effects, { pointer: input.pointer, type: 'setPointerCapture' }],
  ]
}

/**
 * The pressing pointer moves
 * @template L
 * @param {DragState<L>} state - The state, pressed or moving
 * @param {PointerInput} input - The move
 * @returns {DragResult<L>} The state after
 */
function moved(state, input) {
  const { from } = state
  const point = { x: input.x, y: input.y }
  if (state.phase === 'moving') {
    return aim({ ...state, point })
  }
  if (from === null) {
    return [state, []]
  }
  const dx = input.x - from.x
  const dy = input.y - from.y
  if (dx * dx + dy * dy < state.threshold * state.threshold) {
    return [state, []]
  }
  /** @type {DragState<L>} */
  const moving = { ...state, drag: state.drag + 1, landing: null, phase: 'moving', point }
  return aim(moving)
}

/**
 * The pressing pointer goes up: a drag drops where it would land, or ends if that is nowhere
 * @template L
 * @param {DragState<L>} state - The state, pressed or moving
 * @returns {DragResult<L>} The state after
 */
function released(state) {
  const { item } = state
  const to = state.landing
  if (state.phase !== 'moving' || item === null || to === null) {
    return letGo(state)
  }
  const id = state.last + 1
  /** @type {readonly DragEffect<L>[]} */
  const cancel = state.asked === 0 ? [] : [{ cancel: state.asked }]
  return [
    { ...state, asked: 0, dropped: id, last: id, phase: 'dropping' },
    [...cancel, { pointer: state.pointer, type: 'suppressActivation' }, { id, item, landing: to, question: 'drop' }],
  ]
}

/**
 * @template L
 * @param {DragState<L>} state - The state
 * @param {PointerInput} input - Pointer input
 * @returns {DragResult<L>} The state after
 */
function pointer(state, input) {
  if (input.phase === 'down') {
    return down(state, input)
  }
  if ((state.phase !== 'pressed' && state.phase !== 'moving') || input.pointer !== state.pointer) {
    return [state, []]
  }
  switch (input.phase) {
    case 'move': {
      return moved(state, input)
    }
    case 'up': {
      return released(state)
    }
    case 'cancel':
    case 'lost': {
      return letGo(state)
    }
    default: {
      return [state, []]
    }
  }
}

/**
 * Where the drag would land, from a Gap's answer: the dragged item itself is nowhere
 * @template {Landing} L
 * @param {DragState<L>} state - The state
 * @param {L} value - The landing answered
 * @returns {L | null} Where it would land
 */
function landingOf(state, value) {
  return value.target === state.item ? null : value
}

/**
 * @template L
 * @param {DragState<L>} state - The state
 * @param {DragAnswer<L>} input - An answer
 * @returns {input is GapAnswer<L>} Whether it answers the Gap question out: the id of the question it answers is what
 *   tells a Gap's answer from a Drop's
 */
function answersGap(state, input) {
  return state.asked !== 0 && input.answer === state.asked
}

/**
 * @template {Landing} L
 * @param {DragState<L>} state - The state
 * @param {DragInput<L>} input - Pointer input, a move, or an answer
 * @returns {DragResult<L>} The state after, and its questions, cancels and requests of the renderer
 */
function step(state, input) {
  if ('answer' in input) {
    if (answersGap(state, input)) {
      const asked = input.more ? state.asked : 0
      const { value } = input
      if (value === null) {
        return [{ ...state, asked }, []]
      }
      return [{ ...state, asked, landing: landingOf(state, value) }, []]
    }
    if (input.answer === state.dropped && state.dropped !== 0 && !input.more) {
      return [idle(state), []]
    }
    return [state, []]
  }
  if ('failed' in input) {
    if (input.failed === state.asked && state.asked !== 0) {
      return [{ ...state, asked: 0, failed: input.error }, []]
    }
    if (input.failed === state.dropped && state.dropped !== 0) {
      return [{ ...idle(state), failed: input.error }, []]
    }
    return [state, []]
  }
  if ('ended' in input) {
    if (input.ended === state.asked && state.asked !== 0) {
      return [{ ...state, asked: 0 }, []]
    }
    if (input.ended === state.dropped && state.dropped !== 0) {
      return [idle(state), []]
    }
    return [state, []]
  }
  switch (input.type) {
    case 'pointer': {
      return pointer(state, input)
    }
    case 'scroll':
    case 'aim': {
      return aim(state)
    }
    case 'stop': {
      return letGo(state)
    }
    default: {
      return [state, []]
    }
  }
}

/**
 * @template L
 * @param {DragState<L>} state - The state
 * @returns {DragPhase} How the gesture stands
 */
function phase(state) {
  return state.phase
}

/**
 * @template L
 * @param {DragState<L>} state - The state
 * @returns {ItemId | null} The item dragged, while moving or dropping
 */
function dragged(state) {
  return state.phase === 'moving' || state.phase === 'dropping' ? state.item : null
}

/**
 * @template L
 * @param {DragState<L>} state - The state
 * @returns {L | null} Where the drag would land while moving, or lands while dropping; `null` for nowhere
 */
function landing(state) {
  return state.landing
}

/**
 * @template L
 * @param {DragState<L>} state - The state
 * @returns {Point | null} Where the item was pressed, until the gesture is idle
 */
function pressedAt(state) {
  return state.from
}

/**
 * @template L
 * @param {DragState<L>} state - The state
 * @returns {Point | null} Where the pointer is (where it went up, while dropping), until the gesture is idle
 */
function pointerAt(state) {
  return state.point
}

/**
 * @template L
 * @param {DragState<L>} state - The state
 * @returns {string | null} Why the last question of the latest press failed; `null` if none did
 */
function failed(state) {
  return state.failed
}

const drag = { dragged, failed, init, landing, phase, pointerAt, pressedAt, step }

export { drag }
