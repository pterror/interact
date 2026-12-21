/**
 * What makes a part holding placed parts the box they are placed against (`position: relative`), at the lowest
 * precedence an author's style can have, so any rule of the app's positioning that part (absolute, sticky) wins and a
 * part the app leaves static still holds its places. An inline `position` would beat every rule of the app's. The rule
 * has no specificity (`:where`) and is in an anonymous cascade layer, which every unlayered rule beats and no app can
 * name. In a document it is the first `<style>` in the head, so every layer the app declares comes after it and beats
 * it too; in a shadow root it is adopted there, where every `::part()` rule from outside beats it, as the outer
 * context's normal rules beat the inner's (CSS Cascade 4, "Context"). It is the only stylesheet the packages ship.
 *
 * A part is marked by a custom property in its inline style, which sets nothing: `data-*` attributes are the parts'
 * states in light DOM (hooks.js), so a mark among them would read as a state.
 */

import { isShadowRoot } from './modality.js'

/** The custom property that marks a part holding placed parts */
const HOLDS_PLACES = '--interact-holds-places'

/** The rule, as a stylesheet's text */
const PLACING_CSS = `@layer { :where([style*="${HOLDS_PLACES}"]) { position: relative; } }`

/**
 * The rule's constructed sheet and its `<style>` element, kept on the document, so every renderer in it (and every
 * copy of this package) shares them; a constructed sheet is adopted only in its own document
 */
const SHEET = Symbol.for('@pterror/interact-dom/placing-sheet')
const STYLE = Symbol.for('@pterror/interact-dom/placing-style')

/**
 * The rule as a `<style>` element's HTML, for a server to write first in its page's head, so what it draws in light
 * DOM holds its places before a renderer runs; a renderer finds it there by its text
 * @returns {string} The HTML
 */
function placingStyle() {
  return `<style>${PLACING_CSS}</style>`
}

/**
 * @param {Document} owner - A document
 * @returns {CSSStyleSheet} The rule's sheet for its shadow roots
 */
function sheetFor(owner) {
  /** @type {unknown} */
  const kept = Reflect.get(owner, SHEET)
  const { CSSStyleSheet: Sheet } = owner.defaultView ?? globalThis
  if (kept instanceof Sheet) {
    return kept
  }
  const sheet = new Sheet()
  sheet.replaceSync(PLACING_CSS)
  Reflect.set(owner, SHEET, sheet)
  return sheet
}

/**
 * Keeps the rule's `<style>` in a document's head: kept, written by a server, or put first
 * @param {Document} owner - A document
 * @returns {void}
 */
function styleIn(owner) {
  /** @type {unknown} */
  const kept = Reflect.get(owner, STYLE)
  if (kept instanceof (owner.defaultView ?? globalThis).Node && kept.isConnected) {
    return
  }
  const style =
    [...owner.head.children].find((one) => one.localName === 'style' && one.textContent === PLACING_CSS) ??
    owner.createElement('style')
  if (!style.isConnected) {
    style.textContent = PLACING_CSS
    owner.head.prepend(style)
  }
  Reflect.set(owner, STYLE, style)
}

/**
 * Puts the rule where what a target draws is styled from: the shadow root it is in, or else its document (also while
 * it is in neither, its document being where it is most likely put; the platform asks again as it draws each view)
 * @param {Element | ShadowRoot} target - Where a renderer draws
 * @returns {void}
 */
function holdPlaces(target) {
  const root = target.getRootNode()
  const owner = target.ownerDocument
  if (!isShadowRoot(root)) {
    styleIn(owner)
    return
  }
  const sheet = sheetFor(owner)
  if (!root.adoptedStyleSheets.includes(sheet)) {
    root.adoptedStyleSheets = [sheet, ...root.adoptedStyleSheets]
  }
}

export { HOLDS_PLACES, holdPlaces, placingStyle }
