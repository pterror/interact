import { describe, expect, test } from 'bun:test'

import { bindingParts } from './binding-parts.js'
import { formatAxis } from './format-axis.js'
import { formatKey } from './format-key.js'
import { formatMouse } from './format-mouse.js'
import { formatPad } from './format-pad.js'
import { formatSteps } from './format-steps.js'
import { formatModifier } from './modifiers.js'
import { withStrings } from './strings.js'

describe('formatKey', () => {
  test('shows names and suffixes in the given strings', () => {
    expect([
      formatKey('escape', undefined, { escape: 'Échap' }),
      formatKey('space', undefined, { space: 'Espace' }),
      formatKey('tab', undefined, { tab: 'Tabulation' }),
      formatMouse('scrollup', { scrollUp: 'Haut' }),
      formatMouse('back', { back: 'Retour' }),
      formatPad('up', { dpadUp: 'Croix haut' }),
      formatPad('a', { dpadUp: 'Croix haut' }),
      formatAxis('-mouse:x', undefined, { inverted: 'Inversé', mouseX: 'Souris ↔' }),
      formatSteps('g tab:hold', (step) => formatKey(step, undefined, { tab: 'T' }), {
        andThen: 'puis',
        hold: 'Maintenir',
      }),
      bindingParts({ keys: ['g k:up'] }, undefined, { andThen: 'puis', release: 'Relâcher' }),
    ]).toEqual([
      ['Échap'],
      ['Espace'],
      ['Tabulation'],
      ['Haut'],
      ['Retour'],
      ['Croix haut'],
      ['A'],
      ['Souris ↔', 'Inversé'],
      ['G', 'puis', 'T', 'Maintenir'],
      [['G', 'puis', 'K', 'Relâcher']],
    ])
  })

  test('shows English without strings', () => {
    expect([formatKey('escape'), formatSteps('g i', formatKey), formatAxis('-pad:ry')]).toEqual([
      ['Esc'],
      ['G', 'then', 'I'],
      ['Right stick ↕', 'Inverted'],
    ])
  })
})

describe('formatModifier', () => {
  test('keeps Mac symbols and names others in strings', () => {
    expect(formatModifier('shift', { shift: 'Maj' })).toBe(navigator.platform.includes('Mac') ? '⇧' : 'Maj')
  })
})

describe('withStrings', () => {
  test('merges strings over the English ones', () => {
    expect([withStrings({ shift: 'Maj' }).shift, withStrings({ shift: 'Maj' }).alt]).toEqual(['Maj', 'Alt'])
  })
})
