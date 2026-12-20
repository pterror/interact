/**
 * React's button and combobox, each focused before its platform listens, bundled for the browser by the test: drawn
 * from server HTML that has focus before React hydrates it, as a person tabbing in while the page loads gives it (and
 * as a modal dialog focusing into itself as it opens does, in a framework that starts a parent's effects first). And
 * React's text field, whose views React draws a frame or so after they are made.
 */

import { createElement } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { renderToString } from 'react-dom/server'

import { Button } from '../src/button.js'
import { Combobox } from '../src/combobox.js'
import { TextField } from '../src/text-field.js'

/** The button's presses */
let presses = 0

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
 * Draws the widget named at the end of the page, focused before it listens
 * @param {'button' | 'combobox'} which - The widget
 * @returns {Promise<void>} When it is drawn
 */
async function start(which) {
  const into = document.createElement('div')
  document.body.append(into)
  // Events are told to `on<Event>` props, which the component's types leave out
  const saving = { children: 'Save', id: 'early', onPress: () => (presses += 1) }
  const widget =
    which === 'button'
      ? createElement(Button, saving)
      : createElement(Combobox, { defaultItems: ['apple', 'banana'], id: 'early', label: 'Fruit' })
  into.innerHTML = renderToString(widget)
  const control = into.querySelector('button, input')
  if (!(control instanceof HTMLElement)) {
    throw new TypeError('the server drew no control')
  }
  control.focus()
  hydrateRoot(into, widget)
  await settled()
}

/**
 * Draws the button in a document of its own, as a framework's template makes elements, and moves it to the end of the
 * page once React has drawn it and started its widget
 * @returns {Promise<void>} When it is in the page
 */
async function startDetached() {
  const into = document.implementation.createHTMLDocument('').createElement('div')
  // Events are told to `on<Event>` props, which the component's types leave out
  const saving = { children: 'Save', id: 'detached', onPress: () => (presses += 1) }
  createRoot(into).render(createElement(Button, saving))
  await settled()
  document.body.append(into)
  await settled()
}

/**
 * Draws a text field holding `Ada` at the end of the page
 * @returns {Promise<void>} When it is drawn
 */
async function startField() {
  const into = document.createElement('div')
  document.body.append(into)
  createRoot(into).render(createElement(TextField, { defaultValue: 'Ada', id: 'name', label: 'Name' }))
  await settled()
}

/**
 * @returns {Promise<Readonly<{ focused: string, presses: number, expanded: string }>>} What has focus, the
 *   button's presses, and whether the combobox is open (`none`: no such element, or attribute), once React has drawn
 */
async function shown() {
  await settled()
  return {
    expanded: document.querySelector('[role="combobox"]')?.getAttribute('aria-expanded') ?? 'none',
    focused: document.activeElement?.localName ?? 'none',
    presses,
  }
}

export { settled, shown, start, startDetached, startField }
