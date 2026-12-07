import { describe, expect, test } from 'bun:test'

import { navigation } from '../src/navigation.js'
import { prefixFind } from '../src/prefix-find.js'
import { typeahead } from '../src/typeahead.js'
import { wordStartFind } from '../src/word-start-find.js'
import { drive } from './test-driver.js'
import { checkPure } from './test-purity.js'
import { below, pick } from './test-random.js'

/** @import { TypeaheadEffect, TypeaheadInput, TypeaheadState } from '../src/typeahead.js' */

const PAUSE = 500

const ITEMS = [
  { id: 'cut', text: 'Cut' },
  { id: 'copy', text: 'Copy' },
  { id: 'paste', text: 'Paste' },
  { id: 'pin', text: 'Pin tab' },
  { id: 'recent', text: 'Open recent' },
  { id: 'record', text: 'Record' },
]

/**
 * @returns {ReturnType<typeof drive<TypeaheadState, TypeaheadInput, TypeaheadEffect>>} A run
 */
function run() {
  return drive(typeahead, typeahead.init({ pause: PAUSE }))
}

/**
 * @param {readonly TypeaheadEffect[]} effects - Effects
 * @returns {import('../src/typeahead.js').FindQuestion} The find among them
 */
function findIn(effects) {
  const question = effects.find((effect) => 'question' in effect)
  if (question === undefined || !('question' in question)) {
    throw new Error('no find asked')
  }
  return question
}

/**
 * Types text, then answers the find it asks from the items by prefix, in full
 * @param {ReturnType<typeof run>} it - The run
 * @param {string} text - The text
 * @param {string | null} from - The active item
 * @param {number} now - The time
 * @returns {readonly TypeaheadEffect[]} The effects of the answer
 */
function typeAndAnswer(it, text, from, now) {
  const question = findIn(it.send({ from, now, text, type: 'type' }))
  return it.send({
    answer: question.id,
    more: false,
    value: prefixFind(ITEMS, question.prefix, question.from, question.next),
  })
}

describe('typeahead', () => {
  test('a character asks for the next item it starts, and sets a timer for the pause', () => {
    const it = run()
    expect(it.send({ from: 'cut', now: 1000, text: 'p', type: 'type' })).toEqual([
      { from: 'cut', id: 1, next: true, prefix: 'p', question: 'find' },
      { at: 1500, type: 'setTimer' },
    ])
    expect(typeahead.finding(it.state())).toBe(true)
    expect(it.send({ answer: 1, more: false, value: 'paste' })).toEqual([{ item: 'paste', type: 'found' }])
    expect(typeahead.found(it.state())).toBe('paste')
    expect(typeahead.finding(it.state())).toBe(false)
  })

  test('a longer prefix finds from the item itself, and supersedes the find before', () => {
    const it = run()
    it.send({ from: 'cut', now: 1000, text: 'p', type: 'type' })
    expect(it.send({ from: 'cut', now: 1100, text: 'i', type: 'type' })).toEqual([
      { cancel: 1 },
      { from: 'cut', id: 2, next: false, prefix: 'pi', question: 'find' },
      { at: 1600, type: 'setTimer' },
    ])
    expect(it.send({ answer: 1, more: false, value: 'paste' })).toEqual([])
    expect(it.send({ answer: 2, more: false, value: 'pin' })).toEqual([{ item: 'pin', type: 'found' }])
    expect(typeahead.found(it.state())).toBe('pin')
  })

  test('the prefix clears after the pause, whether or not the time is told', () => {
    const it = run()
    it.send({ from: null, now: 1000, text: 'p', type: 'type' })
    expect(typeahead.typing(it.state(), 1499)).toBe(true)
    expect(typeahead.typing(it.state(), 1500)).toBe(false)
    it.send({ now: 1499, type: 'time' })
    expect(typeahead.typing(it.state(), 1499)).toBe(true)
    it.send({ now: 1500, type: 'time' })
    expect(typeahead.typing(it.state(), 1400)).toBe(false)
    expect(findIn(it.send({ from: 'paste', now: 2000, text: 'i', type: 'type' })).prefix).toBe('i')
    expect(findIn(it.send({ from: 'paste', now: 2600, text: 'c', type: 'type' }))).toEqual({
      from: 'paste',
      id: 3,
      next: true,
      prefix: 'c',
      question: 'find',
    })
  })

  test('typing the same character again cycles through the items it starts', () => {
    const it = run()
    expect(typeAndAnswer(it, 'p', 'cut', 1000)).toEqual([{ item: 'paste', type: 'found' }])
    expect(findIn(it.send({ from: 'paste', now: 1100, text: 'p', type: 'type' }))).toEqual({
      from: 'paste',
      id: 2,
      next: true,
      prefix: 'p',
      question: 'find',
    })
  })

  test('a space inside a prefix is typed like any character', () => {
    const it = run()
    it.send({ from: null, now: 100, text: 'c', type: 'type' })
    expect(findIn(it.send({ from: 'cut', now: 200, text: ' ', type: 'type' })).prefix).toBe('c ')
  })

  test('text of more than one character at once', () => {
    const it = run()
    expect(findIn(it.send({ from: null, now: 0, text: 'pa', type: 'type' }))).toEqual({
      from: null,
      id: 1,
      next: true,
      prefix: 'pa',
      question: 'find',
    })
    expect(it.send({ from: null, now: 0, text: '', type: 'type' })).toEqual([])
  })

  test('nothing found hands on nothing', () => {
    const it = run()
    expect(typeAndAnswer(it, 'z', 'cut', 0)).toEqual([])
    expect(typeahead.found(it.state())).toBe(null)
  })

  test('hands on each part of an answer as it comes', () => {
    const it = run()
    it.send({ from: null, now: 0, text: 'p', type: 'type' })
    expect(it.send({ answer: 1, more: true, value: 'paste' })).toEqual([{ item: 'paste', type: 'found' }])
    expect(typeahead.finding(it.state())).toBe(true)
    expect(it.send({ answer: 1, more: false, value: 'pin' })).toEqual([{ item: 'pin', type: 'found' }])
    expect(typeahead.finding(it.state())).toBe(false)
  })

  test('an answer that ends with nothing ends the find', () => {
    const it = run()
    it.send({ from: null, now: 0, text: 'p', type: 'type' })
    expect(it.send({ ended: 1 })).toEqual([])
    expect(typeahead.finding(it.state())).toBe(false)
    expect(typeahead.found(it.state())).toBe(null)
  })

  test('keeps a failure as state until text is typed again', () => {
    const it = run()
    it.send({ from: null, now: 0, text: 'p', type: 'type' })
    it.send({ error: 'offline', failed: 1 })
    expect(typeahead.failed(it.state())).toBe('offline')
    expect(typeahead.finding(it.state())).toBe(false)
    it.send({ error: 'late', failed: 7 })
    expect(typeahead.failed(it.state())).toBe('offline')
    expect(typeAndAnswer(it, 'z', 'cut', 100)).toEqual([])
    expect(typeahead.failed(it.state())).toBe(null)
  })

  test('stop clears the prefix and cancels the find', () => {
    const it = run()
    it.send({ from: null, now: 0, text: 'p', type: 'type' })
    expect(it.send({ type: 'stop' })).toEqual([{ cancel: 1 }])
    expect(typeahead.typing(it.state(), 0)).toBe(false)
    expect(it.send({ answer: 1, more: false, value: 'paste' })).toEqual([])
    expect(it.questions()).toHaveLength(0)
  })
})

/**
 * A list wired by hand: typeahead's finds are answered at once by `find` over the items, and each item found becomes
 * navigation's active item
 * @param {typeof prefixFind} find - The Find implementation
 * @returns {Readonly<{ type: (text: string, now: number) => void, active: () => string | number | null }>} Typing, and
 *   the active item
 */
function wired(find) {
  let [list] = navigation.init({ active: null })
  let [typing] = typeahead.init({ pause: PAUSE })
  /** @param {TypeaheadInput} input - An input for typeahead */
  const send = (input) => {
    const [next, effects] = typeahead.step(typing, input)
    typing = next
    for (const effect of effects) {
      if ('question' in effect) {
        send({ answer: effect.id, more: false, value: find(ITEMS, effect.prefix, effect.from, effect.next) })
      } else if ('type' in effect && effect.type === 'found') {
        ;[list] = navigation.step(list, { item: effect.item, type: 'toItem' })
      }
    }
  }
  return {
    active: () => navigation.active(list),
    type: (text, now) => {
      send({ from: navigation.active(list), now, text, type: 'type' })
    },
  }
}

describe('typeahead wired to navigation', () => {
  test('with prefixFind', () => {
    const list = wired(prefixFind)
    list.type('p', 0)
    expect(list.active()).toBe('paste')
    list.type('p', 100)
    expect(list.active()).toBe('pin')
    list.type('p', 200)
    expect(list.active()).toBe('paste')
    list.type('i', 300)
    expect(list.active()).toBe('paste')
    list.type('p', 1000)
    expect(list.active()).toBe('pin')
    list.type('i', 1100)
    expect(list.active()).toBe('pin')
    list.type('a', 1200)
    expect(list.active()).toBe('pin')
    list.type('p', 2000)
    list.type('a', 2100)
    expect(list.active()).toBe('paste')
    list.type('r', 3000)
    expect(list.active()).toBe('record')
    list.type('o', 4000)
    expect(list.active()).toBe('recent')
  })

  test('with wordStartFind', () => {
    const list = wired(wordStartFind)
    list.type('r', 0)
    expect(list.active()).toBe('recent')
    list.type('r', 100)
    expect(list.active()).toBe('record')
    list.type('t', 1000)
    expect(list.active()).toBe('pin')
  })
})

describe('prefixFind', () => {
  test('finds from an item, after it when next, wrapping round, ignoring case', () => {
    expect(prefixFind(ITEMS, 'p', 'cut', true)).toBe('paste')
    expect(prefixFind(ITEMS, 'P', 'paste', true)).toBe('pin')
    expect(prefixFind(ITEMS, 'pa', 'paste', false)).toBe('paste')
    expect(prefixFind(ITEMS, 'c', 'record', true)).toBe('cut')
    expect(prefixFind(ITEMS, 'c', null, true)).toBe('cut')
    expect(prefixFind(ITEMS, 'c', 'gone', true)).toBe('cut')
    expect(prefixFind(ITEMS, 'cut', 'cut', true)).toBe('cut')
    expect(prefixFind(ITEMS, 'rec', null, false)).toBe('record')
    expect(prefixFind(ITEMS, 'z', 'cut', true)).toBe(null)
    expect(prefixFind([], 'a', null, true)).toBe(null)
  })
})

describe('wordStartFind', () => {
  test('finds by the start of any word, after an item when next, wrapping round, ignoring case', () => {
    expect(wordStartFind(ITEMS, 'rec', null, false)).toBe('recent')
    expect(wordStartFind(ITEMS, 'REC', 'recent', true)).toBe('record')
    expect(wordStartFind(ITEMS, 'tab', null, false)).toBe('pin')
    expect(wordStartFind(ITEMS, 'ecent', null, false)).toBe(null)
    expect(wordStartFind(ITEMS, 'open r', null, false)).toBe('recent')
    expect(wordStartFind([{ id: 1, text: 'save-as' }], 'as', null, false)).toBe(1)
    expect(wordStartFind([{ id: 1, text: 'v2beta' }], 'beta', null, false)).toBe(null)
    expect(wordStartFind([], 'a', null, true)).toBe(null)
  })
})

describe('typeahead is pure (C2)', () => {
  test('step and readers', () => {
    checkPure(
      typeahead,
      () => typeahead.init({ pause: PAUSE }),
      (draw, state) => {
        const asked = state.asked === 0 ? 1 + below(draw, 3) : state.asked
        const now = state.until - PAUSE + below(draw, 2 * PAUSE)
        const inputs = /** @type {const} */ ([
          { from: pick(draw, [null, 'cut', 'paste']), now, text: pick(draw, ['p', 'a', ' ', 'pi']), type: 'type' },
          { now, type: 'time' },
          { type: 'stop' },
          { answer: asked, more: draw() < 0.3, value: pick(draw, [null, 'cut', 'paste']) },
          { error: 'offline', failed: asked },
          { ended: asked },
        ])
        return pick(draw, inputs)
      },
      (state) => ({
        failed: typeahead.failed(state),
        finding: typeahead.finding(state),
        found: typeahead.found(state),
        typing: [typeahead.typing(state, 0), typeahead.typing(state, state.until - 1)],
      }),
      { inputs: 40, runs: 50 },
    )
  })
})
