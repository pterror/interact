/**
 * The app's content for a view's slots, as the DOM draws it: a `<slot>` in a shadow root, which the host's children
 * fill; in light DOM a holder like an item's, which the renderer's `slot` fills once and keeps as the view changes, and
 * which hydration adopts with what it holds. The server writes the same.
 */

import { afterEach, describe, expect, test } from 'bun:test'

import { part } from '@pterror/interact-behavior/view'

import { render } from '../src/render.js'
import { renderToString } from '../src/ssr.js'

/** @import { View } from '@pterror/interact-behavior/view' */

const NAMING = { outside: {}, prefix: 'b' }

afterEach(() => {
  document.body.replaceChildren()
})

/**
 * A button holding text, then the default slot and the `icon` slot
 * @param {string} text - Its text
 * @returns {View} The view
 */
function buttonView(text) {
  return {
    focus: null,
    reveal: null,
    root: {
      ...part('button', 'button', null),
      content: [{ text }, { slot: 'default' }, { slot: 'icon' }],
      role: 'button',
    },
  }
}

describe('slots in light DOM', () => {
  test('are filled once each, and kept as the view changes', () => {
    const target = document.createElement('div')
    document.body.append(target)
    /** @type {string[]} */
    const filled = []
    const drawn = render({
      input: () => {},
      naming: NAMING,
      slot: (slot, holder) => {
        filled.push(slot)
        holder.textContent = `[${slot}]`
      },
      target,
    })
    drawn.draw(buttonView('Save'))
    const button = target.querySelector('button')
    const holders = [...(button?.children ?? [])]
    drawn.draw(buttonView('Saved'))
    expect(filled).toEqual(['default', 'icon'])
    expect(button?.textContent).toBe('Saved[default][icon]')
    expect([...(target.querySelector('button')?.children ?? [])]).toEqual(holders)
    drawn.stop()
  })

  test('hydrate with what the server wrote in them', () => {
    const target = document.createElement('div')
    document.body.append(target)
    target.innerHTML = renderToString(buttonView('Save'), {
      naming: NAMING,
      shadow: false,
      slot: (slot) => (slot === 'default' ? '<b>Now</b>' : ''),
    })
    const before = target.innerHTML
    /** @type {boolean[]} */
    const hydrated = []
    const drawn = render({
      hydrate: true,
      input: () => {},
      naming: NAMING,
      slot: (_slot, _holder, adopted) => {
        hydrated.push(adopted)
      },
      target,
    })
    drawn.draw(buttonView('Save'))
    expect(hydrated).toEqual([true, true])
    expect(target.innerHTML).toBe(before)
    expect(target.querySelector('b')?.textContent).toBe('Now')
    drawn.stop()
  })
})

describe('slots in a shadow root', () => {
  test('are `<slot>` elements, the default one unnamed, which the host’s children fill', () => {
    const host = document.createElement('div')
    host.innerHTML = '<i slot="icon">*</i>Go'
    document.body.append(host)
    const root = host.attachShadow({ mode: 'open' })
    const drawn = render({ input: () => {}, naming: NAMING, target: root })
    drawn.draw(buttonView('Save'))
    /** @type {(string | null)[]} */
    const names = []
    /** @type {(string | null)[][]} */
    const filling = []
    for (const slot of root.querySelectorAll('slot')) {
      names.push(slot.getAttribute('name'))
      filling.push(slot.assignedNodes().map((node) => node.textContent))
    }
    expect(names).toEqual([null, 'icon'])
    expect(filling).toEqual([['Go'], ['*']])
    expect(renderToString(buttonView('Save'), { naming: NAMING, shadow: true })).toContain(
      'Save<slot></slot><slot name="icon"></slot></button>',
    )
    drawn.stop()
  })
})
