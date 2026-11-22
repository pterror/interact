import { describe, expect, test } from 'bun:test'

import {
  eventModifierParts,
  eventModifiers,
  formatModifier,
  isMac,
  modifierPrefix,
  noModifiers,
  parseModifiers,
} from './modifiers.js'

describe('parseModifiers', () => {
  test('reads every modifier name and `$mod`', () => {
    expect(parseModifiers(['$mod', 'option', 'k'])).toEqual({
      mods: { ...noModifiers, alt: true, ctrl: !isMac, meta: isMac },
      rest: ['k'],
    })
  })
})

describe('modifierPrefix', () => {
  test('writes modifiers in one fixed order', () => {
    expect(modifierPrefix({ alt: true, ctrl: true, meta: true, shift: true })).toBe('ctrl+alt+shift+meta+')
    expect(modifierPrefix(noModifiers)).toBe('')
  })
})

describe('eventModifierParts', () => {
  test("reads an event's modifiers into binding parts", () => {
    const event = new KeyboardEvent('keydown', { altKey: true, ctrlKey: true, key: 'k', shiftKey: true })
    expect(eventModifiers(event)).toEqual({ alt: true, ctrl: true, meta: false, shift: true })
    expect(eventModifierParts(event)).toEqual([isMac ? 'ctrl' : '$mod', 'alt', 'shift'])
    expect(eventModifierParts(event, false)).toEqual([isMac ? 'ctrl' : '$mod', 'alt'])
  })
})

describe('formatModifier', () => {
  test('shows modifiers as the platform does', () => {
    expect([formatModifier('$mod'), formatModifier('meta'), formatModifier('k')]).toEqual([
      isMac ? '⌘' : 'Ctrl',
      '⌘',
      undefined,
    ])
  })
})
