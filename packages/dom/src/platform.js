/**
 * What the DOM renderer does beside drawing: it knows which element each part is drawn as, carries out what the view
 * asks of the platform (focus and reveal, which are state applied whenever they are out of line and when a part
 * appears; popups as manual popovers in the top layer; modality, with focus given back; ARIA's element references to
 * elements outside the widget; the host's custom states), says announcements in the live region, and runs the input
 * source that reports the platform's input and facts.
 *
 * The DOM renderer draws the parts itself and places each element here as it draws it. A framework that draws the view
 * with its own elements (with the attributes `attributesOf` gives, ids included) hands each view here once it has
 * drawn it, and each part's element is found by its id.
 */

import { LINE_END, attributesOf, idOf, keyOf, refOf, sameRef } from './attributes.js'
import { hostStates } from './hooks.js'
import { isTextControl, originOf, selectionOf } from './input.js'
import { wording } from './messages.js'
import { focusDelegate, inertOutside, isShadowRoot, lockScroll, trapTab } from './modality.js'
import { holdPlaces } from './placing.js'
import { isRichField, richSelection, selectRich } from './rich.js'
import { inputSource, isSourceEffect } from './source.js'

/** @import { ItemId, Part, Ref, StateValue, TextSelection, View } from '@pterror/interact-behavior/view' */
/** @import { Naming } from './attributes.js' */
/** @import { DomInput } from './input.js' */
/** @import { Messages } from './messages.js' */

/**
 * What of a widget is under a point: the part and item (`null`: none, the point being outside it), the point from the
 * widget's start edges, and the box of the item's outermost part, from there too (`null`: no item), in CSS pixels; a
 * shared drag's containers are told it (behavior's shared-drag.js, whose `Hit` it is)
 * @typedef {Readonly<{
 *   part: string | null,
 *   item: ItemId | null,
 *   x: number,
 *   y: number,
 *   box: Readonly<{ x: number, y: number, width: number, height: number }> | null,
 * }>} Hit
 */

/**
 * Custom states, as `ElementInternals.states` holds them
 * @typedef {Readonly<{ add: (state: string) => void, delete: (state: string) => boolean, has: (state: string) => boolean }>}
 *   States
 */

/**
 * What the platform works on. `target` is what it listens on: the element or shadow root the parts are drawn in, or the
 * root part's own element; `input` hears the platform's input; `messages` words announcements; `states` is the shadow
 * root host's custom states (from its `ElementInternals`), which carry the states of the parts drawn once; `outside`
 * finds an element outside the widget the naming has no id for, by name, for ARIA's element references; `measure`
 * reports each part's extent and the window's size; `now` is the host's clock, which input from a device is stamped
 * with (by default the platform's, `performance.now()`, the clock of DOM events' `timeStamp`)
 * @typedef {Readonly<{
 *   target: Element | ShadowRoot,
 *   naming: Naming,
 *   input: (input: DomInput) => void,
 *   messages?: Messages,
 *   states?: States,
 *   outside?: (name: string) => Element | null,
 *   measure?: boolean,
 *   now?: () => number,
 * }>} PlatformOptions
 */

/**
 * A part's element, the part as last drawn, what undoes its modality while it is a shown modal popup, whether it
 * appeared in the view being drawn, and whether it was placed in it
 * @typedef {{
 *   element: HTMLElement,
 *   part: Part,
 *   modal: Readonly<{ undo: () => void, restore: Element | null }> | null,
 *   appeared: boolean,
 *   placed: boolean,
 * }} Placed
 */

/**
 * What a field's element is known to hold: the text and selection the view drawn last gave it, and the text and
 * selection it had as it was last drawn or reported. The element holding other than it was known to has been changed
 * by the person (or a script acting for them) since, in an edit not yet reported or not yet answered
 * @typedef {{
 *   drawn: Readonly<{ value: string, selection: TextSelection | null }>,
 *   value: string,
 *   selection: TextSelection,
 * }} FieldKnown
 */

/**
 * @param {TextSelection | null} one - A selection
 * @param {TextSelection | null} other - Another
 * @returns {boolean} Whether they are the same
 */
function sameSelection(one, other) {
  return (
    one === other ||
    (one !== null &&
      other !== null &&
      one.start === other.start &&
      one.end === other.end &&
      one.direction === other.direction)
  )
}

/**
 * The platform's side of a renderer
 * @typedef {Readonly<{
 *   begin: () => void,
 *   place: (part: Part, element: HTMLElement) => void,
 *   live: (element: HTMLElement | null) => void,
 *   finish: (view: View) => void,
 *   end: () => void,
 *   adopt: (view: View) => void,
 *   composing: (element: Element) => boolean,
 *   effect: (effect: unknown) => boolean,
 *   partOf: (node: Node | null) => Ref | null,
 *   elementOf: (ref: Ref) => HTMLElement | null,
 *   hit: (x: number, y: number, past: (element: Element) => boolean, dragged: ItemId | null) => Hit,
 *   stop: () => void,
 * }>} Platform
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
 * @param {ShadowRoot | Document} tree - A tree
 * @param {string} id - An id
 * @returns {Element | null} Its element of that id
 */
function byId(tree, id) {
  return tree.querySelector(`#${CSS.escape(id)}`)
}

/**
 * Points an element's reference, by ARIA's element reflection, at the elements of the ids it names that its shadow
 * root lacks, found in the trees the root is drawn in, outward; in the document, or where every id is in the root, the
 * attribute's own references stand
 * @param {Element} element - The element
 * @param {string} property - The reflecting property (`ariaControlsElements`)
 * @param {string} ids - The ids, space separated
 * @returns {void}
 */
function reflectAcross(element, property, ids) {
  const root = element.getRootNode()
  const names = ids.split(' ').filter((id) => id !== '')
  if (!(root instanceof ShadowRoot) || names.every((id) => byId(root, id) !== null)) {
    return
  }
  const found = names.flatMap((id) => {
    const own = byId(root, id)
    if (own !== null) {
      return [own]
    }
    let tree = root.host.getRootNode()
    while (tree instanceof ShadowRoot && byId(tree, id) === null) {
      tree = tree.host.getRootNode()
    }
    const outer = tree instanceof ShadowRoot || tree instanceof Document ? byId(tree, id) : null
    return outer === null ? [] : [outer]
  })
  Reflect.set(element, property, found)
}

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
 * @param {Document | ShadowRoot | Node} root - A node's root
 * @returns {root is Document | ShadowRoot} Whether it finds elements by id
 */
function findsById(root) {
  return isShadowRoot(root) || root.nodeType === root.DOCUMENT_NODE
}

/**
 * The element with an id, in the document or shadow root a node is in, or (where the node isn't in one) in the node
 * @param {Element | ShadowRoot} within - The node
 * @param {string} id - The id
 * @returns {HTMLElement | null} The element
 */
function elementById(within, id) {
  const root = within.getRootNode()
  // oxlint-disable-next-line unicorn/prefer-query-selector -- an id from an item need not be a CSS identifier
  const found = findsById(root) ? root.getElementById(id) : null
  if (found !== null) {
    return found instanceof HTMLElement ? found : null
  }
  if (within instanceof HTMLElement && within.id === id) {
    return within
  }
  for (const element of within.querySelectorAll('[id]')) {
    if (element.id === id && element instanceof HTMLElement) {
      return element
    }
  }
  return null
}

/**
 * The parts of a view, each before the parts it holds
 * @param {View} view - The view
 * @returns {readonly Part[]} The parts
 */
function partsOf(view) {
  /** @type {Part[]} */
  const found = []
  /** @type {Part[]} */
  const parts = [view.root]
  for (let part = parts.pop(); part !== undefined; part = parts.pop()) {
    found.push(part)
    for (let at = part.content.length - 1; at >= 0; at -= 1) {
      const content = part.content[at]
      if (content !== undefined && 'part' in content) {
        parts.push(content.part)
      }
    }
  }
  return found
}

/**
 * @param {Element} holder - An element
 * @param {Node} node - A node
 * @returns {boolean} Whether the node is the element or in it, in the composed tree (through slots and shadow roots)
 */
function composedWithin(holder, node) {
  /** @type {Node | null} */
  let at = node
  while (at !== null) {
    if (at === holder) {
      return true
    }
    at = composedParent(at)
  }
  return false
}

/**
 * A node's parent in the composed tree: the slot it is assigned to, a shadow root's host, or its parent
 * @param {Node} node - The node
 * @returns {Node | null} Its parent
 */
function composedParent(node) {
  if (node instanceof Element || node instanceof Text) {
    /** @type {unknown} happy-dom leaves it undefined, not null, on a node in no slot */
    const slot = node.assignedSlot
    if (slot instanceof Element) {
      return slot
    }
  }
  return isShadowRoot(node) ? node.host : node.parentNode
}

/**
 * Brings a rich field into line with the view: what a composition left in it that no renderer drew (text it put
 * beside the runs, an element it made) is taken out, and its selection is put where the view says while it has focus.
 * A stray text node is emptied, not removed, and comments stay: a framework keeps its places among the runs by empty
 * text nodes (Svelte 4) or comments (Vue, Svelte 5), and later inserts before them.
 * @param {HTMLElement} element - The field's element
 * @param {TextSelection | null} want - The selection the view gives
 * @param {boolean} focused - Whether it has focus
 * @param {ReadonlySet<Element>} drawn - The parts' elements
 * @returns {void}
 */
function applyRich(element, want, focused, drawn) {
  const children = [...element.childNodes]
  for (const child of children) {
    if (child instanceof Text) {
      if (child.data !== '') {
        child.data = ''
      }
    } else if (child instanceof Element && !drawn.has(child) && child.localName !== LINE_END.tag) {
      child.remove()
    }
  }
  const now = focused && want !== null ? richSelection(element) : null
  const differs =
    now === null ||
    now.start !== want?.start ||
    now.end !== want.end ||
    (want.direction !== 'none' && now.direction !== want.direction)
  if (focused && want !== null && differs) {
    selectRich(element, want)
  }
}

/**
 * The platform's side of drawing views: drawing a view is `begin`, `place` for each part's element, `finish` with the
 * view, and `end`; a view another drew is `adopt`ed
 * @param {PlatformOptions} options - What it works on
 * @returns {Platform} Beginning to draw a view (input waits until it is drawn); placing a part's element; the live
 *   region; finishing a view (what the view asks of the platform is carried out); ending (input that waited is
 *   reported); adopting a view another drew; carrying out an effect (whether it was the platform's); the part a node is
 *   in; a part's element; and stopping: listeners go, modality is undone, and what is drawn is left as it is
 */
function domPlatform(options) {
  const { naming, target } = options
  const messages = options.messages ?? {}
  /** @type {Map<string, Placed>} */
  const placed = new Map()
  /** @type {WeakMap<Element, Ref>} */
  const refs = new WeakMap()
  /** @type {Map<Element, Readonly<{ x: number, y: number }>>} */
  const revealedTo = new Map()
  /** @type {ScrollBy[]} The scrolls asked for, each carried out once the view after it is drawn */
  const scrolls = []
  /** @type {DomInput[]} */
  const queued = []
  /** @type {string[]} */
  let popups = []
  /** @type {View | null} */
  let shown = null
  /**
   * Where the widget has focus as far as it knows: the view drawn last says, or a report since does. A framework draws
   * a view after the widget made it, so focus can leave and come back before the view that heard it leave is drawn.
   * @type {Ref | null}
   */
  let told = null
  /** @type {Ref | null} */
  let revealed = null
  /** @type {HTMLElement | null} */
  let live = null
  /** @type {Element | null} */
  let restoreTo = null
  /** @type {Element | null} The modal popup that closed last, until focus is brought into line */
  let closedModal = null
  /** @type {Element | null} The popup that opened last, until focus is brought into line */
  let openedPopup = null
  /** @type {WeakSet<Element>} The fields an IME composition is under way in, whose text is the IME's until it ends */
  const composing = new WeakSet()
  /** @type {WeakMap<Element, FieldKnown>} */
  const fieldsKnown = new WeakMap()
  /** @type {ReadonlySet<string>} */
  let statesShown = new Set()
  let drawing = false
  let focusMoved = false
  /**
   * Where focus was last reported to be (the widget may draw focus elsewhere and keep it there, a listbox keeping it on
   * itself while an option is pressed, say: a draw's end reports again only what it hasn't)
   * @type {Ref | null}
   */
  let reported = null
  let stopped = false
  /**
   * Stops watching each frame for the target to be put in a document, while the view drawn last was drawn outside one
   * @type {(() => void) | null}
   */
  let unwatch = null

  /**
   * Reports input: at once, or once the view being drawn is drawn
   * @param {DomInput} input - The input
   * @returns {void}
   */
  const send = (input) => {
    if (stopped) {
      return
    }
    if (input.type === 'composing') {
      const element = elementOf(input.part)
      if (element !== null && input.composing) {
        composing.add(element)
      } else if (element !== null) {
        composing.delete(element)
      }
    }
    if (input.type === 'edited' || input.type === 'textSelected') {
      const element = elementOf(input.part)
      const was = element === null ? undefined : fieldsKnown.get(element)
      if (element !== null && was !== undefined) {
        fieldsKnown.set(element, {
          ...was,
          selection: input.selection,
          value: input.type === 'edited' ? input.value : was.value,
        })
      }
    }
    if (drawing) {
      queued.push(input)
      return
    }
    options.input(input)
  }

  /**
   * The part a node is in, up the composed tree: a node the app put in a slot is in the part that holds the slot
   * @param {Node | null} node - The node
   * @returns {Ref | null} The part, or `null` outside the widget
   */
  const partOf = (node) => {
    for (let at = node; at !== null; at = composedParent(at)) {
      const ref = at instanceof Element ? refs.get(at) : undefined
      if (ref !== undefined) {
        return ref
      }
      if (at === target) {
        return null
      }
    }
    return null
  }

  /**
   * @param {Ref} ref - A part
   * @returns {HTMLElement | null} Its element, if it is drawn
   */
  const elementOf = (ref) => placed.get(keyOf(ref))?.element ?? null

  /**
   * Reports where focus is, if the widget knows otherwise
   * @returns {void}
   */
  const reportFocus = () => {
    const now = partOf(focusedElement(target.ownerDocument))
    if (!sameRef(now, told)) {
      told = now
      reported = now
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
   * Points a part's references to elements outside the widget that have no id at them, by ARIA's element reflection;
   * and an id the app gives (a string) that names no element of the widget's shadow root at the element of that id
   * outside the root, which an id reference can't reach across the boundary and reflection can
   * @param {HTMLElement} element - The part's element
   * @param {Part} part - The part
   * @returns {void}
   */
  const reflect = (element, part) => {
    for (const [name, property, many] of REFLECTED) {
      const value = part.aria[String(name)]
      if (typeof value === 'string' && many === true && String(property) in element) {
        reflectAcross(element, String(property), value)
        continue
      }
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
   * Lets go of a part's element: it is no longer drawn, or is drawn as another element
   * @param {string} key - The part's key
   * @returns {void}
   */
  const release = (key) => {
    const record = placed.get(key)
    if (record === undefined) {
      return
    }
    source.unobserve(record.element)
    if (record.modal !== null) {
      record.modal.undo()
      restoreTo = record.modal.restore
      record.modal = null
    }
    if (isOpenPopover(record.element)) {
      record.element.hidePopover()
    }
  }

  /**
   * Places a part's element, in the view being drawn
   * @param {Part} part - The part
   * @param {HTMLElement} element - Its element
   * @returns {void}
   */
  const place = (part, element) => {
    const ref = refOf(part)
    const key = keyOf(ref)
    const kept = placed.get(key)
    if (kept !== undefined && kept.element !== element) {
      release(key)
    }
    if (kept === undefined || kept.element !== element) {
      refs.set(element, ref)
      source.observe(element)
      placed.set(key, { appeared: true, element, modal: null, part, placed: true })
    } else {
      kept.part = part
      kept.placed = true
    }
    if (part.popup !== null) {
      popups.push(key)
    }
  }

  /**
   * Shows and hides the popups drawn, in tree order, and makes the page modal around a shown modal popup
   * @returns {void}
   */
  const showPopups = () => {
    for (const key of popups) {
      const record = placed.get(key)
      if (record === undefined) {
        continue
      }
      const { element, part } = record
      const open = isOpenPopover(element)
      // Before showing it: showing a popup can move focus into it
      const focused = focusedElement(target.ownerDocument)
      if (!part.hidden && !open && typeof element.showPopover === 'function') {
        element.showPopover()
        openedPopup = element
      } else if (part.hidden && open) {
        element.hidePopover()
      }
      const modal = !part.hidden && part.popup?.modal === true
      if (modal && record.modal === null) {
        const giveBack = inertOutside(element, new Set(live === null ? [] : [live]))
        const unlock = lockScroll(target.ownerDocument)
        const untrap = trapTab(element)
        record.modal = {
          restore: focused,
          undo: () => {
            giveBack()
            unlock()
            untrap()
          },
        }
      } else if (!modal && record.modal !== null) {
        record.modal.undo()
        restoreTo = record.modal.restore
        closedModal = element
        record.modal = null
      }
    }
    source.outside(popups.some((key) => placed.get(key)?.part.hidden === false))
  }

  /**
   * Brings focus into line with the view. A view that gives no part focus leaves focus where it is, except that when a
   * modal popup closed with focus in it (or focus was lost with it), focus goes back to where it was before the popup
   * opened (which may be outside the widget, where no view can name it). Focus in a popup just hidden is still there
   * until the browser moves it off, later. A view giving focus to a popup just opened, modal or not, gives it to what
   * the popup delegates it to (modality.js), as a dialog opening does
   * @param {View} view - The view
   * @returns {void}
   */
  const applyFocus = (view) => {
    const restore = restoreTo
    const closed = closedModal
    const opened = openedPopup
    restoreTo = null
    closedModal = null
    openedPopup = null
    const focused = focusedElement(target.ownerDocument)
    if (view.focus === null) {
      const lost =
        focused === null ||
        focused === target.ownerDocument.body ||
        !focused.isConnected ||
        (closed !== null && composedWithin(closed, focused))
      if (restore instanceof HTMLElement && restore.isConnected && lost) {
        restore.focus()
      }
      return
    }
    const element = elementOf(view.focus)
    if (element === null) {
      return
    }
    // Showing a popup focuses it where it is marked autofocus, before its focus is delegated
    if (element === opened && (focused === element || !sameRef(partOf(focused), view.focus))) {
      focusDelegate(element).focus()
    } else if (!sameRef(partOf(focused), view.focus)) {
      element.focus()
    }
  }

  /**
   * Brings each field's text and selection into line with the view: the text where it differs (not while a composition
   * is under way, whose text is the IME's), and the selection where the view gives one and the field has focus (a
   * field without focus keeps none the person sees)
   * @returns {void}
   */
  const applyFields = () => {
    const focused = focusedElement(target.ownerDocument)
    /** @type {Set<Element>} */
    const drawn = new Set()
    for (const record of placed.values()) {
      drawn.add(record.element)
    }
    for (const { element, part } of placed.values()) {
      const { field } = part
      if (field?.kind === 'rich' && isRichField(element) && !composing.has(element)) {
        applyRich(element, field.selection, focused === element, drawn)
        continue
      }
      if (field === null || !isTextControl(element) || composing.has(element)) {
        continue
      }
      applyField(element, field.value, field.selection, focused === element)
    }
  }

  /**
   * Brings a field's text and selection into line with the view's, as an input under a framework's control is: where
   * the view changed them, or the element holds what it was known to (an edit reported and refused, say); not where
   * the person changed the element since and the view doesn't know yet (Playwright's `fill()` selects the whole text
   * and then inserts the new, as a person replacing it does, and a view drawn in between still has the old)
   * @param {HTMLInputElement | HTMLTextAreaElement} element - The field's element
   * @param {string} value - The view's text
   * @param {TextSelection | null} want - The view's selection, if it gives one
   * @param {boolean} focused - Whether the element has focus (a field without focus keeps no selection the person sees)
   * @returns {void}
   */
  const applyField = (element, value, want, focused) => {
    const was = fieldsKnown.get(element)
    const valueMoved = was?.drawn.value !== value
    const valueKept = was !== undefined && element.value !== was.value && !valueMoved
    const wrote = element.value !== value && !valueKept
    if (wrote) {
      element.value = value
    }
    const selectionMoved = was === undefined || !sameSelection(was.drawn.selection, want)
    const selectionKept = was !== undefined && !sameSelection(selectionOf(element), was.selection) && !selectionMoved
    if (want !== null && focused && (wrote || !selectionKept)) {
      const differs =
        element.selectionStart !== want.start ||
        element.selectionEnd !== want.end ||
        (want.direction !== 'none' && element.selectionDirection !== want.direction)
      if (differs) {
        element.setSelectionRange(want.start, want.end, want.direction)
      }
    }
    fieldsKnown.set(element, {
      drawn: { selection: want, value },
      selection: selectionKept && !wrote ? was.selection : selectionOf(element),
      value: valueKept ? was.value : element.value,
    })
  }

  /**
   * Brings the part the view reveals into view when that part changed or has just appeared, noting where that scrolled
   * what holds it to, so the scrolling isn't taken for a person's
   * @param {View} view - The view
   * @returns {void}
   */
  const applyReveal = (view) => {
    const ref = view.reveal
    const record = ref === null ? undefined : placed.get(keyOf(ref))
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
   * Scrolls each part a widget asked to since the view before, by as far as it asked, noting where that scrolled it
   * to, so the scrolling isn't taken for a person's. After the view is drawn: content it adds may be what the scroll
   * reaches into
   * @returns {void}
   */
  const applyScrolls = () => {
    for (const { part, x, y } of scrolls.splice(0)) {
      const element = elementOf(part)
      if (element === null) {
        continue
      }
      const was = { x: element.scrollLeft, y: element.scrollTop }
      element.scrollBy({ behavior: 'instant', left: x, top: y })
      if (was.x !== element.scrollLeft || was.y !== element.scrollTop) {
        revealedTo.set(element, { x: element.scrollLeft, y: element.scrollTop })
      }
    }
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
    const once = partsOf(view)
      .filter((part) => part.item === null)
      .map((part) => part.states)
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
   * Carries out what a view asks of the page: the placing rule, its popups shown or hidden (the top layer takes only
   * an element in a document), focus, fields, and what it reveals and scrolls
   * @param {View} view - The view drawn
   * @returns {void}
   */
  const inPage = (view) => {
    holdPlaces(target)
    showPopups()
    applyFocus(view)
    applyFields()
    applyReveal(view)
    applyScrolls()
    for (const record of placed.values()) {
      record.appeared = false
    }
  }

  /**
   * Watches each frame for the target to be put in a document, then carries out what the view drawn last asks of the
   * page. Nothing tells an element it was put in a document but a custom element's own `connectedCallback`, and a
   * framework draws a widget into an element it made in a template's document of its own, then moves it into the page
   * @returns {void}
   */
  const watchForPage = () => {
    const { cancelAnimationFrame, requestAnimationFrame } = globalThis
    if (typeof requestAnimationFrame !== 'function') {
      return
    }
    const look = () => {
      if (!target.isConnected) {
        frame = requestAnimationFrame(look)
        return
      }
      unwatch = null
      if (shown !== null) {
        source.follow()
        drawing = true
        try {
          inPage(shown)
        } finally {
          end()
        }
      }
    }
    let frame = requestAnimationFrame(look)
    unwatch = () => {
      cancelAnimationFrame(frame)
    }
  }

  /** @returns {void} */
  const begin = () => {
    source.follow()
    drawing = true
    popups = []
    for (const record of placed.values()) {
      record.placed = false
    }
  }

  /**
   * @param {View} view - The view drawn
   * @returns {void}
   */
  const finish = (view) => {
    shown = view
    told = view.focus
    for (const [key, record] of placed) {
      if (!record.placed) {
        release(key)
        placed.delete(key)
      }
    }
    // Once every part is in its place: an element just made is drawn before what holds it is, and outside the root it
    // will be in, its reflection would find nothing
    for (const record of placed.values()) {
      reflect(record.element, record.part)
    }
    applyHostStates(view)
    unwatch?.()
    unwatch = null
    if (target.isConnected) {
      inPage(view)
    } else {
      watchForPage()
    }
  }

  /**
   * Ends a draw, reporting where focus is if the view drawn says otherwise: focus moved while drawing, or is somewhere
   * not yet reported, as where it was in the widget's elements before it listened (a modal dialog around it focuses
   * into it as it opens, before the framework starts the widget's platform), which no focus event will say
   * @returns {void}
   */
  const end = () => {
    drawing = false
    for (const input of queued.splice(0)) {
      send(input)
    }
    const moved = focusMoved
    focusMoved = false
    if (moved || !sameRef(partOf(focusedElement(target.ownerDocument)), reported)) {
      reportFocus()
    }
  }

  /**
   * @param {Ref} ref - A part drawn for an item
   * @returns {Ref} The outermost part drawn for that item that holds it
   */
  const outermost = (ref) => {
    let at = ref
    for (;;) {
      const element = elementOf(at)
      const parent = element === null ? null : composedParent(element)
      const up = partOf(parent)
      if (up === null || up.item !== ref.item || sameRef(up, at)) {
        return at
      }
      at = up
    }
  }

  /**
   * What of the widget is under a point in the viewport, looking past the elements `past` says to (another widget's
   * item dragged over this one) and those of an item of its own dragged (drawn following the pointer, so over what it
   * is dragged over), measured from the widget's root part
   * @param {number} x - The point, in the viewport
   * @param {number} y - The point
   * @param {(element: Element) => boolean} past - Whether to look past an element under it
   * @param {ItemId | null} dragged - The item of its own dragged, if any
   * @returns {Hit} What is under it
   */
  const hit = (x, y, past, dragged) => {
    const root = shown === null ? null : elementOf(refOf(shown.root))
    const origin = root === null ? { x: 0, y: 0 } : originOf(root)
    const node = target.getRootNode()
    const under = (isShadowRoot(node) ? node : target.ownerDocument).elementsFromPoint(x, y)
    const ref = partOf(
      under.find((element) => !past(element) && (dragged === null || partOf(element)?.item !== dragged)) ?? null,
    )
    const outer = ref !== null && (ref.item ?? null) !== null ? elementOf(outermost(ref)) : null
    const rect = outer === null ? null : outer.getBoundingClientRect()
    return {
      box:
        rect === null
          ? null
          : { height: rect.height, width: rect.width, x: rect.left - origin.x, y: rect.top - origin.y },
      item: ref === null ? null : ref.item,
      part: ref === null ? null : ref.part,
      x: x - origin.x,
      y: y - origin.y,
    }
  }

  return {
    adopt: (view) => {
      if (stopped) {
        return
      }
      begin()
      try {
        for (const part of partsOf(view)) {
          const element = elementById(target, idOf(refOf(part), naming))
          if (element !== null) {
            place(part, element)
          }
        }
        finish(view)
      } finally {
        end()
      }
    },
    begin,
    composing: (element) => composing.has(element),
    effect: (effect) => {
      if (isSourceEffect(effect)) {
        source.effect(effect)
        return true
      }
      if (isScrollBy(effect)) {
        scrolls.push(effect)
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
    end,
    finish,
    hit,
    live: (element) => {
      live = element
    },
    partOf,
    place,
    stop: () => {
      stopped = true
      unwatch?.()
      unwatch = null
      source.stop()
      for (const record of placed.values()) {
        record.modal?.undo()
        record.modal = null
      }
    },
  }
}

/**
 * A widget's ask to scroll a part by `x` and `y` CSS pixels, not as a person scrolls
 * @typedef {Readonly<{ type: 'scrollBy', part: Ref, x: number, y: number }>} ScrollBy
 */

/**
 * @param {unknown} effect - An effect
 * @returns {effect is ScrollBy} Whether it asks to scroll a part
 */
function isScrollBy(effect) {
  if (typeof effect !== 'object' || effect === null || !('type' in effect) || effect.type !== 'scrollBy') {
    return false
  }
  const part = 'part' in effect ? effect.part : null
  return (
    'x' in effect &&
    typeof effect.x === 'number' &&
    'y' in effect &&
    typeof effect.y === 'number' &&
    typeof part === 'object' &&
    part !== null &&
    'part' in part &&
    typeof part.part === 'string'
  )
}

/**
 * A part's attributes, the platform's way: as `attributesOf` gives them in a document drawn by the DOM renderer, for
 * the part as it is in a view
 * @param {Part} part - The part
 * @param {View} view - The view it is in
 * @param {ReadonlySet<string>} anchors - The keys of the parts popups are placed against
 * @param {Readonly<{ naming: Naming, shadow: boolean }>} context - The naming, and whether it is in a shadow root
 * @returns {readonly (readonly [string, string])[]} Each attribute and its value
 */
function partAttributes(part, view, anchors, context) {
  const ref = refOf(part)
  return attributesOf(part, {
    anchor: anchors.has(keyOf(ref)),
    focused: sameRef(view.focus, ref),
    naming: context.naming,
    shadow: context.shadow,
  })
}

export { domPlatform, elementById, focusedElement, partAttributes, partsOf }
