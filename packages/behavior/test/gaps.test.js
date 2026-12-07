import { describe, expect, test } from 'bun:test'

import { displacement } from '../src/displacement.js'
import { halfGap } from '../src/half-gap.js'
import { innermostGap } from '../src/innermost-gap.js'
import { leadingGap } from '../src/leading-gap.js'
import { pointGap } from '../src/point-gap.js'

/** @import { GapAsk } from '../src/innermost-gap.js' */
/** @import { PointLanding, ToLocal } from '../src/point-gap.js' */
/** @import { LeadingMemory, Row } from '../src/leading-gap.js' */

/**
 * Three items 100 wide with 10 between, across a row, at 0, 110 and 220
 * @type {Row}
 */
const ROW = {
  axis: /** @type {const} */ ('x'),
  items: ['a', 'b', 'c'].map((item, index) => ({ item, size: 100, start: index * 110 })),
  shift: 0,
  turn: 6,
}

/**
 * Asks the leading gap one drag's questions in turn, carrying its memory
 * @param {Row} row - The row
 * @param {string} item - The dragged item
 * @param {number} from - Where it was pressed, across
 * @param {readonly number[]} points - Where the pointer goes, across
 * @returns {readonly unknown[]} Each landing
 */
function travel(row, item, from, points) {
  /** @type {LeadingMemory | null} */
  let memory = null
  return points.map((x) => {
    const answer = leadingGap(row, memory, { drag: 1, from: { x: from, y: 10 }, item, point: { x, y: 10 } })
    ;({ memory } = answer)
    return answer.landing
  })
}

describe('halfGap', () => {
  const rects = [
    { height: 30, item: 'a', width: 100, x: 0, y: 0 },
    { height: 30, item: 'b', width: 100, x: 0, y: 30 },
  ]
  test('lands before or after the item under the point, by its half', () => {
    expect(halfGap(rects, 'y', { x: 50, y: 10 })).toEqual({ after: false, target: 'a' })
    expect(halfGap(rects, 'y', { x: 50, y: 20 })).toEqual({ after: true, target: 'a' })
    expect(halfGap(rects, 'y', { x: 50, y: 31 })).toEqual({ after: false, target: 'b' })
    expect(halfGap(rects, 'x', { x: 60, y: 31 })).toEqual({ after: true, target: 'b' })
    expect(halfGap(rects, 'y', { x: 150, y: 10 })).toBe(null)
  })
})

describe('leadingGap', () => {
  test('moves on once the leading edge enters an item', () => {
    expect(travel(ROW, 'a', 50, [55, 70, 175])).toEqual([
      { after: false, target: 'a' },
      { after: true, target: 'b' },
      { after: true, target: 'c' },
    ])
    expect(travel(ROW, 'c', 250, [240, 230])).toEqual([
      { after: false, target: 'c' },
      { after: false, target: 'b' },
    ])
  })

  test('turns back only after a few pixels, and starts again for another drag', () => {
    expect(travel(ROW, 'a', 50, [70, 65, 62])).toEqual([
      { after: true, target: 'b' },
      { after: true, target: 'b' },
      { after: false, target: 'a' },
    ])
    const turned = leadingGap(ROW, null, { drag: 1, from: { x: 50, y: 10 }, item: 'a', point: { x: 62, y: 10 } })
    const next = leadingGap(ROW, turned.memory, { drag: 2, from: { x: 50, y: 10 }, item: 'a', point: { x: 70, y: 10 } })
    expect(next.landing).toEqual({ after: true, target: 'b' })
  })

  test('turns each way, the direction of travel always back or on', () => {
    /** @type {LeadingMemory | null} */
    let memory = null
    const directions = [70, 62, 55, 80].map((x) => {
      ;({ memory } = leadingGap(ROW, memory, { drag: 1, from: { x: 50, y: 10 }, item: 'a', point: { x, y: 10 } }))
      return memory?.direction
    })
    expect(directions).toEqual([1, -1, -1, 1])
  })

  test('keeps to the pointer when the items move under it', () => {
    const first = leadingGap(ROW, null, { drag: 1, from: { x: 50, y: 10 }, item: 'a', point: { x: 55, y: 10 } })
    const scrolled = { ...ROW, items: ROW.items.map((one) => ({ ...one, start: one.start - 100 })) }
    const after = leadingGap(scrolled, first.memory, {
      drag: 1,
      from: { x: 50, y: 10 },
      item: 'a',
      point: { x: 55, y: 10 },
    })
    expect(after.landing).toEqual({ after: true, target: 'b' })
  })

  test('answers none for an item not among them', () => {
    expect(leadingGap(ROW, null, { drag: 1, from: { x: 0, y: 0 }, item: 'z', point: { x: 0, y: 0 } })).toEqual({
      landing: null,
      memory: null,
    })
  })
})

/**
 * A canvas at (100, 50), and a canvas in it at (200, 100) drawn at half size
 * @type {Readonly<Record<'canvas' | 'inner', ToLocal>>}
 */
const FRAMES = {
  canvas: { a: 1, b: 0, c: 0, d: 1, e: -100, f: -50 },
  inner: { a: 2, b: 0, c: 0, d: 2, e: -400, f: -200 },
}

/**
 * Each container's Gap: at the point, in its own coordinates
 * @param {typeof FRAMES} frames - The containers' coordinates
 * @param {string | number} container - The container
 * @param {GapAsk} ask - The question
 * @returns {PointLanding} The landing
 */
function atPointIn(frames, container, ask) {
  return pointGap(container === 'inner' ? frames.inner : frames.canvas, container, ask.point)
}

/**
 * Each item's displacement in a, b, c, d, e
 * @param {number} from - The dragged item's rank
 * @param {number} target - The landing's target's rank
 * @param {boolean} after - Whether it lands after it
 * @returns {readonly number[]} Places, by rank
 */
function displacements(from, target, after) {
  return [0, 1, 2, 3, 4].map((own) => displacement(own, from, target, after))
}

describe('pointGap and innermostGap', () => {
  const frames = FRAMES
  const containers = [
    { depth: 0, height: 300, item: 'canvas', width: 300, x: 100, y: 50 },
    { depth: 1, height: 50, item: 'inner', width: 50, x: 200, y: 100 },
  ]
  const nested = innermostGap(atPointIn)

  test('lands at the point, in the container', () => {
    expect(pointGap(frames.canvas, 'canvas', { x: 130, y: 60 })).toEqual({ point: { x: 30, y: 10 }, target: 'canvas' })
  })

  test('asks the Gap of the innermost container under the point', () => {
    const ask = { drag: 1, from: { x: 0, y: 0 }, item: 'x' }
    expect(nested(frames, containers, { ...ask, point: { x: 130, y: 60 } })).toEqual({
      point: { x: 30, y: 10 },
      target: 'canvas',
    })
    expect(nested(frames, containers, { ...ask, point: { x: 210, y: 110 } })).toEqual({
      point: { x: 20, y: 20 },
      target: 'inner',
    })
    expect(nested(frames, containers, { ...ask, item: 'inner', point: { x: 210, y: 110 } })).toEqual({
      point: { x: 110, y: 60 },
      target: 'canvas',
    })
    expect(nested(frames, containers, { ...ask, point: { x: 10, y: 10 } })).toBe(null)
  })
})

describe('displacement', () => {
  const all = displacements
  test('moves the items between the place left and the landing one place towards the place left', () => {
    expect(all(1, 3, true)).toEqual([0, 0, -1, -1, 0])
    expect(all(1, 3, false)).toEqual([0, 0, -1, 0, 0])
    expect(all(3, 0, false)).toEqual([1, 1, 1, 0, 0])
    expect(all(3, 1, true)).toEqual([0, 0, 1, 0, 0])
    expect(all(2, 1, true)).toEqual([0, 0, 0, 0, 0])
    expect(all(2, 3, false)).toEqual([0, 0, 0, 0, 0])
  })
})
