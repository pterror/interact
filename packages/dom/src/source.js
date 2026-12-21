/**
 * The DOM's input source: listens on what a renderer draws into, and reports DOM events as normalized input with the
 * part they hit, gamepad buttons while focus is in it, the keyboard lost when the window loses focus, and the
 * platform's facts (focus moved, scrolled, measured, resized). It carries out the renderer
 * operations a widget asks for as effects: pointer capture, suppressing the activation (the click) of a pointer's
 * release that ends a drag, and keeping the platform's default for the event being handled.
 */

import { isTextControl, keyInput, pointerInput, selectionOf, typedText, wheelInput } from './input.js'
import { isShadowRoot } from './modality.js'
import { padButtons } from './pads.js'
import { isRichField, richEdit, richSelection, richText } from './rich.js'

/** @import { Ref } from '@pterror/interact-behavior/view' */
/** @import { DomInput, PointerInput } from './input.js' */

/**
 * What the source listens on and reports to. `partOf` hit-tests a node, and `elementOf` gives a part's element;
 * `origin` is where points are measured from, in the viewport; `focusChanged` hears that focus moved to somewhere other
 * than another part (the renderer compares it with its view); `revealed` says whether a part's scroll offset is where
 * the renderer scrolled it to (else a person scrolled it); `measure` reports parts' extents and the window's size;
 * `now` is the host's clock, which says when each input from a device happened
 * @typedef {Readonly<{
 *   target: Element | ShadowRoot,
 *   send: (input: DomInput) => void,
 *   partOf: (node: Node | null) => Ref | null,
 *   elementOf: (ref: Ref) => Element | null,
 *   origin: () => Readonly<{ x: number, y: number }>,
 *   focusChanged: () => void,
 *   revealed: (element: Element) => boolean,
 *   measure: boolean,
 *   now: () => number,
 * }>} SourceOptions
 */

/**
 * A renderer operation a widget asks for: capturing a pointer to the element it pressed (Pointer Events' pointer
 * capture) and letting it go; swallowing the click a pointer's release makes, or made, so that release activates
 * nothing (a drag that ends with it); keeping the platform's default for the event being handled; and moving focus out
 * of the widget, to the first element after it in the page's tab order (`forward`) or the last before it
 * @typedef {Readonly<{ type: 'setPointerCapture' | 'releasePointerCapture' | 'suppressActivation', pointer: number }>
 *   | Readonly<{ type: 'preventDefault' }>
 *   | Readonly<{ type: 'focusBeside', forward: boolean }>} SourceEffect
 */

/**
 * @param {unknown} effect - An effect
 * @returns {effect is SourceEffect} Whether a source carries it out
 */
function isSourceEffect(effect) {
  if (typeof effect !== 'object' || effect === null || !('type' in effect)) {
    return false
  }
  switch (effect.type) {
    case 'setPointerCapture':
    case 'releasePointerCapture':
    case 'suppressActivation': {
      return 'pointer' in effect && typeof effect.pointer === 'number'
    }
    case 'preventDefault': {
      return true
    }
    case 'focusBeside': {
      return 'forward' in effect && typeof effect.forward === 'boolean'
    }
    default: {
      return false
    }
  }
}

/** What can take focus by Tab, short of tabindex -1, being disabled or hidden */
const TABBABLE =
  'a[href], area[href], button, input:not([type="hidden"]), select, textarea, iframe, summary, [contenteditable=""], [contenteditable="true"], [tabindex]'

/**
 * @param {Element} element - An element
 * @returns {boolean} Whether Tab can reach it
 */
function tabbable(element) {
  return (
    element instanceof HTMLElement &&
    element.tabIndex >= 0 &&
    !element.matches(':disabled') &&
    element.closest('[inert]') === null &&
    element.getClientRects().length > 0
  )
}

/**
 * The element Tab would reach first after a widget, or last before it: of those in its document, and in the shadow
 * roots that are open within it, the nearest in tree order outside it (by the outermost host it is drawn in, when it
 * is in a shadow root). Positive tabindexes, which reorder Tab, are taken in tree order
 * @param {Element | ShadowRoot} target - Where the widget is drawn
 * @param {boolean} forward - After it, else before it
 * @returns {HTMLElement | null} The element, if any
 */
function besideOf(target, forward) {
  /** @type {Node} */
  let outer = target instanceof ShadowRoot ? target.host : target
  for (let root = outer.getRootNode(); root instanceof ShadowRoot; root = outer.getRootNode()) {
    outer = root.host
  }
  /**
   * @param {Document | ShadowRoot} root - Where to look
   * @returns {readonly Element[]} The elements Tab reaches in it, in tree order, those in open shadow roots in place
   */
  const within = (root) =>
    [...root.querySelectorAll('*')].flatMap((one) => [
      ...(one.matches(TABBABLE) && tabbable(one) ? [one] : []),
      ...(one.shadowRoot === null ? [] : within(one.shadowRoot)),
    ])
  const all = within(outer.ownerDocument ?? document).filter((one) => !outer.contains(hostOf(one)))
  /**
   * @param {Element} one - An element
   * @returns {boolean} Whether it comes after the widget
   */
  const after = (one) => (outer.compareDocumentPosition(hostOf(one)) & Node.DOCUMENT_POSITION_FOLLOWING) !== 0
  const found = forward ? all.find((one) => after(one)) : all.findLast((one) => !after(one))
  return found instanceof HTMLElement ? found : null
}

/**
 * @param {Element} element - An element
 * @returns {Element} The outermost host it is drawn in, or itself in the light DOM
 */
function hostOf(element) {
  /** @type {Element} */
  let at = element
  for (let root = at.getRootNode(); root instanceof ShadowRoot; root = at.getRootNode()) {
    at = root.host
  }
  return at
}

/**
 * @param {Node} node - A node
 * @returns {boolean} Whether it is inert: in an element marked inert, up the composed tree (as a modal popup opened
 *   elsewhere makes it, modality.js)
 */
function isInert(node) {
  /** @type {Node | null} */
  let at = node
  while (at !== null) {
    if (at instanceof Element && at.hasAttribute('inert')) {
      return true
    }
    at = isShadowRoot(at) ? at.host : at.parentNode
  }
  return false
}

/**
 * @param {Event} event - An event
 * @returns {Node | null} The node it happened on, inside any shadow roots
 */
function origin(event) {
  const [first] = event.composedPath()
  return first instanceof Node ? first : null
}

/**
 * This input source (docs/architecture.md, Input): given what it listens on and where its normalized input goes, it
 * reports the DOM's events as that input until it is stopped
 * @typedef {(options: SourceOptions) => Readonly<{ stop: () => void }>} InputSource
 */

/**
 * Listens on a target, and reports its input
 * @param {SourceOptions} options - What it listens on and reports to
 * @returns {Readonly<{
 *   effect: (effect: SourceEffect) => void,
 *   follow: () => void,
 *   observe: (element: Element) => void,
 *   unobserve: (element: Element) => void,
 *   outside: (listening: boolean) => void,
 *   stop: () => void,
 * }>} Carrying out an effect; following the target to the document it is in now; measuring an element or no longer; hearing presses outside the target (while a popup is
 *   shown), or no longer; and stopping
 */
function inputSource(options) {
  const { partOf, send, target } = options
  /**
   * The document the target is in, and its window, as listened to: the target's own may change after the source
   * starts (Solid makes elements in a template's document of its own, and the app moves them into the page's), and the
   * source follows it (`follow`)
   */
  let document = target.ownerDocument
  let window = document.defaultView
  /** @type {(() => void)[]} */
  const around = []
  /** @type {Map<number, Element>} */
  const pressed = new Map()
  /** @type {(() => void)[]} */
  const stops = []
  /** @type {Event | null} */
  let handling = null
  /**
   * The pointers whose release activates nothing
   * @type {Set<number>}
   */
  const suppressed = new Set()
  let outsideListening = false
  let stopped = false

  /**
   * The latest size measured of each element whose measuring is not yet reported. A report draws the widget again,
   * which can resize or add parts no deeper than those just measured, and ResizeObserver holds such changes over as an
   * error ("loop completed with undelivered notifications"); so reports wait for the next frame
   * @type {Map<Element, ResizeObserverSize>}
   */
  const measuredSizes = new Map()
  let reportAsked = false
  const report = () => {
    reportAsked = false
    const sizes = [...measuredSizes]
    measuredSizes.clear()
    if (stopped) {
      return
    }
    for (const [element, size] of sizes) {
      const ref = partOf(element)
      if (ref !== null && element.isConnected) {
        send({ height: size.blockSize, item: ref.item, part: ref.part, type: 'measured', width: size.inlineSize })
      }
    }
  }
  const observer =
    options.measure && typeof ResizeObserver === 'function'
      ? new ResizeObserver((/** @type {readonly ResizeObserverEntry[]} */ entries) => {
          for (const { borderBoxSize, target: element } of entries) {
            const [size] = borderBoxSize
            if (size !== undefined) {
              measuredSizes.set(element, size)
            }
          }
          if (!reportAsked && measuredSizes.size > 0) {
            reportAsked = true
            ;(window ?? globalThis).requestAnimationFrame(report)
          }
        })
      : null

  /**
   * Listens for an event for as long as the source runs, noting the event being handled
   * @param {EventTarget} on - What to listen on
   * @param {string} type - The event
   * @param {(event: Event) => void} listener - The listener
   * @param {Readonly<{ capture?: boolean, passive?: boolean }>} [how] - How
   * @param {boolean} [aroundTarget] - Whether it is on the target's document or window, heard until the target moves
   * @returns {void}
   */
  const listen = (on, type, listener, how, aroundTarget = false) => {
    /** @param {Event} event - The event */
    const heard = (event) => {
      if (stopped) {
        return
      }
      if (on === target) {
        follow()
      }
      const before = handling
      handling = event
      try {
        listener(event)
      } finally {
        handling = before
      }
    }
    on.addEventListener(type, heard, how)
    ;(aroundTarget ? around : stops).push(() => {
      on.removeEventListener(type, heard, how)
    })
  }

  /**
   * The part under a point
   * @param {number} x - The point, in the viewport
   * @param {number} y - The point
   * @returns {Ref | null} The part
   */
  const partAt = (x, y) => {
    const root = target.getRootNode()
    return partOf((isShadowRoot(root) ? root : document).elementFromPoint(x, y))
  }

  /**
   * Reports pointer input: what it is on, which for a captured pointer (whose events all go to the element that
   * captured it) is what is under it. Uncaptured, the event's own path says: Chrome's `elementFromPoint` over text the
   * app put in a slot gives the shadow root's host, not the slot.
   * @param {PointerEvent} event - The event
   * @param {PointerInput['phase']} phase - What happened
   * @returns {void}
   */
  const pointer = (event, phase) => {
    const captured =
      (phase === 'move' || phase === 'up') &&
      event.target instanceof Element &&
      event.target.hasPointerCapture(event.pointerId)
    const hit = captured ? partAt(event.clientX, event.clientY) : partOf(origin(event))
    if (phase === 'down' && event.target instanceof Element) {
      pressed.set(event.pointerId, event.target)
    }
    send(pointerInput(event, phase, hit, options.origin(), options.now()))
  }

  /**
   * A press in the document outside the target: a press on no part. While the target is inert, a modal popup opened
   * elsewhere is the only one that takes input (the APG's modal dialog), and a press is in it, not outside the target
   * @param {PointerEvent} event - The press
   * @returns {void}
   */
  const outsidePress = (event) => {
    const host = isShadowRoot(target) ? target.host : target
    if (!stopped && !event.composedPath().includes(host) && !isInert(host)) {
      send(pointerInput(event, 'down', null, options.origin(), options.now()))
    }
  }

  /**
   * Hears pointer input
   * @param {PointerInput['phase']} phase - What it is
   * @returns {(event: Event) => void} The listener
   */
  const pointerListener = (phase) => (event) => {
    if (event instanceof PointerEvent) {
      if (phase === 'lost') {
        pressed.delete(event.pointerId)
      }
      pointer(event, phase)
    }
  }

  /**
   * Hears a key event, unless what it happened in took it first (`preventDefault`): a widget drawn in the target's
   * content, as a dialog in a dialog, whose Escape closes only the one it is in
   * @param {Event} event - The event
   * @returns {void}
   */
  const keyListener = (event) => {
    if (!(event instanceof KeyboardEvent) || event.defaultPrevented) {
      return
    }
    const now = options.now()
    send(keyInput(event, now))
    const text = event.type === 'keydown' ? typedText(event) : null
    if (text !== null) {
      send({ now, text, type: 'text' })
    }
  }

  /**
   * Focus moved in or out. Moving to another part is the `focusin` that follows
   * @param {Event} event - The event
   * @returns {void}
   */
  const focusMoved = (event) => {
    const to = event instanceof FocusEvent ? event.relatedTarget : null
    if (event.type === 'focusout' && to instanceof Node && partOf(to) !== null) {
      return
    }
    options.focusChanged()
  }

  listen(target, 'keydown', keyListener)
  listen(target, 'keyup', keyListener)
  listen(target, 'pointerdown', pointerListener('down'))
  listen(target, 'pointermove', pointerListener('move'))
  listen(target, 'pointerup', pointerListener('up'))
  listen(target, 'pointercancel', pointerListener('cancel'))
  listen(target, 'lostpointercapture', pointerListener('lost'))
  listen(
    target,
    'wheel',
    (event) => {
      if (event instanceof WheelEvent) {
        send(wheelInput(event, partOf(origin(event)), window?.innerHeight ?? 0, options.now()))
      }
    },
    { passive: true },
  )
  listen(target, 'focusin', focusMoved)
  listen(target, 'focusout', focusMoved)

  /**
   * The field an event happened on, as its part and element: a part's own `input` or `textarea`
   * @param {Event} event - The event
   * @returns {Readonly<{ ref: Ref, element: HTMLInputElement | HTMLTextAreaElement }> | null} The field, or `null`
   */
  const fieldOf = (event) => {
    const element = origin(event)
    const ref = element instanceof Element ? partOf(element) : null
    return isTextControl(element) && ref !== null && options.elementOf(ref) === element ? { element, ref } : null
  }
  listen(target, 'input', (event) => {
    const field = fieldOf(event)
    if (field !== null) {
      // Read off the event, not by class: not every DOM has InputEvent as a global
      const inputType = 'inputType' in event && typeof event.inputType === 'string' ? event.inputType : 'insertText'
      const composing = 'isComposing' in event && event.isComposing === true
      const { element, ref } = field
      send({ composing, inputType, part: ref, selection: selectionOf(element), type: 'edited', value: element.value })
    }
  })
  for (const type of ['compositionstart', 'compositionend']) {
    listen(target, type, (event) => {
      const field = fieldOf(event)
      if (field !== null) {
        send({ composing: type === 'compositionstart', part: field.ref, type: 'composing' })
      }
    })
  }

  /**
   * The rich field an event happened in, as its part and element
   * @param {Node | null} node - Where it happened
   * @returns {Readonly<{ ref: Ref, element: HTMLElement }> | null} The field, or `null`
   */
  const richAt = (node) => {
    for (let at = node; at !== null; at = at.parentNode) {
      if (isRichField(at)) {
        const ref = partOf(at)
        return ref !== null && options.elementOf(ref) === at ? { element: at, ref } : null
      }
    }
    return null
  }
  /**
   * A rich field's text and selection as the DOM has them now, reported as an edit
   * @param {Readonly<{ ref: Ref, element: HTMLElement }>} rich - The field
   * @param {string} inputType - The kind of edit
   * @param {boolean} composing - Whether a composition is under way
   * @returns {void}
   */
  const richEdited = (rich, inputType, composing) => {
    const value = richText(rich.element)
    const selection = richSelection(rich.element) ?? { direction: 'none', end: value.length, start: value.length }
    send({ composing, inputType, part: rich.ref, selection, type: 'edited', value })
  }
  // A rich field's edits are made by the widget, from what the platform says it is about to do: the platform makes
  // only a composition's (which it can't be kept from making), reported as they are made. The text read is the one the
  // last view drew, since every renderer draws a view before the next event is handled
  listen(target, 'beforeinput', (event) => {
    const rich = richAt(origin(event))
    if (rich === null || !(event instanceof InputEvent)) {
      return
    }
    const { inputType } = event
    if (inputType.includes('Composition') || !event.cancelable) {
      return
    }
    event.preventDefault()
    const edit = richEdit(rich.element, event)
    if (edit === null) {
      richEdited(rich, inputType, false)
      return
    }
    send({ composing: false, inputType, part: rich.ref, selection: edit.selection, type: 'edited', value: edit.value })
  })
  listen(target, 'input', (event) => {
    const rich = richAt(origin(event))
    if (rich !== null) {
      const inputType = 'inputType' in event && typeof event.inputType === 'string' ? event.inputType : 'insertText'
      richEdited(rich, inputType, 'isComposing' in event && event.isComposing === true)
    }
  })
  for (const type of ['compositionstart', 'compositionend']) {
    listen(target, type, (event) => {
      const rich = richAt(origin(event))
      if (rich === null) {
        return
      }
      // What the composition left, whether or not an `input` said so before it ended
      if (type === 'compositionend') {
        richEdited(rich, 'insertCompositionText', false)
      }
      send({ composing: type === 'compositionstart', part: rich.ref, type: 'composing' })
    })
  }
  for (const type of ['select', 'selectionchange']) {
    listen(target, type, (event) => {
      const field = fieldOf(event)
      if (field !== null) {
        send({ part: field.ref, selection: selectionOf(field.element), type: 'textSelected' })
      }
    })
  }
  listen(
    target,
    'scroll',
    (event) => {
      const element = event.target
      const ref = element instanceof Element ? partOf(element) : null
      if (!(element instanceof Element) || ref === null || options.elementOf(ref) !== element) {
        return
      }
      send({
        byPerson: !options.revealed(element),
        item: ref.item,
        part: ref.part,
        type: 'scrolled',
        x: element.scrollLeft,
        y: element.scrollTop,
      })
    },
    { capture: true, passive: true },
  )
  /**
   * Whether a click is one whose activation is suppressed, which it then uses up. A click names its pointer where the
   * platform makes it a PointerEvent; where it doesn't, it is taken as any suppressed pointer's
   * @param {Event} event - The click
   * @returns {boolean} Whether it is
   */
  const swallows = (event) => {
    if (event instanceof PointerEvent) {
      return suppressed.delete(event.pointerId)
    }
    const any = suppressed.size > 0
    suppressed.clear()
    return any
  }

  /**
   * Listens on the document the target is in and its window, until the target moves to another
   * @param {Document} on - The document
   * @returns {void}
   */
  const listenAround = (on) => {
    const view = on.defaultView
    listen(
      on,
      'selectionchange',
      () => {
        let focused = on.activeElement
        while (focused?.shadowRoot?.activeElement !== null && focused?.shadowRoot?.activeElement !== undefined) {
          focused = focused.shadowRoot.activeElement
        }
        const rich = isRichField(focused) ? richAt(focused) : null
        const selection = rich === null ? null : richSelection(rich.element)
        if (rich !== null && selection !== null) {
          send({ part: rich.ref, selection, type: 'textSelected' })
        }
      },
      {},
      true,
    )
    if (view === null) {
      return
    }
    listen(
      view,
      'blur',
      (event) => {
        if (event.target === view) {
          send({ now: options.now(), type: 'keyboardLost' })
        }
      },
      {},
      true,
    )
    around.push(
      padButtons({
        now: options.now,
        reporting: () => {
          const focused = isShadowRoot(target) ? target.activeElement : on.activeElement
          return focused !== null && (isShadowRoot(target) || target.contains(focused))
        },
        send,
        window: view,
      }),
    )
    listen(
      view,
      'click',
      (event) => {
        if (swallows(event)) {
          event.preventDefault()
          event.stopPropagation()
        }
      },
      { capture: true },
      true,
    )
    listen(
      view,
      'pointerdown',
      (event) => {
        if (event instanceof PointerEvent) {
          suppressed.delete(event.pointerId)
        }
      },
      { capture: true },
      true,
    )
    if (options.measure) {
      listen(
        view,
        'resize',
        () => {
          send({ height: view.innerHeight, type: 'resized', width: view.innerWidth })
        },
        {},
        true,
      )
    }
  }

  /**
   * Moves what the source hears around the target to the document the target is in now, if it moved
   * @returns {void}
   */
  function follow() {
    const now = target.ownerDocument
    if (now === document || stopped) {
      return
    }
    for (const stop of around.splice(0)) {
      stop()
    }
    document.removeEventListener('pointerdown', outsidePress, true)
    document = now
    window = now.defaultView
    listenAround(now)
    if (outsideListening) {
      now.addEventListener('pointerdown', outsidePress, true)
    }
  }

  listenAround(document)
  return {
    effect: (effect) => {
      switch (effect.type) {
        case 'setPointerCapture': {
          const element = pressed.get(effect.pointer)
          if (element?.isConnected === true) {
            element.setPointerCapture(effect.pointer)
          }
          return
        }
        case 'releasePointerCapture': {
          const element = pressed.get(effect.pointer)
          if (element?.hasPointerCapture(effect.pointer) === true) {
            element.releasePointerCapture(effect.pointer)
          }
          return
        }
        case 'suppressActivation': {
          const { pointer: suppressedPointer } = effect
          suppressed.add(suppressedPointer)
          window?.setTimeout(() => {
            suppressed.delete(suppressedPointer)
          }, 0)
          return
        }
        case 'preventDefault': {
          handling?.preventDefault()
          return
        }
        case 'focusBeside': {
          besideOf(target, effect.forward)?.focus()
        }
      }
    },
    observe: (element) => {
      observer?.observe(element)
    },
    follow,
    outside: (listening) => {
      if (listening === outsideListening) {
        return
      }
      outsideListening = listening
      if (listening) {
        document.addEventListener('pointerdown', outsidePress, true)
      } else {
        document.removeEventListener('pointerdown', outsidePress, true)
      }
    },
    stop: () => {
      stopped = true
      for (const stop of [...stops.splice(0), ...around.splice(0)]) {
        stop()
      }
      document.removeEventListener('pointerdown', outsidePress, true)
      observer?.disconnect()
    },
    unobserve: (element) => {
      observer?.unobserve(element)
    },
  }
}

export { inputSource, isSourceEffect }
