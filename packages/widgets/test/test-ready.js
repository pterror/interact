/**
 * The ready widgets beside the listbox as components, the same cases in every framework and as custom elements: each
 * case mounts a widget's generated component with props in React's shape (bound values and `on<Value>Change`, events
 * as `on<Event>`), drives it with the DOM's own events, and reads it back from the DOM. A framework's test gives how it
 * mounts a widget by name, turning the props into its own conventions.
 */

import { expect } from 'bun:test'

import { sharedDrag } from '@pterror/interact-behavior/shared-drag'
import { dragContext } from '@pterror/interact-dom/drag-context'

import { tabsBindings, tabsCloseBindings } from '../src/tabs-bindings.js'

/**
 * A component's props in React's shape: its widget's props, `on<Value>Change` told each change to a bound value,
 * `on<Event>` told each event, with the effect, `children` the app's content for the default slot, as text, which a
 * framework gives the way it fills a default slot, and `item` the app's drawing of an item of a collection, as text,
 * which a framework gives the way it draws items
 * @typedef {Readonly<{ [prop: string]: unknown }>} ReadyProps
 */

/**
 * A widget mounted: where its parts are drawn, whether a change the app takes no notice of (its callback returning
 * `false`, and no new props) is refused, as under React's controlled convention (Svelte's bound props take it);
 * whether the app's content for a slot and its drawing of items are drawn (a test of Svelte 4 can't make a slot's
 * content); new props from the app, waiting until the framework has updated, and unmounting
 * @typedef {Readonly<{
 *   drawn: Element | ShadowRoot,
 *   refuses: boolean,
 *   slotted: boolean,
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
 * What a case is given: mounting its widget (each mounted widget is unmounted after the case; `detached`, in a
 * document of its own, then moved into the page's), and pressing a key on what has focus, with the modifiers `held`
 * @typedef {Readonly<{
 *   start: (props: ReadyProps, detached?: boolean) => Promise<MountedReady>,
 *   press: (mounted: MountedReady, key: string, held?: Modifiers) => Promise<void>,
 * }>} CaseTools
 */

/**
 * Modifiers held with a key
 * @typedef {Readonly<{ alt?: boolean, ctrl?: boolean, shift?: boolean }>} Modifiers
 */

/**
 * A case: the widget it mounts, what it shows, and its run
 * @typedef {Readonly<{ widget: string, name: string, run: (tools: CaseTools) => Promise<void> }>} ReadyCase
 */

/**
 * @param {unknown} value - A prop
 * @returns {value is (...told: readonly unknown[]) => unknown} Whether it is a callback
 */
function isCallback(value) {
  return typeof value === 'function'
}

/**
 * Tells an app's callback prop what happened
 * @param {ReadyProps} props - The app's props
 * @param {string} name - The callback's prop
 * @param {readonly unknown[]} told - What it is told
 * @returns {unknown} What it returned (`undefined` when there is no such callback)
 */
function tell(props, name, ...told) {
  const callback = props[name]
  return isCallback(callback) ? callback(...told) : undefined
}

/**
 * @param {unknown} value - What a change callback is given beside the value
 * @returns {value is Readonly<{ wait: (until: PromiseLike<unknown>) => void }>} Whether it is the change
 */
function isChange(value) {
  return typeof value === 'object' && value !== null && 'wait' in value && typeof value.wait === 'function'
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
 * @param {Node} node - A node
 * @returns {node is HTMLSlotElement} Whether it is a `<slot>` (by its name: happy-dom has no global for its class)
 */
function isSlot(node) {
  return node instanceof Element && node.localName === 'slot'
}

/**
 * The text an element shows, with what fills its slots in place of each `<slot>`
 * @param {Node} node - The element
 * @returns {string} Its text
 */
function shownText(node) {
  if (isSlot(node)) {
    return node
      .assignedNodes()
      .map((child) => shownText(child))
      .join('')
  }
  if (node.nodeType === node.TEXT_NODE) {
    return node.textContent ?? ''
  }
  return [...node.childNodes].map((child) => shownText(child)).join('')
}

/**
 * @param {MountedReady} mounted - A widget mounted
 * @returns {Element | null} The element with focus in the document or shadow root it is drawn in
 */
function focusedIn(mounted) {
  const root = mounted.drawn.getRootNode()
  return 'activeElement' in root && root.activeElement instanceof Element ? root.activeElement : null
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

/**
 * Types into a field as a person does: its text changed (the caret after it), then the platform's `input` event
 * @param {MountedReady} mounted - The widget
 * @param {HTMLInputElement | HTMLTextAreaElement} element - The field
 * @param {string} value - Its text after
 * @returns {Promise<void>} When the widget has updated
 */
async function typeInto(mounted, element, value) {
  element.value = value
  element.dispatchEvent(new InputEvent('input', { bubbles: true, composed: true, inputType: 'insertText' }))
  await mounted.settled()
}

/**
 * Types into a rich field as a person does: its caret put at the end of its text, then the platform's `beforeinput`,
 * which the field takes in place of the platform's own edit
 * @param {MountedReady} mounted - The widget
 * @param {HTMLElement} element - The field
 * @param {string} data - The text typed
 * @returns {Promise<void>} When the widget has updated
 */
async function typeRich(mounted, element, data) {
  const selection = element.ownerDocument.getSelection()
  const range = element.ownerDocument.createRange()
  range.selectNodeContents(element)
  range.collapse(false)
  selection?.removeAllRanges()
  selection?.addRange(range)
  element.dispatchEvent(
    new InputEvent('beforeinput', { bubbles: true, cancelable: true, composed: true, data, inputType: 'insertText' }),
  )
  await mounted.settled()
}

/**
 * @param {Element} element - An element a widget draws
 * @returns {boolean} Whether it is out of the tab sequence: disabled as a form control, a tabindex of -1, or no
 *   tabindex on an element that isn't focusable without one
 */
function untabbable(element) {
  if (element.hasAttribute('disabled') || element.getAttribute('tabindex') === '-1') {
    return true
  }
  const natively = ['button', 'input', 'textarea'].includes(element.localName)
  return !element.hasAttribute('tabindex') && !natively && element.getAttribute('contenteditable') !== 'true'
}

/**
 * Each standalone control, disabled: the element that is its control, a key that would act on it, and the callbacks
 * that key would call
 * @type {readonly Readonly<{ widget: string, props: ReadyProps, control: string, key: string, told: readonly string[] }>[]}
 */
const DISABLED_CONTROLS = [
  { control: 'button', key: ' ', props: { children: 'Save' }, told: ['onPress'], widget: 'button' },
  { control: 'button', key: ' ', props: { children: 'Bold' }, told: ['onPressedChange'], widget: 'toggleButton' },
  { control: '[role="checkbox"]', key: ' ', props: { children: 'All' }, told: ['onCheckedChange'], widget: 'checkbox' },
  { control: '[role="switch"]', key: ' ', props: { children: 'Wifi' }, told: ['onCheckedChange'], widget: 'switch' },
  { control: 'button', key: ' ', props: { children: 'More' }, told: ['onOpenChange'], widget: 'disclosure' },
  {
    control: '[role="slider"]',
    key: 'ArrowRight',
    props: { label: 'Volume' },
    told: ['onValueChange'],
    widget: 'slider',
  },
  {
    control: '[role="slider"]',
    key: 'ArrowRight',
    props: { defaultValue: [2, 8], label: 'Range' },
    told: ['onValueChange'],
    widget: 'multiThumbSlider',
  },
  {
    control: '[role="spinbutton"]',
    key: 'ArrowUp',
    props: { defaultValue: 1, label: 'Count' },
    told: ['onValueChange'],
    widget: 'spinbutton',
  },
  { control: 'input', key: 'Enter', props: { label: 'Name' }, told: ['onCommit'], widget: 'textField' },
  {
    control: '[role="combobox"]',
    key: 'ArrowDown',
    props: { defaultItems: ['apple'], label: 'Fruit' },
    told: ['onValueChange'],
    widget: 'combobox',
  },
  { control: '[role="textbox"]', key: 'Enter', props: { label: 'Note' }, told: ['onCommit'], widget: 'richTextField' },
  {
    control: '[role="combobox"]',
    key: 'ArrowDown',
    props: { defaultItems: ['apple'], label: 'Fruit' },
    told: ['onValueChange'],
    widget: 'select',
  },
]

/**
 * Starts a widget with focus put in its control just before its platform listens for focus, as a modal dialog around
 * it does that focuses into itself as it opens (before the framework starts the widget inside): the first `focusin`
 * listener added on the control or something holding it focuses it first. A widget that listens before its control
 * is drawn (a custom element in its own shadow root) can't have focus before it listens: its control is focused once
 * it has started
 * @param {CaseTools['start']} start - Starting a widget
 * @param {ReadyProps} props - Its props
 * @param {string} control - A selector for its control
 * @returns {Promise<MountedReady>} The widget, started
 */
async function startFocused(start, props, control) {
  // A record: TypeScript takes a let set only in a function for never set
  const focusing = { done: false }
  /**
   * Node's `addEventListener` while the widget starts: EventTarget's, after focusing the control the first time a
   * `focusin` listener is added on it or on what holds it
   * @this {Node}
   * @param {string} type - The event's type
   * @param {EventListenerOrEventListenerObject | null} listener - The listener
   * @param {boolean | AddEventListenerOptions} [options] - How it listens
   * @returns {void}
   */
  // oxlint-disable-next-line typescript/prefer-readonly-parameter-types -- addEventListener's own parameters
  function addEventListener(type, listener, options) {
    const holder = type === 'focusin' && (this instanceof Element || this instanceof ShadowRoot) ? this : null
    const found = holder instanceof Element && holder.matches(control) ? holder : holder?.querySelector(control)
    if (!focusing.done && found instanceof HTMLElement && found.isConnected) {
      focusing.done = true
      found.focus()
    }
    Reflect.deleteProperty(Node.prototype, 'addEventListener')
    try {
      this.addEventListener(type, listener, options)
    } finally {
      Node.prototype.addEventListener = addEventListener
    }
  }
  Node.prototype.addEventListener = addEventListener
  try {
    const started = await start(props)
    if (!focusing.done) {
      await focus(started, one(started, control))
    }
    return started
  } finally {
    Reflect.deleteProperty(Node.prototype, 'addEventListener')
  }
}

/** @type {readonly ReadyCase[]} */
const FOCUSED_FIRST_CASES = DISABLED_CONTROLS.map((control) => ({
  name: `the ${control.widget} takes keys when focus was in it before it listened`,
  run: async ({ press, start }) => {
    /** @type {unknown[]} */
    const told = []
    const callbacks = Object.fromEntries(control.told.map((name) => [name, () => told.push(name)]))
    const mounted = await startFocused(start, { ...control.props, ...callbacks, id: 'x' }, control.control)
    const element = one(mounted, control.control)
    const root = mounted.drawn.getRootNode()
    expect('activeElement' in root ? root.activeElement : null).toBe(element)
    // A text field commits only text edited
    if (control.widget === 'textField' && element instanceof HTMLInputElement) {
      await typeInto(mounted, element, 'x')
    } else if (control.widget === 'richTextField') {
      await typeRich(mounted, element, 'x')
    }
    await press(mounted, control.key)
    expect(told.length > 0 || element.getAttribute('aria-expanded') === 'true').toBe(true)
  },
  widget: control.widget,
}))

/** @type {readonly ReadyCase[]} */
const DETACHED_CASES = DISABLED_CONTROLS.map((control) => ({
  name: `the ${control.widget} takes focus, keys and presses when started in a document of its own and moved into the page’s`,
  run: async ({ press, start }) => {
    /** @type {unknown[]} */
    const told = []
    const callbacks = Object.fromEntries(control.told.map((name) => [name, () => told.push(name)]))
    const mounted = await start({ ...control.props, ...callbacks, id: 'x' }, true)
    const element = one(mounted, control.control)
    expect(element.ownerDocument).toBe(document)
    await focus(mounted, element)
    if (control.widget === 'textField' && element instanceof HTMLInputElement) {
      await typeInto(mounted, element, 'x')
    } else if (control.widget === 'richTextField') {
      await typeRich(mounted, element, 'x')
    }
    await press(mounted, control.key)
    expect(told.length > 0 || element.getAttribute('aria-expanded') === 'true').toBe(true)
  },
  widget: control.widget,
}))

/** @type {readonly ReadyCase[]} */
const DISABLED_CASES = DISABLED_CONTROLS.map((disabled) => ({
  name: `the ${disabled.widget}, disabled, is out of the tab sequence, says so, and takes no key`,
  run: async ({ start }) => {
    /** @type {unknown[]} */
    const told = []
    const callbacks = Object.fromEntries(disabled.told.map((name) => [name, () => told.push(name)]))
    const mounted = await start({ ...disabled.props, ...callbacks, disabled: true, id: 'x' })
    const control = one(mounted, disabled.control)
    expect(untabbable(control)).toBe(true)
    expect(control.getAttribute('aria-disabled') === 'true' || control.hasAttribute('disabled')).toBe(true)
    expect(control.matches('[data-disabled], [part~="disabled"]')).toBe(true)
    const { key } = disabled
    const init = { bubbles: true, cancelable: true, code: key === ' ' ? 'Space' : key, composed: true, key }
    control.dispatchEvent(new KeyboardEvent('keydown', init))
    control.dispatchEvent(new KeyboardEvent('keyup', init))
    await mounted.settled()
    expect(told).toEqual([])
    expect(control.getAttribute('aria-expanded') ?? 'false').toBe('false')
  },
  widget: disabled.widget,
}))

/** @type {readonly ReadyCase[]} */
const READY_CASES = [
  {
    name: 'the combobox filters its options as text is typed, tells each query, and Enter chooses the suggestion, writing its text',
    run: async ({ press, start }) => {
      /** @type {unknown[]} */
      const told = []
      /** @type {unknown[]} */
      const queries = []
      const fruit = await start({
        defaultItems: ['apple', 'apricot', 'banana', 'cherry'],
        defaultValue: null,
        id: 'f',
        label: 'Fruit',
        onQuery: (/** @type {unknown} */ effect) => queries.push(effect),
        onValueChange: (/** @type {unknown} */ value) => told.push(value),
      })
      const field = one(fruit, 'input')
      if (!(field instanceof HTMLInputElement)) {
        throw new TypeError('the combobox is no input')
      }
      const list = one(fruit, '[role="listbox"]')
      expect(field.getAttribute('role')).toBe('combobox')
      expect(field.getAttribute('aria-autocomplete')).toBe('list')
      expect(field.getAttribute('aria-expanded')).toBe('false')
      expect(field.getAttribute('aria-controls')).toBe(list.id)
      await focus(fruit, field)
      await typeInto(fruit, field, 'ap')
      expect(field.getAttribute('aria-expanded')).toBe('true')
      const options = () => Array.from(fruit.drawn.querySelectorAll('[role="option"]'), (option) => shownText(option))
      expect(options()).toEqual(['apple', 'apricot'])
      expect(queries).toEqual([{ query: 'ap', type: 'query' }])
      await press(fruit, 'ArrowDown')
      const active = field.getAttribute('aria-activedescendant')
      expect(active === null ? null : shownText(one(fruit, `[id="${active}"]`))).toBe('apricot')
      await press(fruit, 'ArrowUp')
      await press(fruit, 'Enter')
      expect(told).toEqual(['apple'])
      expect(field.value).toBe('apple')
      expect(field.getAttribute('aria-expanded')).toBe('false')
    },
    widget: 'combobox',
  },
  {
    name: 'the spinbutton steps, pages and goes to its bounds by keys, and takes typed text on Enter',
    run: async ({ press, start }) => {
      /** @type {unknown[]} */
      const told = []
      const quantity = await start({
        defaultValue: 3,
        id: 'q',
        label: 'Quantity',
        max: 20,
        min: 0,
        onValueChange: (/** @type {unknown} */ value) => told.push(value),
        page: 5,
      })
      const field = one(quantity, 'input')
      if (!(field instanceof HTMLInputElement)) {
        throw new TypeError('the spinbutton is no input')
      }
      expect(field.getAttribute('role')).toBe('spinbutton')
      expect([field.getAttribute('aria-valuenow'), field.getAttribute('aria-valuemin')]).toEqual(['3', '0'])
      expect(field.getAttribute('aria-valuemax')).toBe('20')
      expect(field.value).toBe('3')
      await focus(quantity, field)
      await press(quantity, 'ArrowUp')
      await press(quantity, 'PageUp')
      await press(quantity, 'ArrowDown')
      await press(quantity, 'End')
      await press(quantity, 'PageDown')
      await press(quantity, 'Home')
      await typeInto(quantity, field, '12')
      await press(quantity, 'Enter')
      expect(told).toEqual([4, 9, 8, 20, 15, 0, 12])
      expect(field.value).toBe('12')
      expect(field.getAttribute('aria-valuenow')).toBe('12')
    },
    widget: 'spinbutton',
  },
  {
    name: 'the text field tells the app each edit, shows the text the app gives back, and commits on Enter',
    run: async ({ press, start }) => {
      /** @type {unknown[]} */
      const told = []
      /** @type {unknown[]} */
      const commits = []
      const name = await start({
        defaultValue: 'Ad',
        id: 'n',
        label: 'Name',
        onCommit: (/** @type {unknown} */ effect) => commits.push(effect),
        onValueChange: (/** @type {unknown} */ value) => told.push(value),
        placeholder: 'Your name',
      })
      const field = one(name, 'input')
      if (!(field instanceof HTMLInputElement)) {
        throw new TypeError('the text field is no input')
      }
      expect(field.value).toBe('Ad')
      expect(field.getAttribute('aria-label')).toBe('Name')
      expect(field.getAttribute('placeholder')).toBe('Your name')
      await focus(name, field)
      await typeInto(name, field, 'Ada')
      expect(told).toEqual(['Ada'])
      expect(field.value).toBe('Ada')
      await press(name, 'Enter')
      expect(commits).toEqual([{ type: 'commit', value: 'Ada' }])
    },
    widget: 'textField',
  },
  {
    name: 'the rich text field is a textbox of runs, typing suggests words, and Down and Enter take one',
    run: async ({ press, start }) => {
      /** @type {unknown[]} */
      const told = []
      const note = await start({
        defaultValue: 'al',
        id: 'r',
        label: 'Note',
        onValueChange: (/** @type {unknown} */ value) => told.push(value),
        words: ['alpha', 'alps', 'beta'],
      })
      const field = one(note, '[role="textbox"]')
      expect(field.getAttribute('contenteditable')).toBe('true')
      expect(field.getAttribute('aria-label')).toBe('Note')
      expect(field.getAttribute('aria-autocomplete')).toBe('list')
      expect(field.getAttribute('aria-haspopup')).toBe('listbox')
      expect(all(note, part('run')).map((run) => run.textContent)).toEqual(['al'])
      await focus(note, field)
      await typeRich(note, field, 'p')
      expect(told).toEqual(['alp'])
      expect(all(note, part('run')).map((run) => run.textContent)).toEqual(['alp'])
      const list = one(note, '[role="listbox"]')
      expect(list.hidden).toBe(false)
      const options = all(note, '[role="option"]')
      expect(options.map((option) => option.textContent)).toEqual(['alpha', 'alps'])
      expect(field.getAttribute('aria-controls')).toBe(list.id)
      expect(field.getAttribute('aria-activedescendant')).toBe(options[0]?.id ?? null)
      await press(note, 'ArrowDown')
      expect(field.getAttribute('aria-activedescendant')).toBe(all(note, '[role="option"]')[1]?.id ?? null)
      await press(note, 'Enter')
      expect(told).toEqual(['alp', 'alps'])
      expect(field.textContent).toBe('alps')
      expect(one(note, '[role="listbox"]').hidden).toBe(true)
    },
    widget: 'richTextField',
  },
  {
    name: 'the dialog opens over the page with focus, and Escape closes it',
    run: async ({ press, start }) => {
      /** @type {unknown[]} */
      const told = []
      const settings = await start({
        children: 'Body',
        defaultOpen: true,
        id: 'g',
        label: 'Settings',
        onOpenChange: (/** @type {unknown} */ value) => told.push(value),
      })
      const shown = one(settings, '[role="dialog"]')
      expect(shown.getAttribute('aria-modal')).toBe('true')
      expect(shown.getAttribute('aria-label')).toBe('Settings')
      expect(shown.hidden).toBe(false)
      const root = settings.drawn.getRootNode()
      expect('activeElement' in root ? root.activeElement : null).toBe(shown)
      await press(settings, 'Escape')
      expect(told).toEqual([false])
      expect(one(settings, '[role="dialog"]').hidden).toBe(true)
    },
    widget: 'dialog',
  },
  {
    name: 'the tabs move focus and select with the arrows, the panel labelled by the tab selected',
    run: async ({ press, start }) => {
      /** @type {unknown[]} */
      const told = []
      const settings = await start({
        children: 'Panel',
        defaultItems: ['general', 'privacy', 'about'],
        defaultValue: 'general',
        id: 't',
        label: 'Settings',
        onValueChange: (/** @type {unknown} */ value) => told.push(value),
      })
      const tabs = all(settings, '[role="tab"]')
      expect(tabs.map((tab) => tab.getAttribute('tabindex'))).toEqual(['0', '-1', '-1'])
      await focus(settings, one(settings, '[role="tab"]'))
      await press(settings, 'ArrowRight')
      expect(told).toEqual(['privacy'])
      const selected = one(settings, '[role="tab"][aria-selected="true"]')
      expect(selected.getAttribute('tabindex')).toBe('0')
      expect(one(settings, '[role="tabpanel"]').getAttribute('aria-labelledby')).toBe(selected.id)
      const root = settings.drawn.getRootNode()
      expect('activeElement' in root ? root.activeElement : null).toBe(selected)
      await press(settings, 'ArrowLeft')
      await press(settings, 'ArrowLeft')
      expect(told).toEqual(['privacy', 'general', 'about'])
    },
    widget: 'tabs',
  },
  {
    name: 'the tabs hold textless close controls, ask to remove a tab by Delete, and move the tab active by Ctrl+Shift',
    run: async ({ press, start }) => {
      /** @type {unknown[]} */
      const told = []
      const settings = await start({
        children: 'Panel',
        defaultItems: ['general', 'privacy', 'about'],
        defaultValue: 'privacy',
        id: 'r',
        label: 'Settings',
        onItemsChange: (/** @type {unknown} */ value) => told.push(value),
        onRemove: (/** @type {unknown} */ effect) => told.push(effect),
        removable: true,
        reorderable: true,
      })
      const closes = all(settings, '[role="tab"] [aria-hidden]')
      expect(closes.map((close) => [close.getAttribute('aria-hidden'), shownText(close)])).toEqual([
        ['true', ''],
        ['true', ''],
        ['true', ''],
      ])
      await focus(settings, one(settings, '[role="tab"][aria-selected="true"]'))
      await press(settings, 'PageDown', { ctrl: true, shift: true })
      expect(told).toEqual([['general', 'about', 'privacy']])
      const tabs = all(settings, '[role="tab"]')
      expect(tabs.map((tab) => tab.getAttribute('aria-posinset'))).toEqual(['1', '2', '3'])
      expect(tabs.map((tab) => tab.getAttribute('aria-selected'))).toEqual(['false', 'false', 'true'])
      const root = settings.drawn.getRootNode()
      expect('activeElement' in root ? root.activeElement : null).toBe(tabs[2])
      await press(settings, 'Home', { ctrl: true, shift: true })
      await press(settings, 'Delete')
      expect(told.slice(1)).toEqual([['privacy', 'general', 'about'], { item: 'privacy', type: 'remove' }])
    },
    widget: 'tabs',
  },
  {
    name: 'two tablists sharing a drag context: a key the app binds moves the tab focused to the end of the next or the one before, selected and focused there, told to the app as a move and as each side’s change',
    run: async ({ press, start }) => {
      /** @type {unknown[]} */
      const moves = []
      /** @type {unknown[]} */
      const changes = []
      const context = dragContext(sharedDrag, {
        onMove: (move) => {
          moves.push(move)
        },
      })
      const keyed = /** @type {Readonly<Record<string, readonly string[]>>} */ ({
        moveNextGroup: ['alt+pagedown'],
        movePreviousGroup: ['alt+pageup'],
      })
      const bindings = [
        {
          ...tabsBindings,
          bindings: tabsBindings.bindings.map((binding) => ({ ...binding, keys: keyed[binding.id] ?? binding.keys })),
        },
        tabsCloseBindings,
      ]
      const common = {
        bindings,
        children: 'Panel',
        dragContext: context,
        onItemsChange: (/** @type {unknown} */ value) => changes.push(value),
        reorderable: true,
      }
      const left = await start({
        ...common,
        container: 'left',
        defaultItems: ['general', 'privacy', 'about'],
        defaultValue: 'privacy',
        id: 'l',
        label: 'Left',
      })
      const right = await start({
        ...common,
        container: 'right',
        defaultItems: ['news'],
        defaultValue: 'news',
        id: 'r',
        label: 'Right',
      })
      /** @type {(mounted: MountedReady) => readonly (readonly [string, string | null])[]} */
      const tabsOf = (mounted) =>
        all(mounted, '[role="tab"]').map(
          (tab) => /** @type {const} */ ([shownText(tab), tab.getAttribute('aria-selected')]),
        )
      await focus(left, one(left, '[role="tab"][aria-selected="true"]'))
      await press(left, 'PageDown', { alt: true })
      await right.settled()
      expect(moves).toEqual([{ after: true, from: 'left', item: 'privacy', target: null, to: 'right' }])
      expect(tabsOf(left)).toEqual([
        ['general', 'false'],
        ['about', 'true'],
      ])
      expect(tabsOf(right)).toEqual([
        ['news', 'false'],
        ['privacy', 'true'],
      ])
      expect(focusedIn(right)?.id).toBe(all(right, '[role="tab"]')[1]?.id)
      expect(all(right, '[role="tab"]').map((tab) => tab.getAttribute('aria-setsize'))).toEqual(['2', '2'])
      await press(right, 'PageDown', { alt: true })
      expect(moves).toHaveLength(1)
      await press(right, 'PageUp', { alt: true })
      await left.settled()
      expect(moves.at(-1)).toEqual({ after: true, from: 'right', item: 'privacy', target: null, to: 'left' })
      expect(tabsOf(left).map(([label]) => label)).toEqual(['general', 'about', 'privacy'])
      expect(tabsOf(right)).toEqual([['news', 'true']])
      expect(focusedIn(left)?.id).toBe(all(left, '[role="tab"]')[2]?.id)
      // The two sides of a move come in no order of their own
      expect(changes.map((change) => JSON.stringify(change)).toSorted()).toEqual(
        ['["general","about"]', '["news","privacy"]', '["news"]', '["general","about","privacy"]'].toSorted(),
      )
    },
    widget: 'tabs',
  },
  {
    name: 'the toolbar is one tab stop, moves focus with the arrows, flips its toggle buttons and presses the rest',
    run: async ({ press, start }) => {
      /** @type {unknown[]} */
      const told = []
      const format = await start({
        defaultItems: ['bold', 'italic', 'copy'],
        id: 'b',
        itemLabels: { bold: 'Bold', copy: 'Copy', italic: 'Italic' },
        label: 'Format',
        onPress: (/** @type {unknown} */ effect) => told.push(effect),
        onPressedChange: (/** @type {unknown} */ value) => told.push(value),
        toggles: ['bold', 'italic'],
      })
      const bar = one(format, '[role="toolbar"]')
      expect([bar.getAttribute('aria-label'), bar.getAttribute('aria-orientation')]).toEqual(['Format', 'horizontal'])
      const buttons = () => all(format, 'button')
      expect(buttons().map((button) => shownText(button))).toEqual(['Bold', 'Italic', 'Copy'])
      expect(buttons().map((button) => button.getAttribute('tabindex'))).toEqual(['0', '-1', '-1'])
      expect(buttons().map((button) => button.getAttribute('aria-pressed'))).toEqual(['false', 'false', null])
      await focus(format, one(format, 'button'))
      await press(format, 'Enter')
      expect(told).toEqual([['bold']])
      expect(buttons()[0]?.getAttribute('aria-pressed')).toBe('true')
      await press(format, 'ArrowLeft')
      const root = format.drawn.getRootNode()
      expect('activeElement' in root ? root.activeElement : null).toBe(buttons()[2])
      expect(buttons().map((button) => button.getAttribute('tabindex'))).toEqual(['-1', '-1', '0'])
      await press(format, 'Enter')
      expect(told.slice(1)).toEqual([{ item: 'copy', type: 'press' }])
    },
    widget: 'toolbar',
  },
  {
    name: 'the toolbar’s disclosure button shows the app’s element and its menu button opens a menu, its items told as actions',
    run: async ({ press, start }) => {
      /** @type {unknown[]} */
      const told = []
      const format = await start({
        controls: { find: 'find-panel' },
        defaultItems: ['bold', 'find', 'insert'],
        disclosures: ['find'],
        id: 't',
        itemKinds: { wrap: 'checkbox' },
        itemLabels: { bold: 'Bold', find: 'Find', insert: 'Insert' },
        label: 'Format',
        menuItemLabels: { bold: 'Bold text', image: 'Image', link: 'Link', wrap: 'Wrap' },
        onAction: (/** @type {unknown} */ effect) => told.push(effect),
        onCheckedChange: (/** @type {unknown} */ value) => told.push(value),
        onExpandedChange: (/** @type {unknown} */ value) => told.push(value),
        submenus: { insert: ['image', 'link', 'bold', 'wrap'] },
      })
      const root = format.drawn.getRootNode()
      /** @returns {Element | null} The element with focus */
      const focused = () =>
        'activeElement' in root && root.activeElement instanceof Element ? root.activeElement : null
      const buttons = () => all(format, '[role="toolbar"] > button')
      expect(buttons().map((button) => shownText(button))).toEqual(['Bold', 'Find', 'Insert'])
      const [, find, insert] = buttons()
      expect([find?.getAttribute('aria-controls'), find?.getAttribute('aria-expanded')]).toEqual([
        'find-panel',
        'false',
      ])
      expect([insert?.getAttribute('aria-haspopup'), insert?.getAttribute('aria-expanded')]).toEqual(['menu', 'false'])
      await focus(format, one(format, 'button'))
      await press(format, 'ArrowRight')
      await press(format, 'Enter')
      expect(told).toEqual([['find']])
      expect(buttons()[1]?.getAttribute('aria-expanded')).toBe('true')
      await press(format, 'ArrowRight')
      await press(format, 'ArrowDown')
      const shown = one(format, '[role="menu"]')
      expect(shown.hidden).toBe(false)
      expect(buttons()[2]?.getAttribute('aria-controls')).toBe(shown.id)
      expect(buttons()[2]?.getAttribute('aria-expanded')).toBe('true')
      expect(shown.getAttribute('aria-labelledby')).toBe(buttons()[2]?.id ?? null)
      expect(shownText(focused() ?? shown)).toBe('Image')
      expect(all(format, '[role="menu"] [role^="menuitem"]').map((item) => shownText(item))).toEqual([
        'Image',
        'Link',
        'Bold text',
        'Wrap',
      ])
      await press(format, 'ArrowUp')
      expect(focused()?.getAttribute('role')).toBe('menuitemcheckbox')
      await press(format, ' ')
      expect(told.slice(1)).toEqual([['wrap']])
      await press(format, 'Escape')
      expect(one(format, '[role="menu"]').hidden).toBe(true)
      expect(focused()).toBe(buttons()[2] ?? null)
      await press(format, 'Enter')
      await press(format, 'ArrowDown')
      await press(format, 'Enter')
      expect(told.slice(2)).toEqual([{ item: 'link', type: 'action' }])
      expect(focused()).toBe(buttons()[2] ?? null)
    },
    widget: 'toolbar',
  },
  {
    name: 'the tree opens a branch by Right and moves into it, closes it by Left, and selects and activates a node',
    run: async ({ press, start }) => {
      /** @type {unknown[]} */
      const told = []
      const food = await start({
        defaultItems: ['fruit', 'grain'],
        id: 't',
        itemChildren: { fruit: ['apple', 'pear'] },
        itemLabels: { apple: 'Apple', fruit: 'Fruit', grain: 'Grain', pear: 'Pear' },
        label: 'Food',
        onAction: (/** @type {unknown} */ effect) => told.push(effect),
        onExpandedChange: (/** @type {unknown} */ value) => told.push(value),
        onSelectedChange: (/** @type {unknown} */ value) => told.push(value),
      })
      const tree = one(food, '[role="tree"]')
      expect(tree.getAttribute('aria-label')).toBe('Food')
      const nodes = () => all(food, '[role="treeitem"]')
      const active = () => {
        const id = tree.getAttribute('aria-activedescendant')
        return nodes().find((node) => node.id === id) ?? null
      }
      expect(nodes().map((node) => [shownText(node), node.getAttribute('aria-expanded')])).toEqual([
        ['Fruit', 'false'],
        ['Grain', null],
      ])
      await focus(food, tree)
      expect(shownText(active() ?? tree)).toBe('Fruit')
      await press(food, 'ArrowRight')
      expect(told).toEqual([['fruit']])
      expect(nodes().map((node) => [shownText(node), node.getAttribute('aria-level')])).toEqual([
        ['Fruit', '1'],
        ['Apple', '2'],
        ['Pear', '2'],
        ['Grain', '1'],
      ])
      await press(food, 'ArrowRight')
      expect(shownText(active() ?? tree)).toBe('Apple')
      await press(food, 'Enter')
      expect(told.slice(1)).toEqual([{ item: 'apple', type: 'action' }, ['apple']])
      expect(active()?.getAttribute('aria-selected')).toBe('true')
      await press(food, 'ArrowLeft')
      await press(food, 'ArrowLeft')
      expect(told.slice(3)).toEqual([[]])
      expect(nodes()).toHaveLength(2)
    },
    widget: 'tree',
  },
  {
    name: 'the treegrid draws each cell from its column’s collection by the app’s drawing, and moves into and along a row',
    run: async ({ press, start }) => {
      /** @type {unknown[]} */
      const told = []
      const files = await start({
        columns: ['name', 'size'],
        defaultItems: ['docs', 'readme'],
        id: 'tg',
        item: (/** @type {unknown} */ item, /** @type {unknown} */ collection) =>
          collection === 'size' ? `${String(item)} size` : `${String(item)} name`,
        itemChildren: { docs: ['guide'] },
        label: 'Files',
        onAction: (/** @type {unknown} */ effect) => told.push(effect),
        onExpandedChange: (/** @type {unknown} */ value) => told.push(value),
      })
      const grid = one(files, '[role="treegrid"]')
      expect([grid.getAttribute('aria-label'), grid.getAttribute('aria-colcount')]).toEqual(['Files', '2'])
      const rows = () => all(files, '[role="row"]')
      const cellsOf = (/** @type {Element} */ row) =>
        all(files, '[role="gridcell"]').filter((cell) => row.contains(cell))
      // A Svelte 4 test can't fill the item slot, which draws its default: the label in the first column alone
      const drawn = files.slotted ? ['docs name', 'docs size'] : ['docs', '']
      expect(rows().map((row) => cellsOf(row).map((cell) => shownText(cell)))).toEqual([
        drawn,
        files.slotted ? ['readme name', 'readme size'] : ['readme', ''],
      ])
      expect(rows().map((row) => [row.getAttribute('aria-level'), row.getAttribute('aria-expanded')])).toEqual([
        ['1', 'false'],
        ['1', null],
      ])
      const active = () => {
        const id = grid.getAttribute('aria-activedescendant')
        const found = [...rows(), ...all(files, '[role="gridcell"]')].find((element) => element.id === id) ?? null
        return found === null ? '' : `${found.getAttribute('role') ?? ''} ${shownText(found)}`
      }
      await focus(files, grid)
      expect(active()).toBe(`row ${drawn.join('')}`)
      await press(files, 'ArrowRight')
      expect(told).toEqual([['docs']])
      expect(rows()).toHaveLength(3)
      await press(files, 'ArrowRight')
      await press(files, 'ArrowRight')
      expect(active()).toBe(`gridcell ${drawn[1] ?? ''}`)
      await press(files, 'Enter')
      expect(told.slice(1)).toEqual([{ column: 'size', item: 'docs', type: 'action' }])
      await press(files, 'ArrowDown')
      expect(active()).toBe(`gridcell ${files.slotted ? 'guide size' : ''}`)
      await press(files, 'Home')
      await press(files, 'ArrowLeft')
      expect(active().startsWith('row ')).toBe(true)
      expect(rows()[1]?.getAttribute('aria-level')).toBe('2')
    },
    widget: 'tree',
  },
  {
    name: 'the grid moves among its cells in two dimensions, selects and activates an item, and opens its menu',
    run: async ({ press, start }) => {
      /** @type {unknown[]} */
      const told = []
      const letters = await start({
        actions: 'More',
        columns: 2,
        defaultItems: ['a', 'b', 'c'],
        id: 'g',
        itemLabels: { a: 'Alpha', b: 'Bravo', c: 'Charlie' },
        label: 'Letters',
        menuItemLabels: { pin: 'Pin', rename: 'Rename' },
        onAction: (/** @type {unknown} */ effect) => told.push(effect),
        onMenuAction: (/** @type {unknown} */ effect) => told.push(effect),
        onSelectedChange: (/** @type {unknown} */ value) => told.push(value),
        submenus: { a: ['rename'], c: ['rename', 'pin'] },
      })
      const root = letters.drawn.getRootNode()
      /** @returns {Element | null} The element with focus */
      const focused = () =>
        'activeElement' in root && root.activeElement instanceof Element ? root.activeElement : null
      const grid = one(letters, '[role="grid"]')
      expect(grid.getAttribute('aria-label')).toBe('Letters')
      expect(grid.getAttribute('aria-colcount')).toBe('4')
      expect(grid.getAttribute('aria-rowcount')).toBe('2')
      expect(
        all(letters, '[role="row"]').map(
          (row) => all(letters, '[role="gridcell"]').filter((c) => row.contains(c)).length,
        ),
      ).toEqual([3, 2])
      const active = () => {
        const id = grid.getAttribute('aria-activedescendant')
        const cell = all(letters, '[role="gridcell"]').find((found) => found.id === id) ?? null
        return cell === null ? '' : `${shownText(cell)}${cell.getAttribute('aria-haspopup') === 'menu' ? '…' : ''}`
      }
      await focus(letters, grid)
      expect(active()).toBe('Alpha')
      /** @type {string[]} */
      const path = []
      // b's menu has no items, so it has no actions cell, and the moves pass it by
      for (const key of [
        'ArrowRight',
        'ArrowRight',
        'ArrowRight',
        'ArrowRight',
        'ArrowUp',
        'ArrowLeft',
        'End',
        'Home',
      ]) {
        // oxlint-disable-next-line no-await-in-loop -- each key lands before the next is pressed
        await press(letters, key)
        path.push(active())
      }
      expect(path).toEqual(['More…', 'Bravo', 'Charlie', 'More…', 'More…', 'Alpha', 'Bravo', 'Alpha'])
      await press(letters, 'Enter')
      expect(told).toEqual([{ item: 'a', type: 'action' }])
      await press(letters, ' ')
      expect(told.slice(1)).toEqual([[{ from: 'a', selected: true, to: 'a' }]])
      expect(one(letters, '[role="gridcell"][aria-selected="true"]').textContent).toBe('Alpha')
      await press(letters, 'ArrowDown')
      await press(letters, 'ArrowRight')
      await press(letters, 'Enter')
      const cell = all(letters, '[role="gridcell"][aria-expanded="true"]')
      const shown = one(letters, '[role="gridcell"] [role="menu"]')
      expect([cell.length, cell[0]?.getAttribute('aria-controls'), shown.getAttribute('aria-labelledby')]).toEqual([
        1,
        shown.id,
        cell[0]?.id ?? null,
      ])
      expect(shownText(focused() ?? shown)).toBe('Rename')
      await press(letters, 'ArrowDown')
      await press(letters, 'Enter')
      expect(told.slice(2)).toEqual([{ action: 'pin', item: 'c', type: 'menuAction' }])
      expect([all(letters, '[role="menu"]').length, focused()]).toEqual([0, grid])
      await press(letters, 'b')
      expect(active()).toBe('Bravo')
    },
    widget: 'grid',
  },
  {
    name: 'the feed draws its articles with their places, and Page Down and Page Up move focus among them',
    run: async ({ press, start }) => {
      const news = await start({
        defaultItems: ['a', 'b', 'c'],
        id: 'f',
        itemLabels: { a: 'First', b: 'Second', c: 'Third' },
        label: 'News',
        rowHeight: 40,
        rows: 10,
      })
      const root = one(news, '[role="feed"]')
      expect(root.getAttribute('aria-label')).toBe('News')
      const articles = () => all(news, '[role="article"]')
      expect(
        articles().map((article) => [
          shownText(article),
          article.getAttribute('aria-label'),
          article.getAttribute('aria-posinset'),
          article.getAttribute('aria-setsize'),
          article.getAttribute('tabindex'),
        ]),
      ).toEqual([
        ['First', 'First', '1', '3', '0'],
        ['Second', 'Second', '2', '3', '-1'],
        ['Third', 'Third', '3', '3', '-1'],
      ])
      const [first] = articles()
      if (!(first instanceof HTMLElement)) {
        throw new TypeError('no article')
      }
      await focus(news, first)
      const page = news.drawn.getRootNode()
      const focused = () => ('activeElement' in page ? page.activeElement : null)
      await press(news, 'PageDown')
      await press(news, 'PageDown')
      expect(focused()).toBe(articles()[2])
      await press(news, 'PageUp')
      expect(focused()).toBe(articles()[1])
      expect(articles().map((article) => article.getAttribute('tabindex'))).toEqual(['-1', '0', '-1'])
    },
    widget: 'feed',
  },
  {
    name: 'a titled feed names each article by the title the host draws in it',
    run: async ({ start }) => {
      const news = await start({
        defaultItems: ['a', 'b'],
        id: 'ft',
        item: (/** @type {unknown} */ item, /** @type {unknown} */ collection) =>
          collection === 'titles' ? `Title ${String(item)}` : `Body ${String(item)}`,
        itemLabels: { a: 'First', b: 'Second' },
        label: 'News',
        rowHeight: 40,
        rows: 10,
        titled: true,
      })
      // A Svelte 4 test can't fill the item slot, which draws its default: the label as the title, the body empty
      const titles = news.slotted ? ['Title a', 'Title b'] : ['First', 'Second']
      expect(
        all(news, '[role="article"]').map((article) => {
          const by = article.getAttribute('aria-labelledby') ?? ''
          const title = all(news, '[id]').find((held) => held.id === by) ?? null
          return [article.getAttribute('aria-label'), title === null ? null : shownText(title), article.contains(title)]
        }),
      ).toEqual(titles.map((title) => [null, title, true]))
    },
    widget: 'feed',
  },
  {
    name: 'the treegrid with column headers draws a header row of columnheaders before its rows',
    run: async ({ start }) => {
      const files = await start({
        columnHeaders: ['Name', 'Size'],
        columns: ['name', 'size'],
        defaultItems: ['docs', 'readme'],
        id: 'th',
        label: 'Files',
      })
      const grid = one(files, '[role="treegrid"]')
      expect(grid.getAttribute('aria-rowcount')).toBe('3')
      const rows = all(files, '[role="row"]')
      expect(rows.map((row) => row.getAttribute('aria-rowindex'))).toEqual(['1', '2', '3'])
      expect(
        all(files, '[role="columnheader"]').map((header) => [shownText(header), rows[0]?.contains(header)]),
      ).toEqual([
        ['Name', true],
        ['Size', true],
      ])
    },
    widget: 'tree',
  },
  {
    name: 'the tree with branchAction activate tells the app of Enter on a branch, which Right still opens',
    run: async ({ press, start }) => {
      /** @type {unknown[]} */
      const told = []
      const food = await start({
        branchAction: 'activate',
        defaultItems: ['fruit', 'grain'],
        id: 'tb',
        itemChildren: { fruit: ['apple'] },
        label: 'Food',
        onAction: (/** @type {unknown} */ effect) => told.push(effect),
      })
      const tree = one(food, '[role="tree"]')
      await focus(food, tree)
      await press(food, 'Enter')
      expect([told, all(food, '[role="treeitem"]').length]).toEqual([[{ item: 'fruit', type: 'action' }], 2])
      await press(food, 'ArrowRight')
      expect(all(food, '[role="treeitem"]').length).toBe(3)
    },
    widget: 'tree',
  },
  {
    name: 'the treegrid with actions ends each row in a menu button cell, and Enter on it opens the node’s menu',
    run: async ({ press, start }) => {
      /** @type {unknown[]} */
      const told = []
      const files = await start({
        actions: 'More',
        columns: ['name'],
        defaultItems: ['docs', 'readme'],
        id: 'ta',
        label: 'Files',
        menuItemLabels: { open: 'Open' },
        onMenuAction: (/** @type {unknown} */ effect) => told.push(effect),
        submenus: { docs: ['open'] },
      })
      const grid = one(files, '[role="treegrid"]')
      expect(grid.getAttribute('aria-colcount')).toBe('2')
      const menus = all(files, '[role="gridcell"][aria-haspopup="menu"]')
      // readme's menu has no items, so its row has no actions cell
      expect(menus.map((cell) => [shownText(cell), cell.getAttribute('aria-expanded')])).toEqual([['More', 'false']])
      await focus(files, grid)
      await press(files, 'ArrowRight')
      await press(files, 'ArrowRight')
      await press(files, 'Enter')
      expect(menus[0]?.getAttribute('aria-expanded')).toBe('true')
      expect(all(files, '[role="gridcell"] [role="menu"] [role="menuitem"]').map((item) => shownText(item))).toEqual([
        'Open',
      ])
      await press(files, 'Enter')
      expect(told).toEqual([{ action: 'open', item: 'docs', type: 'menuAction' }])
    },
    widget: 'tree',
  },
  {
    name: 'the select opens its listbox on the option chosen, and tells the app the one chosen next',
    run: async ({ press, start }) => {
      /** @type {unknown[]} */
      const told = []
      const fruit = await start({
        defaultItems: ['apple', 'banana', 'cherry'],
        defaultValue: 'apple',
        id: 's',
        label: 'Fruit',
        onValueChange: (/** @type {unknown} */ value) => told.push(value),
      })
      const trigger = one(fruit, '[role="combobox"]')
      const list = one(fruit, '[role="listbox"]')
      expect(trigger.getAttribute('aria-expanded')).toBe('false')
      expect(trigger.getAttribute('aria-controls')).toBe(list.id)
      expect(shownText(trigger)).toBe('apple')
      await focus(fruit, trigger)
      await press(fruit, 'ArrowDown')
      expect(one(fruit, '[role="combobox"]').getAttribute('aria-expanded')).toBe('true')
      const active = one(fruit, '[role="combobox"]').getAttribute('aria-activedescendant')
      expect(active === null ? null : one(fruit, `[id="${active}"]`).getAttribute('aria-selected')).toBe('true')
      await press(fruit, 'ArrowDown')
      await press(fruit, 'Enter')
      expect(one(fruit, '[role="combobox"]').getAttribute('aria-expanded')).toBe('false')
      expect(told).toEqual(['banana'])
      expect(shownText(one(fruit, '[role="combobox"]'))).toBe('banana')
    },
    widget: 'select',
  },
  {
    name: 'the select takes keys when focus comes back to it from outside, before it is drawn again as after, chosen in or not',
    run: async ({ press, start }) => {
      const fruit = await start({ defaultItems: ['apple', 'banana'], defaultValue: 'apple', id: 'r', label: 'Fruit' })
      const outside = document.createElement('input')
      document.body.append(outside)
      const trigger = () => one(fruit, '[role="combobox"]')
      const expanded = () => trigger().getAttribute('aria-expanded')
      /**
       * Focuses the trigger, chooses an option if asked, and moves focus out and back
       * @param {boolean} choose - Whether to choose an option first
       * @param {boolean} drawnBetween - Whether the widget is drawn while focus is out
       * @returns {Promise<void>} When the select has opened by a key and closed again
       */
      const round = async (choose, drawnBetween) => {
        await focus(fruit, trigger())
        if (choose) {
          await press(fruit, 'ArrowDown')
          await press(fruit, 'ArrowDown')
          await press(fruit, 'Enter')
          expect(shownText(trigger())).toBe('banana')
        }
        if (drawnBetween) {
          await focus(fruit, outside)
        } else {
          outside.focus()
        }
        await focus(fruit, trigger())
        await press(fruit, 'ArrowDown')
        expect(expanded()).toBe('true')
        await press(fruit, 'Escape')
        expect(expanded()).toBe('false')
      }
      try {
        await round(false, false)
        await round(false, true)
        await round(true, false)
        await round(true, true)
      } finally {
        outside.remove()
      }
    },
    widget: 'select',
  },
  {
    name: 'the select draws its options by their labels, typeahead finds them by label, and arrows reach a disabled one, which Enter doesn’t choose',
    run: async ({ press, start }) => {
      /** @type {unknown[]} */
      const told = []
      const fruit = await start({
        defaultItems: ['ap', 'ba', 'ch', 'da'],
        defaultValue: 'ap',
        disabledItems: ['ba'],
        id: 'l',
        itemLabels: { ap: 'Apple', ba: 'Banana', ch: 'Cherry', da: 'Date' },
        label: 'Fruit',
        onValueChange: (/** @type {unknown} */ value) => told.push(value),
      })
      const trigger = () => one(fruit, '[role="combobox"]')
      const activeText = () => {
        const active = trigger().getAttribute('aria-activedescendant')
        return active === null ? null : shownText(one(fruit, `[id="${active}"]`))
      }
      expect(shownText(trigger())).toBe('Apple')
      expect(all(fruit, '[role="option"]').map((option) => shownText(option))).toEqual([
        'Apple',
        'Banana',
        'Cherry',
        'Date',
      ])
      expect(all(fruit, '[role="option"]').map((option) => option.getAttribute('aria-disabled'))).toEqual([
        null,
        'true',
        null,
        null,
      ])
      await focus(fruit, trigger())
      await press(fruit, 'ArrowDown')
      expect(activeText()).toBe('Apple')
      await press(fruit, 'ArrowDown')
      expect(activeText()).toBe('Banana')
      await press(fruit, 'Enter')
      expect(told).toEqual([])
      expect(activeText()).toBe('Banana')
      await press(fruit, 'ArrowDown')
      expect(activeText()).toBe('Cherry')
      await press(fruit, 'Home')
      await press(fruit, 'ArrowDown')
      expect(activeText()).toBe('Banana')
      await press(fruit, 'd')
      expect(activeText()).toBe('Date')
      await press(fruit, 'Enter')
      expect(told).toEqual(['da'])
      expect(shownText(trigger())).toBe('Date')
    },
    widget: 'select',
  },
  {
    name: 'a disabled select is out of the tab sequence, says so, and neither opens nor changes; enabled again, it does',
    run: async ({ start }) => {
      /** @type {unknown[]} */
      const told = []
      /** @type {ReadyProps} */
      const props = {
        defaultItems: ['apple', 'banana', 'cherry'],
        defaultValue: 'apple',
        disabled: false,
        id: 'd',
        label: 'Fruit',
        onValueChange: (/** @type {unknown} */ value) => told.push(value),
      }
      const fruit = await start(props)
      const trigger = () => one(fruit, '[role="combobox"]')
      /**
       * @param {string} pressed - A key pressed on the trigger, whether or not it has focus
       * @returns {Promise<void>} When the select has heard it
       */
      const key = async (pressed) => {
        const init = { bubbles: true, cancelable: true, code: pressed, composed: true, key: pressed }
        trigger().dispatchEvent(new KeyboardEvent('keydown', init))
        trigger().dispatchEvent(new KeyboardEvent('keyup', init))
        await fruit.settled()
      }
      await focus(fruit, trigger())
      await key('ArrowDown')
      expect(trigger().getAttribute('aria-expanded')).toBe('true')
      fruit.update({ ...props, disabled: true })
      await fruit.settled()
      expect(trigger().getAttribute('aria-expanded')).toBe('false')
      expect(trigger().getAttribute('aria-disabled')).toBe('true')
      expect(trigger().hasAttribute('tabindex')).toBe(false)
      await key('ArrowDown')
      expect(trigger().getAttribute('aria-expanded')).toBe('false')
      await key('c')
      expect(trigger().getAttribute('aria-expanded')).toBe('false')
      expect(shownText(trigger())).toBe('apple')
      fruit.update({ ...props, disabled: false })
      await fruit.settled()
      expect(trigger().hasAttribute('aria-disabled')).toBe(false)
      expect(trigger().getAttribute('tabindex')).toBe('0')
      await key('ArrowDown')
      await key('ArrowDown')
      await key('Enter')
      expect(told).toEqual(['banana'])
    },
    widget: 'select',
  },
  {
    name: 'the tabs draw their labels, apart from the panel’s content, and the arrows reach a disabled tab, which is never selected',
    run: async ({ press, start }) => {
      /** @type {unknown[]} */
      const told = []
      const settings = await start({
        children: 'Panel',
        defaultItems: ['general', 'privacy', 'about'],
        defaultValue: 'general',
        disabledItems: ['privacy'],
        id: 'u',
        itemLabels: { about: 'About', general: 'General', privacy: 'Privacy' },
        label: 'Settings',
        onValueChange: (/** @type {unknown} */ value) => told.push(value),
      })
      const tabs = all(settings, '[role="tab"]')
      expect(tabs.map((tab) => shownText(tab))).toEqual(['General', 'Privacy', 'About'])
      if (settings.slotted) {
        expect(shownText(one(settings, '[role="tabpanel"]'))).toBe('Panel')
      }
      expect(tabs.map((tab) => tab.getAttribute('aria-disabled'))).toEqual([null, 'true', null])
      await focus(settings, one(settings, '[role="tab"]'))
      await press(settings, 'ArrowRight')
      expect(told).toEqual([])
      const root = settings.drawn.getRootNode()
      expect('activeElement' in root ? root.activeElement : null).toBe(all(settings, '[role="tab"]')[1])
      await press(settings, 'ArrowRight')
      await press(settings, 'ArrowRight')
      expect(told).toEqual(['about', 'general'])
    },
    widget: 'tabs',
  },
  {
    name: 'the combobox draws each group’s options in a group its header labels, and the arrows go on across groups',
    run: async ({ press, start }) => {
      const fruit = await start({
        defaultItems: ['any', 'lemon', 'lime', 'cherry'],
        defaultValue: null,
        groupLabels: { citrus: 'Citrus' },
        id: 'gr',
        itemGroups: { cherry: 'berry', lemon: 'citrus', lime: 'citrus' },
        label: 'Fruit',
      })
      const field = one(fruit, 'input')
      await focus(fruit, field)
      await press(fruit, 'ArrowDown')
      const groups = all(fruit, '[role="group"]')
      expect(
        groups.map((group) => {
          const header = one(fruit, `[id="${group.getAttribute('aria-labelledby') ?? ''}"]`)
          return [shownText(header), [...group.querySelectorAll('[role="option"]')].map((option) => shownText(option))]
        }),
      ).toEqual([
        ['Citrus', ['lemon', 'lime']],
        ['berry', ['cherry']],
      ])
      await press(fruit, 'ArrowDown')
      const active = field.getAttribute('aria-activedescendant')
      expect(active === null ? null : shownText(one(fruit, `[id="${active}"]`))).toBe('lemon')
    },
    widget: 'combobox',
  },
  {
    name: 'the combobox filters by its options’ labels, writes the label chosen, and accepts no disabled option',
    run: async ({ press, start }) => {
      /** @type {unknown[]} */
      const told = []
      const fruit = await start({
        defaultItems: ['ap', 'apr', 'ba'],
        defaultValue: null,
        disabledItems: ['ap'],
        id: 'g',
        itemLabels: { ap: 'Apple', apr: 'Apricot', ba: 'Banana' },
        label: 'Fruit',
        onValueChange: (/** @type {unknown} */ value) => told.push(value),
      })
      const field = one(fruit, 'input')
      if (!(field instanceof HTMLInputElement)) {
        throw new TypeError('the combobox is no input')
      }
      await focus(fruit, field)
      await typeInto(fruit, field, 'ap')
      const options = all(fruit, '[role="option"]')
      expect(options.map((option) => shownText(option))).toEqual(['Apple', 'Apricot'])
      expect(options.map((option) => option.getAttribute('aria-disabled'))).toEqual(['true', null])
      await press(fruit, 'Enter')
      expect(told).toEqual([])
      await press(fruit, 'ArrowDown')
      const active = field.getAttribute('aria-activedescendant')
      expect(active === null ? null : shownText(one(fruit, `[id="${active}"]`))).toBe('Apricot')
      await press(fruit, 'Enter')
      expect(told).toEqual(['apr'])
      expect(field.value).toBe('Apricot')
    },
    widget: 'combobox',
  },
  {
    name: 'the select shows a change the app holds, goes back from it when refused, and keeps it when taken',
    run: async ({ press, start }) => {
      /** @type {((taken: boolean) => void)[]} */
      const answers = []
      /** @type {ReadyProps} */
      let props = {}
      const fruit = await start(
        (props = {
          id: 'h',
          items: ['apple', 'banana', 'cherry'],
          onValueChange: (/** @type {unknown} */ value, /** @type {unknown} */ change) => {
            if (!isChange(change)) {
              throw new TypeError('no change beside the value')
            }
            const { promise, reject, resolve } = Promise.withResolvers()
            answers.push((taken) => {
              if (taken) {
                props = { ...props, value }
                fruit.update(props)
                resolve(value)
              } else {
                reject(new Error('refused'))
              }
            })
            change.wait(promise)
          },
          value: 'apple',
        }),
      )
      const shown = () => shownText(one(fruit, '[role="combobox"]'))
      await focus(fruit, one(fruit, '[role="combobox"]'))
      await press(fruit, 'ArrowDown')
      await press(fruit, 'ArrowDown')
      await press(fruit, 'Enter')
      expect(shown()).toBe('banana')
      fruit.update({ ...props })
      await fruit.settled()
      expect(shown()).toBe('banana')
      answers[0]?.(false)
      await fruit.settled()
      expect(shown()).toBe('apple')
      await press(fruit, 'ArrowDown')
      await press(fruit, 'End')
      await press(fruit, 'Enter')
      expect(shown()).toBe('cherry')
      answers[1]?.(true)
      await fruit.settled()
      expect(shown()).toBe('cherry')
      expect(answers).toHaveLength(2)
    },
    widget: 'select',
  },
  {
    name: 'the select’s parts have the ids the host gives them, and an outside label names it',
    run: async ({ press, start }) => {
      /** @type {unknown[]} */
      const told = []
      const fruit = await start({
        defaultItems: ['apple', 'banana', 'cherry'],
        defaultValue: 'apple',
        id: 'p',
        onValueChange: (/** @type {unknown} */ value) => told.push(value),
        outside: { label: 'fruit-label' },
        partIds: { listbox: 'fruit-list', trigger: 'fruit' },
      })
      const trigger = one(fruit, '[role="combobox"]')
      expect(trigger.id).toBe('fruit')
      expect(one(fruit, '[role="listbox"]').id).toBe('fruit-list')
      expect(trigger.getAttribute('aria-controls')).toBe('fruit-list')
      expect(trigger.getAttribute('aria-labelledby')).toBe('fruit-label')
      expect(one(fruit, '[role="listbox"]').getAttribute('aria-labelledby')).toBe('fruit-label')
      expect(one(fruit, '[role="option"]').id).toBe('p-option.sapple')
      await focus(fruit, trigger)
      await press(fruit, 'ArrowDown')
      expect(one(fruit, '[role="combobox"]').getAttribute('aria-activedescendant')).toBe('p-option.sapple')
      await press(fruit, 'ArrowDown')
      await press(fruit, 'Enter')
      expect(told).toEqual(['banana'])
    },
    widget: 'select',
  },
  {
    name: 'the disclosure shows its panel when its button is pressed, and hides it again',
    run: async ({ press, start }) => {
      /** @type {unknown[]} */
      const told = []
      const more = await start({ id: 'd', onOpenChange: (/** @type {unknown} */ value) => told.push(value) })
      const trigger = one(more, 'button')
      const panel = one(more, part('panel'))
      expect(trigger.getAttribute('aria-expanded')).toBe('false')
      expect(trigger.getAttribute('aria-controls')).toBe(panel.id)
      expect(panel.hidden).toBe(true)
      await focus(more, trigger)
      await press(more, 'Enter')
      expect(one(more, 'button').getAttribute('aria-expanded')).toBe('true')
      expect(one(more, part('panel')).hidden).toBe(false)
      await press(more, ' ')
      expect(one(more, part('panel')).hidden).toBe(true)
      expect(told).toEqual([true, false])
    },
    widget: 'disclosure',
  },
  {
    name: 'the popup opens its non-modal dialog with focus when its button is pressed, and Escape gives focus back',
    run: async ({ press, start }) => {
      /** @type {unknown[]} */
      const told = []
      const filters = await start({
        children: 'Body',
        id: 'f',
        label: 'Filters',
        onOpenChange: (/** @type {unknown} */ value) => told.push(value),
      })
      const trigger = one(filters, 'button')
      const shown = one(filters, '[role="dialog"]')
      expect(trigger.getAttribute('aria-haspopup')).toBe('dialog')
      expect(trigger.getAttribute('aria-expanded')).toBe('false')
      expect(trigger.getAttribute('aria-controls')).toBe(shown.id)
      expect(shown.getAttribute('aria-modal')).toBe(null)
      expect(shown.getAttribute('aria-label')).toBe('Filters')
      expect(shown.hidden).toBe(true)
      await focus(filters, trigger)
      await press(filters, 'Enter')
      expect(told).toEqual([true])
      expect(one(filters, 'button').getAttribute('aria-expanded')).toBe('true')
      const open = one(filters, '[role="dialog"]')
      expect(open.hidden).toBe(false)
      const root = filters.drawn.getRootNode()
      expect('activeElement' in root ? root.activeElement : null).toBe(open)
      await press(filters, 'Escape')
      expect(told).toEqual([true, false])
      expect(one(filters, '[role="dialog"]').hidden).toBe(true)
      expect('activeElement' in root ? root.activeElement : null).toBe(one(filters, 'button'))
    },
    widget: 'popup',
  },
  {
    name: 'the menu button opens its menu on its first item, toggles a checkbox item, opens a submenu, and tells an action',
    run: async ({ press, start }) => {
      /** @type {unknown[]} */
      const told = []
      const actions = await start({
        children: 'Actions',
        defaultItems: ['cut', 'bold', 'more'],
        id: 'm',
        itemKinds: { bold: 'checkbox' },
        itemLabels: { bold: 'Bold', cut: 'Cut', more: 'More', zoom: 'Zoom' },
        onAction: (/** @type {unknown} */ effect) => told.push(effect),
        onCheckedChange: (/** @type {unknown} */ value) => told.push(value),
        submenus: { more: ['zoom'] },
      })
      const root = actions.drawn.getRootNode()
      /** @returns {Element | null} The element with focus */
      const focused = () =>
        'activeElement' in root && root.activeElement instanceof Element ? root.activeElement : null
      const trigger = one(actions, 'button')
      expect(trigger.getAttribute('aria-haspopup')).toBe('menu')
      expect(trigger.getAttribute('aria-expanded')).toBe('false')
      const shown = one(actions, '[role="menu"]')
      expect(trigger.getAttribute('aria-controls')).toBe(shown.id)
      expect(shown.getAttribute('aria-labelledby')).toBe(trigger.id)
      expect(shown.hidden).toBe(true)
      await focus(actions, trigger)
      await press(actions, 'Enter')
      expect(one(actions, '[role="menu"]').hidden).toBe(false)
      expect(shownText(focused() ?? trigger)).toBe('Cut')
      await press(actions, 'ArrowDown')
      expect(focused()?.getAttribute('role')).toBe('menuitemcheckbox')
      await press(actions, ' ')
      expect(told).toEqual([['bold']])
      expect(one(actions, '[role="menuitemcheckbox"]').getAttribute('aria-checked')).toBe('true')
      await press(actions, 'ArrowDown')
      expect(focused()?.getAttribute('aria-haspopup')).toBe('menu')
      await press(actions, 'ArrowRight')
      expect(all(actions, '[role="menu"]')).toHaveLength(2)
      expect(shownText(focused() ?? trigger)).toBe('Zoom')
      await press(actions, 'Escape')
      expect(shownText(focused() ?? trigger)).toBe('More')
      await press(actions, 'Escape')
      expect(one(actions, '[role="menu"]').hidden).toBe(true)
      expect(focused()).toBe(one(actions, 'button'))
      await press(actions, 'Enter')
      await press(actions, 'Enter')
      expect(told.slice(1)).toEqual([{ item: 'cut', type: 'action' }])
      expect(focused()).toBe(one(actions, 'button'))
    },
    widget: 'menuButton',
  },
  {
    name: 'the menubar is one tab stop, opens a submenu by Down, goes on along it by Right, and tells an action',
    run: async ({ press, start }) => {
      /** @type {unknown[]} */
      const told = []
      const main = await start({
        defaultItems: ['file', 'help'],
        id: 'n',
        itemLabels: { file: 'File', help: 'Help', new: 'New', open: 'Open' },
        label: 'Main',
        onAction: (/** @type {unknown} */ effect) => told.push(effect),
        submenus: { file: ['new', 'open'] },
      })
      const root = main.drawn.getRootNode()
      /** @returns {Element | null} The element with focus */
      const focused = () =>
        'activeElement' in root && root.activeElement instanceof Element ? root.activeElement : null
      const bar = one(main, '[role="menubar"]')
      expect(bar.getAttribute('aria-label')).toBe('Main')
      const items = () => all(main, '[role="menubar"] > [role="menuitem"]')
      expect(items().map((item) => item.getAttribute('tabindex'))).toEqual(['0', '-1'])
      expect(all(main, '[role="menu"]')).toHaveLength(0)
      await focus(main, one(main, '[role="menuitem"]'))
      await press(main, 'ArrowDown')
      expect(all(main, '[role="menu"]')).toHaveLength(1)
      expect(shownText(focused() ?? bar)).toBe('New')
      await press(main, 'ArrowRight')
      expect(all(main, '[role="menu"]')).toHaveLength(0)
      expect(shownText(focused() ?? bar)).toBe('Help')
      expect(items().map((item) => item.getAttribute('tabindex'))).toEqual(['-1', '0'])
      await press(main, 'Enter')
      expect(told).toEqual([{ item: 'help', type: 'action' }])
    },
    widget: 'menubar',
  },
  {
    name: 'the button draws the app’s content, and tells the app each press',
    run: async ({ press, start }) => {
      /** @type {unknown[]} */
      const told = []
      const save = await start({
        children: 'Save',
        disabled: false,
        id: 'b',
        onPress: (/** @type {unknown} */ effect) => told.push(effect),
      })
      const element = one(save, 'button')
      expect(element.matches(part('button'))).toBe(true)
      if (save.slotted) {
        expect(shownText(element)).toBe('Save')
      }
      await focus(save, element)
      await press(save, 'Enter')
      await press(save, ' ')
      expect(told).toEqual([{ type: 'press' }, { type: 'press' }])
      save.update({ children: 'Save', disabled: true, id: 'b', onPress: () => told.push('disabled') })
      await save.settled()
      await press(save, 'Enter')
      expect(told).toHaveLength(2)
      expect(one(save, 'button').getAttribute('aria-disabled')).toBe('true')
    },
    widget: 'button',
  },
  {
    name: 'the toggle button keeps its own state, flipped by a press and told to the app',
    run: async ({ press, start }) => {
      /** @type {unknown[]} */
      const told = []
      const bold = await start({
        children: 'Bold',
        id: 't',
        onPressedChange: (/** @type {unknown} */ value) => told.push(value),
      })
      expect(one(bold, 'button').getAttribute('aria-pressed')).toBe('false')
      await focus(bold, one(bold, 'button'))
      await press(bold, 'Enter')
      expect(one(bold, 'button').getAttribute('aria-pressed')).toBe('true')
      expect(told).toEqual([true])
    },
    widget: 'toggleButton',
  },
  {
    name: 'the checkbox goes from mixed to checked on Space, and is named by the app’s content',
    run: async ({ press, start }) => {
      /** @type {unknown[]} */
      const told = []
      const remember = await start({
        children: 'All',
        defaultChecked: 'mixed',
        id: 'c',
        onCheckedChange: (/** @type {unknown} */ value) => told.push(value),
      })
      const box = one(remember, '[role="checkbox"]')
      expect(box.getAttribute('aria-checked')).toBe('mixed')
      expect(box.getAttribute('tabindex')).toBe('0')
      if (remember.slotted) {
        expect(shownText(box)).toBe('All')
      }
      await focus(remember, box)
      await press(remember, ' ')
      expect(one(remember, '[role="checkbox"]').getAttribute('aria-checked')).toBe('true')
      expect(told).toEqual([true])
    },
    widget: 'checkbox',
  },
  {
    name: "the switch shows the app's state, and goes back to it when the app refuses a change",
    run: async ({ press, start }) => {
      const wifi = await start({ checked: true, id: 'w', onCheckedChange: () => false })
      const control = one(wifi, '[role="switch"]')
      await focus(wifi, control)
      await press(wifi, 'Enter')
      if (wifi.refuses) {
        expect(one(wifi, '[role="switch"]').getAttribute('aria-checked')).toBe('true')
      }
    },
    widget: 'switch',
  },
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
  ...DISABLED_CASES,
  ...FOCUSED_FIRST_CASES,
  ...DETACHED_CASES,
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
    press: async (widget, key, held = {}) => {
      const root = widget.drawn.getRootNode()
      /** @type {unknown} */
      const focused = 'activeElement' in root ? root.activeElement : null
      if (!(focused instanceof HTMLElement)) {
        throw new TypeError('nothing has focus')
      }
      const init = {
        altKey: held.alt ?? false,
        bubbles: true,
        cancelable: true,
        code: key === ' ' ? 'Space' : key,
        composed: true,
        ctrlKey: held.ctrl ?? false,
        key,
        shiftKey: held.shift ?? false,
      }
      focused.dispatchEvent(new KeyboardEvent('keydown', init))
      focused.dispatchEvent(new KeyboardEvent('keyup', init))
      await widget.settled()
    },
    start: async (props, detached = false) => {
      // Detached: made in a document of its own, as a framework's template makes elements, and moved into the page's
      const into = (detached ? document.implementation.createHTMLDocument('') : document).createElement('div')
      if (!detached) {
        document.body.append(into)
      }
      const made = await mount(ready.widget, into, props)
      mounted.push(made)
      if (detached) {
        document.body.append(into)
      }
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
