/**
 * C2's property test for the listbox: `step` is a function of its state and input alone, and its view and readers of
 * their arguments, over random runs of commands, pointer input, the renderer's facts, the app's values and settlements,
 * and replies to the questions it let out (and to ones it didn't).
 */

import { describe, test } from 'bun:test'

import { checkPure } from '../../behavior/test/test-purity.js'
import { below, pick } from '../../behavior/test/test-random.js'
import { ITEMS, lateListbox, paramsFor } from './test-listbox.js'

/** @import { ItemId } from '@pterror/interact-behavior/view' */
/** @import { FullListboxCommand, FullListboxInput, FullListboxState } from '../src/full-listbox.js' */

/** @typedef {FullListboxState<readonly ItemId[], Readonly<{ height: number }>>} State */

const PARAMS = paramsFor(10, 100)

const COMMANDS = /** @type {readonly FullListboxCommand[]} */ ([
  'next',
  'previous',
  'first',
  'last',
  'pageNext',
  'pagePrevious',
  'toggle',
  'extendNext',
  'extendPrevious',
  'extendFirst',
  'extendLast',
  'extendToActive',
  'selectAll',
  'moveNext',
  'movePrevious',
  'moveFirst',
  'moveLast',
  'type',
  'pick',
  'extendPick',
  'cancel',
  'retry',
])

/**
 * @param {() => number} draw - Random numbers
 * @param {State} state - The state
 * @returns {number} The id of a question the listbox doesn't have out: one settled, given up, or never asked
 */
function unasked(draw, state) {
  const ids = Array.from({ length: state.last + 3 }, (_, at) => at + 1).filter(
    (id) => !state.routes.some((one) => one.id === id),
  )
  return pick(draw, ids)
}

/**
 * A reply that fits the question it answers, if it is one the listbox let out
 * @param {() => number} draw - Random numbers
 * @param {State} state - The state
 * @returns {FullListboxInput<readonly ItemId[]>} The reply
 */
function randomReply(draw, state) {
  const route = state.routes.length === 0 || draw() < 0.2 ? null : pick(draw, state.routes)
  const id = route === null ? unasked(draw, state) : route.id
  const more = draw() < 0.3
  if (draw() < 0.1) {
    return { error: 'offline', failed: id }
  }
  if (draw() < 0.05) {
    return { ended: id }
  }
  const from = below(draw, 30)
  if (route?.module === 'windowing') {
    return draw() < 0.5
      ? { answer: id, more, value: { from, items: ITEMS.slice(from, from + below(draw, 12)) } }
      : { answer: id, more, value: { rank: draw() < 0.2 ? null : from } }
  }
  if (route?.module === 'selection') {
    return { answer: id, more, value: [] }
  }
  return { answer: id, more, value: draw() < 0.1 ? null : pick(draw, ITEMS) }
}

/**
 * @param {() => number} draw - Random numbers
 * @param {State} state - The state
 * @returns {FullListboxInput<readonly ItemId[]>} A random input
 */
function randomInput(draw, state) {
  const roll = draw()
  const now = state.now + below(draw, 300)
  if (roll < 0.35) {
    const command = pick(draw, COMMANDS)
    return {
      command,
      item: draw() < 0.5 ? pick(draw, ITEMS) : null,
      now,
      text: pick(draw, ['a', 'b', 'p']),
      type: 'command',
    }
  }
  if (roll < 0.65) {
    return randomReply(draw, state)
  }
  if (roll < 0.8) {
    return {
      button: 0,
      item: draw() < 0.8 ? pick(draw, ITEMS) : null,
      phase: pick(draw, /** @type {const} */ (['down', 'move', 'move', 'up', 'cancel', 'lost'])),
      pointer: 1,
      type: 'pointer',
      x: 5,
      y: below(draw, 100),
    }
  }
  const settle = /** @type {const} */ (['confirmed', 'rejected'])
  const inputs = /** @type {readonly FullListboxInput<readonly ItemId[]>[]} */ ([
    { now, type: 'time' },
    { byPerson: true, item: null, part: 'listbox', type: 'scrolled', x: 0, y: below(draw, 300) },
    { height: 20 + below(draw, 60), item: null, part: 'listbox', type: 'measured', width: 100 },
    { part: draw() < 0.5 ? null : { item: null, part: 'listbox' }, type: 'focused' },
    { id: 1 + below(draw, 5), type: pick(draw, settle), value: draw() < 0.5 ? 'order' : 'selection' },
    { collection: ITEMS.toReversed(), count: ITEMS.length, type: 'collection' },
    { intervals: [{ from: pick(draw, ITEMS), selected: true, to: null }], type: 'selected' },
    { type: 'stop' },
  ])
  return pick(draw, inputs)
}

describe('C2: the listbox is pure', () => {
  test('step, view and readers', () => {
    checkPure(
      lateListbox,
      () => lateListbox.init(PARAMS),
      randomInput,
      (state) => ({
        active: lateListbox.active(state),
        drawn: lateListbox.drawn(state),
        failed: lateListbox.failed(state),
        order: lateListbox.order(state),
        selected: ITEMS.map((item) => lateListbox.isSelected(state, item)),
        selection: lateListbox.selection(state),
        typing: lateListbox.typing(state),
        view: lateListbox.view(state, PARAMS),
      }),
      { inputs: 150, runs: 30 },
    )
  })
})
