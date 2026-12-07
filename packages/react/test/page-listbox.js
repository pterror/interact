/**
 * The ready listbox drawn by React in a browser page, for C8: bundled for the browser by the test, it hydrates the
 * server HTML the test put in the page (or draws on the client), noting every change hydrating made to the DOM, and
 * takes C1's steps that aren't key presses (the test presses keys with the browser's real keyboard).
 */

import { componentTarget } from '@pterror/interact-widgets/test/test-components'
import { createElement } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'

import { FullListbox } from '../src/full-listbox.js'

/** @import { ComponentProps, ComponentTarget, Shown } from '@pterror/interact-widgets/test/test-components' */
/** @import { Step } from '@pterror/interact-widgets/test/test-script' */

/** The listbox drawn in this page, once started, and the changes hydrating made */
/** @type {{ target: ComponentTarget | undefined, changes: string[] }} */
const drawn = { changes: [], target: undefined }

/**
 * @returns {Promise<void>} When the next frame is drawn
 */
async function frame() {
  // oxlint-disable-next-line promise/avoid-new -- the platform gives the next frame by callback only
  return new Promise((resolve) => {
    requestAnimationFrame(() => {
      resolve()
    })
  })
}

/**
 * Lets React render, commit and run its effects
 * @returns {Promise<void>} When it has
 */
async function settled() {
  await frame()
  await frame()
}

/**
 * @param {ComponentProps} props - The listbox's props
 * @returns {import('react').ReactElement} It
 */
function element(props) {
  return createElement(FullListbox, props)
}

/**
 * Draws the listbox: hydrating the server HTML given, or on the client
 * @param {string} [html] - The server HTML; without it, it draws on the client
 * @returns {Promise<readonly string[]>} The changes hydrating made to the DOM
 */
async function start(html) {
  drawn.target = await componentTarget(
    async (into, props) => {
      if (!(into instanceof HTMLElement)) {
        throw new TypeError('React draws into an element')
      }
      if (html === undefined) {
        const root = createRoot(into)
        root.render(element(props))
        return {
          settled,
          stop: () => {
            root.unmount()
          },
          update: (next) => {
            root.render(element(next))
          },
        }
      }
      into.innerHTML = html
      const observer = new MutationObserver(() => {})
      observer.observe(into, { attributes: true, characterData: true, childList: true, subtree: true })
      const root = hydrateRoot(into, element(props))
      await settled()
      drawn.changes.push(
        ...observer
          .takeRecords()
          .map((record) => `${record.type} ${record.target.nodeName} ${record.attributeName ?? ''}`),
      )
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
    { layout: true, shadow: false },
  )
  return drawn.changes
}

/**
 * @returns {ComponentTarget} The listbox drawn
 * @throws {Error} If none is
 */
function running() {
  if (drawn.target === undefined) {
    throw new Error('start the listbox first')
  }
  return drawn.target
}

/**
 * Takes a step that isn't a key press, and waits for React
 * @param {Step} step - The step
 * @returns {Promise<Shown>} What shows after it
 */
async function act(step) {
  running().take(step)
  await running().settled()
  return running().shown()
}

/**
 * Waits for React after a key press
 * @returns {Promise<Shown>} What shows
 */
async function shown() {
  await running().settled()
  return running().shown()
}

export { act, shown, start }
