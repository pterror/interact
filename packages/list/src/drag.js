/**
 * Dragging an item to another place with the pointer. A press becomes a drag once the pointer moves a few pixels;
 * where it would land is asked again whenever the pointer moves, anything scrolls under it or the drawn keys change;
 * the click that ends a drag is swallowed, so it doesn't also pick. Where it lands is whatever the Gap answers and the
 * drop takes: next to another item in a list (`{ target, after }`, which a Reorder moves to), at a point in a container
 * (`{ target, point }`), into another container; drag reads only the landing's `target`, the item or container it
 * lands by, and lands nowhere when that is the dragged item itself. A drag under way is cancelled when its pending work
 * is (`start`, pending()'s), so the app's Escape cancels it as it cancels anything pending. The dragged key is tracked while the drag lasts, so
 * a list that draws its tracked keys keeps it drawn, and the drag is cancelled if the list removes it (the tracked key
 * moves off it). A drop ends once the drop answers, whether it applied the change, refused it or failed. A press
 * lasts only while its button is held: a release anywhere ends it (dropping a drag), and a cancel, the pointer's
 * capture being lost or a move with the button up let it go (cancelling a drag).
 */

/** How far, in pixels, the pointer moves before a press is a drag */
const THRESHOLD = 4

/**
 * Where a drag would land: by an item or container (`target`), and anything else the drop reads (in a list, `after`)
 * @template K
 * @typedef {Readonly<{ target: K }>} Landing
 */

/**
 * A drag under way: what is dragged, and where it would land
 * @template K
 * @template {Landing<K>} L
 * @typedef {Readonly<L & { key: K }>} Dragging
 */

/**
 * A point in the viewport, in CSS pixels
 * @typedef {Readonly<{ x: number, y: number }>} Point
 */

/**
 * The drag a question is about: the key dragged and where the pointer was pressed. One drag asks with the same record
 * each time, and no other drag asks with it
 * @template K
 * @typedef {Readonly<{ key: K, from: Point }>} Pressed
 */

/**
 * Where the pointer is in a drag, and how the drag stands: `moving`, then `dropped` (before the drop is called) or
 * `cancelled`, then `ended`, each of the last three once. `ended` comes once the drop has answered, or once every
 * listener has heard the change that cancelled the drag, so what is drawn then is the list as it is, reordered or not
 * @template K
 * @typedef {Readonly<{ key: K, from: Point, point: Point, phase: 'moving' | 'dropped' | 'cancelled' | 'ended' }>}
 *   Motion
 */

/**
 * Moving an item where it landed. It answers `true` once the items are as the move left them and every listener to
 * them has heard, `false` if it won't move it; at once or later. A failure is taken as `false`. A list's Reorder is one:
 * `(key, { target, after }) => reorder(key, target, after)`
 * @template K
 * @template {Landing<K>} L
 * @typedef {(key: K, at: Readonly<L>) => PromiseLike<boolean> | boolean} Drop
 */

/**
 * Starting a piece of pending work, which the app may cancel (pending()'s `start`)
 * @typedef {() => Readonly<{ signal: AbortSignal, done: () => void }>} Start
 */

/**
 * A press, and the drag it may become, with its pending work once it is a drag
 * @template K
 * @template {Landing<K>} L
 * @typedef {{ pressed: Pressed<K>, pointer: number, moved: boolean, at: Dragging<K, L> | undefined, to: L | undefined,
 *   point: Point, work?: Readonly<{ signal: AbortSignal, done: () => void }> | undefined }} Press
 */

/**
 * @template K
 * @template {Landing<K>} L
 * @typedef {Readonly<{
 *   element: Element,
 *   rendered: Readonly<{ watch: (listener: () => void) => () => void }>,
 *   dragged: Readonly<{ get: () => K | undefined, set: (key: K | undefined) => void,
 *     watch: (listener: () => void) => () => void }>,
 *   itemOf: (target: EventTarget | null) => Readonly<{ key: K }> | undefined,
 *   gap: (point: Point, drag: Pressed<K>) => L | undefined,
 *   drop: Drop<K, L>,
 *   onDrag: (drag: NoInfer<Dragging<K, L>> | undefined, motion: Motion<K>) => void,
 *   start?: Start,
 * }>} DragOptions
 */

/**
 * Lets items be dragged
 * @template K
 * @template {Landing<K>} L
 * @param {DragOptions<K, L>} options - Where items are; hearing the keys drawn change; a key the list tracks (set to
 *   the dragged key, and none when the drag ends), to track the dragged key with; the item an element is in; where a
 *   drag at a point would land (none: no answer there, the last one stands; by the dragged item itself: nowhere);
 *   moving an item where it landed; showing where the drag would land (none: nowhere, or no longer moving) with where
 *   the pointer is and how the drag stands; and starting pending work for each drag, which cancelling cancels it
 *   (pending()'s `start`; left out, only the pointer cancels it)
 * @returns {() => void} Stops; a drag under way is cancelled and ended, and a drop waiting for its answer ended
 */
function drag({ dragged, drop: land, element, gap, itemOf, onDrag, rendered, start }) {
  /** @type {Press<K, L> | undefined} */
  let press = undefined
  /**
   * A drag dropped or cancelled whose `ended` hasn't come yet
   * @type {Readonly<Press<K, L>> | undefined}
   */
  let ending = undefined
  let swallow = false
  /** @type {Element | undefined} */
  let captor = undefined

  /**
   * @param {Readonly<Press<K, L>>} gesture - The drag
   * @param {Motion<K>['phase']} phase - How it stands
   * @returns {void}
   */
  const show = (gesture, phase) => {
    const { from, key } = gesture.pressed
    onDrag(phase === 'moving' ? gesture.at : undefined, { from, key, phase, point: gesture.point })
  }

  /**
   * Ends the drag waiting for its end, if there is one
   * @param {Readonly<Press<K, L>>} [only] - Only if it is this drag
   * @returns {void}
   */
  const end = (only) => {
    if (ending === undefined || (only !== undefined && ending !== only)) {
      return
    }
    const gesture = ending
    ending = undefined
    gesture.work?.done()
    dragged.set(undefined)
    show(gesture, 'ended')
  }

  /**
   * Ends a drag waiting for its end once every listener has heard what is under way now
   * @param {Readonly<Press<K, L>>} gesture - The drag
   * @returns {void}
   */
  const endSoon = (gesture) => {
    if (ending !== gesture) {
      return
    }
    queueMicrotask(() => {
      end(gesture)
    })
  }

  /**
   * @param {Readonly<Press<K, L>>} gesture - The drag
   * @returns {void}
   */
  const cancel = (gesture) => {
    swallow = true
    show(gesture, 'cancelled')
    ending = gesture
  }

  /**
   * @param {Event} event - A pointerdown
   * @returns {void}
   */
  const down = (event) => {
    const item = itemOf(event.target)
    if (!(event instanceof PointerEvent) || event.button !== 0 || item === undefined) {
      return
    }
    end()
    listen()
    swallow = false
    const point = { x: event.clientX, y: event.clientY }
    press = {
      at: undefined,
      moved: false,
      point,
      pointer: event.pointerId,
      pressed: { from: point, key: item.key },
      to: undefined,
    }
    // The pressed element, not the container, until a drag starts: a click goes to the element both the press and
    // release were on. A drag moves it to the container, which outlasts the dragged item's element.
    if (event.target instanceof Element) {
      captor = event.target
      captor.setPointerCapture(event.pointerId)
    }
  }

  /**
   * Lets go of the press without dropping it
   * @param {Event} event - A pointer event for it
   * @returns {void}
   */
  const lost = (event) => {
    if (!(event instanceof PointerEvent) || press?.pointer !== event.pointerId) {
      return
    }
    if (event.type === 'lostpointercapture' && event.target !== captor) {
      return
    }
    const gone = press
    press = undefined
    if (gone.moved) {
      cancel(gone)
      end(gone)
    }
  }

  /**
   * Asks where the drag would land, with the pointer where it last was
   * @returns {void}
   */
  const aim = () => {
    if (press?.moved !== true) {
      return
    }
    const { key } = press.pressed
    const found = gap(press.point, press.pressed)
    if (found !== undefined) {
      press.to = found.target === key ? undefined : found
      press.at = press.to === undefined ? undefined : { ...press.to, key }
    }
    show(press, 'moving')
  }

  /**
   * @param {Event} event - A pointermove
   * @returns {void}
   */
  const moved = (event) => {
    if (!(event instanceof PointerEvent) || press?.pointer !== event.pointerId) {
      return
    }
    if (event.buttons % 2 === 0) {
      lost(event)
      return
    }
    const { from } = press.pressed
    if (!press.moved && Math.hypot(event.clientX - from.x, event.clientY - from.y) < THRESHOLD) {
      return
    }
    if (!press.moved) {
      press.moved = true
      const gesture = press
      gesture.work = start?.()
      gesture.work?.signal.addEventListener('abort', () => {
        if (press === gesture) {
          press = undefined
          cancel(gesture)
          end(gesture)
        }
      })
      dragged.set(press.pressed.key)
      captor = element
      element.setPointerCapture(event.pointerId)
    }
    event.preventDefault()
    press.point = { x: event.clientX, y: event.clientY }
    aim()
  }

  /**
   * @param {Readonly<Press<K, L>>} dropped - The drag
   * @param {L} at - Where it lands
   * @returns {void}
   */
  const drop = (dropped, at) => {
    ending = dropped
    const answered = () => {
      endSoon(dropped)
    }
    /** @type {PromiseLike<boolean> | boolean} */
    let answer
    try {
      answer = land(dropped.pressed.key, at)
    } catch {
      answered()
      return
    }
    if (typeof answer === 'boolean') {
      answered()
    } else {
      void Promise.resolve(answer).then(answered, answered)
    }
  }

  /**
   * @param {Event} event - A pointerup, anywhere
   * @returns {void}
   */
  const released = (event) => {
    if (!(event instanceof PointerEvent) || press?.pointer !== event.pointerId) {
      return
    }
    const done = press
    press = undefined
    if (!done.moved) {
      return
    }
    swallow = true
    show(done, 'dropped')
    if (done.to === undefined) {
      ending = done
      end(done)
    } else {
      drop(done, done.to)
    }
  }

  /**
   * @param {Event} event - A click
   * @returns {void}
   */
  const clicked = (event) => {
    if (swallow) {
      swallow = false
      event.stopPropagation()
      event.preventDefault()
    }
  }

  /** @type {Document | undefined} */
  let page = undefined
  const unlisten = () => {
    page?.removeEventListener('scroll', aim, { capture: true })
    page?.removeEventListener('pointerup', released, { capture: true })
    page?.removeEventListener('pointercancel', lost, { capture: true })
    page?.removeEventListener('lostpointercapture', lost, { capture: true })
    page = undefined
  }
  // The page is the element's document when it is pressed: an element made before it is put in a page (from a
  // framework's template) has another document until then.
  const listen = () => {
    const now = element.ownerDocument
    if (now === page) {
      return
    }
    unlisten()
    page = now
    page.addEventListener('pointerup', released, { capture: true })
    page.addEventListener('pointercancel', lost, { capture: true })
    page.addEventListener('lostpointercapture', lost, { capture: true })
    page.addEventListener('scroll', aim, { capture: true, passive: true })
  }
  listen()
  element.addEventListener('pointerdown', down)
  element.addEventListener('pointermove', moved)
  element.addEventListener('click', clicked, { capture: true })
  const stops = [
    // After every listener to the drawn keys has heard them change, so the gap measures them as drawn
    rendered.watch(() => {
      queueMicrotask(aim)
    }),
    dragged.watch(() => {
      if (press?.moved === true && dragged.get() !== press.pressed.key) {
        const gone = press
        press = undefined
        cancel(gone)
        endSoon(gone)
      }
    }),
  ]
  return () => {
    for (const stop of stops) {
      stop()
    }
    unlisten()
    element.removeEventListener('pointerdown', down)
    element.removeEventListener('pointermove', moved)
    element.removeEventListener('click', clicked, { capture: true })
    const under = press
    press = undefined
    if (under?.moved === true) {
      cancel(under)
    }
    end()
  }
}

export { drag }
