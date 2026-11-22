import { describe, expect, test } from 'bun:test'

import { formatModifier } from './modifiers.js'
import { byPlatform } from './platform.js'

describe('byPlatform', () => {
  const choices = { mac: ['alt+Escape'], other: ['ctrl+Space'] }

  test('picks the Mac binding only on a Mac', () => {
    expect([byPlatform(choices, true), byPlatform(choices, false)]).toEqual([['alt+Escape'], ['ctrl+Space']])
  })

  test('defaults to the platform $mod uses', () => {
    expect(byPlatform(choices)).toEqual(formatModifier('$mod') === '⌘' ? choices.mac : choices.other)
  })
})
