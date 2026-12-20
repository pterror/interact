/**
 * The ready select drawn by React in a browser page, bundled for the browser by the test: React draws each view a
 * frame or so after the widget made it, which is what lets focus leave and come back before the view is drawn.
 */

import { createElement } from 'react'
import { createRoot } from 'react-dom/client'

import { Select } from '../src/select.js'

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
 * Draws the select (`fruit`) at the end of the page
 * @returns {Promise<void>} When it is drawn
 */
async function start() {
  const into = document.createElement('div')
  document.body.append(into)
  createRoot(into).render(
    createElement(Select, { defaultItems: ['apple', 'banana'], defaultValue: 'apple', id: 'fruit', label: 'Fruit' }),
  )
  await settled()
}

/**
 * Moves focus to the page's `#outside` and back to the select's trigger in one task, before React draws again
 * @returns {Promise<void>} When React has drawn after it
 */
async function awayAndBack() {
  for (const selector of ['#outside', '#fruit-trigger']) {
    const element = document.querySelector(selector)
    if (!(element instanceof HTMLElement)) {
      throw new TypeError(`nothing in the page matches ${selector}`)
    }
    element.focus()
  }
  await settled()
}

/**
 * @returns {Promise<boolean>} Whether the select is open, as its trigger says once React has drawn
 */
async function expanded() {
  await settled()
  return document.querySelector('#fruit-trigger')?.getAttribute('aria-expanded') === 'true'
}

export { awayAndBack, expanded, start }
