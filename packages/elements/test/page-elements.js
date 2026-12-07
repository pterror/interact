/**
 * The ready listbox element in a browser page, for C8 and the manifest's custom states: C1's script run on the element
 * drawn on the client, or on the element the page loaded as server HTML (`<interact-full-listbox id="fruit">`), hydrated
 * when it is defined. Hydrating waits, once the element is defined and has drawn, until the test has read the page's
 * accessibility tree (`resume`), saying so by `data-hydrated` on the document's element.
 */

import { runC1 } from '../../widgets/test/test-components.js'
import { SCRIPT } from '../../widgets/test/test-script.js'
import { fullListboxElement } from '../src/full-listbox.js'
import { give, mounted, mounting, nothingSeen, started } from './test-mount.js'

/** @import { Seen } from './test-mount.js' */
/** @import { Shown } from '@pterror/interact-widgets/test/test-components' */

/**
 * C1's harness makes its pointer events in the page, as pointer 1, which is no active pointer in Firefox (its mouse is
 * pointer 0), so Firefox refuses to capture it. Capture does nothing for events dispatched at their targets, so a
 * capture refused that way is let go here; any other failure still throws
 */
// oxlint-disable-next-line typescript/unbound-method -- it is called on the element it is given
const capture = Element.prototype.setPointerCapture
Element.prototype.setPointerCapture = function setPointerCapture(/** @type {number} */ pointer) {
  try {
    capture.call(this, pointer)
  } catch (error) {
    if (!(error instanceof DOMException && error.name === 'NotFoundError')) {
      throw error
    }
  }
}

/**
 * What a run gives the test: what the element showed and what the host alone showed after every step, the changes
 * hydrating made, and what the element made, as lists
 * @typedef {Readonly<{
 *   shown: readonly Shown[],
 *   expected: readonly Shown[],
 *   changes: readonly string[],
 *   seen: Readonly<{ [kind: string]: readonly string[] }>,
 * }>} Run
 */

/** Lets hydration go on, once the test has read the page */
const waiting = { resume: () => {} }

/**
 * The app's styling of the listbox, by its parts in either DOM: as tall as `rows` options and as wide as `width`, so what
 * the element measures is what its props say, and not scrolling itself (the page scrolls to what it reveals), so that
 * its window moves only as the host alone moves it
 */
const STYLE = `
interact-full-listbox::part(listbox),
interact-full-listbox > [data-part='listbox'] {
  display: block;
  position: relative;
  box-sizing: content-box;
  block-size: 120px;
  inline-size: 200px;
}
`

/**
 * Styles the listbox where C1's harness mounts it (a shadow root, which the page's styles don't reach, or an element)
 * @param {HTMLElement | ShadowRoot} into - Where it is mounted
 * @returns {void}
 */
function styled(into) {
  const style = document.createElement('style')
  style.textContent = STYLE
  into.append(style)
}

/**
 * @param {Seen} seen - What an element made
 * @returns {Readonly<{ [kind: string]: readonly string[] }>} It, as lists
 */
function listed(seen) {
  /** @type {{ [kind: string]: readonly string[] }} */
  const lists = {}
  for (const [kind, names] of Object.entries(seen)) {
    lists[kind] = [...names].toSorted((one, other) => one.localeCompare(other))
  }
  return lists
}

/**
 * Runs C1's script on the element drawn on the client
 * @param {boolean} light - Whether it draws in light DOM
 * @returns {Promise<Run>} The run
 */
async function client(light) {
  const FullListbox = fullListboxElement()
  customElements.define('interact-full-listbox', FullListbox)
  const seen = nothingSeen()
  const mount = mounting(FullListbox, { light }, seen)
  const run = await runC1(
    async (into, props) => {
      styled(into)
      return mount(into, props)
    },
    SCRIPT,
    { shadow: !light },
  )
  return { changes: [], expected: run.expected, seen: listed(seen), shown: run.shown }
}

/**
 * Runs C1's script on the element the page loaded as server HTML: it is given the app's props, defined (which hydrates
 * it), and then driven
 * @param {boolean} light - Whether it draws in light DOM
 * @returns {Promise<Run>} The run, with each change hydrating made
 */
async function hydrated(light) {
  const element = document.querySelector('interact-full-listbox')
  if (!(element instanceof HTMLElement)) {
    throw new TypeError('no server HTML')
  }
  const seen = nothingSeen()
  /** @type {string[]} */
  const changes = []
  const run = await runC1(
    async (into, props) => {
      styled(into)
      into.append(element)
      give(element, props)
      const observer = new MutationObserver(() => {})
      const watching = { attributes: true, characterData: true, childList: true, subtree: true }
      observer.observe(element, watching)
      if (element.shadowRoot !== null) {
        observer.observe(element.shadowRoot, watching)
      }
      const FullListbox = fullListboxElement()
      customElements.define('interact-full-listbox', FullListbox)
      await started()
      for (const record of observer.takeRecords()) {
        const where = record.target instanceof Element ? record.target.id : record.target.nodeName
        changes.push(`${record.type} ${where} ${record.attributeName ?? ''}`)
      }
      observer.disconnect()
      if (!(element instanceof FullListbox)) {
        throw new TypeError('the element was not upgraded')
      }
      const { promise, resolve } = Promise.withResolvers()
      waiting.resume = () => {
        resolve(undefined)
      }
      document.documentElement.dataset['hydrated'] = ''
      await promise
      return mounted(element, props, seen)
    },
    SCRIPT,
    { shadow: !light },
  )
  return { changes, expected: run.expected, seen: listed(seen), shown: run.shown }
}

/**
 * Lets hydration go on
 * @returns {void}
 */
function resume() {
  waiting.resume()
}

export { client, hydrated, resume }
