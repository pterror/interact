import { describe, expect, test } from 'bun:test'

import { arrayNeighbor } from '../src/array-neighbor.js'
import { host } from '../src/host.js'
import { navigation } from '../src/navigation.js'

/** @import { NavigationInput, NavigationState } from '../src/navigation.js' */

const ITEMS = ['a', 'b', 'c']

const widget = {
  init: navigation.init,
  step: navigation.step,
  view: (/** @type {NavigationState} */ state) => /** @type {const} */ ({ active: navigation.active(state) }),
}

/** @type {(now: number) => NavigationInput} */
const time = () => ({ type: 'stop' })

/**
 * @param {unknown} value - A question's field
 * @returns {string | null} It, if it is an item or none
 */
function itemOf(value) {
  return typeof value === 'string' ? value : null
}

/**
 * A host over navigation whose neighbor answers when the test says
 * @returns {Readonly<{
 *   run: Readonly<{ send: (input: NavigationInput) => void, stop: () => void }>,
 *   views: readonly unknown[],
 *   later: (() => void)[],
 *   stopped: readonly number[],
 * }>} The run and what it saw
 */
function setUp() {
  /** @type {unknown[]} */
  const views = []
  /** @type {(() => void)[]} */
  const later = []
  /** @type {number[]} */
  const stopped = []
  /** @type {Readonly<{ active: string | null }>} */
  const params = { active: 'a' }
  const run = host(widget, params, {
    effect: () => {},
    implementations: {
      neighbor: (question, reply) => {
        const by = typeof question['by'] === 'number' ? question['by'] : 0
        later.push(() => {
          reply({ answer: question.id, more: false, value: arrayNeighbor(ITEMS, itemOf(question['from']), by) })
        })
        return () => {
          stopped.push(question.id)
        }
      },
    },
    now: () => 0,
    schedule: () => () => {},
    time,
    view: (view) => {
      views.push(view)
    },
  })
  return { later, run, stopped, views }
}

describe('host', () => {
  test('sends questions to the implementation and its late answers back', () => {
    const it = setUp()
    it.run.send({ by: 1, type: 'by' })
    expect(it.views.at(-1)).toEqual({ active: 'a' })
    it.later.shift()?.()
    expect(it.views.at(-1)).toEqual({ active: 'b' })
  })

  test('a cancel stops the implementation answering', () => {
    const it = setUp()
    it.run.send({ by: 1, type: 'by' })
    it.run.send({ item: 'c', type: 'toItem' })
    expect(it.stopped).toEqual([1])
    it.later.shift()?.()
    expect(it.views.at(-1)).toEqual({ active: 'c' })
  })

  test('stopping cancels every question out and drops what comes after', () => {
    const it = setUp()
    it.run.send({ by: 1, type: 'by' })
    it.run.stop()
    expect(it.stopped).toEqual([1])
    const seen = it.views.length
    it.later.shift()?.()
    expect(it.views).toHaveLength(seen)
  })

  test('tells the widget the time once it has come, a scheduler that runs a timer sooner scheduling it again', () => {
    let now = 0
    /** @type {(() => void)[]} */
    const due = []
    /** @type {number[]} */
    const told = []
    const timed = {
      init: () => /** @type {const} */ ([null, [{ at: 500, type: 'setTimer' }]]),
      step: (/** @type {null} */ state, /** @type {number} */ input) => {
        told.push(input)
        return /** @type {const} */ ([state, []])
      },
      view: () => null,
    }
    host(timed, null, {
      effect: () => {},
      implementations: {},
      now: () => now,
      // As setTimeout, which runs after the whole milliseconds: a timer for 499.7 ms from now runs after 499
      schedule: (_at, run) => {
        due.push(run)
        return () => {}
      },
      time: (at) => at,
      view: () => {},
    })
    now = 499.7
    due.shift()?.()
    expect(told).toEqual([])
    now = 500
    due.shift()?.()
    expect(told).toEqual([500])
  })
})
