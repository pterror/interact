import { describe, expect, test } from 'bun:test'

import { freeform } from './freeform.js'

describe('freeform', () => {
  test('keeps each item where it was put, telling which moved', () => {
    const layout = freeform([['a', { height: 20, width: 30, x: 5, y: 5 }]])
    /** @type {unknown[]} */
    const heard = []
    layout.watch((keys) => {
      heard.push(keys)
    })
    layout.moveTo('a', { x: 50, y: 60 })
    layout.moveBy('a', 1, -1)
    layout.set('b', { x: 7, y: 8 })
    layout.delete('b')
    expect([layout.place('a'), layout.place('b'), heard]).toEqual([
      { height: 20, width: 30, x: 51, y: 59 },
      { x: 0, y: 0 },
      [['a'], ['a'], ['b'], ['b']],
    ])
  })
})
