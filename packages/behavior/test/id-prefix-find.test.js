import { describe, expect, test } from 'bun:test'

import { idPrefixFind } from '../src/id-prefix-find.js'

const ITEMS = ['Apple', 'apricot', 'Banana', 7, 'avocado']

describe('idPrefixFind', () => {
  test('finds by the start of an item’s identity as text, ignoring case, from an item on and wrapping', () => {
    expect(idPrefixFind(ITEMS, 'a', null, false)).toBe('Apple')
    expect(idPrefixFind(ITEMS, 'a', 'Apple', true)).toBe('apricot')
    expect(idPrefixFind(ITEMS, 'a', 'avocado', true)).toBe('Apple')
    expect(idPrefixFind(ITEMS, 'AP', 'apricot', false)).toBe('apricot')
    expect(idPrefixFind(ITEMS, '7', null, false)).toBe(7)
  })

  test('finds nothing when no item starts with the prefix', () => {
    expect(idPrefixFind(ITEMS, 'z', 'Apple', true)).toBeNull()
    expect(idPrefixFind([], 'a', null, false)).toBeNull()
  })
})
