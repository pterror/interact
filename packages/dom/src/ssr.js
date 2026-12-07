/**
 * The server renderer: a view as HTML, with no DOM, exactly as the DOM renderer draws it, so the DOM renderer adopts
 * it on hydration without changing it. In a shadow root the HTML goes inside a declarative shadow root.
 */

import {
  ITEM_HOLDER,
  LIVE_REGION,
  anchorsOf,
  attributesOf,
  childrenOf,
  elementFor,
  keyOf,
  refOf,
  sameRef,
} from './attributes.js'

/** @import { ItemId, Part, View } from '@pterror/interact-behavior/view' */
/** @import { Naming } from './attributes.js' */

/**
 * How a view is written: its naming, whether it goes in a shadow root, and the HTML the host draws an item as (by
 * default the item's identity as text)
 * @typedef {Readonly<{
 *   naming: Naming,
 *   shadow: boolean,
 *   item?: (item: ItemId, collection: string) => string,
 * }>} ServerOptions
 */

/** @type {Readonly<{ [char: string]: string }>} */
const ENTITIES = { '"': '&quot;', '&': '&amp;', "'": '&#39;', '<': '&lt;', '>': '&gt;' }

/**
 * Text escaped for HTML, in text or in a quoted attribute value
 * @param {string} text - The text
 * @returns {string} It, escaped
 */
function escapeHtml(text) {
  return text.replaceAll(/["&'<>]/gu, (char) => ENTITIES[char] ?? char)
}

/**
 * @param {string} tag - An element's tag
 * @param {readonly (readonly [string, string])[]} attributes - Its attributes
 * @param {string} inner - What it holds, as HTML
 * @returns {string} The element, as HTML
 */
function element(tag, attributes, inner) {
  const written = attributes.map(([name, value]) => ` ${name}="${escapeHtml(value)}"`).join('')
  return `<${tag}${written}>${inner}</${tag}>`
}

/**
 * Writes a view as HTML: the root part, then the live region
 * @param {View} view - The view
 * @param {ServerOptions} options - How
 * @returns {string} The HTML
 */
function renderToString(view, options) {
  const anchors = anchorsOf(view)
  const drawItem = options.item ?? ((item) => escapeHtml(String(item)))
  /**
   * @param {Part} part - A part
   * @returns {string} It and everything in it, as HTML
   */
  const write = (part) => {
    const ref = refOf(part)
    const attributes = attributesOf(part, {
      anchor: anchors.has(keyOf(ref)),
      focused: sameRef(view.focus, ref),
      naming: options.naming,
      shadow: options.shadow,
    })
    const inner = childrenOf(part)
      .map((child) => {
        if ('part' in child) {
          return write(child.part)
        }
        if ('text' in child) {
          return escapeHtml(child.text)
        }
        return element(ITEM_HOLDER.tag, ITEM_HOLDER.attributes, drawItem(child.item, child.collection))
      })
      .join('')
    return element(elementFor(part.role).tag, attributes, inner)
  }
  return `${write(view.root)}${element(LIVE_REGION.tag, LIVE_REGION.attributes, '')}`
}

/**
 * HTML as a declarative shadow root, to put inside its host's tag
 * @param {string} html - What the shadow root holds
 * @returns {string} The template that makes it
 */
function declarativeShadowRoot(html) {
  return `<template shadowrootmode="open">${html}</template>`
}

export { declarativeShadowRoot, escapeHtml, renderToString }
