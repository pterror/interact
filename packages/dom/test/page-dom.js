/**
 * The test widget in a browser page, for the renderer's browser tests: drawn on the client or hydrated from server
 * HTML, in light DOM (`<div id="app">`) or in a custom element's shadow root (`<fruit-host id="app">`), beside a
 * button outside it (`#outside`).
 */

import { mountFruit } from './test-mount.js'
import { FRUIT } from './test-widget.js'

/** @import { FruitParams } from './test-widget.js' */

/** A custom element whose shadow root the widget is drawn in, its custom states the renderer's to keep */
class FruitHost extends HTMLElement {
  internals = this.attachInternals()
}

if (customElements.get('fruit-host') === undefined) {
  customElements.define('fruit-host', FruitHost)
}

/** @type {ReturnType<typeof mountFruit> | undefined} */
let running = undefined

/**
 * The widget's parameters, from flags as test-ssr-print.js takes them
 * @param {readonly string[]} flags - The flags
 * @returns {FruitParams} The parameters
 */
function paramsOf(flags) {
  const valueOf = (/** @type {string} */ name) =>
    flags.find((flag) => flag.startsWith(`${name}=`))?.slice(name.length + 1)
  const focus = valueOf('focus')
  return {
    ...FRUIT,
    active: valueOf('active') ?? FRUIT.active,
    focus: focus === undefined ? null : { item: null, part: focus },
    modal: flags.includes('modal'),
    open: flags.includes('open'),
  }
}

/**
 * @returns {HTMLElement} The element the widget is in
 * @throws {Error} If there is none
 */
function app() {
  const found = document.querySelector('#app')
  if (!(found instanceof HTMLElement)) {
    throw new TypeError('no #app')
  }
  return found
}

/**
 * @returns {Element | ShadowRoot} Where the widget is drawn
 */
function target() {
  const element = app()
  return element.shadowRoot ?? element
}

/**
 * Draws the widget on the client
 * @param {boolean} shadow - Whether in a shadow root
 * @param {readonly string[]} flags - Its parameters
 * @returns {void}
 */
function mountClient(shadow, flags) {
  const element = document.createElement(shadow ? 'fruit-host' : 'div')
  element.id = 'app'
  document.body.prepend(element)
  running = mountFruit(
    element instanceof FruitHost
      ? { params: paramsOf(flags), states: element.internals.states, target: element.attachShadow({ mode: 'open' }) }
      : { params: paramsOf(flags), target: element },
  )
}

/**
 * Hydrates the server HTML in the page, watching for any change it makes
 * @param {readonly string[]} flags - The widget's parameters, as the server rendered it
 * @returns {string[]} Each change hydrating made
 */
function hydrate(flags) {
  const element = app()
  const into = target()
  const observer = new MutationObserver(() => {})
  const watching = { attributes: true, characterData: true, childList: true, subtree: true }
  observer.observe(element, watching)
  if (into !== element) {
    observer.observe(into, watching)
  }
  running = mountFruit({
    hydrate: true,
    params: paramsOf(flags),
    target: into,
    ...(element instanceof FruitHost ? { states: element.internals.states } : {}),
  })
  return observer.takeRecords().map((record) => {
    const where = record.target instanceof Element ? record.target.id : record.target.nodeName
    return `${record.type} ${where} ${record.attributeName ?? ''}`
  })
}

/**
 * The element focus is in, inside shadow roots
 * @returns {string} Its id
 */
function focusedId() {
  let focused = document.activeElement
  while (focused?.shadowRoot?.activeElement) {
    focused = focused.shadowRoot.activeElement
  }
  return focused?.id ?? ''
}

/**
 * @param {string} id - A part's element's id
 * @returns {Element} The element
 * @throws {Error} If there is none
 */
function byId(id) {
  const into = target()
  // oxlint-disable-next-line unicorn/prefer-query-selector -- the ids of items aren't CSS identifiers
  const found = 'getElementById' in into ? into.getElementById(id) : document.getElementById(id)
  if (found === null) {
    throw new Error(`no #${id}`)
  }
  return found
}

/**
 * What the page shows: the part the view focuses, the element with focus, whether the popup is shown, the widget's
 * markup, whether the button outside is inert, the document's overflow, and the host's custom states
 * @typedef {Readonly<{
 *   focus: string | null,
 *   focused: string,
 *   open: boolean,
 *   markup: string,
 *   inert: boolean,
 *   overflow: string,
 *   states: string[],
 * }>} Shown
 */

/**
 * Where the button and the popup are, and whether the browser has anchor positioning
 * @typedef {Readonly<{
 *   trigger: Readonly<{ left: number, top: number, bottom: number }>,
 *   listbox: Readonly<{ left: number, top: number, bottom: number }>,
 *   anchored: boolean,
 * }>} Boxes
 */

/**
 * @param {Element} element - An element
 * @returns {Readonly<{ left: number, top: number, bottom: number }>} Its box's edges, rounded
 */
function edges(element) {
  const box = element.getBoundingClientRect()
  return { bottom: Math.round(box.bottom), left: Math.round(box.left), top: Math.round(box.top) }
}

/**
 * @returns {Shown} What the page shows now
 */
function shown() {
  const view = running?.views.at(-1)
  const element = app()
  return {
    focus: view?.focus?.part ?? null,
    focused: focusedId(),
    inert: document.querySelector('#outside')?.hasAttribute('inert') ?? false,
    markup: target().firstElementChild?.outerHTML ?? '',
    open: byId('fruit-listbox').matches(':popover-open'),
    overflow: document.documentElement.style.overflow,
    states: element instanceof FruitHost ? [...element.internals.states] : [],
  }
}

/**
 * @returns {Boxes} Where the button and the popup are now
 */
function boxes() {
  return {
    anchored: CSS.supports('position-area', 'block-end'),
    listbox: edges(byId('fruit-listbox')),
    trigger: edges(byId('fruit-trigger')),
  }
}

export { boxes, hydrate, mountClient, shown }
