/**
 * The server renderer: a view as HTML, with no DOM, exactly as the DOM renderer draws it, so the DOM renderer adopts
 * it on hydration without changing it. In a shadow root the HTML goes inside a declarative shadow root.
 */

import {
  ITEM_HOLDER,
  LINE_END,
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
 * How a view is written: its naming, whether it goes in a shadow root, the HTML the host draws an item as (by default
 * the item's identity as text), and the HTML of the app's content for a slot in light DOM (by default none; in a
 * shadow root a slot is a `<slot>`)
 * @typedef {Readonly<{
 *   naming: Naming,
 *   shadow: boolean,
 *   item?: (item: ItemId, collection: string) => string,
 *   slot?: (slot: string) => string,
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
  const fillSlot = options.slot ?? (() => '')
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
    const { field } = part
    if (field !== null && field.kind !== 'rich') {
      // A field holds only its text: an input's is its `value` attribute (a void element), a textarea's its content (a newline first, which HTML drops, kept)
      return field.kind === 'textarea'
        ? element('textarea', attributes, escapeHtml(field.value.startsWith('\n') ? `\n${field.value}` : field.value))
        : `<input${attributes.map(([name, value]) => ` ${name}="${escapeHtml(value)}"`).join('')} value="${escapeHtml(field.value)}">`
    }
    const inner = childrenOf(part)
      .map((child) => {
        if ('part' in child) {
          return write(child.part)
        }
        if ('text' in child) {
          return escapeHtml(child.text)
        }
        if ('lineEnd' in child) {
          return `<${LINE_END.tag}>`
        }
        if ('slot' in child) {
          return options.shadow
            ? element('slot', child.slot === 'default' ? [] : [['name', child.slot]], '')
            : element(ITEM_HOLDER.tag, ITEM_HOLDER.attributes, fillSlot(child.slot))
        }
        return element(ITEM_HOLDER.tag, ITEM_HOLDER.attributes, drawItem(child.item, child.collection))
      })
      .join('')
    return element(elementFor(part).tag, attributes, inner)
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
