import { describe, expect, test } from 'bun:test'

import { hostStates, lightHooks, shadowPart } from '../src/hooks.js'

const STATES = { active: true, disabled: false, level: 2, orientation: 'vertical', pressed: null, selected: true }

describe('the styling-hook rule (D8)', () => {
  test('light DOM: data-part, and data-<state> for each state that holds, empty for true and valued otherwise', () => {
    expect(lightHooks('option', STATES)).toEqual([
      ['data-part', 'option'],
      ['data-active', ''],
      ['data-level', '2'],
      ['data-orientation', 'vertical'],
      ['data-selected', ''],
    ])
  })

  test('a state ARIA also expresses is a data- hook too, and nothing else is', () => {
    expect(lightHooks('option', { selected: true })).toEqual([
      ['data-part', 'option'],
      ['data-selected', ''],
    ])
    expect(lightHooks('chip', {})).toEqual([['data-part', 'chip']])
  })

  test('shadow DOM: part is the name then each state that holds', () => {
    expect(shadowPart('option', STATES)).toBe('option active level orientation selected')
    expect(shadowPart('trigger', {})).toBe('trigger')
  })

  test('the host has the states that hold on any part drawn once', () => {
    expect([
      ...hostStates([
        { expanded: true, open: false },
        { busy: 'yes', expanded: null },
      ]),
    ]).toEqual(['expanded', 'busy'])
  })
})
