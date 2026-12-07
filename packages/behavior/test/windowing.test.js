import { describe, expect, test } from 'bun:test'

import { arrayItemsAt } from '../src/array-items-at.js'
import { arrayLocate } from '../src/array-locate.js'
import { computedItemsAt } from '../src/computed-items-at.js'
import { computedLocate } from '../src/computed-locate.js'
import { rows } from '../src/rows.js'
import { visibleRanks } from '../src/visible-ranks.js'
import { windowing } from '../src/windowing.js'
import { drive } from './test-driver.js'
import { checkPure } from './test-purity.js'
import { below, pick, random } from './test-random.js'

/** @import { VisibleRanksEffect } from '../src/visible-ranks.js' */
/** @import { ItemId, WindowingEffect, WindowingInput, WindowingState } from '../src/windowing.js' */

const BILLION = 1_000_000_000

/**
 * The rank of an item of the billion-item list, worked out from it
 * @param {ItemId} item - The item
 * @returns {number | null} Its rank, if it is one of the list's
 */
function rankOfHuge(item) {
  const rank = Number(String(item).slice(1))
  return String(item).startsWith('k') && Number.isInteger(rank) ? rank : null
}

const hugeItemsAt = computedItemsAt((rank) => `k${String(rank)}`)
const hugeLocate = computedLocate(rankOfHuge)

/**
 * @param {number} overscan - Screens drawn beyond the ranks in view, each way
 * @returns {ReturnType<typeof drive<WindowingState, WindowingInput, WindowingEffect>>} The run
 */
function run(overscan) {
  return drive(windowing, windowing.init({ overscan }))
}

/**
 * Answers every question out, in full, from a local ItemsAt and Locate
 * @template C
 * @param {ReturnType<typeof run>} it - The run
 * @param {C} collection - The collection
 * @param {(collection: C, from: number, to: number) => readonly ItemId[]} itemsAt - Its ItemsAt
 * @param {(collection: C, item: ItemId) => number | null} locate - Its Locate
 * @returns {void}
 */
function answerAll(it, collection, itemsAt, locate) {
  for (const question of it.questions()) {
    if ('question' in question) {
      it.send({
        answer: question.id,
        more: false,
        value:
          question.question === 'itemsAt'
            ? { from: question.from, items: itemsAt(collection, question.from, question.to) }
            : { rank: locate(collection, question.item) },
      })
    }
  }
}

/**
 * @param {ReturnType<typeof run>} it - The run
 * @param {'itemsAt' | 'locate'} kind - A kind of question
 * @returns {number} The id of the one question of that kind out
 */
function idOf(it, kind) {
  const found = it.questions().filter((one) => 'question' in one && one.question === kind)
  const [question] = found
  if (found.length !== 1 || question === undefined || !('question' in question)) {
    throw new Error(`not one ${kind} question out`)
  }
  return question.id
}

/**
 * @param {ReturnType<typeof run>} it - The run
 * @returns {readonly ItemId[]} The items drawn, in rank order
 */
function drawnItems(it) {
  return windowing.drawn(it.state()).map((one) => one.item)
}

describe('arrayItemsAt and arrayLocate', () => {
  test('answer from an array', () => {
    expect(arrayItemsAt(['a', 'b', 'c'], 1, 5)).toEqual(['b', 'c'])
    expect(arrayItemsAt(['a', 'b', 'c'], -2, 1)).toEqual(['a'])
    expect([arrayLocate(['a', 'b'], 'b'), arrayLocate(['a', 'b'], 'z')]).toEqual([1, null])
  })
})

describe('computedItemsAt and computedLocate', () => {
  test('answer from ranks, for a list of any length', () => {
    expect(hugeItemsAt(BILLION, BILLION - 2, BILLION + 5)).toEqual(['k999999998', 'k999999999'])
    expect(hugeItemsAt(3, -1, 2)).toEqual(['k0', 'k1'])
    expect([hugeLocate(BILLION, 'k5'), hugeLocate(BILLION, 'x'), hugeLocate(10, 'k10')]).toEqual([5, null, null])
  })
})

describe('windowing', () => {
  test('draws a screen each way, and every tracked item wherever it is', () => {
    const it = run(1)
    it.send({ from: 500, to: 510, type: 'inView' })
    it.send({ items: ['k999999999'], type: 'track' })
    answerAll(it, BILLION, hugeItemsAt, hugeLocate)
    expect(drawnItems(it)).toHaveLength(31)
    expect(drawnItems(it)[0]).toBe('k490')
    expect(drawnItems(it).at(-1)).toBe('k999999999')
    expect(windowing.rankOf(it.state(), 'k999999999')).toBe(999_999_999)
    it.send({ from: 0, to: 10, type: 'inView' })
    it.send({ items: [], type: 'track' })
    answerAll(it, BILLION, hugeItemsAt, hugeLocate)
    expect(drawnItems(it)).toHaveLength(20)
    expect(windowing.rankOf(it.state(), 'k0')).toBe(0)
    expect(windowing.rankOf(it.state(), 'k999999999')).toBe(null)
  })

  test('gives up the question before, and uses only the answer to the latest', () => {
    const it = run(0)
    it.send({ from: 0, to: 1, type: 'inView' })
    const first = idOf(it, 'itemsAt')
    expect(it.send({ from: 5, to: 6, type: 'inView' })[0]).toEqual({ cancel: first })
    it.send({ answer: idOf(it, 'itemsAt'), more: false, value: { from: 5, items: ['new'] } })
    it.send({ answer: first, more: false, value: { from: 0, items: ['old'] } })
    expect(drawnItems(it)).toEqual(['new'])
  })

  test('asks again when the list changes', () => {
    const it = run(1)
    it.send({ from: 0, to: 2, type: 'inView' })
    answerAll(it, ['a', 'b', 'c'], arrayItemsAt, arrayLocate)
    expect(drawnItems(it)).toEqual(['a', 'b', 'c'])
    it.send({ type: 'changed' })
    answerAll(it, ['c', 'a'], arrayItemsAt, arrayLocate)
    expect(drawnItems(it)).toEqual(['c', 'a'])
  })

  test('shows each part as it comes, in any order, and keeps what was drawn until the answer is whole', () => {
    const it = run(0)
    it.send({ from: 0, to: 4, type: 'inView' })
    answerAll(it, ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'], arrayItemsAt, arrayLocate)
    it.send({ from: 2, to: 6, type: 'inView' })
    expect(drawnItems(it)).toEqual(['c', 'd'])
    const id = idOf(it, 'itemsAt')
    it.send({ answer: id, more: true, value: { from: 4, items: ['e', 'f'] } })
    expect(drawnItems(it)).toEqual(['c', 'd', 'e', 'f'])
    it.send({ answer: id, more: true, value: { from: 2, items: ['x'] } })
    expect(drawnItems(it)).toEqual(['x', 'd', 'e', 'f'])
    it.send({ answer: id, more: false, value: { from: 3, items: ['y', 'z', 'w', 'beyond'] } })
    expect(windowing.drawn(it.state())).toEqual([
      { item: 'x', rank: 2 },
      { item: 'y', rank: 3 },
      { item: 'z', rank: 4 },
      { item: 'w', rank: 5 },
    ])
    expect(windowing.asking(it.state())).toBe(false)
  })

  test('a whole answer replaces what was drawn, and one that ends draws only what came', () => {
    const it = run(0)
    it.send({ from: 0, to: 3, type: 'inView' })
    answerAll(it, ['a', 'b', 'c'], arrayItemsAt, arrayLocate)
    it.send({ type: 'changed' })
    const id = idOf(it, 'itemsAt')
    it.send({ answer: id, more: true, value: { from: 0, items: ['a'] } })
    expect(drawnItems(it)).toEqual(['a', 'b', 'c'])
    it.send({ ended: id })
    expect(drawnItems(it)).toEqual(['a'])
  })

  test('draws an item once, at the rank the window gives it', () => {
    const it = run(0)
    it.send({ from: 0, to: 3, type: 'inView' })
    it.send({ items: ['b', 'q'], type: 'track' })
    answerAll(it, ['a', 'b', 'c'], arrayItemsAt, () => 7)
    expect(windowing.drawn(it.state())).toEqual([
      { item: 'a', rank: 0 },
      { item: 'b', rank: 1 },
      { item: 'c', rank: 2 },
      { item: 'q', rank: 7 },
    ])
  })

  test('locates a tracked item late, and gives up its question when it is no longer tracked', () => {
    const it = run(0)
    it.send({ from: 0, to: 2, type: 'inView' })
    answerAll(it, ['a', 'b', 'c', 'd', 'e'], arrayItemsAt, arrayLocate)
    it.send({ items: ['e'], type: 'track' })
    expect(drawnItems(it)).toEqual(['a', 'b'])
    const id = idOf(it, 'locate')
    it.send({ answer: id, more: true, value: { rank: 3 } })
    expect(windowing.rankOf(it.state(), 'e')).toBe(3)
    it.send({ answer: id, more: false, value: { rank: 4 } })
    expect(drawnItems(it)).toEqual(['a', 'b', 'e'])
    it.send({ items: ['d'], type: 'track' })
    const asked = idOf(it, 'locate')
    expect(it.send({ items: [], type: 'track' })).toEqual([{ cancel: asked }])
    it.send({ answer: asked, more: false, value: { rank: 3 } })
    expect(drawnItems(it)).toEqual(['a', 'b'])
  })

  test('keeps failures as state, keeps what is drawn, and asks again on retry', () => {
    const it = run(0)
    it.send({ from: 0, to: 2, type: 'inView' })
    answerAll(it, ['a', 'b', 'c'], arrayItemsAt, arrayLocate)
    it.send({ type: 'changed' })
    it.send({ error: 'offline', failed: idOf(it, 'itemsAt') })
    expect([windowing.failed(it.state()), drawnItems(it)]).toEqual(['offline', ['a', 'b']])
    it.send({ items: ['c'], type: 'track' })
    it.send({ error: 'gone', failed: idOf(it, 'locate') })
    it.send({ from: 0, to: 1, type: 'inView' })
    expect(windowing.failed(it.state())).toBe('gone')
    it.send({ type: 'retry' })
    expect(windowing.failed(it.state())).toBe(null)
    answerAll(it, ['a', 'b', 'c'], arrayItemsAt, arrayLocate)
    expect(drawnItems(it)).toEqual(['a', 'c'])
  })

  test('stop gives up every question out', () => {
    const it = run(0)
    it.send({ from: 0, to: 2, type: 'inView' })
    it.send({ items: ['z'], type: 'track' })
    const ids = [idOf(it, 'itemsAt'), idOf(it, 'locate')]
    expect(it.send({ type: 'stop' })).toEqual(ids.map((cancel) => ({ cancel })))
    expect(windowing.asking(it.state())).toBe(false)
  })
})

/**
 * The ranks in view and the window, wired by hand over an array in rows ten pixels high, and the run's script
 * @typedef {Readonly<{ type: 'scroll', start: number }>
 *   | Readonly<{ type: 'track', items: readonly ItemId[] }>
 *   | Readonly<{ type: 'set', items: readonly ItemId[] }>} Script
 */

/**
 * A random script of scrolls, tracked items, and changes to the list
 * @param {() => number} draw - Random numbers
 * @returns {readonly Script[]} The script
 */
function script(draw) {
  const names = Array.from({ length: 40 }, (_, at) => `i${String(at)}`)
  return Array.from({ length: 30 }, () =>
    pick(draw, [
      { start: below(draw, 400), type: 'scroll' },
      { items: names.filter(() => draw() < 0.05), type: 'track' },
      { items: names.filter(() => draw() < 0.7), type: 'set' },
    ]),
  )
}

/**
 * Runs a script through visibleRanks and windowing wired by hand, with every answer given at once, or by an adversary
 * that holds answers back, answers questions in any order and in parts, fails some, and answers questions given up
 * with the list as it was when they were asked. Once the script is done, every question out is answered and failures
 * retried until none is out; then every question ever asked is answered again, as it was asked, which changes nothing
 * @param {readonly Script[]} steps - The script
 * @param {(() => number) | null} adversary - Random numbers for the adversary; `null` answers at once
 * @returns {Readonly<{ ranks: unknown, drawn: unknown }>} The ranks in view and the items drawn, at the end
 */
function wired(steps, adversary) {
  const height = 10
  let list = /** @type {readonly ItemId[]} */ (['i0', 'i1', 'i2'])
  const ranks = drive(visibleRanks, visibleRanks.init({ count: list.length, end: 50, start: 0 }))
  const window = drive(windowing, windowing.init({ overscan: 1 }))
  let inView = { from: -1, to: -1 }
  /** @type {Map<number, Readonly<{ question: VisibleRanksEffect | WindowingEffect, list: readonly ItemId[] }>>} */
  const everAsked = new Map()

  const connect = () => {
    const now = visibleRanks.ranks(ranks.state())
    if (now.from !== inView.from || now.to !== inView.to) {
      inView = now
      window.send({ ...now, type: 'inView' })
    }
  }
  /**
   * Answers a question in full, or gives a part of its answer
   * @param {VisibleRanksEffect | WindowingEffect} question - The question
   * @param {readonly ItemId[]} items - The list to answer from
   * @param {(() => number) | null} part - Random numbers to choose a part with; `null` for the whole answer
   * @returns {void}
   */
  const answer = (question, items, part) => {
    if (!('question' in question)) {
      return
    }
    const more = part !== null
    switch (question.question) {
      case 'ranksIn': {
        const value = rows.ranksIn({ height }, question.start, question.end, question.count)
        ranks.send({ answer: question.id, more, value })
        connect()
        return
      }
      case 'itemsAt': {
        const whole = arrayItemsAt(items, question.from, question.to)
        const from = part === null ? 0 : below(part, whole.length + 1)
        const to = part === null ? whole.length : from + below(part, whole.length - from + 1)
        window.send({ answer: question.id, more, value: { from: question.from + from, items: whole.slice(from, to) } })
        return
      }
      case 'locate': {
        window.send({ answer: question.id, more, value: { rank: arrayLocate(items, question.item) } })
      }
    }
  }
  /**
   * @param {VisibleRanksEffect | WindowingEffect} question - A question
   * @returns {void}
   */
  const fail = (question) => {
    if (!('question' in question)) {
      return
    }
    if (question.question === 'ranksIn') {
      ranks.send({ error: 'flaky', failed: question.id })
    } else {
      window.send({ error: 'flaky', failed: question.id })
    }
  }
  const out = () => [...ranks.questions(), ...window.questions()]
  const remember = () => {
    for (const question of out()) {
      if ('question' in question && !everAsked.has(question.id)) {
        everAsked.set(question.id, { list, question })
      }
    }
  }
  const meddle = (/** @type {() => number} */ draw) => {
    remember()
    const pending = out()
    const choice = draw()
    if (choice < 0.15 && everAsked.size > 0) {
      const stale = pick(draw, [...everAsked.values()])
      answer(stale.question, stale.list, null)
    } else if (pending.length > 0) {
      const question = pick(draw, pending)
      if (choice < 0.55) {
        answer(question, list, null)
      } else if (choice < 0.85) {
        answer(question, list, draw)
      } else {
        fail(question)
      }
    }
  }
  const settle = () => {
    let rounds = 0
    while (rounds < 100) {
      rounds += 1
      remember()
      const [question] = out()
      if (question !== undefined) {
        answer(question, list, null)
      } else if (visibleRanks.failed(ranks.state()) !== null) {
        ranks.send({ type: 'retry' })
        connect()
      } else if (windowing.failed(window.state()) !== null) {
        window.send({ type: 'retry' })
      } else {
        return
      }
    }
    throw new Error('never settled')
  }

  for (const one of steps) {
    switch (one.type) {
      case 'scroll': {
        ranks.send({ end: one.start + 50, start: one.start, type: 'visible' })
        connect()
        break
      }
      case 'track': {
        window.send({ items: one.items, type: 'track' })
        break
      }
      case 'set': {
        list = one.items
        ranks.send({ count: list.length, type: 'count' })
        connect()
        window.send({ type: 'changed' })
      }
    }
    if (adversary === null) {
      settle()
    } else {
      const times = below(adversary, 4)
      for (let made = 0; made < times; made += 1) {
        meddle(adversary)
      }
    }
    remember()
  }
  settle()
  const settled = { drawn: windowing.drawn(window.state()), ranks: visibleRanks.ranks(ranks.state()) }
  for (const stale of everAsked.values()) {
    answer(stale.question, stale.list, null)
  }
  expect({ drawn: windowing.drawn(window.state()), ranks: visibleRanks.ranks(ranks.state()) }).toEqual(settled)
  return settled
}

describe('every answer may be late (C7)', () => {
  test('late, partial, reordered, given-up and failed answers settle where answers at once do', () => {
    for (let seed = 1; seed <= 100; seed += 1) {
      const steps = script(random(seed))
      expect(wired(steps, random(seed + 1000))).toEqual(wired(steps, null))
    }
  })
})

describe('windowing is pure (C2)', () => {
  test('step and readers', () => {
    const ITEMS = ['a', 'b', 'c', 'd', 'e']
    checkPure(
      windowing,
      () => windowing.init({ overscan: 1 }),
      (draw, state) => {
        const id = 1 + below(draw, state.last + 1)
        const from = below(draw, 8)
        /** @type {readonly WindowingInput[]} */
        const inputs = [
          { from, to: from + below(draw, 4), type: 'inView' },
          { items: ITEMS.filter(() => draw() < 0.3), type: 'track' },
          { type: 'changed' },
          { type: 'retry' },
          { type: 'stop' },
          { answer: id, more: draw() < 0.3, value: { from, items: ITEMS.filter(() => draw() < 0.5) } },
          { answer: id, more: draw() < 0.3, value: { rank: draw() < 0.2 ? null : below(draw, 20) } },
          { error: 'offline', failed: id },
          { ended: id },
        ]
        return pick(draw, inputs)
      },
      (state) => ({
        a: windowing.rankOf(state, 'a'),
        asking: windowing.asking(state),
        drawn: windowing.drawn(state),
        failed: windowing.failed(state),
      }),
      { inputs: 40, runs: 50 },
    )
  })
})
