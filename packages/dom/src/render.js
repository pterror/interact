/**
 * The DOM renderer: draws a view into an element (light DOM) or a shadow root, and keeps it in line with each new view
 * by the fewest changes. Each part is an element kept by (part id, item) as an opaque handle, given the attributes
 * `attributesOf` gives it, so what it draws is what the server renderer writes; on hydration it adopts that HTML
 * without changing it, and only listens.
 *
 * What the view asks of the platform beside the drawing (focus, reveal, popups, modality, the host's custom states,
 * announcements, input) is the platform's (platform.js), which it places each element it draws with.
 */

import {
  ITEM_HOLDER,
  LINE_END,
  LIVE_REGION,
  anchorsOf,
  childrenOf,
  elementFor,
  idOf,
  keyOf,
  refOf,
} from './attributes.js'
import { isShadowRoot } from './modality.js'
import { domPlatform, partAttributes } from './platform.js'
import { placeChildren } from './reconcile.js'

/** @import { ItemId, Part, Ref, View } from '@pterror/interact-behavior/view' */
/** @import { Naming } from './attributes.js' */
/** @import { DomInput } from './input.js' */
/** @import { Announce, Messages } from './messages.js' */
/** @import { States } from './platform.js' */
/** @import { Hit } from './platform.js' */
/** @import { SourceEffect } from './source.js' */

/**
 * The host's drawing of an item, into the element that holds it: called once when that element is made, or adopted
 * from server HTML (`hydrated`: what the server drew is in it already). What it returns is called when the item is no
 * longer drawn there
 * @typedef {(
 *   item: ItemId,
 *   collection: string,
 *   holder: HTMLElement,
 *   hydrated: boolean,
 * ) => (() => void) | void} DrawItem
 */

/**
 * The app's content for a slot, put into the element that holds it in light DOM: called once when that element is made,
 * or adopted from server HTML (`hydrated`: the content is in it already). What it returns is called when the slot is
 * no longer drawn there
 * @typedef {(slot: string, holder: HTMLElement, hydrated: boolean) => (() => void) | void} FillSlot
 */

/**
 * Where and how to draw. `target` is an element whose children the renderer owns, or a shadow root; `input` hears the
 * platform's input; `item` draws the items the host draws (by default, an item's identity as text); `slot` fills a
 * slot in light DOM (by default it holds nothing; in a shadow root a slot is a `<slot>`, which the host's children
 * fill); `messages` words
 * announcements; `states` is the shadow root host's custom states (from its `ElementInternals`), which carry the
 * states of the parts drawn once; `outside` finds an element outside the widget the naming has no id for, by name,
 * for ARIA's element references; `measure` reports each part's extent and the window's size; `hydrate` adopts the HTML
 * already in `target`; `now` is the host's clock, which input from a device is stamped with (by default the platform's,
 * `performance.now()`, the clock of DOM events' `timeStamp`)
 * @typedef {Readonly<{
 *   target: Element | ShadowRoot,
 *   naming: Naming,
 *   input: (input: DomInput) => void,
 *   item?: DrawItem,
 *   slot?: FillSlot,
 *   messages?: Messages,
 *   states?: States,
 *   outside?: (name: string) => Element | null,
 *   measure?: boolean,
 *   hydrate?: boolean,
 *   now?: () => number,
 * }>} RenderOptions
 */

/**
 * An effect a widget makes that the renderer carries out
 * @typedef {Announce | SourceEffect} RendererEffect
 */

/**
 * The element holding an item the host draws, and what lets go of the host's drawing
 * @typedef {{ element: HTMLElement, release: (() => void) | void }} Holder
 */

/**
 * A drawn part: its element, the attributes the renderer gave it, its text nodes in order, the holders of the items
 * the host draws in it and of the slots the app fills in light DOM (and those server HTML has that aren't claimed yet),
 * its `<slot>` elements in a shadow root, by slot, and the line break a rich field ends with
 * @typedef {{
 *   element: HTMLElement,
 *   names: ReadonlySet<string>,
 *   texts: Text[],
 *   lineEnd: Element | null,
 *   items: Map<string, Holder>,
 *   unclaimed: Holder[],
 *   slots: Map<string, Element>,
 * }} Drawn
 */

/**
 * An item holder's key within the part it is in
 * @param {ItemId} item - The item
 * @param {string} collection - Its collection
 * @returns {string} The key
 */
function holderKey(item, collection) {
  return `${collection}\u0000${typeof item}\u0000${String(item)}`
}

/**
 * A slot holder's key within the part it is in, apart from every item's
 * @param {string} slot - The slot
 * @returns {string} The key
 */
function slotKey(slot) {
  return `\u0000slot\u0000${slot}`
}

/**
 * Gives an element its attributes, touching only what differs, and takes away those it was given before and no longer
 * has
 * @param {Element} element - The element
 * @param {ReadonlySet<string>} before - The attributes it was given before
 * @param {readonly (readonly [string, string])[]} attributes - What it has now
 * @returns {ReadonlySet<string>} Their names
 */
function setAttributes(element, before, attributes) {
  /** @type {Set<string>} */
  const names = new Set()
  for (const [name, value] of attributes) {
    names.add(name)
    if (element.getAttribute(name) !== value) {
      element.setAttribute(name, value)
    }
  }
  for (const name of before) {
    if (!names.has(name)) {
      element.removeAttribute(name)
    }
  }
  return names
}

/**
 * Lets go of the host's drawings of the items a part held: it is no longer drawn, or is drawn as another element
 * @param {ReadonlyMap<string, Readonly<Holder>>} items - Its item holders
 * @returns {void}
 */
function releaseHolders(items) {
  for (const holder of items.values()) {
    holder.release?.()
  }
}

/**
 * @param {Document | ShadowRoot | Node} root - A node's root
 * @returns {root is Document | ShadowRoot} Whether it finds elements by id
 */
function findsById(root) {
  return isShadowRoot(root) || root.nodeType === root.DOCUMENT_NODE
}

/**
 * A renderer (docs/architecture.md, Renderers): made with its options `O`, it draws each view it is given
 * @template O
 * @typedef {(options: O) => Readonly<{ draw: (view: View) => void }>} Renderer
 */

/**
 * Draws views into a target, and reports the platform's input
 * @param {RenderOptions} options - Where and how
 * @returns {Readonly<{
 *   draw: (view: View) => void,
 *   effect: (effect: unknown) => boolean,
 *   partOf: (node: Node | null) => Ref | null,
 *   elementOf: (ref: Ref) => HTMLElement | null,
 *   hit: (x: number, y: number, past: (element: Element) => boolean, dragged: ItemId | null) => Hit,
 *   stop: () => void,
 * }>} Drawing a view; carrying out an effect (whether it was the renderer's); the part a node is in; a part's element;
 *   what of the drawing is under a point in the viewport (the platform's `hit`); and stopping: listeners go, modality is undone, and the drawing is left as it is
 */
function render(options) {
  const { naming, target } = options
  const shadow = isShadowRoot(target)
  const platform = domPlatform({
    input: options.input,
    naming,
    target,
    ...(options.messages === undefined ? {} : { messages: options.messages }),
    ...(options.states === undefined ? {} : { states: options.states }),
    ...(options.outside === undefined ? {} : { outside: options.outside }),
    ...(options.measure === undefined ? {} : { measure: options.measure }),
    ...(options.now === undefined ? {} : { now: options.now }),
  })
  /** @type {Map<string, Drawn>} */
  const drawn = new Map()
  /** @type {Set<string>} */
  let seen = new Set()
  /** @type {View | null} */
  let next = null
  /** @type {HTMLElement | null} */
  let live = null
  let hydrating = options.hydrate === true
  let drawing = false
  let stopped = false

  /**
   * The element server HTML drew a part as, to adopt
   * @param {Ref} ref - The part
   * @param {string} tag - The element it is drawn as
   * @returns {HTMLElement | null} The element, if there is one of that tag
   */
  const serverElement = (ref, tag) => {
    const root = target.getRootNode()
    // oxlint-disable-next-line unicorn/prefer-query-selector -- an id from an item need not be a CSS identifier
    const found = findsById(root) ? root.getElementById(idOf(ref, naming)) : null
    return found instanceof HTMLElement && found.localName === tag ? found : null
  }

  /**
   * Makes a part's element, or adopts the one server HTML has
   * @param {Ref} ref - A reference to the part
   * @param {string} tag - The element it is drawn as
   * @returns {Drawn} It, holding nothing yet
   */
  const make = (ref, tag) => {
    const adopted = hydrating ? serverElement(ref, tag) : null
    const element = adopted ?? target.ownerDocument.createElement(tag)
    /** @type {Text[]} */
    const texts = []
    /** @type {Holder[]} */
    const unclaimed = []
    /** @type {Map<string, Element>} */
    const slots = new Map()
    /** @type {Element | null} */
    let lineEnd = null
    for (const child of adopted?.childNodes ?? []) {
      if (child instanceof Text) {
        texts.push(child)
      } else if (child instanceof Element && child.localName === LINE_END.tag) {
        lineEnd = child
      } else if (child instanceof Element && child.localName === 'slot') {
        slots.set(child.getAttribute('name') ?? 'default', child)
      } else if (child instanceof HTMLElement && child.localName === ITEM_HOLDER.tag) {
        unclaimed.push({ element: child, release: undefined })
      }
    }
    return { element, items: new Map(), lineEnd, names: new Set(), slots, texts, unclaimed }
  }

  /**
   * The holder of an item the host draws or a slot the app fills, in a part: kept, claimed from server HTML, or made
   * @param {string} key - The part's key; the part is drawn
   * @param {string} held - The holder's key in it
   * @param {((holder: HTMLElement, hydrated: boolean) => (() => void) | void) | undefined} fill - What fills it
   * @param {string} text - What it holds when nothing fills it
   * @returns {HTMLElement} The holder's element
   * @throws {Error} If the part isn't drawn
   */
  const holderFor = (key, held, fill, text) => {
    const record = drawn.get(key)
    if (record === undefined) {
      throw new Error(`holderFor: part ${key} isn't drawn`)
    }
    const existing = record.items.get(held)
    if (existing !== undefined) {
      return existing.element
    }
    const claimed = record.unclaimed.shift()
    /** @type {Holder} */
    const holder = claimed ?? { element: target.ownerDocument.createElement(ITEM_HOLDER.tag), release: undefined }
    if (claimed === undefined) {
      setAttributes(holder.element, new Set(), ITEM_HOLDER.attributes)
    }
    if (fill !== undefined) {
      holder.release = fill(holder.element, claimed !== undefined)
    } else if (claimed === undefined) {
      holder.element.textContent = text
    }
    record.items.set(held, holder)
    return holder.element
  }

  /**
   * A part's `<slot>` element for a slot, in a shadow root: kept, adopted from server HTML, or made
   * @param {string} key - The part's key; the part is drawn
   * @param {string} slot - The slot
   * @returns {Element} The element
   * @throws {Error} If the part isn't drawn
   */
  const slotFor = (key, slot) => {
    const record = drawn.get(key)
    if (record === undefined) {
      throw new Error(`slotFor: part ${key} isn't drawn`)
    }
    const existing = record.slots.get(slot)
    if (existing !== undefined) {
      return existing
    }
    const made = target.ownerDocument.createElement('slot')
    if (slot !== 'default') {
      made.setAttribute('name', slot)
    }
    record.slots.set(slot, made)
    return made
  }

  /**
   * Draws a part and everything in it
   * @param {Part} part - The part
   * @param {View} view - The view it is in
   * @param {ReadonlySet<string>} anchors - The parts popups are placed against
   * @returns {HTMLElement} Its element
   */
  const drawPart = (part, view, anchors) => {
    const ref = refOf(part)
    const key = keyOf(ref)
    seen.add(key)
    const { tag } = elementFor(part)
    const kept = drawn.get(key)
    const record = kept?.element.localName === tag ? kept : make(ref, tag)
    if (record !== kept) {
      if (kept !== undefined) {
        releaseHolders(kept.items)
      }
      drawn.set(key, record)
    }
    record.names = setAttributes(record.element, record.names, partAttributes(part, view, anchors, { naming, shadow }))
    platform.place(part, record.element)
    // A field's element holds its text, which the platform keeps (a textarea's is its child, as the server wrote it);
    // a rich field's holds its runs, which are the platform's while a composition is under way in it
    if (part.field !== null && (part.field.kind !== 'rich' || platform.composing(record.element))) {
      return record.element
    }
    let texts = 0
    /** @type {Set<string>} */
    const holding = new Set()
    const children = childrenOf(part).map((child) => {
      if ('part' in child) {
        return drawPart(child.part, view, anchors)
      }
      if ('lineEnd' in child) {
        const lineEnd = record.lineEnd ?? target.ownerDocument.createElement(LINE_END.tag)
        record.lineEnd = lineEnd
        return lineEnd
      }
      if ('text' in child) {
        const text = record.texts[texts] ?? target.ownerDocument.createTextNode(child.text)
        record.texts[texts] = text
        texts += 1
        if (text.data !== child.text) {
          text.data = child.text
        }
        return text
      }
      if ('slot' in child) {
        if (shadow) {
          return slotFor(key, child.slot)
        }
        const { slot } = child
        holding.add(slotKey(slot))
        const fill = options.slot
        return holderFor(
          key,
          slotKey(slot),
          fill === undefined ? undefined : (holder, hydrated) => fill(slot, holder, hydrated),
          '',
        )
      }
      const { collection, item } = child
      holding.add(holderKey(item, collection))
      const draw = options.item
      return holderFor(
        key,
        holderKey(item, collection),
        draw === undefined ? undefined : (holder, hydrated) => draw(item, collection, holder, hydrated),
        String(item),
      )
    })
    record.texts.length = texts
    record.unclaimed.length = 0
    for (const [held, holder] of record.items) {
      if (!holding.has(held)) {
        holder.release?.()
        record.items.delete(held)
      }
    }
    placeChildren(record.element, children)
    return record.element
  }

  /**
   * The live region: adopted from server HTML, or made
   * @param {HTMLElement} root - The root part's element
   * @returns {HTMLElement} The region
   */
  const liveRegion = (root) => {
    if (live !== null) {
      return live
    }
    const last = target.lastElementChild
    if (hydrating && last instanceof HTMLElement && last !== root && last.getAttribute('role') === 'status') {
      live = last
    } else {
      live = target.ownerDocument.createElement(LIVE_REGION.tag)
      setAttributes(live, new Set(), LIVE_REGION.attributes)
    }
    platform.live(live)
    return live
  }

  /**
   * Draws one view
   * @param {View} view - The view
   * @returns {void}
   */
  const drawOnce = (view) => {
    seen = new Set()
    const root = drawPart(view.root, view, anchorsOf(view))
    placeChildren(target, [root, liveRegion(root)])
    for (const [key, record] of drawn) {
      if (!seen.has(key)) {
        drawn.delete(key)
        releaseHolders(record.items)
      }
    }
    platform.finish(view)
    hydrating = false
  }

  return {
    draw: (view) => {
      if (stopped) {
        return
      }
      if (drawing) {
        next = view
        return
      }
      drawing = true
      try {
        /** @type {View | null} */
        let now = view
        while (now !== null) {
          next = null
          platform.begin()
          drawOnce(now)
          now = next
        }
      } finally {
        drawing = false
        platform.end()
      }
    },
    effect: platform.effect,
    elementOf: platform.elementOf,
    hit: platform.hit,
    partOf: platform.partOf,
    stop: () => {
      stopped = true
      platform.stop()
      for (const record of drawn.values()) {
        releaseHolders(record.items)
      }
    },
  }
}

export { render }
