/**
 * The ready listbox as a custom element, mounted for C1's harness (in happy-dom or a browser): the element made from
 * `fullListboxElement()`, given the app's props as properties, its change events told to the app as its callbacks, and
 * where it draws given to the harness, with every styling hook and event it makes noted.
 */

/** @import { ItemId } from '@pterror/interact-behavior/view' */
/** @import { Interval } from '@pterror/interact-behavior/range-selection' */
/** @import { ComponentProps, Mounted } from '@pterror/interact-widgets/test/test-components' */
/** @import { FullListboxElement } from '../src/full-listbox.js' */

/**
 * What an element made, all through a run: the names in its parts' `part` attributes (shadow DOM), its parts' names and
 * the states in their `data-` attributes (light DOM), the custom states it had, and the events it dispatched
 * @typedef {Readonly<{
 *   parts: Set<string>,
 *   partNames: Set<string>,
 *   dataStates: Set<string>,
 *   states: Set<string>,
 *   events: Set<string>,
 * }>} Seen
 */

/**
 * @returns {Seen} Nothing seen yet
 */
function nothingSeen() {
  return { dataStates: new Set(), events: new Set(), partNames: new Set(), parts: new Set(), states: new Set() }
}

/**
 * Notes the styling hooks drawn now
 * @param {Element | ShadowRoot} drawn - Where the element draws
 * @param {Seen} seen - What is seen so far
 * @returns {void}
 */
function noteHooks(drawn, seen) {
  for (const element of drawn.querySelectorAll('*')) {
    for (const token of element.getAttribute('part')?.split(' ') ?? []) {
      if (token !== '') {
        seen.parts.add(token)
      }
    }
    for (const { name, value } of element.attributes) {
      if (name === 'data-part') {
        seen.partNames.add(value)
      } else if (name.startsWith('data-')) {
        seen.dataStates.add(name.slice('data-'.length))
      }
    }
  }
}

/**
 * Notes the custom states the element has, of those that could be: every name a `part` or `data-` attribute held
 * @param {Element} element - The element
 * @param {Seen} seen - What is seen so far
 * @returns {void}
 */
function noteStates(element, seen) {
  for (const state of [...seen.parts, ...seen.dataStates]) {
    try {
      if (element.matches(`:state(${state})`)) {
        seen.states.add(state)
      }
    } catch {
      // `:state()` isn't a selector here (happy-dom), so no custom state is seen
      return
    }
  }
}

/**
 * @param {unknown} value - A value
 * @returns {value is ItemId} Whether it is an item's identity
 */
function isItem(value) {
  return typeof value === 'string' || typeof value === 'number'
}

/**
 * @param {unknown} value - A change event's value
 * @returns {value is readonly ItemId[]} Whether it is options
 */
function isItems(value) {
  return Array.isArray(value) && value.every((one) => isItem(one))
}

/**
 * @param {unknown} value - A change event's value
 * @returns {value is readonly Interval[]} Whether it is a selection
 */
function isIntervals(value) {
  return (
    Array.isArray(value) &&
    value.every(
      (/** @type {unknown} */ one) =>
        typeof one === 'object' &&
        one !== null &&
        'selected' in one &&
        typeof one.selected === 'boolean' &&
        'from' in one &&
        (one.from === null || isItem(one.from)) &&
        'to' in one &&
        (one.to === null || isItem(one.to)),
    )
  )
}

/**
 * @param {Event} event - A change event
 * @returns {unknown} Its value
 */
function valueOf(event) {
  /** @type {unknown} */
  const detail = event instanceof CustomEvent ? event.detail : undefined
  return typeof detail === 'object' && detail !== null && 'value' in detail ? detail.value : undefined
}

/**
 * The element's properties for the app's props
 * @param {ComponentProps} props - The props
 * @returns {Pick<
 *   FullListboxElement,
 *   | 'items'
 *   | 'selected'
 *   | 'label'
 *   | 'overscan'
 *   | 'pause'
 *   | 'rowHeight'
 *   | 'rows'
 *   | 'threshold'
 *   | 'width'
 *   | 'implementations'
 *   | 'hostImplementations'
 *   | 'clock'
 *   | 'messages'
 * >} The properties
 */
function propertiesOf(props) {
  return {
    clock: props.clock,
    hostImplementations: props.hostImplementations,
    implementations: props.implementations,
    items: props.items,
    label: props.label,
    messages: props.messages,
    overscan: props.overscan,
    pause: props.pause,
    rowHeight: props.rowHeight,
    rows: props.rows,
    selected: props.selected,
    threshold: props.threshold,
    width: props.width,
  }
}

/**
 * Gives the element the app's props, as properties: through its accessors once it is defined, and as its own
 * properties, which it takes when it is, before
 * @param {HTMLElement} element - The element
 * @param {ComponentProps} props - The props
 * @returns {void}
 */
function give(element, props) {
  Object.assign(element, propertiesOf(props))
}

/**
 * Lets the element take what was set and dispatch what it makes
 * @returns {Promise<void>} When it has
 */
async function settled() {
  const { promise, resolve } = Promise.withResolvers()
  setTimeout(resolve, 0)
  await promise
}

/**
 * Lets the element start: draw, and (in a browser, where the page lays out) take the sizes it measures first, before
 * the script runs, as a page has before a person acts on it
 * @returns {Promise<void>} When it has
 */
async function started() {
  for (let frame = 0; frame < 2; frame += 1) {
    const { promise, resolve } = Promise.withResolvers()
    requestAnimationFrame(resolve)
    // oxlint-disable-next-line no-await-in-loop -- one frame after the other
    await promise
  }
  await settled()
}

/**
 * Mounts an element already made (and given its props): tells the app its changes, gives it the app's new props, and
 * notes what it makes
 * @param {FullListboxElement} element - The element, connected
 * @param {ComponentProps} props - The app's props
 * @param {Seen} seen - Where what it makes is noted
 * @returns {Mounted} It, mounted
 */
function mounted(element, props, seen) {
  let latest = props
  const dispatch = element.dispatchEvent.bind(element)
  /**
   * @param {Event} event - An event the element dispatches
   * @returns {boolean} Whether it was not canceled
   */
  element.dispatchEvent = (event) => {
    if (event instanceof CustomEvent) {
      seen.events.add(event.type)
    }
    return dispatch(event)
  }
  element.addEventListener('itemschange', (event) => {
    const value = valueOf(event)
    if (isItems(value)) {
      latest.onItemsChange(value)
    }
  })
  element.addEventListener('selectedchange', (event) => {
    const value = valueOf(event)
    if (isIntervals(value)) {
      latest.onSelectedChange(value)
    }
  })
  const drawn = element.shadowRoot ?? element
  noteHooks(drawn, seen)
  return {
    drawn,
    settled: async () => {
      await settled()
      noteHooks(drawn, seen)
      noteStates(element, seen)
    },
    stop: () => {
      element.remove()
    },
    update: (next) => {
      latest = next
      give(element, next)
    },
  }
}

/**
 * How C1's harness mounts the element, drawing in light DOM or its own shadow root
 * @param {new () => FullListboxElement} FullListbox - The element's class, defined
 * @param {Readonly<{ light: boolean }>} how - Whether it draws in light DOM
 * @param {Seen} seen - Where what it makes is noted
 * @returns {(into: HTMLElement | ShadowRoot, props: ComponentProps) => Promise<Mounted>} Mounting it
 */
function mounting(FullListbox, how, seen) {
  return async (into, props) => {
    const element = new FullListbox()
    element.id = props.id
    if (how.light) {
      element.setAttribute('light', '')
    }
    give(element, props)
    into.append(element)
    await started()
    return mounted(element, props, seen)
  }
}

export { give, mounted, mounting, nothingSeen, settled, started }
