/**
 * Selecting by a box drawn with the pointer: a press on the container away from every item becomes a box once the
 * pointer moves a few pixels, and every item the box meets (`hits`, items()' `inRect`, nested items too) is handed on
 * as it changes. Releasing ends it; cancelling its pending work (`start`, pending()'s, which the app's Escape cancels)
 * or losing the press ends it with nothing selected. The box is handed on in the viewport's coordinates for the app to
 * draw (with the container's Frame, in its own); marquee draws nothing.
 */

/** How far, in pixels, the pointer moves before a press is a box **(P)** */
const THRESHOLD = 4

/**
 * A rectangle in the viewport
 * @typedef {Readonly<{ left: number, top: number, right: number, bottom: number }>} Box
 */

/**
 * @template K
 * @typedef {Readonly<{
 *   element: Element,
 *   itemOf: (target: EventTarget | null) => unknown,
 *   hits: (box: Box) => readonly K[],
 *   onBox: (box: Box | undefined, keys: readonly K[], phase: 'moving' | 'ended' | 'cancelled') => void,
 *   start?: () => Readonly<{ signal: AbortSignal, done: () => void }>,
 * }>} MarqueeOptions
 */

/**
 * Lets a box select
 * @template K
 * @param {MarqueeOptions<K>} options - The container; the item an element is in (a press on one is not a box); the
 *   items a box meets; hearing the box and its items as the pointer moves (`moving`), once it is let go (`ended`, the
 *   box none) or called off (`cancelled`, no items); and starting pending work for each box, which cancelling cancels
 * @returns {() => void} Stopping; a box under way is cancelled
 */
function marquee({ element, hits, itemOf, onBox, start }) {
  /** @type {{ pointer: number, from: Readonly<{ x: number, y: number }>, moved: boolean,
   *   work?: Readonly<{ signal: AbortSignal, done: () => void }> | undefined } | undefined} */
  let press = undefined
  /** @type {readonly K[]} */
  const none = []
  /** @type {Document | undefined} */
  let page = undefined
  const unlisten = () => {
    page?.removeEventListener('pointermove', moved, { capture: true })
    page?.removeEventListener('pointerup', released, { capture: true })
    page?.removeEventListener('pointercancel', released, { capture: true })
    page = undefined
  }
  // Heard on the element's document as it is pressed, which a framework's template element changes once placed
  const listen = () => {
    unlisten()
    page = element.ownerDocument
    page.addEventListener('pointermove', moved, { capture: true })
    page.addEventListener('pointerup', released, { capture: true })
    page.addEventListener('pointercancel', released, { capture: true })
  }
  /**
   * @param {'ended' | 'cancelled'} phase - How it ends
   * @param {readonly K[]} keys - What it selected
   * @returns {void}
   */
  const finish = (phase, keys) => {
    const done = press
    press = undefined
    unlisten()
    done?.work?.done()
    if (done?.moved === true) {
      onBox(undefined, keys, phase)
    }
  }
  /** @type {readonly K[]} */
  let last = none
  /**
   * @param {Event} event - A pointerdown
   * @returns {void}
   */
  const down = (event) => {
    if (!(event instanceof PointerEvent) || event.button !== 0 || itemOf(event.target) !== undefined) {
      return
    }
    press = { from: { x: event.clientX, y: event.clientY }, moved: false, pointer: event.pointerId }
    last = none
    listen()
  }
  /**
   * @param {Event} event - A pointermove, anywhere
   * @returns {void}
   */
  const moved = (event) => {
    if (!(event instanceof PointerEvent) || press?.pointer !== event.pointerId) {
      return
    }
    const { from } = press
    if (!press.moved && Math.hypot(event.clientX - from.x, event.clientY - from.y) < THRESHOLD) {
      return
    }
    if (!press.moved) {
      press.moved = true
      const gesture = press
      gesture.work = start?.()
      gesture.work?.signal.addEventListener('abort', () => {
        if (press === gesture) {
          finish('cancelled', none)
        }
      })
    }
    event.preventDefault()
    /** @type {Box} */
    const box = {
      bottom: Math.max(from.y, event.clientY),
      left: Math.min(from.x, event.clientX),
      right: Math.max(from.x, event.clientX),
      top: Math.min(from.y, event.clientY),
    }
    last = hits(box)
    onBox(box, last, 'moving')
  }
  /**
   * @param {Event} event - A pointerup or pointercancel, anywhere
   * @returns {void}
   */
  const released = (event) => {
    if (event instanceof PointerEvent && press?.pointer === event.pointerId) {
      if (event.type === 'pointerup') {
        finish('ended', last)
      } else {
        finish('cancelled', none)
      }
    }
  }
  element.addEventListener('pointerdown', down)
  return () => {
    element.removeEventListener('pointerdown', down)
    finish('cancelled', none)
  }
}

export { marquee }
