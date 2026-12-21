/**
 * Views first drawn while their target is out of the page, in a template's document, as a framework drawing from a
 * template does, for the renderer's browser tests: what they come to once the target is put in the page.
 */

import { part } from '@pterror/interact-behavior/view'

import { render } from '../src/render.js'

/** @import { View } from '@pterror/interact-behavior/view' */

/**
 * A holder, holding a row placed 30px down it, and a modal popup shown
 * @type {View}
 */
const VIEW = {
  focus: null,
  reveal: null,
  root: {
    ...part('body', 'body', null),
    content: [
      {
        part: {
          ...part('row', 'row', null),
          content: [{ text: 'row' }],
          geometry: { rect: { height: 10, width: 50, x: 0, y: 30 }, span: null, translate: null },
        },
      },
      {
        part: {
          ...part('dialog', 'dialog', null),
          content: [{ text: 'dialog' }],
          popup: { anchor: null, fallbacks: [], modal: true, side: 'block-end' },
          role: 'dialog',
        },
      },
    ],
  },
}

/**
 * What the view came to: whether drawing it threw, the holder's computed `position`, and whether the popup is shown
 * @typedef {Readonly<{ threw: string | null, position: string, shown: boolean }>} Detached
 */

/** @type {Element | null} */
let drawnIn = null

/**
 * Draws the view in an element of a template's document, out of the page (a document Chrome gives no head)
 * @returns {string | null} Why drawing threw, if it did
 */
function drawDetached() {
  const template = document.createElement('template')
  const target = template.content.ownerDocument.createElement('div')
  template.content.append(target)
  drawnIn = target
  try {
    render({ input: () => {}, naming: { outside: {}, prefix: 'd' }, target }).draw(VIEW)
    return null
  } catch (error) {
    return String(error)
  }
}

/**
 * Puts the element drawn in into the page
 * @returns {void}
 * @throws {Error} If nothing was drawn
 */
function putInPage() {
  if (drawnIn === null) {
    throw new Error('not drawn')
  }
  document.body.append(document.adoptNode(drawnIn))
}

/**
 * @returns {Detached} What the view came to
 * @throws {Error} If nothing was drawn
 */
function seen() {
  const holder = document.querySelector('#d-body')
  const dialog = document.querySelector('#d-dialog')
  if (holder === null || dialog === null) {
    throw new Error('not drawn')
  }
  return { position: getComputedStyle(holder).position, shown: dialog.matches(':popover-open'), threw: null }
}

export { drawDetached, putInPage, seen }
