/**
 * C1 items 3 and 4 for React: the generated listbox (generic mode) and its headless hook with the app's own markup
 * show what behavior's host alone shows after every step of C1's script, at every React version the fixtures hold.
 * C8: what React renders on a server is hydrated with no change to the DOM, and the script then runs as on the client.
 */

import { afterEach, describe, expect, test } from 'bun:test'

import { firstDifference, runC1 } from '@pterror/interact-widgets/test/test-components'
import { SCRIPT } from '@pterror/interact-widgets/test/test-script'
import { createElement, Fragment } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { renderToString } from 'react-dom/server'

import { FullListbox, useFullListbox } from './full-listbox.js'

/** @import { ComponentProps, Mounted } from '@pterror/interact-widgets/test/test-components' */
/** @import { Part } from '@pterror/interact-behavior/view' */
/** @import { ReactElement } from 'react' */

afterEach(() => {
  document.body.replaceChildren()
})

/**
 * Lets React render, commit and run its effects
 * @returns {Promise<void>} When it has
 */
async function settled() {
  await Bun.sleep(0)
  await Bun.sleep(0)
  await Bun.sleep(0)
}

/**
 * The listbox drawn with the app's own markup, from the headless hook: a list of list items
 * @param {ComponentProps} props - Its props
 * @returns {ReactElement} It
 */
function AppListbox(props) {
  const listbox = useFullListbox(props)
  /**
   * @param {Part} part - A part
   * @returns {ReactElement} It, as the app draws it
   */
  const draw = (part) =>
    createElement(
      part.role === 'listbox' ? 'ul' : 'li',
      { ...listbox.propsOf(part), key: `${part.id} ${String(part.item)}` },
      ...part.content.map((content) => {
        if ('part' in content) {
          return draw(content.part)
        }
        return 'text' in content ? content.text : 'item' in content ? String(content.item) : ''
      }),
    )
  return createElement(Fragment, null, draw(listbox.view.root), createElement('div', listbox.liveRegion))
}

/**
 * @param {ComponentProps} props - The listbox's props
 * @returns {ReactElement} The generic listbox
 */
function element(props) {
  return createElement(FullListbox, props)
}

/**
 * Mounts a component with React
 * @param {(props: ComponentProps) => ReactElement} component - The component
 * @returns {(into: HTMLElement | ShadowRoot, props: ComponentProps) => Mounted} Mounting it
 */
function mounting(component) {
  return (into, props) => {
    const root = createRoot(into)
    root.render(component(props))
    return {
      settled,
      stop: () => {
        root.unmount()
      },
      update: (next) => {
        root.render(component(next))
      },
    }
  }
}

describe('C1: the listbox in React', () => {
  test('generic mode shows what the host alone shows after every step', async () => {
    const run = await runC1(
      mounting((props) => createElement(FullListbox, props)),
      SCRIPT,
      { shadow: false },
    )
    expect(run.shown).toHaveLength(SCRIPT.length)
    expect(firstDifference(run, SCRIPT)).toBeNull()
  })

  test('headless mode, with the app’s own markup, shows the same', async () => {
    const run = await runC1(
      mounting((props) => createElement(AppListbox, props)),
      SCRIPT,
      { shadow: false },
    )
    expect(run.shown).toHaveLength(SCRIPT.length)
    expect(firstDifference(run, SCRIPT)).toBeNull()
  })
})

describe('C8: the listbox rendered by React on a server', () => {
  test('hydrates with no change to the DOM, and the script then shows what the host alone shows', async () => {
    /** @type {string[]} */
    const changes = []
    const run = await runC1(
      async (into, props) => {
        if (!(into instanceof HTMLElement)) {
          throw new TypeError('React hydrates into an element')
        }
        into.innerHTML = renderToString(element(props))
        const observer = new MutationObserver((/** @type {readonly MutationRecord[]} */ records) => {
          changes.push(
            ...records.map((record) => `${record.type} ${record.target.nodeName} ${record.attributeName ?? ''}`),
          )
        })
        observer.observe(into, { attributes: true, characterData: true, childList: true, subtree: true })
        const root = hydrateRoot(into, element(props))
        await settled()
        changes.push(...observer.takeRecords().map((record) => `${record.type} ${record.target.nodeName}`))
        observer.disconnect()
        return {
          settled,
          stop: () => {
            root.unmount()
          },
          update: (next) => {
            root.render(element(next))
          },
        }
      },
      SCRIPT,
      { shadow: false },
    )
    expect(changes).toEqual([])
    expect(run.shown).toHaveLength(SCRIPT.length)
    expect(firstDifference(run, SCRIPT)).toBeNull()
  })
})
