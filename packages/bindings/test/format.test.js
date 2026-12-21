import { describe, expect, test } from 'bun:test'

import { bindingParts, englishStrings, formatKey, formatMouse, formatPad, formatSteps } from '../src/format.js'
import { bind } from './test-input.js'

const PC = { layout: [], mac: false, strings: englishStrings }
const MAC = { ...PC, mac: true }

/** A German layout: the key a US layout calls "/" types "-" */
const GERMAN = {
  ...PC,
  layout: [
    { code: 'BracketLeft', typed: 'ü' },
    { code: 'Digit1', typed: '1' },
    { code: 'KeyZ', typed: 'y' },
    { code: 'Slash', typed: '-' },
  ],
}

describe('formatKey', () => {
  test('shows modifiers as names, or as symbols on a Mac', () => {
    expect(formatKey('ctrl+a', PC)).toEqual(['Ctrl', 'A'])
    expect(formatKey('ctrl+a', MAC)).toEqual(['⌃', 'A'])
    expect(formatKey('alt+b', MAC)).toEqual(['⌥', 'B'])
    expect(formatKey('$mod+k', PC)).toEqual(['Ctrl', 'K'])
    expect(formatKey('$mod+k', MAC)).toEqual(['⌘', 'K'])
    expect(formatKey('shift+meta+x', MAC)).toEqual(['⇧', '⌘', 'X'])
  })

  test('shows named keys as symbols or names', () => {
    expect(['backspace', 'delete', 'escape', 'enter', 'space', 'tab'].map((key) => formatKey(key, PC))).toEqual([
      ['⌫'],
      ['⌦'],
      ['Esc'],
      ['↵'],
      ['Space'],
      ['Tab'],
    ])
    expect(['arrowup', 'down', 'arrowleft', 'right'].map((key) => formatKey(key, PC))).toEqual([
      ['↑'],
      ['↓'],
      ['←'],
      ['→'],
    ])
  })

  test('shows physical keys as the character they type', () => {
    expect(formatKey('shift+slash', PC).at(-1)).toBe('/')
    expect(formatKey('shift+digit1', PC).at(-1)).toBe('1')
    expect(formatKey('$mod+comma', PC).at(-1)).toBe(',')
    expect(formatKey('$mod+plus', PC).at(-1)).toBe('+')
    expect(formatKey('?', PC)).toEqual(['?'])
  })

  test('shows physical keys as the layout types them', () => {
    expect(formatKey('shift+slash', GERMAN).at(-1)).toBe('-')
    expect(formatKey('bracketleft', GERMAN)).toEqual(['Ü'])
    expect(formatKey('z', GERMAN)).toEqual(['Z'])
    expect(formatKey('comma', GERMAN)).toEqual([','])
  })

  test("shows the app's words", () => {
    expect(formatKey('ctrl+escape', { ...PC, strings: { ...englishStrings, ctrl: 'Strg', escape: 'Entf' } })).toEqual([
      'Strg',
      'Entf',
    ])
  })
})

describe('formatMouse', () => {
  test('names each button with its modifiers', () => {
    expect(['Click', 'RightClick', 'MiddleClick', 'Back', 'scrollup'].map((each) => formatMouse(each, PC))).toEqual([
      ['Click'],
      ['Right'],
      ['Middle'],
      ['Back'],
      ['Scroll ↑'],
    ])
    expect(formatMouse('$mod+ForwardClick', PC)).toEqual(['Ctrl', 'Forward'])
    expect(formatMouse('$mod+ForwardClick', MAC)).toEqual(['⌘', 'Forward'])
  })
})

describe('formatPad', () => {
  test('shows each button by its standard name', () => {
    expect(formatPad('rt', PC)).toEqual(['RT'])
    expect(formatPad('dpadUp', PC)).toEqual(['D-pad ↑'])
    expect(formatPad('Banana', PC)).toEqual(['Banana'])
  })
})

describe('formatSteps', () => {
  test('joins steps with "then" and appends the suffix', () => {
    expect(formatSteps('keys', 'g i', PC)).toEqual(['G', 'then', 'I'])
    expect(formatSteps('keys', 'ctrl + k:UP', PC)).toEqual(['Ctrl', 'K', 'Release'])
    expect(formatSteps('keys', 'k:hold', PC)).toEqual(['K', 'Hold'])
    expect(formatSteps('keys', 'k:tap', PC)).toEqual(['K', 'Tap'])
    expect(formatSteps('mouse', 'MiddleClick:up', PC)).toEqual(['Middle', 'Release'])
    expect(formatSteps('mouse', 'Touch:hold', PC)).toEqual(['Touch', 'Hold'])
    expect(formatSteps('pad', 'south:up', PC)).toEqual(['A', 'Release'])
  })
})

describe('bindingParts', () => {
  test('shows every string of a binding: keys, then mouse and gamepad', () => {
    expect(bindingParts(bind('open', { keys: ['$mod+o'], mouse: ['$mod+click'], pad: ['start'] }), PC)).toEqual([
      ['Ctrl', 'O'],
      ['Ctrl', 'Click'],
      ['Start'],
    ])
  })
})
