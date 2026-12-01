import { describe, expect, test } from 'bun:test'

import { segmentGaps } from './segment-gaps.js'
import { over as segmented } from './test-segments.js'

/**
 * An editor over segments, and where each line is drawn
 * @param {readonly Readonly<{ key: string, text: string }>[]} initial - The segments
 * @returns {ReturnType<typeof segmented> & Readonly<{ line: (n: number) => { top: number, bottom: number } }>} The
 *   editor, and the viewport's top and bottom of a line (from 1)
 */
function over(initial) {
  const e = segmented(initial)
  const { view } = e
  const line = (/** @type {number} */ n) => {
    const block = view.lineBlockAt(view.state.doc.line(n).from)
    return { bottom: view.documentTop + block.bottom, top: view.documentTop + block.top }
  }
  return { ...e, line }
}

describe('segmentGaps', () => {
  test('picks before or after by the half pointed at', () => {
    const e = over([
      { key: 'a', text: 'one' },
      { key: 'b', text: 'two\nlines' },
      { key: 'c', text: 'three' },
    ])
    const gap = segmentGaps({ of: e.s.of, view: e.view })
    expect(gap({ x: 0, y: e.line(1).top + 1 })).toEqual({ after: false, target: 'a' })
    expect(gap({ x: 0, y: e.line(1).bottom - 1 })).toEqual({ after: true, target: 'a' })
    expect(gap({ x: 0, y: e.line(2).top + 1 })).toEqual({ after: false, target: 'b' })
    expect(gap({ x: 0, y: e.line(3).bottom - 1 })).toEqual({ after: true, target: 'b' })
    expect(gap({ x: 0, y: e.line(4).top + 1 })).toEqual({ after: false, target: 'c' })
    e.s.stop()
  })

  test('treats points past the ends as at the ends', () => {
    const e = over([
      { key: 'a', text: 'one' },
      { key: 'b', text: 'two' },
    ])
    const gap = segmentGaps({ of: e.s.of, view: e.view })
    expect(gap({ x: 0, y: e.line(1).top - 100 })).toEqual({ after: false, target: 'a' })
    expect(gap({ x: 0, y: e.line(2).bottom + 100 })).toEqual({ after: true, target: 'b' })
    e.s.stop()
  })

  test('follows the segments as they move', () => {
    const e = over([
      { key: 'a', text: 'one' },
      { key: 'b', text: 'two' },
    ])
    const gap = segmentGaps({ of: e.s.of, view: e.view })
    e.s.move('b', 'a', false)
    expect(gap({ x: 0, y: e.line(1).top + 1 })).toEqual({ after: false, target: 'b' })
    e.s.stop()
  })
})
