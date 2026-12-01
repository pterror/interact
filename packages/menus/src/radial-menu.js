/**
 * A ready-made marking menu, wired from small pieces: items in slots evenly around a point, each slot kept, so each
 * direction becomes muscle memory. A slot may be empty. Opened during a press (`openAt(point, { pointer })`), it is a
 * marking menu: moving the pointer away from the point makes the item in that direction active, and letting go runs
 * it, so a quick stroke chooses an item without waiting to see it; let go near the point, it stays open. Otherwise,
 * or after that: resting the pointer on an item makes it active and a click runs it, `toward(slot)` makes the filled
 * slot nearest a direction active (the arrows), `by(±1)` goes round (Tab and Shift+Tab), and `choose()` runs the
 * active item (Enter and Space). An item whose `when` doesn't hold is `aria-disabled` and doesn't run; the active item
 * is `data-active`. Running an item closes the menu first, giving focus back where it was.
 *
 * Its items are asked for each time it opens, as slots, and may answer at once or later; an answer still coming when
 * it closes is dropped. While open it is a manual popover (`role=menu`) centred on the point, that has focus; Escape
 * or a press outside closes it. It reads no key: `keys` are its moves as bindings, which the app binds on `element`
 * (with keybinds) or replaces. Unstyled, in the light DOM: the only inline style is geometry, the popover's place, the
 * element's size (the box that holds the slots) and each slot's place in it from the layout. An app that wants one
 * piece otherwise wires the rest itself: radialStep(), with list's radial, render, place, mark, ids,
 * activeDescendant, move, pick, hoverIntent, popover, focusWhen, focusReturn and dismiss.
 */

import {
  activeDescendant,
  dismiss,
  flowMount,
  focusReturn,
  focusWhen,
  hoverIntent,
  ids,
  mark,
  move,
  observable,
  pick,
  place,
  popover,
  radial,
  render,
} from '@pterror/interact-list'

import { radialStep } from './radial-step.js'

/**
 * An item: what it is called, what it does, and when it applies
 * @typedef {Readonly<{ label: string, run: () => unknown, when?: () => boolean }>} Item
 */

/** @typedef {Readonly<{ x: number, y: number }>} Point */

/**
 * The slots' places: a Place by slot, the size of the box holding them, their count, and the slot a direction from
 * the centre points at (list's radial())
 * @typedef {Readonly<{
 *   place: (rank: number) => Readonly<{ x: number, y: number, width: number, height: number }>,
 *   watch: (listener: () => void) => () => void,
 *   extent: number,
 *   slots: number,
 *   slotAt: (dx: number, dy: number) => number,
 * }>} Layout
 */

/**
 * The slots, from the top on clockwise, an empty one undefined: now or later
 * @template {Item} I
 * @typedef {readonly (I | undefined)[] | PromiseLike<readonly (I | undefined)[]>} Slots
 */

/**
 * A key binding of the menu's own, in the shape keybinds() takes
 * @typedef {Readonly<{ id: string, keys: readonly string[], run: (event: Event) => void }>} Binding
 */

/**
 * @template {Item} I
 * @typedef {Readonly<{
 *   element: HTMLElement,
 *   items: (signal: AbortSignal) => Slots<I>,
 *   layout?: Layout,
 *   hoverDelay?: number,
 *   decorate?: (item: I, slot: Element) => void,
 *   deadzone?: number,
 * }>} RadialMenuOptions
 */

/** How far, in px, the pointer moves from the centre before its direction chooses **(P)** */
const DEADZONE = 16

/**
 * The slot each arrow points at, as a fraction of the way round
 * @type {readonly (readonly [string, number])[]}
 */
const ARROWS = [
  ['ArrowUp', 0],
  ['ArrowRight', 0.25],
  ['ArrowDown', 0.5],
  ['ArrowLeft', 0.75],
]

let instances = 0

/**
 * Whether an item applies now
 * @param {Item} item - The item
 * @returns {boolean} Whether its `when` holds, or it has none
 */
function isActive(item) {
  return item.when?.() ?? true
}

/**
 * Hands on a later answer, unless it fails
 * @template T
 * @param {PromiseLike<T>} answer - The answer
 * @param {(value: T) => void} take - Hearing it
 * @returns {Promise<void>} Once it is handed on or has failed
 */
async function settle(answer, take) {
  const value = await Promise.resolve(answer)
    .then((answered) => ({ answered }))
    .catch(() => undefined)
  if (value !== undefined) {
    take(value.answered)
  }
}

/**
 * Whether a slot holds an item
 * @template T
 * @param {T | undefined} item - What the slot holds
 * @returns {item is T} Whether it holds one
 */
function isFilled(item) {
  return item !== undefined
}

/**
 * Builds a marking menu in an element
 * @template {Item} I
 * @param {RadialMenuOptions<I>} options - Its element; its items, as slots, asked for each time it opens (those past
 *   the layout's slots aren't shown); where the slots go (default list's radial()); what the app adds to an item's slot once it is made (its id as an
 *   attribute, an icon); how long the pointer rests on an
 *   item to make it active, as for hoverIntent(); and how far, in px, a stroke goes before its direction chooses
 *   (default 16)
 * @returns {Readonly<{ openAt: (point?: Point, press?: Readonly<{ pointer: number }>) => void, close: () => void,
 *   open: Readonly<{ get: () => boolean, watch: (listener: () => void) => () => void }>,
 *   toward: (slot: number) => void, by: (n: number) => void, choose: () => void, keys: readonly Binding[],
 *   stop: () => void }>} Opening it around a point (default the viewport's centre), during a press of the given
 *   pointer or not, afresh if it is open; closing it; whether it is open; making the item nearest a slot active; going
 *   round; running the active item; its keys (the arrows, Tab, Shift+Tab, Enter, Space); and stopping
 */
function radialMenu({ deadzone = DEADZONE, decorate, element, hoverDelay, items, layout = radial() }) {
  instances += 1
  const prefix = `interact-radial-${String(instances)}`
  const open = observable(false)
  /** @type {Point | undefined} */
  let point = undefined
  /** @type {readonly (I | undefined)[]} */
  let shown = []
  const active = observable(shown[0])
  const shownChanged = observable(0)
  /** @type {AbortController | undefined} */
  let asking = undefined
  /** @type {Readonly<{ pointer: number }> | undefined} */
  let press = undefined
  let marked = false
  /** @type {() => readonly I[]} */
  const keys = () => shown.filter((item) => isFilled(item))
  /** @type {(item: I) => number | undefined} */
  const rankOf = (item) => {
    const at = shown.indexOf(item)
    return at === -1 ? undefined : at
  }
  /** @type {(item: I) => string} */
  const idOf = (item) => `${prefix}-${String(rankOf(item))}`
  const handle = render({
    create(item) {
      const slot = document.createElement('div')
      slot.setAttribute('role', 'menuitem')
      slot.textContent = item.label
      decorate?.(item, slot)
      return slot
    },
    rendered: { keys, watch: shownChanged.watch },
    facets: [
      ids(idOf),
      activeDescendant({ active, element, idOf }),
      mark({ attribute: 'data-active', on: '', test: active }),
      mark({
        attribute: 'aria-disabled',
        on: 'true',
        test: { has: (/** @type {I} */ item) => !isActive(item), watch: () => () => undefined },
      }),
      place({ layout, rank: { rank: rankOf, watchRanks: shownChanged.watch } }),
    ],
    mount: flowMount(element),
  })
  const slots = radialStep(() => shown)
  const moves = move({ get: active.get, step: slots.step, set: active.set })
  /**
   * Runs an item, if it applies, closing the menu first
   * @param {I | undefined} item - The item
   * @returns {void}
   */
  const run = (item) => {
    if (item !== undefined && isActive(item)) {
      open.set(false)
      item.run()
    }
  }
  const center = () => {
    const view = element.ownerDocument.defaultView
    return point ?? { x: (view?.innerWidth ?? 0) / 2, y: (view?.innerHeight ?? 0) / 2 }
  }
  const anchor = {
    getBoundingClientRect() {
      const { x, y } = center()
      return { bottom: y, left: x, right: x, top: y }
    },
  }
  /**
   * @param {Event} event - A pointermove, anywhere
   * @returns {void}
   */
  const stroked = (event) => {
    if (!(event instanceof PointerEvent) || press?.pointer !== event.pointerId) {
      return
    }
    const { x, y } = center()
    const dx = event.clientX - x
    const dy = event.clientY - y
    if (Math.hypot(dx, dy) < deadzone) {
      return
    }
    marked = true
    active.set(shown[layout.slotAt(dx, dy)])
  }
  /**
   * @param {Event} event - A pointerup, anywhere
   * @returns {void}
   */
  const released = (event) => {
    if (!(event instanceof PointerEvent) || press?.pointer !== event.pointerId) {
      return
    }
    press = undefined
    if (marked) {
      marked = false
      const item = active.get()
      if (item === undefined) {
        open.set(false)
      } else {
        run(item)
      }
    }
  }
  const page = element.ownerDocument
  page.addEventListener('pointermove', stroked, { capture: true })
  page.addEventListener('pointerup', released, { capture: true })
  element.setAttribute('role', 'menu')
  element.tabIndex = -1
  element.style.padding = '0'
  element.style.width = `${String(layout.extent)}px`
  element.style.height = `${String(layout.extent)}px`
  /** @type {(slot: number) => void} */
  const toward = (slot) => {
    active.set(slots.toward(slot))
  }
  /** @type {(n: number) => void} */
  const by = (n) => {
    void moves.by(n)
  }
  const choose = () => {
    run(active.get())
  }
  const stops = [
    handle.stop,
    open.watch(() => {
      if (!open.get()) {
        asking?.abort()
        asking = undefined
        press = undefined
        marked = false
        active.set(undefined)
        shown = []
        shownChanged.set(shownChanged.get() + 1)
      }
    }),
    focusReturn({ element, open }),
    popover({ anchor, element, open, side: 'center' }),
    pick({ element, itemOf: handle.itemOf, onPick: run }),
    hoverIntent({
      element,
      itemOf: handle.itemOf,
      onHover: active.set,
      ...(hoverDelay === undefined ? {} : { delay: hoverDelay }),
    }),
    focusWhen({ element, when: open }),
    dismiss({ elements: [element], setOpen: open.set }),
  ]
  return {
    by,
    choose,
    close() {
      open.set(false)
    },
    keys: [
      ...ARROWS.map(([key, part]) => ({
        id: `radial.${key}`,
        keys: [key],
        run() {
          toward(Math.round(part * layout.slots) % layout.slots)
        },
      })),
      {
        id: 'radial.next',
        keys: ['Tab'],
        run() {
          by(1)
        },
      },
      {
        id: 'radial.previous',
        keys: ['shift+Tab'],
        run() {
          by(-1)
        },
      },
      { id: 'radial.run', keys: ['Enter', 'Space'], run: choose },
    ],
    open,
    openAt(at, pressed) {
      open.set(false)
      point = at
      press = pressed
      const controller = new AbortController()
      asking = controller
      const take = (/** @type {readonly (I | undefined)[]} */ answer) => {
        if (controller.signal.aborted) {
          return
        }
        shown = Array.from({ length: layout.slots }, (_unused, slot) => answer[slot])
        shownChanged.set(shownChanged.get() + 1)
      }
      const answer = items(controller.signal)
      if ('then' in answer) {
        void settle(answer, take)
      } else {
        take(answer)
      }
      open.set(true)
    },
    stop() {
      open.set(false)
      page.removeEventListener('pointermove', stroked, { capture: true })
      page.removeEventListener('pointerup', released, { capture: true })
      for (const stop of stops) {
        stop()
      }
    },
    toward,
  }
}

export { radialMenu }
