/**
 * What a part is in HTML, as pure data with no DOM: the element it is drawn as and its attributes, in a fixed order.
 * The server renderer writes these and the DOM renderer sets them, so server HTML is exactly what the client draws.
 */

import { hooksOf } from './hooks.js'

/** @import { AriaValue, Field, ItemId, Part, Popup, Ref, Side, View } from '@pterror/interact-behavior/view' */

/**
 * How parts are named in a document: `prefix` starts every id, and must be unique among the widgets in the document or
 * shadow root; `outside` gives the ids of the elements outside the widget the view refers to, by the names the widget
 * gives them
 * @typedef {Readonly<{ prefix: string, outside: Readonly<{ [name: string]: string }> }>} Naming
 */

/**
 * What a part's attributes depend on beyond the part: the naming, whether it is drawn in a shadow root (which decides
 * the hooks), whether it has focus in the view, and whether a popup is placed against it
 * @typedef {Readonly<{ naming: Naming, shadow: boolean, focused: boolean, anchor: boolean }>} AttributeContext
 */

/**
 * An element the renderer adds beside the parts: its tag and attributes
 * @typedef {Readonly<{ tag: string, attributes: readonly (readonly [string, string])[] }>} Markup
 */

/**
 * An item's identity as id text: its type and value, encoded so it has no whitespace and no `.`
 * @param {ItemId} item - The item
 * @returns {string} The text
 */
function itemText(item) {
  return typeof item === 'number' ? `n${String(item)}` : `s${encodeURIComponent(item).replaceAll('.', '%2E')}`
}

/**
 * The id a part has in the document. Part ids are kebab-case, so the `.` before an item's text keeps every (part,
 * item) distinct
 * @param {Ref} ref - The part, and its item
 * @param {Naming} naming - The naming
 * @returns {string} The id
 */
function idOf(ref, naming) {
  const base = `${naming.prefix}-${ref.part}`
  return ref.item === null ? base : `${base}.${itemText(ref.item)}`
}

/**
 * A part's identity within a view, as a map key
 * @param {Ref} ref - The part, and its item
 * @returns {string} The key
 */
function keyOf(ref) {
  return ref.item === null ? ref.part : `${ref.part}.${itemText(ref.item)}`
}

/**
 * @param {Part} part - A part
 * @returns {Ref} A reference to it
 */
function refOf(part) {
  return { item: part.item, part: part.id }
}

/**
 * @param {Ref | null} one - A part
 * @param {Ref | null} other - Another
 * @returns {boolean} Whether they are the same part
 */
function sameRef(one, other) {
  return one === other || (one !== null && other !== null && one.part === other.part && one.item === other.item)
}

/**
 * The element a part is drawn as: a field is an `input` (a `textarea` where it is multiline), so editing it is the
 * platform's; a button a `button` (so activating it is HTML's); anything else a `div`
 * @param {Readonly<{ role: string | null, field: Field | null }>} part - The part
 * @returns {Readonly<{ tag: 'input' | 'textarea' | 'button' | 'div', implicitRole: string | null }>} The tag, and the
 *   role it has without a `role` attribute
 */
function elementFor(part) {
  if (part.field !== null) {
    return { implicitRole: 'textbox', tag: part.field.multiline ? 'textarea' : 'input' }
  }
  return part.role === 'button' ? { implicitRole: 'button', tag: 'button' } : { implicitRole: null, tag: 'div' }
}

/**
 * A field's attributes: HTML's own, which the element starts from. Its text and selection aren't among them: the
 * platform keeps those (platform.js), and a server prints the text (ssr.js)
 * @param {Field} field - The field
 * @param {'input' | 'textarea' | 'button' | 'div'} tag - Its element
 * @returns {readonly (readonly [string, string])[]} Each attribute and its value
 */
function fieldAttributes(field, tag) {
  /** @type {(readonly [string, string])[]} */
  const attributes = tag === 'input' ? [['type', field.type]] : []
  if (field.placeholder !== null) {
    attributes.push(['placeholder', field.placeholder])
  }
  if (field.readOnly) {
    attributes.push(['readonly', ''])
  }
  if (field.disabled) {
    attributes.push(['disabled', ''])
  }
  if (field.inputMode !== null) {
    attributes.push(['inputmode', field.inputMode])
  }
  if (field.autocomplete !== null) {
    attributes.push(['autocomplete', field.autocomplete])
  }
  if (field.spellcheck !== null) {
    attributes.push(['spellcheck', String(field.spellcheck)])
  }
  return attributes
}

/**
 * Whether an ARIA value is a reference to one part
 * @param {AriaValue} value - The value
 * @returns {value is Ref} Whether it is
 */
function isRef(value) {
  return typeof value === 'object' && value !== null && 'part' in value && typeof value.part === 'string'
}

/**
 * An ARIA value as attribute text
 * @param {AriaValue} value - The value
 * @param {Naming} naming - The naming
 * @returns {string | null} The text; `null` leaves the attribute out (as does an outside element with no id)
 */
function ariaText(value, naming) {
  if (value === null) {
    return null
  }
  if (typeof value === 'string') {
    return value
  }
  if (typeof value === 'number' || typeof value === 'boolean') {
    return String(value)
  }
  if (isRef(value)) {
    return idOf(value, naming)
  }
  if ('outside' in value) {
    return naming.outside[value.outside] ?? null
  }
  return value.map((one) => idOf(one, naming)).join(' ')
}

/**
 * An id as a CSS dashed ident, for anchor names: every character an identifier can't hold as it is, escaped
 * @param {string} id - The id
 * @returns {string} The name
 */
function anchorName(id) {
  return `--${id.replaceAll(/[^\w-]/gu, (char) => `\\${(char.codePointAt(0) ?? 0).toString(16)} `)}`
}

/** Where a popup goes on each side of its anchor: beside it, starting where it starts */
const AREAS = {
  'block-end': 'block-end span-inline-end',
  'block-start': 'block-start span-inline-end',
  'inline-end': 'inline-end span-block-end',
  'inline-start': 'inline-start span-block-end',
}

/**
 * @param {Side} side - A side
 * @returns {string} Its `position-area`
 */
function areaOf(side) {
  return AREAS[side]
}

/**
 * A popup's placement as declarations: against its anchor by CSS anchor positioning, the first side that fits. Without
 * an anchor it is left where the top layer puts a popover, in the middle
 * @param {Popup} popup - The popup
 * @param {Naming} naming - The naming
 * @returns {readonly string[]} The declarations
 */
function placement(popup, naming) {
  if (popup.anchor === null) {
    return []
  }
  const declarations = [
    `position-anchor: ${anchorName(idOf(popup.anchor, naming))}`,
    `position-area: ${areaOf(popup.side)}`,
    'inset: auto',
    'margin: 0',
  ]
  if (popup.fallbacks.length > 0) {
    declarations.push(`position-try-fallbacks: ${popup.fallbacks.map(areaOf).join(', ')}`)
  }
  return declarations
}

/**
 * @param {number} fraction - A fraction of a length
 * @returns {string} It as a CSS percentage
 */
function percent(fraction) {
  return `${String(fraction * 100)}%`
}

/**
 * A part's inline style: its anchor name when a popup is placed against it, the layout's place for it and its shift,
 * and its placement when it is a popup. Lengths are CSS pixels, the DOM's units; the place is measured from the start
 * edges of what holds the part, and the shift is physical (as pointer input is). A place with no width reaches the end
 * edge of what holds it, and one with no height is as tall as its content. A span is a percentage of what holds the
 * part, along its axis
 * @param {Part} part - The part
 * @param {AttributeContext} context - The naming, and whether it is an anchor
 * @returns {string | null} The style, or `null` for none
 */
function styleOf(part, context) {
  /** @type {string[]} */
  const declarations = []
  if (context.anchor) {
    declarations.push(`anchor-name: ${anchorName(idOf(refOf(part), context.naming))}`)
  }
  const rect = part.geometry?.rect ?? null
  if (rect !== null) {
    declarations.push(
      'position: absolute',
      `inset-inline-start: ${String(rect.x)}px`,
      `inset-block-start: ${String(rect.y)}px`,
      rect.width === null ? 'inset-inline-end: 0' : `inline-size: ${String(rect.width)}px`,
    )
    if (rect.height !== null) {
      declarations.push(`block-size: ${String(rect.height)}px`)
    }
  }
  const translate = part.geometry?.translate ?? null
  if (translate !== null) {
    declarations.push(`translate: ${String(translate.x)}px ${String(translate.y)}px`)
  }
  const span = part.geometry?.span ?? null
  if (span !== null) {
    declarations.push('position: absolute', `inset-${span.axis}-start: ${percent(span.start)}`)
    if (span.end !== null) {
      declarations.push(`inset-${span.axis}-end: ${percent(1 - span.end)}`)
    }
  }
  if (part.popup !== null) {
    declarations.push(...placement(part.popup, context.naming))
  }
  return declarations.length === 0 ? null : declarations.join('; ')
}

/**
 * A part's attributes, in a fixed order, only those it has: its id; its role (left out where the element has it
 * anyway), a button's type, and a field's own; tabindex, hidden, `popover` for a popup, `autofocus` for the part that has focus in the
 * view; its ARIA, references resolved to ids; its styling hooks; and its geometry and placement as inline style
 * @param {Part} part - The part
 * @param {AttributeContext} context - What else they depend on
 * @returns {readonly (readonly [string, string])[]} Each attribute and its value
 */
function attributesOf(part, context) {
  const { implicitRole, tag } = elementFor(part)
  /** @type {(readonly [string, string])[]} */
  const attributes = [['id', idOf(refOf(part), context.naming)]]
  if (part.role !== null && part.role !== implicitRole) {
    attributes.push(['role', part.role])
  }
  if (tag === 'button') {
    attributes.push(['type', 'button'])
  }
  if (part.field !== null) {
    attributes.push(...fieldAttributes(part.field, tag))
  }
  if (part.tabindex !== null) {
    attributes.push(['tabindex', String(part.tabindex)])
  }
  if (part.hidden) {
    attributes.push(['hidden', ''])
  }
  if (part.popup !== null) {
    attributes.push(['popover', 'manual'])
  }
  if (context.focused) {
    attributes.push(['autofocus', ''])
  }
  for (const [name, value] of Object.entries(part.aria)) {
    const text = ariaText(value, context.naming)
    if (text !== null) {
      attributes.push([`aria-${name}`, text])
    }
  }
  attributes.push(...hooksOf(part.name, part.states, context.shadow))
  const style = styleOf(part, context)
  if (style !== null) {
    attributes.push(['style', style])
  }
  return attributes
}

/**
 * What a part's element holds, in order: an element per child part, one text node per run of adjacent texts (none for
 * an empty run, which HTML can't keep apart or hold), an element per item the host draws, which holds the host's
 * drawing and takes no box of its own, and per slot the app fills: in a shadow root a `<slot>`, in light DOM an element
 * like an item's that holds the app's content
 * @typedef {Readonly<{ part: Part }>
 *   | Readonly<{ text: string }>
 *   | Readonly<{ item: ItemId, collection: string }>
 *   | Readonly<{ slot: string }>} Child
 */

/**
 * @param {Part} part - A part
 * @returns {readonly Child[]} What its element holds
 */
function childrenOf(part) {
  /** @type {Child[]} */
  const children = []
  let text = ''
  for (const content of part.content) {
    if ('text' in content) {
      text += content.text
      continue
    }
    if (text !== '') {
      children.push({ text })
      text = ''
    }
    children.push(content)
  }
  if (text !== '') {
    children.push({ text })
  }
  return children
}

/**
 * The element that holds the host's drawing of an item, and its attributes
 * @type {Markup}
 */
const ITEM_HOLDER = { attributes: [['style', 'display: contents']], tag: 'span' }

/**
 * The live region announcements are said in, drawn after the root part, and its attributes: polite, and out of sight
 * but read
 * @type {Markup}
 */
const LIVE_REGION = {
  attributes: [
    ['role', 'status'],
    [
      'style',
      'position: absolute; inline-size: 1px; block-size: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap',
    ],
  ],
  tag: 'div',
}

/**
 * The parts popups are placed against, by key
 * @param {View} view - The view
 * @returns {ReadonlySet<string>} Their keys
 */
function anchorsOf(view) {
  /** @type {Set<string>} */
  const found = new Set()
  /** @type {Part[]} */
  const parts = [view.root]
  for (let part = parts.pop(); part !== undefined; part = parts.pop()) {
    if (part.popup?.anchor !== null && part.popup?.anchor !== undefined) {
      found.add(keyOf(part.popup.anchor))
    }
    for (const content of part.content) {
      if ('part' in content) {
        parts.push(content.part)
      }
    }
  }
  return found
}

export {
  ITEM_HOLDER,
  LIVE_REGION,
  anchorName,
  anchorsOf,
  attributesOf,
  childrenOf,
  elementFor,
  idOf,
  keyOf,
  refOf,
  sameRef,
}
