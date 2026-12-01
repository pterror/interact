import { describe, expect, test } from 'bun:test'

import { freeform } from './freeform.js'
import { place } from './place.js'
import { rows } from './rows.js'

describe('place', () => {
  describe("with edge 'bottom'", () => {
    test("places the element's bottom at its rank", () => {
      const ranks = new Map([
        ['a', 0],
        ['b', 2],
      ])
      const facet = place({
        edge: 'bottom',
        layout: rows(30),
        rank: { rank: (/** @type {string} */ key) => ranks.get(key), watchRanks: () => () => undefined },
      })
      const element = document.createElement('li')
      facet.apply('b', element)
      expect([element.style.position, element.style.bottom, element.style.top]).toEqual(['absolute', '60px', ''])
      expect([element.style.height, element.style.left, element.style.right]).toEqual(['30px', '0px', '0px'])
      const unranked = document.createElement('li')
      facet.apply('z', unranked)
      expect(unranked.getAttribute('style')).toBeNull()
    })
  })

  describe('by key', () => {
    test('places an element where a freeform layout put its key, as wide as its content', () => {
      const layout = freeform([['a', { x: 10, y: 20 }]])
      const facet = place({
        layout,
        rank: { rank: (/** @type {string} */ key) => key, watchRanks: () => () => undefined },
        unsized: 'content',
      })
      const element = document.createElement('div')
      facet.apply('a', element)
      expect([element.style.left, element.style.top, element.style.right, element.style.width]).toEqual([
        '10px',
        '20px',
        '',
        '',
      ])
    })
  })
})
