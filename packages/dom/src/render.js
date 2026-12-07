/**
 * The DOM renderer: draws a view into an element (light DOM) or a shadow root, and keeps it in line with each new view
 * by the fewest changes. Each part is an element kept by (part id, item) as an opaque handle, given the attributes
 * `attributesOf` gives it, so what it draws is what the server renderer writes; on hydration it adopts that HTML
 * without changing it, and only listens.
 *
 * It carries out what the view asks of the platform: focus and reveal (state, applied whenever they are out of line,
 * and when a part appears), popups (manual popovers in the top layer, placed by CSS anchor positioning), modality
 * (inert outside, the document's scroll locked, focus given back), geometry, and the host's custom states. Its input
 * source reports the platform's input and facts; it says announcements in a live region.
 */

import {
  ITEM_HOLDER,
  LIVE_REGION,
  anchorsOf,
  attributesOf,
  childrenOf,
  elementFor,
  idOf,
  keyOf,
  refOf,
  sameRef,
} from './attributes.js'
import { hostStates } from './hooks.js'
import { originOf } from './input.js'
import { wording } from './messages.js'
import { inertOutside, isShadowRoot, lockScroll } from './modality.js'
import { placeChildren } from './reconcile.js'
import { inputSource, isSourceEffect } from './source.js'

/** @import { ItemId, Part, Ref, StateValue, View } from '@pterror/interact-behavior/view' */
/** @import { Naming } from './attributes.js' */
/** @import { DomInput } from './input.js' */
/** @import { Announce, Messages } from './messages.js' */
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
 * Custom states, as `ElementInternals.states` holds them
 * @typedef {Readonly<{ add: (state: string) => void, delete: (state: string) => boolean, has: (state: string) => boolean }>}
 *   States
 */

/**
 * Where and how to draw. `target` is an element whose children the renderer owns, or a shadow root; `input` hears the
 * platform's input; `item` draws the items the host draws (by default, an item's identity as text); `messages` words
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
 * A drawn part: its element, the part as last drawn, the attributes the renderer gave it, its text nodes in order, the
 * holders of the items the host draws in it (and those server HTML has that aren't claimed yet), what undoes its
 * modality while it is a shown modal popup, and whether it appeared in the view being drawn
 * @typedef {{
 *   element: HTMLElement,
 *   part: Part,
 *   names: ReadonlySet<string>,
 *   texts: Text[],
 *   items: Map<string, Holder>,
 *   unclaimed: Holder[],
 *   modal: Readonly<{ undo: () => void, restore: Element | null }> | null,
 *   appeared: boolean,
 * }} Drawn
 */

/** ARIA's element reflection, for references to elements outside the widget that have no id, by attribute */
const REFLECTED = [
  ['activedescendant', 'ariaActiveDescendantElement', false],
  ['controls', 'ariaControlsElements', true],
  ['describedby', 'ariaDescribedByElements', true],
  ['details', 'ariaDetailsElements', true],
  ['errormessage', 'ariaErrorMessageElements', true],
  ['flowto', 'ariaFlowToElements', true],
  ['labelledby', 'ariaLabelledByElements', true],
  ['owns', 'ariaOwnsElements', true],
]

/**
 * @param {Element} element - An element
 * @returns {boolean} Whether it is a popover shown now
 */
function isOpenPopover(element) {
  return element instanceof HTMLElement && typeof element.showPopover === 'function' && element.matches(':popover-open')
}

/**
 * The element focus is in, inside any shadow roots
 * @param {Document} document - The document
 * @returns {Element | null} The element
 */
function focusedElement(document) {
  let focused = document.activeElement
  while (focused?.shadowRoot?.activeElement !== null && focused?.shadowRoot?.activeElement !== undefined) {
    focused = focused.shadowRoot.activeElement
  }
  return focused
}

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
 * The scroll offsets of an element and the elements that hold it, out through shadow roots
 * @param {Element} element - The element
 * @returns {ReadonlyMap<Element, Readonly<{ x: number, y: number }>>} Each, by element
 */
function offsetsAround(element) {
  /** @type {Map<Element, Readonly<{ x: number, y: number }>>} */
  const offsets = new Map()
  /** @type {Element | null} */
  let at = element
  while (at !== null) {
    offsets.set(at, { x: at.scrollLeft, y: at.scrollTop })
    /** @type {ParentNode | null} */
    const parent = at.parentNode
    at = isShadowRoot(parent) ? parent.host : at.parentElement
  }
  return offsets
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
 *   stop: () => void,
 * }>} Drawing a view; carrying out an effect (whether it was the renderer's); the part a node is in; a part's element;
 *   and stopping: listeners go, modality is undone, and the drawing is left as it is
 */
function render(options) {
  const { naming, target } = options
  const document = target.ownerDocument
  const messages = options.messages ?? {}
  const shadow = isShadowRoot(target)
  /** @type {Map<string, Drawn>} */
  const drawn = new Map()
  /** @type {WeakMap<Element, Ref>} */
  const refs = new WeakMap()
  /** @type {Map<Element, Readonly<{ x: number, y: number }>>} */
  const revealedTo = new Map()
  /** @type {DomInput[]} */
  const queued = []
  /** @type {Set<string>} */
  let seen = new Set()
  /** @type {string[]} */
  let popups = []
  /** @type {View | null} */
  let shown = null
  /** @type {View | null} */
  let next = null
  /** @type {Ref | null} */
  let revealed = null
  /** @type {HTMLElement | null} */
  let live = null
  /** @type {Element | null} */
  let restoreTo = null
  /** @type {ReadonlySet<string>} */
  let statesShown = new Set()
  let hydrating = options.hydrate === true
  let drawing = false
  let focusMoved = false
  let stopped = false

  /**
   * Reports input: at once, or once the view being drawn is drawn
   * @param {DomInput} input - The input
   * @returns {void}
   */
  const send = (input) => {
    if (stopped) {
      return
    }
    if (drawing) {
      queued.push(input)
      return
    }
    options.input(input)
  }

  /**
   * The part a node is in
   * @param {Node | null} node - The node
   * @returns {Ref | null} The part, or `null` outside the widget
   */
  const partOf = (node) => {
    for (let at = node; at !== null && at !== target; at = isShadowRoot(at) ? at.host : at.parentNode) {
      const ref = at instanceof Element ? refs.get(at) : undefined
      if (ref !== undefined) {
        return ref
      }
    }
    return null
  }

  /**
   * @param {Ref} ref - A part
   * @returns {HTMLElement | null} Its element, if it is drawn
   */
  const elementOf = (ref) => drawn.get(keyOf(ref))?.element ?? null

  /**
   * Reports where focus is, if the view drawn last says otherwise
   * @returns {void}
   */
  const reportFocus = () => {
    const now = partOf(focusedElement(document))
    if (!sameRef(now, shown?.focus ?? null)) {
      send({ part: now, type: 'focused' })
    }
  }

  const source = inputSource({
    elementOf,
    focusChanged: () => {
      if (drawing) {
        focusMoved = true
      } else {
        reportFocus()
      }
    },
    measure: options.measure === true,
    now: options.now ?? (() => performance.now()),
    origin: () => {
      const root = shown === null ? null : elementOf(refOf(shown.root))
      return root === null ? { x: 0, y: 0 } : originOf(root)
    },
    partOf,
    revealed: (element) => {
      const expected = revealedTo.get(element)
      revealedTo.delete(element)
      return expected !== undefined && expected.x === element.scrollLeft && expected.y === element.scrollTop
    },
    send,
    target,
  })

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
   * @param {Part} part - The part
   * @param {Ref} ref - A reference to it
   * @param {string} tag - The element it is drawn as
   * @returns {Drawn} It, holding nothing yet
   */
  const make = (part, ref, tag) => {
    const adopted = hydrating ? serverElement(ref, tag) : null
    const element = adopted ?? document.createElement(tag)
    refs.set(element, ref)
    source.observe(element)
    /** @type {Text[]} */
    const texts = []
    /** @type {Holder[]} */
    const unclaimed = []
    for (const child of adopted?.childNodes ?? []) {
      if (child instanceof Text) {
        texts.push(child)
      } else if (child instanceof HTMLElement && child.localName === ITEM_HOLDER.tag && !refs.has(child)) {
        unclaimed.push({ element: child, release: undefined })
      }
    }
    return {
      appeared: true,
      element,
      items: new Map(),
      modal: null,
      names: new Set(),
      part,
      texts,
      unclaimed,
    }
  }

  /**
   * Points a part's references to elements outside the widget that have no id at them, by ARIA's element reflection
   * @param {HTMLElement} element - The part's element
   * @param {Part} part - The part
   * @returns {void}
   */
  const reflect = (element, part) => {
    for (const [name, property, many] of REFLECTED) {
      const value = part.aria[String(name)]
      if (
        typeof value !== 'object' ||
        value === null ||
        !('outside' in value) ||
        value.outside in naming.outside ||
        !(String(property) in element)
      ) {
        continue
      }
      const found = options.outside?.(value.outside) ?? null
      Reflect.set(element, String(property), many === true ? (found === null ? null : [found]) : found)
    }
  }

  /**
   * The holder of an item the host draws in a part: kept, claimed from server HTML, or made
   * @param {string} key - The part's key; the part is drawn
   * @param {ItemId} item - The item
   * @param {string} collection - Its collection
   * @returns {HTMLElement} The holder's element
   * @throws {Error} If the part isn't drawn
   */
  const holderFor = (key, item, collection) => {
    const record = drawn.get(key)
    if (record === undefined) {
      throw new Error(`holderFor: part ${key} isn't drawn`)
    }
    const held = holderKey(item, collection)
    const existing = record.items.get(held)
    if (existing !== undefined) {
      return existing.element
    }
    const claimed = record.unclaimed.shift()
    /** @type {Holder} */
    const holder = claimed ?? { element: document.createElement(ITEM_HOLDER.tag), release: undefined }
    if (claimed === undefined) {
      setAttributes(holder.element, new Set(), ITEM_HOLDER.attributes)
    }
    if (options.item !== undefined) {
      holder.release = options.item(item, collection, holder.element, claimed !== undefined)
    } else if (claimed === undefined) {
      holder.element.textContent = String(item)
    }
    record.items.set(held, holder)
    return holder.element
  }

  /**
   * Lets go of a part no longer drawn, or drawn as another element
   * @param {string} key - The part's key
   * @returns {void}
   */
  const forget = (key) => {
    const record = drawn.get(key)
    if (record === undefined) {
      return
    }
    drawn.delete(key)
    source.unobserve(record.element)
    for (const holder of record.items.values()) {
      holder.release?.()
    }
    if (record.modal !== null) {
      record.modal.undo()
      restoreTo = record.modal.restore
    }
    if (isOpenPopover(record.element)) {
      record.element.hidePopover()
    }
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
    const { tag } = elementFor(part.role)
    const kept = drawn.get(key)
    const record = kept?.element.localName === tag ? kept : make(part, ref, tag)
    if (record !== kept) {
      forget(key)
      drawn.set(key, record)
    }
    record.part = part
    record.names = setAttributes(
      record.element,
      record.names,
      attributesOf(part, { anchor: anchors.has(key), focused: sameRef(view.focus, ref), naming, shadow }),
    )
    reflect(record.element, part)
    if (part.popup !== null) {
      popups.push(key)
    }
    let texts = 0
    /** @type {Set<string>} */
    const holding = new Set()
    const children = childrenOf(part).map((child) => {
      if ('part' in child) {
        return drawPart(child.part, view, anchors)
      }
      if ('text' in child) {
        const text = record.texts[texts] ?? document.createTextNode(child.text)
        record.texts[texts] = text
        texts += 1
        if (text.data !== child.text) {
          text.data = child.text
        }
        return text
      }
      holding.add(holderKey(child.item, child.collection))
      return holderFor(key, child.item, child.collection)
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
   * Shows and hides the popups drawn, in tree order, and makes the page modal around a shown modal popup
   * @returns {void}
   */
  const showPopups = () => {
    for (const key of popups) {
      const record = drawn.get(key)
      if (record === undefined) {
        continue
      }
      const { element, part } = record
      const open = isOpenPopover(element)
      if (!part.hidden && !open && typeof element.showPopover === 'function') {
        element.showPopover()
      } else if (part.hidden && open) {
        element.hidePopover()
      }
      const modal = !part.hidden && part.popup?.modal === true
      if (modal && record.modal === null) {
        const restore = focusedElement(document)
        const giveBack = inertOutside(element, new Set(live === null ? [] : [live]))
        const unlock = lockScroll(document)
        record.modal = {
          restore,
          undo: () => {
            giveBack()
            unlock()
          },
        }
      } else if (!modal && record.modal !== null) {
        record.modal.undo()
        restoreTo = record.modal.restore
        record.modal = null
      }
    }
    source.outside(popups.some((key) => drawn.get(key)?.part.hidden === false))
  }

  /**
   * Brings focus into line with the view. A view that gives no part focus leaves focus where it is, except that when a
   * modal popup closed and focus was lost with it, focus goes back to where it was before the popup opened (which may
   * be outside the widget, where no view can name it)
   * @param {View} view - The view
   * @returns {void}
   */
  const applyFocus = (view) => {
    const restore = restoreTo
    restoreTo = null
    const focused = focusedElement(document)
    if (view.focus === null) {
      const lost = focused === null || focused === document.body || !focused.isConnected
      if (restore instanceof HTMLElement && restore.isConnected && lost) {
        restore.focus()
      }
      return
    }
    const element = elementOf(view.focus)
    if (element !== null && !sameRef(partOf(focused), view.focus)) {
      element.focus()
    }
  }

  /**
   * Brings the part the view reveals into view when that part changed or has just appeared, noting where that scrolled
   * what holds it to, so the scrolling isn't taken for a person's
   * @param {View} view - The view
   * @returns {void}
   */
  const applyReveal = (view) => {
    const ref = view.reveal
    const record = ref === null ? undefined : drawn.get(keyOf(ref))
    if (record !== undefined && (!sameRef(ref, revealed) || record.appeared)) {
      const before = offsetsAround(record.element)
      record.element.scrollIntoView({ block: 'nearest', inline: 'nearest' })
      for (const [element, offset] of offsetsAround(record.element)) {
        const was = before.get(element)
        if (was !== undefined && (was.x !== offset.x || was.y !== offset.y)) {
          revealedTo.set(element, offset)
        }
      }
    }
    revealed = ref
  }

  /**
   * Keeps the shadow root host's custom states the states that hold on the parts drawn once
   * @param {View} view - The view
   * @returns {void}
   */
  const applyHostStates = (view) => {
    const { states } = options
    if (states === undefined) {
      return
    }
    /** @type {Readonly<{ [name: string]: StateValue }>[]} */
    const once = []
    /** @type {Part[]} */
    const parts = [view.root]
    for (let part = parts.pop(); part !== undefined; part = parts.pop()) {
      if (part.item === null) {
        once.push(part.states)
      }
      for (const content of part.content) {
        if ('part' in content) {
          parts.push(content.part)
        }
      }
    }
    const now = hostStates(once)
    for (const state of statesShown) {
      if (!now.has(state)) {
        states.delete(state)
      }
    }
    for (const state of now) {
      if (!states.has(state)) {
        states.add(state)
      }
    }
    statesShown = now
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
      return live
    }
    live = document.createElement(LIVE_REGION.tag)
    setAttributes(live, new Set(), LIVE_REGION.attributes)
    return live
  }

  /**
   * Draws one view
   * @param {View} view - The view
   * @returns {void}
   */
  const drawOnce = (view) => {
    shown = view
    seen = new Set()
    popups = []
    const root = drawPart(view.root, view, anchorsOf(view))
    placeChildren(target, [root, liveRegion(root)])
    for (const key of drawn.keys()) {
      if (!seen.has(key)) {
        forget(key)
      }
    }
    showPopups()
    applyHostStates(view)
    applyFocus(view)
    applyReveal(view)
    for (const record of drawn.values()) {
      record.appeared = false
    }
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
          drawOnce(now)
          now = next
        }
      } finally {
        drawing = false
      }
      for (const input of queued.splice(0)) {
        send(input)
      }
      if (focusMoved) {
        focusMoved = false
        reportFocus()
      }
    },
    effect: (effect) => {
      if (isSourceEffect(effect)) {
        source.effect(effect)
        return true
      }
      if (
        typeof effect !== 'object' ||
        effect === null ||
        !('type' in effect) ||
        effect.type !== 'announce' ||
        !('message' in effect) ||
        typeof effect.message !== 'string'
      ) {
        return false
      }
      /** @type {Readonly<{ [field: string]: unknown }>} */
      const values =
        'values' in effect && typeof effect.values === 'object' && effect.values !== null
          ? Object.fromEntries(Object.entries(effect.values))
          : {}
      if (live !== null) {
        live.textContent = wording({ message: effect.message, type: 'announce', values }, messages)
      }
      return true
    },
    elementOf,
    partOf,
    stop: () => {
      stopped = true
      source.stop()
      for (const record of drawn.values()) {
        record.modal?.undo()
        record.modal = null
        for (const holder of record.items.values()) {
          holder.release?.()
        }
      }
    },
  }
}

export { render }
