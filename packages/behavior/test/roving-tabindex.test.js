import { describe, expect, test } from 'bun:test'

import { rovingFocus, rovingStop, rovingTabindex } from '../src/roving-tabindex.js'

const ITEMS = ['a', 'b', 'c']

describe('the roving tabindex', () => {
  test('the item current is in the tab order, else the fallback, else the first', () => {
    expect(rovingStop(ITEMS, 'b', 'c')).toBe('b')
    expect(rovingStop(ITEMS, null, 'c')).toBe('c')
    expect(rovingStop(ITEMS, 'gone', 'c')).toBe('c')
    expect(rovingStop(ITEMS, 'gone', 'gone')).toBe('a')
    expect(rovingStop([], 'a', 'a')).toBe(null)
  })

  test('one item has tabindex 0 and the rest -1', () => {
    const at = rovingStop(ITEMS, 'c', null)
    expect(ITEMS.map((item) => rovingTabindex(at, item))).toEqual([-1, -1, 0])
  })

  test('focus on any item is on the one in the tab order; focus elsewhere stays', () => {
    expect(rovingFocus('b', 'tab', { item: 'a', part: 'tab' })).toEqual({ item: 'b', part: 'tab' })
    expect(rovingFocus('b', 'tab', { item: null, part: 'panel' })).toEqual({ item: null, part: 'panel' })
    expect(rovingFocus('b', 'tab', null)).toBe(null)
    expect(rovingFocus(null, 'tab', { item: 'a', part: 'tab' })).toEqual({ item: 'a', part: 'tab' })
  })
})
