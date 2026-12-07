import { describe, expect, test } from 'bun:test'

import { measuredRows } from '../src/measured-rows.js'
import { rows } from '../src/rows.js'
import { scrollAnchor } from '../src/scroll-anchor.js'
import { drive } from './test-driver.js'
import { checkPure } from './test-purity.js'
import { below, pick } from './test-random.js'

/** @import { PlaceStart, PlaceStartsQuestion, Placed, ScrollAnchorEffect, ScrollAnchorInput, ScrollAnchorState } from '../src/scroll-anchor.js' */

const ITEMS = 'abcdefghij'.split('')

/**
 * @param {number} shift - How far the items' ranks are moved
 * @returns {readonly Placed[]} The items a..j, at ranks 0..9 moved by `shift`
 */
function drawnAt(shift) {
  return ITEMS.map((item, rank) => ({ item, rank: rank + shift }))
}

/**
 * Items a..j drawn at ranks 0..9, and a view 50 pixels high from pixel 30
 * @returns {ReturnType<typeof drive<ScrollAnchorState, ScrollAnchorInput, ScrollAnchorEffect>>} The run
 */
function run() {
  return drive(scrollAnchor, scrollAnchor.init({ end: 80, start: 30 }))
}

/**
 * @param {ReturnType<typeof run>} it - The run
 * @returns {PlaceStartsQuestion} The one question out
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
 * Answers the question out, in full, from a PlaceStarts implementation
 * @param {ReturnType<typeof run>} it - The run
 * @param {(ranks: readonly number[]) => readonly PlaceStart[]} starts - Where the places of ranks start
 * @returns {void}
 */
function answer(it, starts) {
  const question = asked(it)
  it.send({ answer: question.id, more: false, value: starts(question.ranks) })
}

/**
 * @param {readonly number[]} ranks - Ranks
 * @returns {readonly PlaceStart[]} Where their places start in rows ten pixels high
 */
function inRows(ranks) {
  return rows.placeStarts({ height: 10 }, ranks)
}

/**
 * @param {import('../src/measured-rows.js').MeasuredRows} layout - Measured rows
 * @returns {(ranks: readonly number[]) => readonly PlaceStart[]} Where the places of ranks start in them
 */
function inMeasured(layout) {
  return (ranks) => measuredRows.placeStarts(layout, ranks)
}

/**
 * @param {ReturnType<typeof run>} it - The run
 * @returns {readonly [number, unknown]} Where the view is to start, and the item held
 */
function view(it) {
  return [scrollAnchor.start(it.state()), scrollAnchor.anchor(it.state())]
}

describe('scrollAnchor', () => {
  test('holds the first item in view by item, as ranks move', () => {
    const it = run()
    it.send({ items: drawnAt(0), type: 'drawn' })
    answer(it, inRows)
    expect(view(it)).toEqual([30, 'd'])
    it.send({ items: drawnAt(4), type: 'drawn' })
    answer(it, inRows)
    expect(view(it)).toEqual([70, 'd'])
    it.send({ items: drawnAt(-2), type: 'drawn' })
    answer(it, inRows)
    expect(view(it)).toEqual([10, 'd'])
  })

  test('holds its item as rows above are measured, and picks again when scrolled', () => {
    const it = run()
    let layout = measuredRows.empty(10)
    it.send({ items: drawnAt(0), type: 'drawn' })
    answer(it, inMeasured(layout))
    layout = measuredRows.measure(layout, 'a', 0, 25)
    it.send({ type: 'relaid' })
    answer(it, inMeasured(layout))
    expect(view(it)).toEqual([45, 'd'])
    it.send({ end: 110, start: 60, type: 'visible' })
    answer(it, inMeasured(layout))
    expect(view(it)).toEqual([60, 'f'])
    layout = measuredRows.measure(layout, 'j', 9, 40)
    it.send({ type: 'relaid' })
    answer(it, inMeasured(layout))
    expect(view(it)).toEqual([60, 'f'])
  })

  test("the view reported where it was asked to start is the view's own scroll", () => {
    const it = run()
    it.send({ items: drawnAt(0), type: 'drawn' })
    answer(it, inRows)
    it.send({ items: drawnAt(4), type: 'drawn' })
    answer(it, inRows)
    expect(it.send({ end: 120.4, start: 70.4, type: 'visible' })).toEqual([])
    expect(view(it)).toEqual([70.4, 'd'])
  })

  test('holds the preferred item while it is in view', () => {
    const it = run()
    it.send({ item: 'f', type: 'prefer' })
    it.send({ items: drawnAt(0), type: 'drawn' })
    answer(it, inRows)
    expect(view(it)).toEqual([30, 'f'])
    it.send({ item: 'j', type: 'prefer' })
    it.send({ end: 90, start: 40, type: 'visible' })
    answer(it, inRows)
    expect(view(it)).toEqual([40, 'e'])
    it.send({ item: 'h', type: 'prefer' })
    it.send({ type: 'relaid' })
    expect(asked(it).ranks).toEqual([4, 7])
    answer(it, inRows)
    expect(view(it)).toEqual([40, 'h'])
  })

  test('picks again when the item held is no longer drawn', () => {
    const it = run()
    it.send({ items: drawnAt(0), type: 'drawn' })
    answer(it, inRows)
    it.send({ items: drawnAt(0).filter((one) => one.item !== 'd'), type: 'drawn' })
    expect(asked(it).ranks).toHaveLength(9)
    answer(it, inRows)
    expect(view(it)).toEqual([30, 'e'])
    it.send({ items: [], type: 'drawn' })
    expect(view(it)).toEqual([30, null])
  })

  test('gives up the question before, uses only the latest answer, and keeps a failure as state', () => {
    const it = run()
    it.send({ items: drawnAt(0), type: 'drawn' })
    answer(it, inRows)
    it.send({ type: 'relaid' })
    const first = asked(it)
    expect(it.send({ items: drawnAt(2), type: 'drawn' })[0]).toEqual({ cancel: first.id })
    const second = asked(it)
    it.send({ answer: second.id, more: true, value: [{ rank: 5, start: 45 }] })
    expect(view(it)).toEqual([45, 'd'])
    it.send({ answer: first.id, more: false, value: [{ rank: 3, start: 999 }] })
    expect(view(it)).toEqual([45, 'd'])
    it.send({ error: 'offline', failed: second.id })
    expect([scrollAnchor.failed(it.state()), view(it)]).toEqual(['offline', [45, 'd']])
    it.send({ type: 'relaid' })
    expect(scrollAnchor.failed(it.state())).toBe(null)
    const out = asked(it).id
    expect(it.send({ type: 'stop' })).toEqual([{ cancel: out }])
  })
})

describe('scrollAnchor is pure (C2)', () => {
  test('step and readers', () => {
    checkPure(
      scrollAnchor,
      () => scrollAnchor.init({ end: 50, start: 0 }),
      (draw, state) => {
        const id = state.asked === 0 ? 1 + below(draw, state.last + 1) : state.asked
        const start = below(draw, 100)
        const shift = below(draw, 6) - 3
        /** @type {readonly ScrollAnchorInput[]} */
        const inputs = [
          { end: start + 50, start, type: 'visible' },
          { items: drawnAt(shift).filter(() => draw() < 0.8), type: 'drawn' },
          { type: 'relaid' },
          { item: draw() < 0.3 ? null : pick(draw, ITEMS), type: 'prefer' },
          { type: 'stop' },
          {
            answer: id,
            more: draw() < 0.3,
            value: state.about.map((one) => ({ rank: one.rank, start: one.rank * 10 + below(draw, 5) })),
          },
          { error: 'offline', failed: id },
          { ended: id },
        ]
        return pick(draw, inputs)
      },
      (state) => ({
        anchor: scrollAnchor.anchor(state),
        failed: scrollAnchor.failed(state),
        start: scrollAnchor.start(state),
      }),
      { inputs: 40, runs: 50 },
    )
  })
})
