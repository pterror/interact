import { describe, expect, test } from 'bun:test'

import { keyParse, keyQuery } from './key-parse.js'
import { printable } from './printable.js'
import { symbols } from './symbols.js'
import { listening } from './test-keys.js'

/**
 * A key event's lookups with printable() and symbols()
 * @param {KeyboardEventInit} init - The event
 * @returns {readonly string[]} Its lookups
 */
function lookups(init) {
  return keyQuery(new KeyboardEvent('keydown', init), [printable(), symbols()]).exact
}

/**
 * The character a key event typed
 * @param {Event} event - The event
 * @returns {string} Its key
 */
function typedBy(event) {
  return event instanceof KeyboardEvent ? event.key : ''
}

describe('printable', () => {
  test('is a key bound with no modifiers', () => {
    expect(keyParse('printable', [printable()]).lookup).toBe('printable')
    expect(() => keyParse('ctrl+printable', [printable()])).toThrow(`Key "printable" can't be bound with modifiers`)
    expect(() => keyParse('shift+printable', [printable()])).toThrow("can't be bound with modifiers")
  })

  test('is looked up last, for a key typing one character with no Ctrl, Alt or Meta', () => {
    expect(lookups({ code: 'Slash', key: '?', shiftKey: true })).toEqual(['shift+?', 'shift+slash', '?', 'printable'])
    expect(lookups({ code: 'Space', key: ' ' })).toEqual([' ', 'space', 'printable'])
    expect(lookups({ code: 'KeyA', ctrlKey: true, key: 'a' })).not.toContain('printable')
    expect(lookups({ altKey: true, code: 'KeyA', key: 'å' })).not.toContain('printable')
    expect(lookups({ code: 'Enter', key: 'Enter' })).not.toContain('printable')
  })

  test('gets the key typed, after the bindings to that key', () => {
    /** @type {string[]} */
    const typed = []
    const keys = listening(
      [
        {
          keys: ['printable'],
          run: (event) => {
            typed.push(typedBy(event))
          },
        },
        {
          keys: ['x'],
          run: () => {
            typed.push('x bound')
          },
        },
      ],
      { syntax: [printable()] },
    )
    keys.tap('a')
    keys.tap('A', { code: 'KeyA', shiftKey: true })
    keys.tap('x')
    keys.tap('b', { ctrlKey: true })
    expect(typed).toEqual(['a', 'A', 'x bound'])
    keys.stop()
  })

  test('takes Space while typing is under way, when the binding to Space applies only when not typing', () => {
    /** @type {string[]} */
    const log = []
    let typing = false
    const keys = listening(
      [
        {
          keys: ['space'],
          run: () => {
            log.push('select')
          },
          when: () => !typing,
        },
        {
          keys: ['printable'],
          run: (event) => {
            typing = true
            log.push(`type "${typedBy(event)}"`)
          },
        },
      ],
      { syntax: [printable()] },
    )
    keys.tap(' ', { code: 'Space' })
    keys.tap('f')
    const space = keys.tap(' ', { code: 'Space' })
    expect([log, space.defaultPrevented]).toEqual([['select', 'type "f"', 'type " "'], true])
    keys.stop()
  })
})
