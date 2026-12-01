import { describe, expect, test } from 'bun:test'

import { items } from './items.js'

/**
 * An element with a box in the viewport
 * @param {number} x - Its left
 * @param {number} y - Its top
 * @returns {HTMLElement} The element
 */
function boxAt(x, y) {
  const element = document.createElement('div')
  Object.defineProperty(element, 'getBoundingClientRect', {
    value: () => ({ bottom: y + 10, left: x, right: x + 10, top: y }),
  })
  return element
}

describe('items', () => {
  test('finds the innermost item, and every item a rectangle meets', () => {
    const known = items()
    const outer = boxAt(0, 0)
    const inner = boxAt(50, 50)
    outer.append(inner)
    known.apply('outer', outer)
    known.apply('inner', inner)
    expect([
      known.itemOf(inner)?.key,
      known.inRect({ bottom: 55, left: 45, right: 55, top: 45 }),
      known.inRect({ bottom: 60, left: 0, right: 60, top: 0 }),
    ]).toEqual(['inner', ['inner'], ['outer', 'inner']])
    known.destroy('inner', inner)
    expect(known.inRect({ bottom: 60, left: 0, right: 60, top: 0 })).toEqual(['outer'])
  })
})
