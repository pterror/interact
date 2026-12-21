import { describe, expect, test } from 'bun:test'

import { arrayNeighbor } from '../src/array-neighbor.js'
import { navigation } from '../src/navigation.js'
import { wrapNeighbor } from '../src/wrap-neighbor.js'
import { adversary } from './test-adversary.js'
import { drive } from './test-driver.js'
import { checkPure } from './test-purity.js'
import { below, pick } from './test-random.js'

const ITEMS = ['a', 'b', 'c', 'd']

/**
 * @param {string | null} active - The item active at first
 * @returns {ReturnType<typeof drive<import('../src/navigation.js').NavigationState, import('../src/navigation.js').NavigationInput, import('../src/navigation.js').NavigationEffect>>} The run
 */
function run(active) {
  return drive(navigation, navigation.init({ active }))
}

/**
 * Answers the oldest question out from the array, in full
 * @param {ReturnType<typeof run>} it - The run
 * @returns {readonly import('../src/navigation.js').NavigationEffect[]} The effects of the answer
 */
function answer(it) {
  const [question] = it.questions()
  if (question === undefined || !('question' in question)) {
    throw new Error('no question out')
  }
  return it.send({ answer: question.id, more: false, value: arrayNeighbor(ITEMS, question.from, question.by) })
}

/**
 * @param {import('../src/navigation.js').NavigationEffect | undefined} effect - A question
 * @returns {number} Its id
 */
function idOf(effect) {
  if (effect === undefined || !('question' in effect)) {
    throw new Error('no question out')
  }
  return effect.id
}

describe('navigation', () => {
  test('moves by steps and from an edge', () => {
    const it = run('a')
    it.send({ by: 2, type: 'by' })
    expect(navigation.moving(it.state())).toBe(true)
    answer(it)
    expect(navigation.active(it.state())).toBe('c')
    expect(navigation.moving(it.state())).toBe(false)
    it.send({ edge: 1, type: 'edge' })
    answer(it)
    expect(navigation.active(it.state())).toBe('a')
    it.send({ edge: -1, type: 'edge' })
    answer(it)
    expect(navigation.active(it.state())).toBe('d')
  })

  test('queues moves made while one is under way, each from the one before', () => {
    const it = run('a')
    it.send({ by: 1, type: 'by' })
    it.send({ by: 1, type: 'by' })
    it.send({ by: 1, type: 'by' })
    expect(it.questions()).toHaveLength(1)
    answer(it)
    answer(it)
    answer(it)
    expect(navigation.active(it.state())).toBe('d')
    expect(it.questions()).toHaveLength(0)
  })

  test('setting the item cancels the question and drops the queue', () => {
    const it = run('a')
    it.send({ by: 1, type: 'by' })
    it.send({ by: 1, type: 'by' })
    const [asked] = it.questions()
    expect(it.send({ item: 'c', type: 'toItem' })).toEqual([{ cancel: idOf(asked) }])
    it.send({ answer: idOf(asked), more: false, value: 'b' })
    expect(navigation.active(it.state())).toBe('c')
    expect(it.questions()).toHaveLength(0)
  })

  test('keeps only the answer to the question out', () => {
    const it = run('a')
    it.send({ by: 1, type: 'by' })
    it.send({ answer: 99, more: false, value: 'd' })
    expect(navigation.active(it.state())).toBe('a')
    answer(it)
    expect(navigation.active(it.state())).toBe('b')
  })

  test('shows each part of an answer as it comes', () => {
    const it = run('a')
    it.send({ by: 3, type: 'by' })
    const [asked] = it.questions()
    const id = idOf(asked)
    it.send({ answer: id, more: true, value: 'b' })
    expect(navigation.active(it.state())).toBe('b')
    expect(navigation.moving(it.state())).toBe(true)
    it.send({ answer: id, more: false, value: 'd' })
    expect(navigation.active(it.state())).toBe('d')
    expect(navigation.moving(it.state())).toBe(false)
  })

  test('keeps a failure as state, drops the queue, and moves again after', () => {
    const it = run('a')
    it.send({ by: 1, type: 'by' })
    it.send({ by: 1, type: 'by' })
    const [asked] = it.questions()
    it.send({ error: 'offline', failed: idOf(asked) })
    expect(navigation.failed(it.state())).toBe('offline')
    expect(navigation.active(it.state())).toBe('a')
    expect(it.questions()).toHaveLength(0)
    it.send({ by: 1, type: 'by' })
    expect(navigation.failed(it.state())).toBe(null)
    answer(it)
    expect(navigation.active(it.state())).toBe('b')
  })

  test('an answer that ends with nothing leaves the item, and runs what is queued', () => {
    const it = run('a')
    it.send({ by: 1, type: 'by' })
    it.send({ by: 2, type: 'by' })
    const [asked] = it.questions()
    it.send({ ended: idOf(asked) })
    expect(navigation.active(it.state())).toBe('a')
    answer(it)
    expect(navigation.active(it.state())).toBe('c')
  })

  test('stop cancels the question out', () => {
    const it = run('a')
    it.send({ by: 1, type: 'by' })
    const [asked] = it.questions()
    expect(it.send({ type: 'stop' })).toEqual([{ cancel: idOf(asked) }])
    expect(navigation.moving(it.state())).toBe(false)
  })

  test('the active item removed, the one kept after it is active, or the one kept before it', () => {
    const it = run('b')
    it.send({ removals: [{ item: 'a', next: 'b', previous: null }], type: 'removed' })
    expect(navigation.active(it.state())).toBe('b')
    it.send({
      removals: [
        { item: 'c', next: 'd', previous: 'b' },
        { item: 'b', next: 'c', previous: 'a' },
      ],
      type: 'removed',
    })
    expect(navigation.active(it.state())).toBe('d')
    it.send({
      removals: [
        { item: 'd', next: null, previous: 'c' },
        { item: 'c', next: 'd', previous: 'x' },
      ],
      type: 'removed',
    })
    expect(navigation.active(it.state())).toBe('x')
    it.send({ removals: [{ item: 'x', next: null, previous: null }], type: 'removed' })
    expect(navigation.active(it.state())).toBe(null)
  })
})

describe('arrayNeighbor', () => {
  test('counts from an item, or from an edge, stopping at the ends', () => {
    expect(arrayNeighbor(ITEMS, null, 1)).toBe('a')
    expect(arrayNeighbor(ITEMS, null, -1)).toBe('d')
    expect(arrayNeighbor(ITEMS, 'b', 1)).toBe('c')
    expect(arrayNeighbor(ITEMS, 'b', -5)).toBe('a')
    expect(arrayNeighbor(ITEMS, 'd', 1)).toBe('d')
    expect(arrayNeighbor(ITEMS, 'x', 1)).toBe('a')
    expect(arrayNeighbor([], null, 1)).toBe(null)
  })
})

describe('wrapNeighbor', () => {
  const wrapped = wrapNeighbor(arrayNeighbor)
  test('goes round from the edge it goes towards', () => {
    expect(wrapped(ITEMS, 'd', 1)).toBe('a')
    expect(wrapped(ITEMS, 'a', -1)).toBe('d')
    expect(wrapped(ITEMS, 'b', 1)).toBe('c')
    expect(wrapped(ITEMS, null, 1)).toBe('a')
    expect(wrapped(ITEMS, 'c', 0)).toBe('c')
  })
})

describe('navigation is pure (C2)', () => {
  test('step and readers', () => {
    checkPure(
      navigation,
      () => navigation.init({ active: 'a' }),
      (draw, state) => {
        const asked = state.asked === 0 ? 1 + below(draw, 3) : state.asked
        const inputs = /** @type {const} */ ([
          { by: below(draw, 5) - 2, type: 'by' },
          { edge: draw() < 0.5 ? 1 : -1, type: 'edge' },
          { item: pick(draw, ITEMS), type: 'toItem' },
          { type: 'stop' },
          { answer: asked, more: draw() < 0.3, value: pick(draw, ITEMS) },
          { error: 'offline', failed: asked },
          { ended: asked },
        ])
        return pick(draw, inputs)
      },
      (state) => ({
        active: navigation.active(state),
        failed: navigation.failed(state),
        moving: navigation.moving(state),
      }),
      { inputs: 40, runs: 50 },
    )
  })
})

describe('navigation against an adversary (C7)', () => {
  test('late, partial, repeated, failed and reordered answers', () => {
    adversary(
      {
        answer: (question) =>
          arrayNeighbor(
            ITEMS,
            typeof question['from'] === 'string' ? question['from'] : null,
            typeof question['by'] === 'number' ? question['by'] : 0,
          ),
        failure: (state) => navigation.failed(state),
        init: () => navigation.init({ active: 'a' }),
        module: navigation,
        move: (draw) =>
          pick(draw, [
            { by: below(draw, 5) - 2, type: /** @type {const} */ ('by') },
            { edge: draw() < 0.5 ? 1 : -1, type: /** @type {const} */ ('edge') },
            { item: pick(draw, ITEMS), type: /** @type {const} */ ('toItem') },
            { type: /** @type {const} */ ('stop') },
          ]),
        parts: (value, draw) => (draw() < 0.3 ? [pick(draw, ITEMS), value] : [value]),
        reply: (reply) =>
          'answer' in reply
            ? { answer: reply.answer, more: reply.more, value: typeof reply.value === 'string' ? reply.value : null }
            : reply,
        shows: (state, _question, value) => navigation.active(state) === value,
      },
      { inputs: 60, runs: 100 },
    )
  })
})
