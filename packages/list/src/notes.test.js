import { afterAll, beforeAll, describe, expect, test } from 'bun:test'

import { notes } from './notes.js'

/** @type {PropertyDescriptor | undefined} */
let showing = undefined
/** @type {PropertyDescriptor | undefined} */
let hiding = undefined

beforeAll(() => {
  showing = Object.getOwnPropertyDescriptor(HTMLElement.prototype, 'showPopover')
  hiding = Object.getOwnPropertyDescriptor(HTMLElement.prototype, 'hidePopover')
  Object.defineProperties(HTMLElement.prototype, {
    hidePopover: { configurable: true, value: () => undefined },
    showPopover: { configurable: true, value: () => undefined },
  })
})

afterAll(() => {
  /** @type {readonly (readonly [string, PropertyDescriptor | undefined])[]} */
  const saved = [
    ['showPopover', showing],
    ['hidePopover', hiding],
  ]
  for (const [name, descriptor] of saved) {
    if (descriptor === undefined) {
      Reflect.deleteProperty(HTMLElement.prototype, name)
    } else {
      Object.defineProperty(HTMLElement.prototype, name, descriptor)
    }
  }
})

describe('notes', () => {
  test('shows a status note against where the action was, for a while', async () => {
    const container = document.createElement('div')
    document.body.append(container)
    const shown = notes({ container, duration: 5 })
    const anchor = { getBoundingClientRect: () => ({ bottom: 40, left: 30, right: 30, top: 40 }) }
    shown.show(anchor, 'Moved')
    const kept = shown.show(anchor, 'Saved', { duration: 0 })
    const texts = () => [...container.querySelectorAll('[role=status][data-note]')].map((note) => note.textContent)
    expect(texts()).toEqual(['Moved', 'Saved'])
    await Bun.sleep(20)
    expect(texts()).toEqual(['Saved'])
    kept()
    shown.stop()
    container.remove()
    expect(texts()).toEqual([])
  })
})
