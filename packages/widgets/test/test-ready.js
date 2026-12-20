/**
 * The ready widgets beside the listbox as components, the same cases in every framework and as custom elements: each
 * case mounts a widget's generated component with props in React's shape (bound values and `on<Value>Change`, events
 * as `on<Event>`), drives it with the DOM's own events, and reads it back from the DOM. A framework's test gives how it
 * mounts a widget by name, turning the props into its own conventions.
 */

import { expect } from 'bun:test'

/**
 * A component's props in React's shape: its widget's props, `on<Value>Change` told each change to a bound value, and
 * `on<Event>` told each event, with the effect
 * @typedef {Readonly<{ [prop: string]: unknown }>} ReadyProps
 */

/**
 * A widget mounted: where its parts are drawn, whether a change the app takes no notice of (its callback returning
 * `false`, and no new props) is refused, as under React's controlled convention (Svelte's bound props take it); new
 * props from the app, waiting until the framework has updated, and unmounting
 * @typedef {Readonly<{
 *   drawn: Element | ShadowRoot,
 *   refuses: boolean,
 *   update: (props: ReadyProps) => void,
 *   settled: () => Promise<void>,
 *   stop: () => void,
 * }>} MountedReady
 */

/**
 * How a framework mounts a ready widget, by its name (`slider`), into an element
 * @typedef {(widget: string, into: HTMLElement, props: ReadyProps) => MountedReady | Promise<MountedReady>} MountReady
 */

/**
 * What a case is given: mounting its widget (each mounted widget is unmounted after the case), and pressing a key on
 * what has focus
 * @typedef {Readonly<{
 *   start: (props: ReadyProps) => Promise<MountedReady>,
 *   press: (mounted: MountedReady, key: string) => Promise<void>,
 * }>} CaseTools
 */

/**
 * A case: the widget it mounts, what it shows, and its run
 * @typedef {Readonly<{ widget: string, name: string, run: (tools: CaseTools) => Promise<void> }>} ReadyCase
 */

/**
 * @param {unknown} value - A prop
 * @returns {value is (told: unknown) => unknown} Whether it is a callback
 */
function isCallback(value) {
  return typeof value === 'function'
}

/**
 * Tells an app's callback prop what happened
 * @param {ReadyProps} props - The app's props
 * @param {string} name - The callback's prop
 * @param {unknown} told - What it is told
 * @returns {unknown} What it returned (`undefined` when there is no such callback)
 */
function tell(props, name, told) {
  const callback = props[name]
  return isCallback(callback) ? callback(told) : undefined
}

/**
 * @param {string} name - A part's name
 * @returns {string} A selector for its elements, by its hook in light DOM or in a shadow root
 */
function part(name) {
  return `[data-part="${name}"], [part~="${name}"]`
}

/**
 * @param {MountedReady} mounted - A widget mounted
 * @param {string} selector - A selector
 * @returns {readonly Element[]} The elements in what it draws that match
 */
function all(mounted, selector) {
  return [...mounted.drawn.querySelectorAll(selector)]
}

/**
 * @param {MountedReady} mounted - A widget mounted
 * @param {string} selector - A selector
 * @returns {HTMLElement} The first element in what it draws that matches
 * @throws {Error} If none does
 */
function one(mounted, selector) {
  const [found] = all(mounted, selector)
  if (!(found instanceof HTMLElement)) {
    throw new TypeError(`nothing drawn matches ${selector}`)
  }
  return found
}

/**
 * Focuses an element and lets the widget hear of it
 * @param {MountedReady} mounted - The widget
 * @param {HTMLElement} element - The element
 * @returns {Promise<void>} When the widget has updated
 */
async function focus(mounted, element) {
  element.focus()
  await mounted.settled()
}

/** @type {readonly ReadyCase[]} */
const READY_CASES = [
  {
    name: 'the slider keeps its own number, moved by its keys and told to the app',
    run: async ({ press, start }) => {
      /** @type {unknown[]} */
      const told = []
      const slider = await start({
        defaultValue: 2,
        id: 's',
        label: 'Volume',
        max: 10,
        onValueChange: (/** @type {unknown} */ value) => told.push(['change', value]),
        onValueCommit: (/** @type {Readonly<{ values: unknown }>} */ effect) => told.push(['commit', effect.values]),
      })
      const thumb = one(slider, '[role="slider"]')
      expect(thumb.getAttribute('aria-valuenow')).toBe('2')
      expect(thumb.getAttribute('aria-label')).toBe('Volume')
      expect(thumb.matches(part('thumb'))).toBe(true)
      expect(thumb.getAttribute('style')).toContain('inset-inline-start: 20%')
      await focus(slider, thumb)
      await press(slider, 'ArrowRight')
      await press(slider, 'PageUp')
      expect(one(slider, '[role="slider"]').getAttribute('aria-valuenow')).toBe('10')
      expect(told).toEqual([
        ['change', 3],
        ['commit', [3]],
        ['change', 10],
        ['commit', [10]],
      ])
    },
    widget: 'slider',
  },
  {
    name: "the slider shows the app's number, and goes back to it when the app refuses a change",
    run: async ({ press, start }) => {
      /** @type {ReadyProps} */
      let props = {}
      const slider = await start(
        (props = {
          id: 'c',
          label: 'Volume',
          max: 10,
          onValueChange: (/** @type {unknown} */ value) => {
            if (value === 10) {
              props = { ...props, value }
              slider.update(props)
              return true
            }
            return false
          },
          value: 5,
        }),
      )
      await focus(slider, one(slider, '[role="slider"]'))
      await press(slider, 'ArrowLeft')
      if (slider.refuses) {
        expect(one(slider, '[role="slider"]').getAttribute('aria-valuenow')).toBe('5')
      }
      await press(slider, 'End')
      expect(one(slider, '[role="slider"]').getAttribute('aria-valuenow')).toBe('10')
    },
    widget: 'slider',
  },
  {
    name: 'the multi-thumb slider is a group of thumbs, none passing another',
    run: async ({ press, start }) => {
      /** @type {unknown[]} */
      const told = []
      const slider = await start({
        defaultValue: [2, 8],
        id: 'm',
        label: 'Price',
        max: 10,
        onValueChange: (/** @type {unknown} */ value) => told.push(value),
        thumbLabels: ['Minimum price', 'Maximum price'],
      })
      expect(one(slider, part('slider')).getAttribute('role')).toBe('group')
      const thumbs = all(slider, '[role="slider"]')
      expect(thumbs.map((thumb) => thumb.getAttribute('aria-label'))).toEqual(['Minimum price', 'Maximum price'])
      expect(thumbs.map((thumb) => thumb.getAttribute('aria-valuemin'))).toEqual(['0', '2'])
      const second = thumbs[1]
      if (!(second instanceof HTMLElement)) {
        throw new TypeError('no second thumb')
      }
      await focus(slider, second)
      await press(slider, 'Home')
      expect(told).toEqual([[2, 2]])
      expect(all(slider, '[role="slider"]').map((thumb) => thumb.getAttribute('aria-valuenow'))).toEqual(['2', '2'])
      expect(one(slider, part('range')).getAttribute('style')).toContain('inset-inline-end: 80%')
    },
    widget: 'multiThumbSlider',
  },
]

/**
 * Runs a case with a framework's mounting
 * @param {MountReady} mount - How the framework mounts a widget
 * @param {ReadyCase} ready - The case
 * @returns {Promise<void>} When it has run, every widget it mounted unmounted
 */
async function runCase(mount, ready) {
  /** @type {MountedReady[]} */
  const mounted = []
  /** @type {CaseTools} */
  const tools = {
    press: async (widget, key) => {
      const root = widget.drawn.getRootNode()
      /** @type {unknown} */
      const focused = 'activeElement' in root ? root.activeElement : null
      if (!(focused instanceof HTMLElement)) {
        throw new TypeError('nothing has focus')
      }
      const init = { bubbles: true, cancelable: true, code: key, composed: true, key }
      focused.dispatchEvent(new KeyboardEvent('keydown', init))
      focused.dispatchEvent(new KeyboardEvent('keyup', init))
      await widget.settled()
    },
    start: async (props) => {
      const into = document.createElement('div')
      document.body.append(into)
      const made = await mount(ready.widget, into, props)
      mounted.push(made)
      await made.settled()
      return made
    },
  }
  try {
    await ready.run(tools)
  } finally {
    for (const made of mounted) {
      made.stop()
    }
  }
}

export { READY_CASES, runCase, tell }
