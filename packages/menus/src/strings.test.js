import { afterAll, afterEach, beforeAll, describe, expect, test } from 'bun:test'

import { bindingParts, bound } from '@pterror/interact-keybinds'
import { STRINGS as KEYBINDS } from '@pterror/interact-keybinds/test-strings'

import { cheatsheet } from './cheatsheet.js'
import { contextMenu } from './context-menu.js'
import { palette } from './palette.js'
import { withStrings } from './strings.js'
import { fakePopovers } from './test-popover.js'

/**
 * Every string the menus show of their own, as a translation that leaves nothing in English, each marked
 * @type {import('./strings.js').Strings}
 */
const STRINGS = {
  actions: '«Actions»',
  commands: '«Commands»',
  other: '«Other»',
  typeCommand: '«Type a command»',
}

/** English words in the defaults, which a translated page shows outside a marked string nowhere */
const ENGLISH =
  /Release|Hold|Tap|Steps|Press|Click|Esc\b|Space|Other\b|then\b|Commands|Actions|Type a|stick|Mouse|Gamepad|Axis|D-pad|Scroll|Back|Home|Start|Forward|Middle|Right|Ctrl|Alt\b|Shift/u

/** @type {(() => void)[]} */
const cleanups = []

/** @type {() => void} */
let unfake = () => undefined

beforeAll(() => {
  unfake = fakePopovers()
})

afterAll(() => {
  unfake()
})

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
 * An element in the page, taken out after the test
 * @returns {HTMLElement} The element
 */
function placed() {
  const element = document.createElement('div')
  document.body.append(element)
  cleanups.push(() => {
    element.remove()
  })
  return element
}

/** @type {Readonly<Record<string, Readonly<{ label: string, category?: string, keys?: readonly string[] }>>>} */
const SCHEMA = {
  fire: { category: 'Combat', keys: ['escape', 'shift+space', 'g tab', 'k:up'], label: 'Fire' },
  jump: { keys: ['alt+x'], label: 'Jump' },
  stray: { label: 'Stray' },
}

/**
 * Bindings shown in keybinds' strings
 * @param {Readonly<{ label: string, keys?: readonly string[] }>} entry - What is bound
 * @returns {readonly (readonly string[])[]} Its bindings' parts
 */
const describeIn = (entry) => bindingParts(entry, undefined, KEYBINDS)

const commands = [{ id: 'save', keys: ['escape', 'g tab'], label: 'Save', run: () => undefined }]

describe('cheatsheet', () => {
  test('shows headers and bindings in the given strings', () => {
    const element = placed()
    const made = cheatsheet({
      describe: { get: () => describeIn, watch: () => () => undefined },
      element,
      entries: { get: () => bound(SCHEMA, {}), watch: () => () => undefined },
      strings: STRINGS,
    })
    cleanups.push(made.stop)
    made.open.set(true)
    expect([...element.querySelectorAll('[role=presentation]')].map((header) => header.textContent)).toEqual([
      'Combat',
      '«Other»',
    ])
    expect(english(element)).toEqual([])
  })
})

describe('palette', () => {
  test('labels dialog and field in the given strings', () => {
    const element = placed()
    const made = palette({ commands: () => commands, describe: describeIn, element, strings: STRINGS })
    cleanups.push(made.stop)
    made.open.set(true)
    expect([element.getAttribute('aria-label'), element.querySelector('input')?.placeholder]).toEqual([
      '«Commands»',
      '«Type a command»',
    ])
    expect(english(element)).toEqual([])
  })

  test('labels in English without strings', () => {
    const element = placed()
    const made = palette({ commands: () => commands, element })
    cleanups.push(made.stop)
    expect([element.getAttribute('aria-label'), element.querySelector('input')?.placeholder]).toEqual([
      'Commands',
      'Type a command',
    ])
  })
})

describe('contextMenu', () => {
  test('labels and shows bindings in the given strings', () => {
    const element = placed()
    const made = contextMenu({ describe: describeIn, element, strings: STRINGS })
    cleanups.push(made.stop)
    made.openAt(element, commands)
    expect(element.getAttribute('aria-label')).toBe('«Actions»')
    expect(english(element)).toEqual([])
  })
})

describe('withStrings', () => {
  test('merges strings over the English ones', () => {
    expect([withStrings({ actions: 'Aktionen' }).actions, withStrings({ actions: 'Aktionen' }).commands]).toEqual([
      'Aktionen',
      'Commands',
    ])
  })
})
