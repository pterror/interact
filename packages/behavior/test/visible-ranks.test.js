import { describe, expect, test } from 'bun:test'

import { measuredRows } from '../src/measured-rows.js'
import { rows } from '../src/rows.js'
import { visibleRanks } from '../src/visible-ranks.js'
import { drive } from './test-driver.js'
import { checkPure } from './test-purity.js'
import { below, pick } from './test-random.js'

/** @import { RanksInQuestion, VisibleRanksEffect, VisibleRanksInput, VisibleRanksState } from '../src/visible-ranks.js' */

/**
 * @param {Readonly<{ start: number, end: number, count: number }>} params - What is in view, and the count
 * @returns {ReturnType<typeof drive<VisibleRanksState, VisibleRanksInput, VisibleRanksEffect>>} The run
 */
function run(params) {
  return drive(visibleRanks, visibleRanks.init(params))
}

/**
 * @param {ReturnType<typeof run>} it - The run
 * @returns {RanksInQuestion} The one question out
 */
function asked(it) {
  const out = it.questions()
  const [question] = out
  if (out.length !== 1 || question === undefined || !('question' in question)) {
    throw new Error('not one question out')
  }
  return question
}

/**
 * Answers the question out from rows of a height, in full
 * @param {ReturnType<typeof run>} it - The run
 * @param {number} height - Each row's height
 * @returns {void}
 */
function answer(it, height) {
  const question = asked(it)
  it.send({
    answer: question.id,
    more: false,
    value: rows.ranksIn({ height }, question.start, question.end, question.count),
  })
}

describe('rows', () => {
  test('lays out rows of one height', () => {
    const layout = { height: 20 }
    expect(rows.ranksIn(layout, 30, 95, 100)).toEqual({ from: 1, to: 5 })
    expect(rows.ranksIn(layout, 30, 95, 3)).toEqual({ from: 1, to: 3 })
    expect(rows.place(layout, 3)).toEqual({ height: 20, width: null, x: 0, y: 60 })
    expect(rows.extent(layout, 7)).toEqual({ height: 140 })
  })

  test('has no rows in view when they have no height, and counts from the first for a pixel that is no number', () => {
    for (const height of [0, -20, Number.NaN]) {
      expect(rows.ranksIn({ height }, 30, 95, 100)).toEqual({ from: 0, to: 0 })
    }
    expect(rows.ranksIn({ height: 20 }, Number.NaN, 95, 100)).toEqual({ from: 0, to: 5 })
    expect(rows.ranksIn({ height: 20 }, -40, Number.POSITIVE_INFINITY, 100)).toEqual({ from: 0, to: 100 })
  })
})

describe('measuredRows', () => {
  test('uses the estimate until rows are measured', () => {
    let layout = measuredRows.empty(10)
    expect(measuredRows.place(layout, 5).y).toBe(50)
    layout = measuredRows.measure(layout, 'c', 2, 40)
    expect(measuredRows.measure(layout, 'c', 2, 40)).toBe(layout)
    expect(measuredRows.place(layout, 5)).toEqual({ height: null, width: null, x: 0, y: 80 })
    expect(measuredRows.place(layout, 2).y).toBe(20)
    expect(measuredRows.extent(layout, 1_000_000_000)).toEqual({ height: 10_000_000_030 })
    expect(measuredRows.extent(layout, 2)).toEqual({ height: 20 })
    expect(measuredRows.ranksIn(layout, 25, 65, 100)).toEqual({ from: 2, to: 4 })
    expect(measuredRows.ranksIn(layout, 0, 5, 100)).toEqual({ from: 0, to: 1 })
    expect(measuredRows.ranksIn(layout, 0, 5, 0)).toEqual({ from: 0, to: 0 })
    expect(measuredRows.ranksIn(layout, -50, 10_000, 100)).toEqual({ from: 0, to: 100 })
  })

  test('keeps a measured height with its item', () => {
    let layout = measuredRows.empty(10)
    layout = measuredRows.measure(layout, 'b', 1, 40)
    layout = measuredRows.measure(layout, 'd', 3, 20)
    expect(measuredRows.place(layout, 4).y).toBe(80)
    layout = measuredRows.measure(layout, 'b', 2, 40)
    layout = measuredRows.measure(layout, 'd', 4, 20)
    expect([2, 3, 5].map((rank) => measuredRows.place(layout, rank).y)).toEqual([20, 60, 90])
    layout = measuredRows.measure(layout, 'z', 2, 15)
    expect(measuredRows.place(layout, 3).y).toBe(35)
  })
})

describe('visibleRanks', () => {
  test('asks for the ranks in the pixels in view, and follows them', () => {
    const it = run({ count: 1_000_000_000, end: 100, start: 0 })
    expect(asked(it)).toEqual({ count: 1_000_000_000, end: 100, id: 1, question: 'ranksIn', start: 0 })
    answer(it, 10)
    expect(visibleRanks.ranks(it.state())).toEqual({ from: 0, to: 10 })
    it.send({ end: 1050, start: 1000, type: 'visible' })
    answer(it, 10)
    expect(visibleRanks.ranks(it.state())).toEqual({ from: 100, to: 105 })
    expect(it.send({ end: 1050, start: 1000, type: 'visible' })).toEqual([])
    expect(it.send({ count: 1_000_000_000, type: 'count' })).toEqual([])
  })

  test('asks again when the count or the layout changes', () => {
    const it = run({ count: 100, end: 100, start: 0 })
    answer(it, 10)
    it.send({ count: 3, type: 'count' })
    answer(it, 10)
    expect(visibleRanks.ranks(it.state())).toEqual({ from: 0, to: 3 })
    it.send({ type: 'relaid' })
    answer(it, 50)
    expect(visibleRanks.ranks(it.state())).toEqual({ from: 0, to: 2 })
  })

  test('gives up the question before, and keeps only the latest answer', () => {
    const it = run({ count: 100, end: 10, start: 0 })
    const first = asked(it)
    const effects = it.send({ end: 60, start: 50, type: 'visible' })
    expect(effects[0]).toEqual({ cancel: first.id })
    const second = asked(it)
    it.send({ answer: second.id, more: false, value: { from: 5, to: 6 } })
    it.send({ answer: first.id, more: false, value: { from: 0, to: 1 } })
    expect(visibleRanks.ranks(it.state())).toEqual({ from: 5, to: 6 })
  })

  test('shows each part of an answer, and holds the ranks until a new answer comes', () => {
    const it = run({ count: 100, end: 10, start: 0 })
    answer(it, 10)
    it.send({ end: 60, start: 50, type: 'visible' })
    expect(visibleRanks.ranks(it.state())).toEqual({ from: 0, to: 1 })
    const { id } = asked(it)
    it.send({ answer: id, more: true, value: { from: 4, to: 6 } })
    expect([visibleRanks.ranks(it.state()), visibleRanks.asking(it.state())]).toEqual([{ from: 4, to: 6 }, true])
    it.send({ answer: id, more: false, value: { from: 5, to: 6 } })
    expect([visibleRanks.ranks(it.state()), visibleRanks.asking(it.state())]).toEqual([{ from: 5, to: 6 }, false])
  })

  test('keeps a failure as state, and asks again on retry', () => {
    const it = run({ count: 100, end: 10, start: 0 })
    it.send({ error: 'offline', failed: asked(it).id })
    expect([visibleRanks.failed(it.state()), visibleRanks.asking(it.state())]).toEqual(['offline', false])
    it.send({ type: 'retry' })
    expect(visibleRanks.failed(it.state())).toBe(null)
    answer(it, 10)
    expect(visibleRanks.ranks(it.state())).toEqual({ from: 0, to: 1 })
  })

  test('an answer that ends with nothing keeps the ranks', () => {
    const it = run({ count: 100, end: 10, start: 0 })
    answer(it, 10)
    it.send({ end: 60, start: 50, type: 'visible' })
    it.send({ ended: asked(it).id })
    expect([visibleRanks.ranks(it.state()), visibleRanks.asking(it.state())]).toEqual([{ from: 0, to: 1 }, false])
  })

  test('answers from measured rows', () => {
    const it = run({ count: 100, end: 65, start: 25 })
    const question = asked(it)
    const layout = measuredRows.measure(measuredRows.empty(10), 'c', 2, 40)
    it.send({
      answer: question.id,
      more: false,
      value: measuredRows.ranksIn(layout, question.start, question.end, question.count),
    })
    expect(visibleRanks.ranks(it.state())).toEqual({ from: 2, to: 4 })
  })
})

describe('visibleRanks is pure (C2)', () => {
  test('step and readers', () => {
    checkPure(
      visibleRanks,
      () => visibleRanks.init({ count: 50, end: 100, start: 0 }),
      (draw, state) => {
        const id = state.asked === 0 ? 1 + below(draw, state.last + 1) : state.asked
        const start = below(draw, 500)
        const from = below(draw, 50)
        /** @type {readonly VisibleRanksInput[]} */
        const inputs = [
          { end: start + 1 + below(draw, 100), start, type: 'visible' },
          { count: below(draw, 60), type: 'count' },
          { type: 'relaid' },
          { type: 'retry' },
          { answer: id, more: draw() < 0.3, value: { from, to: from + below(draw, 10) } },
          { error: 'offline', failed: id },
          { ended: id },
        ]
        return pick(draw, inputs)
      },
      (state) => ({
        asking: visibleRanks.asking(state),
        failed: visibleRanks.failed(state),
        ranks: visibleRanks.ranks(state),
      }),
      { inputs: 40, runs: 50 },
    )
  })
})
