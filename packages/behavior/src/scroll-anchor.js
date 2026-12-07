/**
 * Keeps what is on screen in place, by item, whatever moves it: rows above it measured, or items added or removed above
 * it. It holds one drawn item at its distance from the start of the view: the preferred item (the active one, say)
 * while it is in view, else the first item from the start of the view. After the layout or the drawn items' ranks
 * change, the view is to start where that item is at that distance again. It picks again when the view is scrolled to
 * anywhere but where it asked, and when the preferred item is in view and isn't the one held.
 *
 * Where the view starts is state (`start`), which the renderer brings the platform into line with; the module never
 * scrolls. Where an item's place starts is asked of a PlaceStarts implementation (a layout), now or later. Pixels run along
 * the list from its first rank's edge, so a list counted from the bottom is one whose renderer reports from the
 * bottom.
 */

/** @typedef {number} i53 */

/**
 * An item's identity. Opaque: compared with `===`, never read into
 * @typedef {string | number} ItemId
 */

/**
 * An item drawn, and its rank
 * @typedef {Readonly<{ item: ItemId, rank: i53 }>} Placed
 */

/**
 * `visible`: the renderer's report of the pixels in view, from `start` up to `end`. `drawn`: the items drawn and their
 * ranks, in rank order, now. `relaid`: the layout changed. `prefer`: the item to hold while it is in view (`null`:
 * none). `stop`: gives up the question out
 * @typedef {Readonly<{ type: 'visible', start: number, end: number }>
 *   | Readonly<{ type: 'drawn', items: readonly Placed[] }>
 *   | Readonly<{ type: 'relaid' }>
 *   | Readonly<{ type: 'prefer', item: ItemId | null }>
 *   | Readonly<{ type: 'stop' }>} ScrollAnchorMove
 */

/**
 * The pixel a rank's place starts at
 * @typedef {Readonly<{ rank: i53, start: number }>} PlaceStart
 */

/**
 * The answer to a `placeStarts` question, or one part of it (`more`: another part follows, which replaces it)
 * @typedef {Readonly<{ answer: i53, value: readonly PlaceStart[], more: boolean }>} PlaceStartsAnswer
 */

/**
 * A question failed: `error` is why, as the implementation words it
 * @typedef {Readonly<{ failed: i53, error: string }>} Failed
 */
/** @typedef {Readonly<{ ended: i53 }>} Ended */

/** @typedef {ScrollAnchorMove | PlaceStartsAnswer | Failed | Ended} ScrollAnchorInput */

/**
 * Where the places of `ranks` start
 * @typedef {Readonly<{ question: 'placeStarts', id: i53, ranks: readonly i53[] }>} PlaceStartsQuestion
 */

/** @typedef {Readonly<{ cancel: i53 }>} Cancel */

/** @typedef {PlaceStartsQuestion | Cancel} ScrollAnchorEffect */

/**
 * The item held, and its distance from the start of the view
 * @typedef {Readonly<{ item: ItemId, offset: number }>} Anchor
 */

/**
 * `start` and `end` are the view; `start` is where the view is to start. `asked` is the question out, asked to
 * `pick` an item to hold among `about`, or to `restore` the view around the one held (`about` is it, then the
 * preferred item if it is drawn)
 * @typedef {Readonly<{
 *   start: number,
 *   end: number,
 *   drawn: readonly Placed[],
 *   prefer: ItemId | null,
 *   anchor: Anchor | null,
 *   asked: i53,
 *   purpose: 'pick' | 'restore',
 *   about: readonly Placed[],
 *   last: i53,
 *   failed: string | null,
 * }>} ScrollAnchorState
 */

/** @typedef {readonly [ScrollAnchorState, readonly ScrollAnchorEffect[]]} ScrollAnchorResult */

/** A report of the view within this many pixels of where it was to start is the view starting there, rounded */
const SAME = 1

/**
 * Asks where some drawn items' places start, giving up the question out
 * @param {ScrollAnchorState} state - The state
 * @param {'pick' | 'restore'} purpose - What the answer is for
 * @param {readonly Placed[]} about - The items
 * @returns {ScrollAnchorResult} The state, asking
 */
function ask(state, purpose, about) {
  const cancels = state.asked === 0 ? [] : [{ cancel: state.asked }]
  if (about.length === 0) {
    return [{ ...state, about, anchor: null, asked: 0 }, cancels]
  }
  const id = state.last + 1
  return [
    { ...state, about, asked: id, failed: null, last: id, purpose },
    [...cancels, { id, question: 'placeStarts', ranks: about.map((one) => one.rank) }],
  ]
}

/**
 * Asks for the view to be put back around the item held, or picks one if none is held or it isn't drawn
 * @param {ScrollAnchorState} state - The state
 * @returns {ScrollAnchorResult} The state, asking
 */
function restore(state) {
  const { prefer } = state
  const item = state.anchor === null ? null : state.anchor.item
  const held = state.drawn.find((one) => item !== null && one.item === item)
  if (held === undefined) {
    return ask(state, 'pick', state.drawn)
  }
  const preferred = state.drawn.find((one) => one.item === prefer && one.item !== held.item)
  return ask(state, 'restore', preferred === undefined ? [held] : [held, preferred])
}

/**
 * @param {ScrollAnchorState} state - The state
 * @param {ItemId} item - An item asked about
 * @param {readonly PlaceStart[]} starts - The answer
 * @returns {number | null} Where its place starts, if the answer says
 */
function startOf(state, item, starts) {
  const placed = state.about.find((one) => one.item === item)
  if (placed === undefined) {
    return null
  }
  const found = starts.find((one) => one.rank === placed.rank)
  return found === undefined ? null : found.start
}

/**
 * @param {ScrollAnchorState} state - The state
 * @param {number | null} at - Where an item's place starts, if known
 * @returns {boolean} Whether it starts in view
 */
function inView(state, at) {
  return at !== null && at >= state.start && at < state.end
}

/**
 * Holds the preferred item if it is in view, else the item whose place starts first at or after the view's start
 * @param {ScrollAnchorState} state - The state
 * @param {readonly PlaceStart[]} starts - Where the places of the items asked about start
 * @returns {ScrollAnchorState} The state, holding it
 */
function picked(state, starts) {
  const { prefer } = state
  const preferred = prefer === null ? null : startOf(state, prefer, starts)
  if (prefer !== null && preferred !== null && inView(state, preferred)) {
    return { ...state, anchor: { item: prefer, offset: preferred - state.start } }
  }
  const first = state.about.reduce((/** @type {Anchor | null} */ best, one) => {
    const at = startOf(state, one.item, starts)
    return at === null || at < state.start || (best !== null && at - state.start >= best.offset)
      ? best
      : { item: one.item, offset: at - state.start }
  }, null)
  return { ...state, anchor: first }
}

/**
 * Puts the view back so the item held is at its distance from the start, unless the preferred item is in view, which
 * is held instead
 * @param {ScrollAnchorState} state - The state
 * @param {readonly PlaceStart[]} starts - Where the places of the item held, and the preferred item, start
 * @returns {ScrollAnchorState} The state, with where the view is to start
 */
function restored(state, starts) {
  const { prefer } = state
  const preferred = prefer === null ? null : startOf(state, prefer, starts)
  if (prefer !== null && preferred !== null && inView(state, preferred)) {
    return { ...state, anchor: { item: prefer, offset: preferred - state.start } }
  }
  const held = state.anchor
  const at = held === null ? null : startOf(state, held.item, starts)
  if (held === null || at === null) {
    return state
  }
  const target = at - held.offset
  return { ...state, end: state.end + target - state.start, start: target }
}

/**
 * @param {Readonly<{ start: number, end: number }>} params - The pixels in view at first
 * @returns {ScrollAnchorResult} The first state: nothing drawn, nothing held
 */
function init(params) {
  return [
    {
      about: [],
      anchor: null,
      asked: 0,
      drawn: [],
      end: params.end,
      failed: null,
      last: 0,
      prefer: null,
      purpose: 'pick',
      start: params.start,
    },
    [],
  ]
}

/**
 * @param {ScrollAnchorState} state - The state
 * @param {ScrollAnchorInput} input - A change, or an answer
 * @returns {ScrollAnchorResult} The state after, and the questions asked or given up
 */
function step(state, input) {
  if ('answer' in input) {
    if (input.answer !== state.asked) {
      return [state, []]
    }
    const done = { ...state, asked: input.more ? state.asked : 0 }
    return [state.purpose === 'pick' ? picked(done, input.value) : restored(done, input.value), []]
  }
  if ('failed' in input) {
    if (input.failed !== state.asked) {
      return [state, []]
    }
    return [{ ...state, asked: 0, failed: input.error }, []]
  }
  if ('ended' in input) {
    if (input.ended !== state.asked) {
      return [state, []]
    }
    return [{ ...state, asked: 0 }, []]
  }
  switch (input.type) {
    case 'visible': {
      const moved = { ...state, end: input.end, start: input.start }
      return Math.abs(input.start - state.start) < SAME ? [moved, []] : ask(moved, 'pick', state.drawn)
    }
    case 'drawn': {
      return restore({ ...state, drawn: input.items })
    }
    case 'relaid': {
      return restore(state)
    }
    case 'prefer': {
      return [{ ...state, prefer: input.item }, []]
    }
    case 'stop': {
      return [{ ...state, asked: 0 }, state.asked === 0 ? [] : [{ cancel: state.asked }]]
    }
    default: {
      return [state, []]
    }
  }
}

/**
 * @param {ScrollAnchorState} state - The state
 * @returns {number} Where the view is to start
 */
function start(state) {
  return state.start
}

/**
 * @param {ScrollAnchorState} state - The state
 * @returns {ItemId | null} The item held, which has to stay drawn (tracked) for the view to be put back around it
 */
function anchor(state) {
  return state.anchor === null ? null : state.anchor.item
}

/**
 * @param {ScrollAnchorState} state - The state
 * @returns {string | null} Why the last question failed, until the next is asked; `null` if it didn't
 */
function failed(state) {
  return state.failed
}

const scrollAnchor = { anchor, failed, init, start, step }

export { scrollAnchor }
