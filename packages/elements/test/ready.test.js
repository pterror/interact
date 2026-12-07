/**
 * The ready listbox as a custom element (C1 item 2, in happy-dom): in its own shadow root and in light DOM it shows what
 * behavior's host alone shows after every step of C1's script; its Custom Elements Manifest validates against schema
 * 2.1.0 and lists every attribute, property, event and CSS part the element makes (C10's manifest paragraph); and it
 * keeps the element convention for bound values, attributes and definition.
 */

import { afterEach, beforeAll, describe, expect, test } from 'bun:test'

import { firstDifference, runC1 } from '@pterror/interact-widgets/test/test-components'
import { SCRIPT } from '@pterror/interact-widgets/test/test-script'
import Ajv from 'ajv'

import { defineFullListbox, fullListboxElement } from '../src/full-listbox.js'
import { declared, manifest } from './test-manifest.js'
import { mounting, nothingSeen, settled } from './test-mount.js'

/** @import { FullListboxElement } from '../src/full-listbox.js' */

const SCHEMA = new URL(import.meta.resolve('custom-elements-manifest/schema.json')).pathname

const FullListbox = fullListboxElement()

beforeAll(() => {
  customElements.define('test-listbox', FullListbox)
})

afterEach(() => {
  document.body.replaceChildren()
})

/**
 * @param {ReadonlySet<string>} seen - Names seen
 * @param {readonly string[]} listed - Names listed
 * @returns {readonly string[]} Those seen and not listed
 */
function unlisted(seen, listed) {
  return [...seen].filter((name) => !listed.includes(name)).toSorted((one, other) => one.localeCompare(other))
}

describe('C1: the listbox as a custom element', () => {
  for (const light of [false, true]) {
    test(`in ${light ? 'light DOM' : 'its own shadow root'}, it shows what the host alone shows after every step`, async () => {
      const seen = nothingSeen()
      const run = await runC1(mounting(FullListbox, { light }, seen), SCRIPT, { shadow: !light })
      expect(run.shown).toHaveLength(SCRIPT.length)
      expect(firstDifference(run, SCRIPT)).toBeNull()
      const listed = await declared('interact-full-listbox')
      expect(unlisted(seen.parts, listed.cssParts)).toEqual([])
      expect(unlisted(seen.partNames, listed.cssParts)).toEqual([])
      expect(unlisted(seen.dataStates, listed.cssParts)).toEqual([])
      expect(unlisted(seen.events, listed.events)).toEqual([])
      expect(seen.events.size).toBeGreaterThan(0)
      expect(light ? seen.partNames.size : seen.parts.size).toBeGreaterThan(0)
    })
  }
})

describe('the Custom Elements Manifest', () => {
  test('validates against schema 2.1.0', async () => {
    /** @type {unknown} */
    const schema = await Bun.file(SCHEMA).json()
    if (typeof schema !== 'object' || schema === null) {
      throw new TypeError('No schema')
    }
    const validate = new Ajv({ allErrors: true, strict: false }).compile(schema)
    expect([validate(await manifest()), validate.errors ?? []]).toEqual([true, []])
  })

  test('lists every attribute the element observes, and every property it has', async () => {
    const listed = await declared('interact-full-listbox')
    /** @type {unknown} */
    const observed = Reflect.get(FullListbox, 'observedAttributes')
    const attributes = Array.isArray(observed) ? observed.filter((name) => typeof name === 'string') : []
    expect(new Set(attributes)).toEqual(new Set(['id', ...listed.attributes.filter((name) => name !== 'light')]))
    const element = new FullListbox()
    expect(listed.members.filter((name) => !(name in element))).toEqual([])
    expect(listed.slots).toEqual([])
  })
})

/**
 * An element with three options, its selection the app's, connected
 * @returns {Promise<FullListboxElement>} It
 */
async function connected() {
  const element = new FullListbox()
  element.id = 'fruit'
  element.items = ['apple', 'banana', 'cherry']
  element.selected = []
  document.body.append(element)
  await settled()
  return element
}

/**
 * Presses keys on the listbox, focusing it first
 * @param {FullListboxElement} element - The element
 * @param {readonly (readonly [string, string])[]} keys - Each key, and its code
 * @returns {Promise<void>} When they are taken
 */
async function press(element, keys) {
  const listbox = element.shadowRoot?.querySelector('[role="listbox"]')
  if (listbox instanceof HTMLElement) {
    listbox.focus()
  }
  await settled()
  for (const [key, code] of keys) {
    for (const type of ['keydown', 'keyup']) {
      listbox?.dispatchEvent(new KeyboardEvent(type, { bubbles: true, code, composed: true, key }))
    }
  }
  await settled()
}

/**
 * Makes the first option active, and picks it
 * @type {readonly (readonly [string, string])[]}
 */
const PICK_FIRST = [
  ['ArrowDown', 'ArrowDown'],
  [' ', 'Space'],
]

/**
 * Picks the active option
 * @type {readonly (readonly [string, string])[]}
 */
const PICK = [[' ', 'Space']]

/**
 * @param {FullListboxElement} element - The element
 * @returns {readonly string[]} The options drawn selected
 */
function drawnSelected(element) {
  return [...(element.shadowRoot?.querySelectorAll('[aria-selected="true"]') ?? [])].map((one) => one.textContent)
}

describe('the element', () => {
  test('takes a change unless its event is canceled, which refuses it', async () => {
    const element = await connected()
    /** @type {unknown[]} */
    const told = []
    let cancel = true
    element.addEventListener('selectedchange', (event) => {
      /** @type {unknown} */
      const detail = event instanceof CustomEvent ? event.detail : undefined
      told.push(typeof detail === 'object' && detail !== null && 'value' in detail ? detail.value : undefined)
      if (cancel) {
        event.preventDefault()
      }
    })
    await press(element, PICK_FIRST)
    expect(told).toHaveLength(1)
    expect(element.selected).toEqual([])
    expect(drawnSelected(element)).toEqual([])
    cancel = false
    await press(element, PICK)
    expect(told).toHaveLength(2)
    expect(told.at(-1)).toEqual(element.selected)
    expect(drawnSelected(element)).toEqual(['apple'])
  })

  test('takes what the app sets in the handler in place of the change', async () => {
    const element = await connected()
    element.addEventListener('selectedchange', () => {
      element.selected = [{ from: 'cherry', selected: true, to: 'cherry' }]
    })
    await press(element, PICK_FIRST)
    expect(drawnSelected(element)).toEqual(['cherry'])
  })

  test('takes attribute props from its attributes, and draws in light DOM with `light`', async () => {
    const element = new FullListbox()
    element.id = 'fruit'
    element.setAttribute('light', '')
    element.setAttribute('label', 'Fruit')
    element.setAttribute('row-height', '30')
    element.items = ['apple']
    document.body.append(element)
    await settled()
    expect([element.label, element.rowHeight]).toEqual(['Fruit', 30])
    expect(element.shadowRoot).toBeNull()
    const listbox = element.querySelector('[role="listbox"]')
    expect(listbox?.getAttribute('aria-label')).toBe('Fruit')
    expect(listbox instanceof HTMLElement ? listbox.dataset['part'] : null).toBe('listbox')
  })

  test('takes the properties set before it was defined', async () => {
    const element = document.createElement('upgraded-listbox')
    element.id = 'fruit'
    Reflect.set(element, 'items', ['apple', 'banana'])
    document.body.append(element)
    customElements.define('upgraded-listbox', fullListboxElement())
    await settled()
    expect(element.shadowRoot?.querySelectorAll('[role="option"]')).toHaveLength(2)
  })

  test('draws items by its `item` property, and again when it changes', async () => {
    const element = await connected()
    element.item = (item) => `fruit ${String(item)}`
    expect(element.shadowRoot?.querySelector('[role="option"]')?.textContent).toBe('fruit apple')
  })

  test('is defined by `defineFullListbox`, once', () => {
    expect(customElements.get('interact-full-listbox')).toBeUndefined()
    defineFullListbox()
    const defined = customElements.get('interact-full-listbox')
    expect(defined).toBeDefined()
    defineFullListbox()
    expect(customElements.get('interact-full-listbox')).toBe(defined)
  })
})
