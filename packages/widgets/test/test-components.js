/**
 * C1 for the ready listbox as a component: each framework's generic component, React's headless hook with the app's
 * own markup, and the custom element are mounted with C0's listbox (every question about the collection leaving the
 * widget, for the source that answers when the test says), driven by C1's script with the DOM's own events, and read
 * back from the DOM after every step. The app holds both values under the framework's controlled convention, so it
 * settles each change as it is made; what every target shows is compared with behavior's host alone running the same
 * listbox for an app that does the same: the view read back through its hooks, where focus is, the announcements made
 * and the values the app was told.
 */

import { applyIntervals } from '@pterror/interact-behavior/apply-intervals'
import { applyOrder } from '@pterror/interact-behavior/apply-order'
import { idOf } from '@pterror/interact-dom/attributes'

import { fullListboxMessages } from '../src/full-listbox-messages.js'
import { ITEMS, fakeClock, fakeSource } from './test-listbox.js'
import { namesOnly, readBack, refOfId, shownOf, take } from './test-script.js'
import { PX, domDriver, hostTarget } from './test-targets.js'

/** @import { Implementation } from '@pterror/interact-behavior/host' */
/** @import { Interval } from '@pterror/interact-behavior/range-selection' */
/** @import { ItemId } from '@pterror/interact-behavior/view' */
/** @import { FullListboxInput } from '../src/full-listbox.js' */
/** @import { FullListboxProps } from '../src/full-listbox-component.js' */
/** @import { Canonical } from './test-listbox.js' */
/** @import { Step } from './test-script.js' */
/** @import { Target } from './test-targets.js' */

/**
 * What the app gives the ready listbox in C1: C0's options and parameters, the implementations it swaps so every
 * question about the collection leaves the widget, the source answering those, the test's clock, messages that note
 * each announcement, and the app's callbacks for the two values
 * @typedef {FullListboxProps & Readonly<{
 *   id: string,
 *   items: readonly ItemId[],
 *   selected: readonly Interval[],
 *   hostImplementations: Readonly<{ [question: string]: Implementation<FullListboxInput<readonly ItemId[]>> }>,
 *   clock: Readonly<{ now: () => number, schedule: (at: number, run: () => void) => () => void }>,
 *   messages: Readonly<{ [message: string]: (values: Readonly<{ [field: string]: unknown }>) => string }>,
 *   onItemsChange: (value: readonly ItemId[]) => void,
 *   onSelectedChange: (value: readonly Interval[]) => void,
 * }>} ComponentProps
 */

/**
 * The listbox mounted by a framework: new props from the app, waiting until the framework has updated, unmounting, and
 * where its parts are drawn when that isn't the element or shadow root it was mounted into (a custom element's own
 * shadow root, or the element itself)
 * @typedef {Readonly<{
 *   update: (props: ComponentProps) => void,
 *   settled: () => Promise<void>,
 *   stop: () => void,
 *   drawn?: Element | ShadowRoot | undefined,
 * }>} Mounted
 */

/**
 * How a framework mounts the listbox: into an element (or a shadow root), with its first props
 * @typedef {(into: HTMLElement | ShadowRoot, props: ComponentProps) => Mounted | Promise<Mounted>} Mount
 */

/**
 * What a target shows after a step: the DOM read back in canonical form, the part focus is in, and the announcements
 * made and values told so far
 * @typedef {Readonly<{ dom: Canonical | null, focus: string | null, made: readonly unknown[] }>} Shown
 */

/**
 * A target C1 drives here: the script's steps, waiting for the framework, what it shows, and stopping
 * @typedef {Readonly<{
 *   take: (step: Step) => void,
 *   settled: () => Promise<void>,
 *   shown: () => Shown,
 *   stop: () => void,
 * }>} ComponentTarget
 */

/** The implementations swapped in: every question about the collection leaves the widget */
const LATE = { compare: null, find: null, itemsAt: null, locate: null, neighbor: null }

/** @type {readonly Interval[]} */
const NONE_SELECTED = []

/**
 * The props C1 gives the listbox that are data, which a server renders it from: C0's options and parameters, and the
 * implementations it swaps so every question about the collection leaves the widget
 */
const C1_PROPS = {
  id: 'fruit',
  implementations: LATE,
  items: ITEMS,
  label: 'Fruit',
  overscan: 1,
  pause: 500,
  rowHeight: PX.height,
  rows: 5,
  selected: NONE_SELECTED,
  threshold: PX.height / 4,
  width: PX.width,
}

/**
 * @param {unknown} one - An interval's endpoint, as a change holds it
 * @returns {ItemId | null} It
 */
function endpoint(one) {
  return typeof one === 'string' || typeof one === 'number' ? one : null
}

/**
 * @param {unknown} effect - An effect the host made
 * @returns {effect is Readonly<{ type: 'change', value: 'order' | 'selection', op: unknown }>} Whether it is a change
 */
function isChange(effect) {
  return typeof effect === 'object' && effect !== null && 'type' in effect && effect.type === 'change'
}

/**
 * What the app was told by the host's changes, as a component tells it: each change as the value after it
 * @param {readonly unknown[]} made - The changes and announcements the host made
 * @returns {readonly unknown[]} The announcements, and each value told
 */
function asTold(made) {
  /** @type {readonly ItemId[]} */
  let items = ITEMS
  /** @type {readonly Interval[]} */
  let selected = []
  return made.map((effect) => {
    if (!isChange(effect) || !('op' in effect)) {
      return effect
    }
    const { op } = effect
    if (effect.value === 'order' && typeof op === 'object' && op !== null && 'type' in op && op.type === 'reorder') {
      items = applyOrder(items, {
        after: 'after' in op && op.after === true,
        item: 'item' in op && (typeof op.item === 'string' || typeof op.item === 'number') ? op.item : '',
        target: 'target' in op && (typeof op.target === 'string' || typeof op.target === 'number') ? op.target : '',
        type: 'reorder',
      })
      return { told: 'items', value: items }
    }
    if (typeof op === 'object' && op !== null && 'type' in op) {
      if (op.type === 'replace' && 'intervals' in op && Array.isArray(op.intervals)) {
        selected = applyIntervals(selected, { intervals: op.intervals, type: 'replace' })
      } else if ((op.type === 'add' || op.type === 'remove') && 'from' in op && 'to' in op) {
        selected = applyIntervals(selected, { from: endpoint(op.from), to: endpoint(op.to), type: op.type })
      }
    }
    return { told: 'selected', value: selected }
  })
}

/**
 * What the host alone shows after each step, for an app that settles the changes each step makes once it has made
 * them, as a framework updates its app
 * @param {readonly Step[]} script - The script
 * @param {boolean} shadow - Whether the targets compared draw in a shadow root (hooks carry no state values there)
 * @returns {readonly Shown[]} What it shows after each step
 */
function expectedFor(script, shadow) {
  const host = hostTarget()
  try {
    return script.map((step) => {
      take(host, step)
      host.settle()
      const one = shownOf(host)
      return {
        dom: shadow ? namesOnly(one.view.root) : one.view.root,
        focus: one.view.focus,
        made: asTold(one.made),
      }
    })
  } finally {
    host.stop()
  }
}

/**
 * The element focus is in, inside shadow roots
 * @returns {Element | null} It
 */
function focusedElement() {
  let focused = document.activeElement
  while (focused?.shadowRoot?.activeElement !== null && focused?.shadowRoot?.activeElement !== undefined) {
    focused = focused.shadowRoot.activeElement
  }
  return focused
}

/**
 * The element with an id under a node
 * @param {Element | ShadowRoot} within - The node
 * @param {string} id - The id
 * @returns {Element | null} The element
 */
function byId(within, id) {
  return [...within.querySelectorAll('[id]')].find((one) => one.id === id) ?? null
}

/**
 * The listbox mounted by a framework, as C1 drives it
 * @param {Mount} mount - How the framework mounts it
 * @param {Readonly<{ shadow: boolean, layout?: boolean }>} how - Whether it is drawn in a shadow root (the framework's
 *   own, given as the element to mount into), and whether the platform lays out (a browser)
 * @returns {Promise<ComponentTarget>} The target
 */
async function componentTarget(mount, how) {
  const host = document.createElement('div')
  host.style.position = 'relative'
  document.body.append(host)
  const into = how.shadow ? host.attachShadow({ mode: 'open' }) : host
  const clock = fakeClock()
  /** @type {unknown[]} */
  const made = []
  /** @type {Mounted | null} */
  let mounted = null
  /** @type {ComponentProps} */
  let props
  // The source answers from the options as the app had them when the step before ended, as the host's app settles
  // at the end of each step
  /** @type {readonly ItemId[]} */
  let answering = ITEMS
  const source = fakeSource(() => answering)
  /** @type {ComponentProps['messages']} */
  const messages = Object.fromEntries(
    Object.keys(fullListboxMessages).map((message) => [
      message,
      (/** @type {Readonly<{ [field: string]: unknown }>} */ values) => {
        made.push({ message, type: 'announce', values })
        return fullListboxMessages[message]?.(values) ?? message
      },
    ]),
  )
  props = {
    ...C1_PROPS,
    clock,
    hostImplementations: source.implementations,
    messages,
    onItemsChange: (value) => {
      made.push({ told: 'items', value })
      props = { ...props, items: value }
      mounted?.update(props)
    },
    onSelectedChange: (value) => {
      made.push({ told: 'selected', value })
      props = { ...props, selected: value }
      mounted?.update(props)
    },
  }
  const running = await mount(into, props)
  mounted = running
  await running.settled()
  const parts = running.drawn ?? into
  const elementOf = (/** @type {Readonly<{ part: string, item: ItemId | null }>} */ ref) =>
    byId(parts, idOf(ref, { outside: {}, prefix: 'fruit' }))
  const root = () => elementOf({ item: null, part: 'listbox' })
  const driver = domDriver({
    elementOf,
    layout: how.layout === true,
    target: parts,
    view: () => {
      throw new Error('read the DOM')
    },
  })
  /**
   * @param {ItemId} item - An option
   * @returns {number} Its rank, from its `aria-posinset`
   */
  const rankOf = (item) => Number(elementOf({ item, part: 'option' })?.getAttribute('aria-posinset') ?? '0') - 1
  /** @type {Target} */
  const target = {
    ...driver,
    advance: clock.advance,
    asked: source.asked,
    deliver: source.deliver,
    drag: (item, before) => {
      ranked(item, before)
    },
    drawn: () => parts,
    made,
    name: 'component',
    press: (item, held) => {
      pressAt(item, held)
    },
    rebind: () => {},
    settle: () => {},
    stop: () => {},
    view: () => {
      throw new Error('read the DOM')
    },
  }
  /**
   * A drag, by the options' ranks as drawn
   * @param {ItemId} item - The option dragged
   * @param {ItemId} before - The option it is dropped before
   */
  function ranked(item, before) {
    pointerAt('pointerdown', item, rankOf(item) * PX.height + PX.height / 2, {})
    pointerAt('pointermove', item, rankOf(before) * PX.height + PX.height / 4, {})
    pointerAt('pointerup', item, rankOf(before) * PX.height + PX.height / 4, {})
  }
  /**
   * A press on an option
   * @param {ItemId} item - The option
   * @param {Readonly<{ alt?: boolean, ctrl?: boolean, shift?: boolean }> | undefined} held - The modifiers held
   */
  function pressAt(item, held) {
    const y = rankOf(item) * PX.height + PX.height / 2
    pointerAt('pointerdown', item, y, held ?? {})
    pointerAt('pointerup', item, y, held ?? {})
  }
  /**
   * @param {string} type - The event
   * @param {ItemId} item - The option it is dispatched at
   * @param {number} y - Where the pointer is, from the listbox's top
   * @param {Readonly<{ alt?: boolean, ctrl?: boolean, shift?: boolean }>} held - The modifiers held
   */
  function pointerAt(type, item, y, held) {
    const box = root()?.getBoundingClientRect() ?? { left: 0, top: 0 }
    elementOf({ item, part: 'option' })?.dispatchEvent(
      new PointerEvent(type, {
        altKey: held.alt ?? false,
        bubbles: true,
        button: type === 'pointermove' ? -1 : 0,
        clientX: box.left + 10,
        clientY: box.top + y,
        composed: true,
        ctrlKey: held.ctrl ?? false,
        pointerId: 1,
        pointerType: 'mouse',
        shiftKey: held.shift ?? false,
      }),
    )
  }
  return {
    settled: async () => {
      await running.settled()
      answering = props.items
    },
    shown: () => {
      const drawn = root()
      const focused = focusedElement()
      return {
        dom: drawn === null ? null : readBack(drawn, how.shadow),
        focus: focused?.id.startsWith('fruit-') === true ? refOfId(focused.id) : null,
        made: [...made],
      }
    },
    stop: () => {
      running.stop()
      driver.stop()
      host.remove()
    },
    take: (step) => {
      take(target, step)
    },
  }
}

/**
 * Runs a script on a component target, waiting for the framework after each step
 * @param {ComponentTarget} target - The target
 * @param {readonly Step[]} script - The script
 * @returns {Promise<readonly Shown[]>} What it shows after each step
 */
async function runComponent(target, script) {
  /** @type {Shown[]} */
  const shown = []
  for (const step of script) {
    target.take(step)
    // oxlint-disable-next-line no-await-in-loop -- each step lands before the next is taken
    await target.settled()
    shown.push(target.shown())
  }
  return shown
}

/**
 * Runs C1's script on the listbox a framework mounts, and gives what it shows beside what the host alone shows
 * @param {Mount} mount - How the framework mounts it
 * @param {readonly Step[]} script - The script
 * @param {Readonly<{ shadow: boolean }>} how - Whether in a shadow root
 * @returns {Promise<Readonly<{ shown: readonly Shown[], expected: readonly Shown[] }>>} Both, step by step
 */
async function runC1(mount, script, how) {
  const expected = expectedFor(script, how.shadow)
  const target = await componentTarget(mount, how)
  try {
    return { expected, shown: await runComponent(target, script) }
  } finally {
    target.stop()
  }
}

/**
 * The first step after which a target showed something other than the host alone
 * @param {Readonly<{ shown: readonly Shown[], expected: readonly Shown[] }>} run - What each showed, step by step
 * @param {readonly Step[]} script - The script they ran
 * @returns {Readonly<{ at: number, step: Step | undefined, shown: Shown, expected: Shown | undefined }> | null} The
 *   step, what each showed after it; `null` if they showed the same after every step
 */
function firstDifference(run, script) {
  const at = run.shown.findIndex((one, index) => !Bun.deepEquals(one, run.expected[index]))
  const shown = run.shown[at]
  return shown === undefined ? null : { at, expected: run.expected[at], shown, step: script[at] }
}

export { C1_PROPS, componentTarget, expectedFor, firstDifference, runC1, runComponent }
