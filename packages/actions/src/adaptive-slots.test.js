import { describe, expect, test } from 'bun:test'

import { adaptiveSlots } from './adaptive-slots.js'
import { usage } from './usage.js'

/**
 * A store in memory
 * @template T
 * @param {T} initial - What it holds first
 * @returns {{ get: () => T, set: (value: T) => void }} The store
 */
function memory(initial) {
  let value = initial
  return {
    get: () => value,
    set(next) {
      value = next
    },
  }
}

const ALL = ['copy', 'paste', 'cut', 'rename', 'slower', 'faster']

/**
 * Four slots over usage in memory, set by hand to copy, paste, cut and slower
 * @returns {Readonly<{ slots: ReturnType<typeof adaptiveSlots>, counted: ReturnType<typeof usage>,
 *   arrange: (available?: readonly string[]) => readonly (string | undefined)[] }>} The slots, usage, and the slots for
 *   a gif now
 */
function gifSlots() {
  const counted = usage({ state: memory({}) })
  const slots = adaptiveSlots({ count: 4, state: memory({}), usage: counted })
  return {
    arrange: (available = ALL) => slots.arrange(['gif'], available, () => ['copy', 'paste', 'cut', 'slower']),
    counted,
    slots,
  }
}

describe('adaptiveSlots', () => {
  test('starts as set by hand', () => {
    expect(gifSlots().arrange()).toEqual(['copy', 'paste', 'cut', 'slower'])
  })

  test('gives the least used slot to an action used much more, the rest staying put', () => {
    const { arrange, counted } = gifSlots()
    arrange()
    counted.use(['gif'], 'rename')
    expect(arrange()).toEqual(['copy', 'paste', 'cut', 'slower'])
    for (let each = 0; each < 30; each += 1) {
      counted.use(['gif'], 'rename')
      counted.use(['gif'], each % 2 === 0 ? 'copy' : 'paste')
      counted.use(['gif'], 'cut')
    }
    expect(arrange()).toEqual(['copy', 'paste', 'cut', 'rename'])
  })

  test('leaves the slot of an action that does not apply empty', () => {
    const { arrange } = gifSlots()
    expect(arrange(['copy', 'cut', 'slower', 'faster'])).toEqual(['copy', undefined, 'cut', 'slower'])
  })

  test('keeps an action the person placed until released', () => {
    const { arrange, counted, slots } = gifSlots()
    arrange()
    slots.place('gif', 'slower', 0)
    for (let each = 0; each < 40; each += 1) {
      counted.use(['gif'], 'rename')
    }
    expect(arrange()).toEqual(['slower', 'paste', 'cut', 'rename'])
    slots.release('gif', 'slower')
    expect(arrange()[0]).toBe('slower')
  })
})
