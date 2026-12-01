import { afterEach, describe, expect, spyOn, test } from 'bun:test'

import { innermostGap, pointGap } from './point-gap.js'

/** @typedef {Readonly<{ x: number, y: number }>} Point */

const PRESSED = { from: { x: 0, y: 0 }, key: 'note' }

/**
 * A point snapped to a grid of 8
 * @param {Point} point - The point
 * @returns {Point} The nearest grid point
 */
function snap({ x, y }) {
  return { x: Math.round(x / 8) * 8, y: Math.round(y / 8) * 8 }
}

/** @type {(() => void)[]} */
const cleanups = []

afterEach(() => {
  for (const cleanup of cleanups.splice(0)) {
    cleanup()
  }
})

describe('pointGap', () => {
  test('lands at the point in the container, snapped', () => {
    const frame = { toLocal: (/** @type {Point} */ { x, y }) => ({ x: x - 10, y: y - 10 }) }
    expect([
      pointGap({ frame, target: 'canvas' })({ x: 25, y: 13 }),
      pointGap({ frame, snap, target: 'canvas' })({ x: 25, y: 13 }),
    ]).toEqual([
      { point: { x: 15, y: 3 }, target: 'canvas' },
      { point: { x: 16, y: 0 }, target: 'canvas' },
    ])
  })
})

describe('innermostGap', () => {
  test('asks the gap of the container under the point', () => {
    const outer = document.createElement('div')
    const inner = document.createElement('div')
    outer.append(inner)
    document.body.append(outer)
    /** @type {Element} */
    let under = inner
    const spy = spyOn(document, 'elementFromPoint').mockImplementation(() => under)
    cleanups.push(() => {
      spy.mockRestore()
      outer.remove()
    })
    const gap = innermostGap({
      /** @type {(target: EventTarget | null) => string | undefined} */
      containerOf: (target) => (target === inner ? 'inner' : target === outer ? 'outer' : undefined),
      gapIn: (container) => (container === 'outer' ? undefined : () => ({ target: container })),
    })
    const near = gap({ x: 1, y: 1 }, PRESSED)
    under = outer
    const far = gap({ x: 1, y: 1 }, PRESSED)
    under = document.body
    expect([near, far, gap({ x: 1, y: 1 }, PRESSED)]).toEqual([{ target: 'inner' }, undefined, undefined])
  })
})
