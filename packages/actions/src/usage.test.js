import { describe, expect, test } from 'bun:test'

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

describe('usage', () => {
  test('scores by share of use, recent use outweighing old', () => {
    const counted = usage({ halfLife: 2, state: memory({}) })
    for (let each = 0; each < 6; each += 1) {
      counted.use(['type'], 'old')
    }
    counted.use(['type'], 'new')
    counted.use(['type'], 'new')
    const old = counted.score(['type'], 'old')
    expect(counted.score(['type'], 'new')).toBeGreaterThan(old)
    expect(counted.score(['type'], 'never')).toBe(0)
  })

  test('draws a context that has seen little toward the next one', () => {
    const counted = usage({ state: memory({}) })
    for (let each = 0; each < 20; each += 1) {
      counted.use(['other', 'type'], 'copy')
    }
    counted.use(['thing', 'type'], 'paste')
    const copy = counted.score(['thing', 'type'], 'copy')
    expect(copy).toBeGreaterThan(counted.score(['thing', 'type'], 'paste'))
    for (let each = 0; each < 20; each += 1) {
      counted.use(['thing', 'type'], 'paste')
    }
    expect(counted.score(['thing', 'type'], 'paste')).toBeGreaterThan(counted.score(['thing', 'type'], 'copy'))
    expect(counted.score(['other', 'type'], 'copy')).toBeGreaterThan(counted.score(['other', 'type'], 'paste'))
  })
})
