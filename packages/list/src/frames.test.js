import { describe, expect, test } from 'bun:test'

import { elementFrame, transformStyle, transformed } from './frames.js'
import { observable } from './observable.js'

/**
 * An element at a place in the viewport, with a border and scrolled
 * @returns {HTMLElement} The element
 */
function placed() {
  const element = document.createElement('div')
  Object.defineProperties(element, {
    getBoundingClientRect: { value: () => ({ bottom: 120, left: 40, right: 140, top: 20 }) },
    clientLeft: { value: 2 },
    clientTop: { value: 3 },
    scrollLeft: { value: 10 },
    scrollTop: { value: 30 },
  })
  return element
}

describe('elementFrame', () => {
  test('measures from the padding box, scrolled', () => {
    expect(elementFrame(placed()).toLocal({ x: 50, y: 50 })).toEqual({ x: 18, y: 57 })
  })
})

describe('transformed', () => {
  test('maps a point back through the matrix the content is drawn by', () => {
    const outer = { toLocal: (/** @type {Readonly<{ x: number, y: number }>} */ point) => point }
    const quarter = { a: 0, b: 2, c: -2, d: 0, e: 100, f: 0 }
    const inner = transformed({ frame: outer, matrix: () => quarter })
    expect(inner.toLocal({ x: 100, y: 20 })).toEqual({ x: 10, y: 0 })
    const nested = transformed({ frame: inner, matrix: () => ({ a: 1, b: 0, c: 0, d: 1, e: 5, f: 0 }) })
    expect(nested.toLocal({ x: 100, y: 20 })).toEqual({ x: 5, y: 0 })
  })
})

describe('transformStyle', () => {
  test('draws an element by its matrix as it changes', () => {
    const element = document.createElement('div')
    const matrix = observable({ a: 1, b: 0, c: 0, d: 1, e: 0, f: 0 })
    const stop = transformStyle({ element, matrix })
    matrix.set({ a: 2, b: 0, c: 0, d: 2, e: 5, f: 6 })
    stop()
    matrix.set({ a: 1, b: 0, c: 0, d: 1, e: 0, f: 0 })
    expect([element.style.transform, element.style.transformOrigin]).toEqual(['matrix(2, 0, 0, 2, 5, 6)', '0 0'])
  })
})
