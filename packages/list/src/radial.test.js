import { describe, expect, test } from 'bun:test'

import { radial } from './radial.js'

describe('radial', () => {
  test('places eight squares clockwise from the top', () => {
    const layout = radial({ radius: 50, size: 10 })
    const at = (/** @type {number} */ rank) => {
      const { height, width, x, y } = layout.place(rank)
      return [Math.round(x), Math.round(y), width, height]
    }
    expect([layout.extent, at(0), at(2), at(4), at(6)]).toEqual([
      110,
      [50, 0, 10, 10],
      [100, 50, 10, 10],
      [50, 100, 10, 10],
      [0, 50, 10, 10],
    ])
  })

  test('places any number of slots from any start', () => {
    const layout = radial({ radius: 50, size: 10, slots: 4, start: Math.PI / 4 })
    const { x, y } = layout.place(0)
    expect([layout.slots, Math.round(x), Math.round(y)]).toEqual([4, 85, 15])
  })

  test('gives the slot a direction points at', () => {
    const eight = radial()
    const four = radial({ slots: 4, start: Math.PI / 4 })
    expect([
      eight.slotAt(0, -1),
      eight.slotAt(1, 0),
      eight.slotAt(0, 1),
      eight.slotAt(-1, -1),
      four.slotAt(-1, -1),
    ]).toEqual([0, 2, 4, 7, 3])
  })
})
