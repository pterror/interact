import { afterEach, describe, expect, test } from 'bun:test'

import { bindingStore, pads, rebindAxes, rebindKeys, rebindMouse, rebindPad } from '@pterror/interact-keybinds'
import { fakePads } from '@pterror/interact-keybinds/test-pads'
import { STRINGS as KEYBINDS } from '@pterror/interact-keybinds/test-strings'

import { settings } from './settings.js'

/**
 * Every string the panel and its inputs show, as a translation that leaves nothing in English, each marked
 */
const STRINGS = {
  ...KEYBINDS,
  add: (/** @type {string} */ input) => `«+ ${input}»`,
  alreadyBound: (/** @type {string} */ label) => `«Already bound to "${label}".»`,
  cancel: '«Cancel»',
  done: '«Done»',
  invert: '«Invert»',
  other: '«Other»',
  remove: '«Remove»',
  replace: '«Replace»',
  reset: '«Reset»',
  resetAll: '«Reset all»',
  steps: '«Steps»',
  stepsSoFar: (/** @type {string} */ steps) => `«${steps} then...»`,
}

/** English words in the defaults, which a translated page shows outside a marked string nowhere */
const ENGLISH =
  /Reset|Remove|Replace|Cancel|Already|Invert|Release|Hold|Tap|Steps|Done|Press|Click|Esc\b|Space|Other\b|then\b|Commands|Actions|Type a|stick|Mouse|Gamepad|Axis|D-pad|Scroll|Back|Home|Start|Forward|Middle|Right|Ctrl|Alt\b|Shift/u

/** @type {(() => void)[]} */
const cleanups = []

/**
 * Runs the pad frame that connects the gamepad of the panel made last
 * @type {() => void}
 */
let connect = () => undefined

afterEach(() => {
  for (const cleanup of cleanups.splice(0)) {
    cleanup()
  }
})

/**
 * Everything a person could read in an element: its text, and its labels and placeholders
 * @param {Element} element - The element
 * @returns {string[]} The pieces
 */
function readable(element) {
  return [element, ...element.querySelectorAll('*')].flatMap((each) => [
    ...[...each.childNodes].filter((node) => node.nodeType === Node.TEXT_NODE).map((node) => node.textContent ?? ''),
    each.getAttribute('aria-label') ?? '',
    each.getAttribute('placeholder') ?? '',
  ])
}

/**
 * Pieces of what is readable that are in English
 * @param {Element} element - The element
 * @returns {string[]} The pieces
 */
function english(element) {
  return readable(element).filter((piece) => ENGLISH.test(piece.replaceAll(/«[^»]*»/gu, '')))
}

/**
 * A key going down in the window
 * @param {string} key - The key
 * @param {KeyboardEventInit} [init] - Modifiers
 * @returns {void}
 */
function press(key, init = {}) {
  globalThis.dispatchEvent(new KeyboardEvent('keydown', { bubbles: true, cancelable: true, key, ...init }))
}

/**
 * Clicks the first piece named so
 * @param {Element} element - The panel
 * @param {string} name - Its `data-keybinds`
 * @param {string} [text] - What its text has
 * @returns {void}
 * @throws {TypeError} If there is none
 */
function click(element, name, text = '') {
  const found = [...element.querySelectorAll(`[data-keybinds="${name}"]`)].find((each) =>
    each.textContent.includes(text),
  )
  if (!(found instanceof HTMLElement)) {
    throw new TypeError(`no ${name}`)
  }
  found.click()
}

const SCHEMA = {
  fire: {
    axes: ['-pad:ry', 'keys:a/d'],
    category: 'Combat',
    keys: ['escape', 'shift+space', 'g tab', 'k:up'],
    label: 'Fire',
    mouse: ['ctrl+scrollup', 'alt+RightClick', 'back'],
    pad: ['up', 'start'],
  },
  jump: { keys: ['alt+x'], label: 'Jump' },
  stray: { label: 'Stray' },
  zoom: { category: 'Combat', keys: ['p'], label: 'Zoom' },
}

/**
 * A settings panel with every input, with every syntax on, and strings
 * @param {Readonly<typeof STRINGS> | undefined} strings - The strings, for the panel and each input
 * @returns {HTMLElement} The panel
 */
function panel(strings) {
  const element = document.createElement('div')
  document.body.append(element)
  const overrides = bindingStore({ load: () => ({}), save: () => undefined })
  const faked = fakePads()
  cleanups.push(faked.restore)
  faked.set([])
  const connected = pads()
  connect = faked.frame
  const inputs = [
    rebindKeys({ strings }),
    rebindMouse({ strings }),
    rebindPad({ pads: connected, strings }),
    rebindAxes({ pads: connected, strings }),
  ]
  const stop = settings({
    element,
    holds: true,
    inputs,
    overrides,
    releases: true,
    schema: SCHEMA,
    sequences: true,
    strings,
  })
  cleanups.push(stop, () => {
    element.remove()
  })
  connect()
  return element
}

describe('settings', () => {
  test('shows English without strings', () => {
    const element = panel(undefined)
    expect(english(element)).not.toEqual([])
    expect(element.textContent).toContain('Reset all')
  })

  test('shows every label in the given strings', () => {
    const element = panel(STRINGS)
    expect(english(element)).toEqual([])
    expect(element.querySelector('[data-keybinds="reset-all"]')?.textContent).toBe('«Reset all»')
    expect(element.querySelector('[data-keybinds="remove"]')?.getAttribute('aria-label')).toBe('«Remove»')
    expect(element.querySelector('[data-keybinds="add"]')?.textContent).toBe('«+ «Axis»»')
    expect([...element.querySelectorAll('[role=presentation]')].map((header) => header.textContent)).toEqual([
      'Combat',
      '«Other»',
    ])
  })

  test('prompts in the given strings', () => {
    const element = panel(STRINGS)
    const adds = [...element.querySelectorAll('[data-keybinds="add"]')]
    for (const add of adds) {
      if (add instanceof HTMLElement) {
        add.click()
        const prompt = element.querySelector('[data-keybinds="prompt"]')
        expect(prompt?.textContent).toContain('«')
        expect(english(element)).toEqual([])
        press('Escape')
      }
    }
    expect(element.textContent).toContain('«Gamepad»')
    click(element, 'add', 'Key')
    click(element, 'record-steps')
    press('z')
    expect(element.querySelector('[data-keybinds="prompt"]')?.textContent).toContain('«Z then...»')
    click(element, 'record-done')
    expect(english(element)).toEqual([])
  })

  test('asks about conflicts in the given strings', () => {
    const element = panel(STRINGS)
    click(element, 'add', 'Key')
    press('x', { altKey: true })
    const conflict = element.querySelector('[data-keybinds="conflict"]')
    expect(conflict?.textContent).toBe('«Already bound to "Jump".» «Replace»«Cancel»')
    expect(english(element)).toEqual([])
  })
})
