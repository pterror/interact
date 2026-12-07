import { describe, expect, test } from 'bun:test'

import { bindingLookup } from '../src/binding-parse.js'
import { keyParse, keyQuery } from '../src/key-parse.js'
import { byPlatform } from '../src/modifiers.js'
import { mouseParse } from '../src/mouse-parse.js'
import { padParse } from '../src/pad-parse.js'
import { flipRelease, splitBinding } from '../src/split-binding.js'
import { SYNTAX, bind, run } from './test-input.js'

const MORE = { ...SYNTAX, aliases: true, symbols: true }

/** @type {readonly (readonly [string, string, string])[]} */
const NAMES = [
  ['up', 'ArrowUp', 'ArrowUp'],
  ['down', 'ArrowDown', 'ArrowDown'],
  ['left', 'ArrowLeft', 'ArrowLeft'],
  ['right', 'ArrowRight', 'ArrowRight'],
  ['arrowup', 'ArrowUp', 'ArrowUp'],
  ['space', ' ', 'Space'],
  ['escape', 'Escape', 'Escape'],
  ['comma', ',', 'Comma'],
  ['slash', '/', 'Slash'],
  ['bracketleft', '[', 'BracketLeft'],
  ['[', '[', 'BracketLeft'],
  ['pageup', 'PageUp', 'PageUp'],
  ['f5', 'F5', 'F5'],
  ['5', '5', 'Digit5'],
  ['a', 'A', 'KeyA'],
]

/**
 * Whether a binding runs on a key going down, with symbols and aliases
 * @param {string} binding - The binding
 * @param {Readonly<{ key: string, code: string, ctrl?: boolean, shift?: boolean }>} press - The key
 * @returns {boolean} Whether it ran
 */
function fires(binding, press) {
  const keys = run([{ bindings: [bind('it', { keys: [binding] })], scope: 'app' }], { syntax: MORE })
  keys.down(press.key, press)
  return keys.ran.length === 1
}

describe('keyParse', () => {
  test.each(NAMES)('runs "%s" on key %s code %s', (binding, key, code) => {
    expect(fires(binding, { code, key })).toBe(true)
  })

  test('parses aliases and modifier names to one lookup', () => {
    expect(keyParse('up', MORE).lookup).toBe(keyParse('arrowup', SYNTAX).lookup)
    expect(keyParse('Control+A', SYNTAX).lookup).toBe('ctrl+a')
    expect(keyParse('option+b', SYNTAX).lookup).toBe('alt+b')
    expect([keyParse('cmd+c', SYNTAX).lookup, keyParse('command+c', SYNTAX).lookup]).toEqual(['meta+c', 'meta+c'])
    expect(keyParse('shift + ctrl + k', SYNTAX)).toEqual({
      bare: 'k',
      error: null,
      lookup: 'ctrl+shift+k',
      mods: { alt: false, ctrl: true, meta: false, shift: true },
    })
  })

  test("reads $mod as the platform's own modifier", () => {
    expect(keyParse('$mod+s', SYNTAX).lookup).toBe('ctrl+s')
    expect(keyParse('$mod+s', { ...SYNTAX, mac: true }).lookup).toBe('meta+s')
    expect(byPlatform({ mac: ['alt+Escape'], other: ['ctrl+Space'] }, true)).toEqual(['alt+Escape'])
  })

  test('binds a character however it is typed', () => {
    expect(fires('?', { code: 'Slash', key: '?', shift: true })).toBe(true)
    expect(fires('!', { code: 'Digit1', key: '!', shift: true })).toBe(true)
    expect(fires('$mod+?', { code: 'Slash', ctrl: true, key: '?', shift: true })).toBe(true)
  })

  test('reads shift+symbol as the physical key', () => {
    expect(fires('shift+/', { code: 'Slash', key: '?', shift: true })).toBe(true)
    expect(fires('shift+1', { code: 'Digit1', key: '!', shift: true })).toBe(true)
  })

  test('binds plus to the + key', () => {
    expect(fires('$mod+plus', { code: 'Equal', ctrl: true, key: '+', shift: true })).toBe(true)
  })

  test('tells shifted letters apart', () => {
    expect(fires('a', { code: 'KeyA', key: 'A', shift: true })).toBe(false)
    expect(fires('shift+a', { code: 'KeyA', key: 'A', shift: true })).toBe(true)
  })

  test('says why a key binding does not parse', () => {
    expect(keyParse('$mod+banana', MORE).error).toBe('Unknown key "banana" in binding "$mod+banana"')
    expect(keyParse('$mod', SYNTAX).error).toContain('no key (only modifiers)')
    expect(keyParse('a+b', SYNTAX).error).toContain('multiple keys')
    expect(keyParse('', SYNTAX).error).toContain('Invalid key binding')
  })

  test('names the syntax a key needs', () => {
    expect(keyParse('?', SYNTAX).error).toBe('Unknown key "?" in binding "?" (needs the symbols syntax)')
    expect(keyParse('up', SYNTAX).error).toBe('Unknown key "up" in binding "up" (needs the aliases syntax)')
    expect(keyParse('plus', { ...SYNTAX, aliases: true }).error).toContain('(needs the symbols syntax)')
    expect(keyParse('printable', SYNTAX).error).toContain('(needs the printable syntax)')
    expect(keyParse('shift+slash', SYNTAX).lookup).toBe('shift+slash')
  })

  test('binds printable only without modifiers', () => {
    const typing = { ...SYNTAX, printable: true }
    expect(keyParse('printable', typing).lookup).toBe('printable')
    expect(keyParse('ctrl+printable', typing).error).toBe(
      `Key "printable" can't be bound with modifiers: "ctrl+printable"`,
    )
    expect(keyParse('shift+printable', typing).error).toContain("can't be bound with modifiers")
  })
})

/**
 * @param {Readonly<{ key: string, code: string, alt?: boolean, ctrl?: boolean, shift?: boolean }>} press - A key
 * @returns {import('../src/key-parse.js').KeyFacts} It
 */
function facts({ alt = false, code, ctrl = false, key, shift = false }) {
  return { alt, code, ctrl, key, meta: false, shift }
}

describe('keyQuery', () => {
  test('looks up the key, then its code, then its letter', () => {
    expect(keyQuery(facts({ code: 'KeyQ', ctrl: true, key: 'a' }), SYNTAX)).toEqual({
      bare: ['a', 'keyq', 'q'],
      exact: ['ctrl+a', 'ctrl+keyq', 'ctrl+q'],
      mods: { alt: false, ctrl: true, meta: false, shift: false },
    })
  })

  test('looks up printable last, for plain typed characters', () => {
    const typing = { ...SYNTAX, printable: true, symbols: true }
    expect(keyQuery(facts({ code: 'Slash', key: '?', shift: true }), typing).exact).toEqual([
      'shift+?',
      'shift+slash',
      '?',
      'printable',
    ])
    expect(keyQuery(facts({ code: 'Space', key: ' ' }), typing).exact).toEqual([' ', 'space', 'printable'])
    expect(keyQuery(facts({ code: 'KeyA', ctrl: true, key: 'a' }), typing).exact).not.toContain('printable')
    expect(keyQuery(facts({ alt: true, code: 'KeyA', key: 'å' }), typing).exact).not.toContain('printable')
    expect(keyQuery(facts({ code: 'Enter', key: 'Enter' }), typing).exact).not.toContain('printable')
  })
})

describe('mouseParse', () => {
  test('parses every name of a button alike', () => {
    expect(mouseParse('LeftClick', '', false).lookup).toBe('click')
    expect(mouseParse('ctrl+BackClick', '', false)).toEqual({
      bare: 'back',
      error: null,
      lookup: 'ctrl+back',
      mods: { alt: false, ctrl: true, meta: false, shift: false },
    })
    expect(['Back', 'forward', 'ForwardClick', 'middle'].map((each) => mouseParse(each, '', false).lookup)).toEqual([
      'back',
      'forward',
      'forward',
      'middle',
    ])
  })

  test('says why a button or scroll suffix is wrong', () => {
    expect(mouseParse('ctrl', '', false).error).toContain('no button')
    expect(mouseParse('click+right', '', false).error).toContain('multiple buttons')
    expect(mouseParse('wheel', '', false).error).toContain('Unknown mouse button')
    expect(mouseParse('scrollup', ':up', false).error).toContain('Scroll has no ":up"')
  })
})

describe('padParse', () => {
  test('parses standard names and aliases', () => {
    expect(['South', 'dpadUp', 'r2', 'rt'].map((each) => padParse(each).lookup)).toEqual(['a', 'up', 'rt', 'rt'])
  })

  test('says why a button is wrong', () => {
    expect(padParse('shift+a').error).toContain('Unknown gamepad button')
    expect(padParse('z').error).toContain('Unknown gamepad button "z"')
  })
})

describe('splitBinding', () => {
  test('splits into steps and a suffix', () => {
    expect(splitBinding('g  i')).toEqual({ steps: ['g', 'i'], suffix: '' })
    expect(splitBinding('ctrl + k:HOLD')).toEqual({ steps: ['ctrl+k'], suffix: ':hold' })
  })
})

describe('flipRelease', () => {
  test('flips between a press and its release', () => {
    expect(flipRelease('Ctrl+K')).toBe('Ctrl+K:up')
    expect(flipRelease(' Ctrl+K:UP ')).toBe('Ctrl+K')
  })
})

describe('bindingLookup', () => {
  test("joins a binding's step lookups and suffix", () => {
    expect(bindingLookup('keys', 'Ctrl + K:HOLD', SYNTAX)).toBe('ctrl+k:hold')
    expect(bindingLookup('keys', 'g i', SYNTAX)).toBe('g i')
    expect(bindingLookup('mouse', 'MiddleClick:up', SYNTAX)).toBe('middle:up')
    expect(bindingLookup('keys', ':up', SYNTAX)).toBe(null)
  })
})
