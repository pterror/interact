/**
 * The ready widgets beside the listbox, as custom elements, in their own shadow root and in light DOM: the shared cases
 * of `@pterror/interact-widgets/test/test-ready`. Props are properties; a bound value's change is its cancelable
 * `<value>change` event, canceled when the app's callback returns `false`; the widget's events are dispatched by name.
 */

import { afterEach, describe, test } from 'bun:test'

import { READY_CASES, runCase, tell } from '@pterror/interact-widgets/test/test-ready'

import { defineButton } from '../src/button.js'
import { defineCheckbox } from '../src/checkbox.js'
import { defineCombobox } from '../src/combobox.js'
import { defineDialog } from '../src/dialog.js'
import { defineDisclosure } from '../src/disclosure.js'
import { defineFeed } from '../src/feed.js'
import { defineGrid } from '../src/grid.js'
import { defineMenuButton } from '../src/menu-button.js'
import { defineMenubar } from '../src/menubar.js'
import { defineMultiThumbSlider } from '../src/multi-thumb-slider.js'
import { definePopup } from '../src/popup.js'
import { defineRichTextField } from '../src/rich-text-field.js'
import { defineSelect } from '../src/select.js'
import { defineSlider } from '../src/slider.js'
import { defineSpinbutton } from '../src/spinbutton.js'
import { defineSwitch } from '../src/switch.js'
import { defineTabs } from '../src/tabs.js'
import { defineTextField } from '../src/text-field.js'
import { defineToggleButton } from '../src/toggle-button.js'
import { defineToolbar } from '../src/toolbar.js'
import { defineTree } from '../src/tree.js'

/** @import { MountReady, ReadyProps } from '@pterror/interact-widgets/test/test-ready' */

/**
 * The elements' tags, by widget, each defined
 * @type {Readonly<Record<string, string>>}
 */
const TAGS = {
  button: 'interact-button',
  checkbox: 'interact-checkbox',
  disclosure: 'interact-disclosure',
  select: 'interact-select',
  dialog: 'interact-dialog',
  combobox: 'interact-combobox',
  spinbutton: 'interact-spinbutton',
  textField: 'interact-text-field',
  richTextField: 'interact-rich-text-field',
  tabs: 'interact-tabs',
  toolbar: 'interact-toolbar',
  tree: 'interact-tree',
  grid: 'interact-grid',
  feed: 'interact-feed',
  popup: 'interact-popup',
  menuButton: 'interact-menu-button',
  menubar: 'interact-menubar',
  multiThumbSlider: 'interact-multi-thumb-slider',
  slider: 'interact-slider',
  switch: 'interact-switch',
  toggleButton: 'interact-toggle-button',
}

defineMultiThumbSlider()
defineSlider()
defineButton()
defineCheckbox()
defineDisclosure()
defineSelect()
defineDialog()
defineCombobox()
defineSpinbutton()
defineTextField()
defineRichTextField()
defineTabs()
defineToolbar()
defineTree()
defineGrid()
defineFeed()
definePopup()
defineMenuButton()
defineMenubar()
defineSwitch()
defineToggleButton()

afterEach(() => {
  document.body.replaceChildren()
})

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
 * The event a callback prop hears: `on<Value>Change` a bound value's `<value>change`, `on<Event>` the event
 * @param {string} prop - The callback's prop
 * @returns {string} The event's type
 */
function eventOf(prop) {
  const name = prop.slice(2)
  const bound = /^(?<value>\w+)Change$/u.exec(name)?.groups?.['value']
  return bound === undefined ? `${name.charAt(0).toLowerCase()}${name.slice(1)}` : `${bound.toLowerCase()}change`
}

/**
 * @param {ReadyProps} props - The props
 * @returns {ReadyProps} Those that aren't callbacks or content
 */
function propertiesOf(props) {
  /** @type {Record<string, unknown>} */
  const properties = {}
  for (const name of Object.keys(props).filter((one) => one !== 'children' && !/^on[A-Z]/u.test(one))) {
    properties[name] = props[name]
  }
  return properties
}

/**
 * What a callback prop is told of an event: a bound value's change its value, any other event its detail
 * @param {string} prop - The callback's prop
 * @param {Event} event - The event
 * @returns {unknown} What it is told
 */
function toldOf(prop, event) {
  /** @type {unknown} */
  const detail = event instanceof CustomEvent ? event.detail : undefined
  return prop.endsWith('Change') && typeof detail === 'object' && detail !== null && 'value' in detail
    ? detail.value
    : detail
}

/**
 * @param {Event} event - An event the element dispatches
 * @returns {unknown} The change it tells of, for a bound value's change
 */
function changeOf(event) {
  /** @type {unknown} */
  const detail = event instanceof CustomEvent ? event.detail : undefined
  return typeof detail === 'object' && detail !== null && 'change' in detail ? detail.change : undefined
}

/**
 * Mounting an element, in its own shadow root or in light DOM
 * @param {boolean} light - Whether it draws in light DOM
 * @returns {MountReady} The mounting
 */
function mounting(light) {
  return (widget, into, props) => {
    const tag = TAGS[widget]
    if (tag === undefined) {
      throw new TypeError(`no element for ${widget}`)
    }
    let latest = props
    const element = document.createElement(tag)
    if (light) {
      element.setAttribute('light', '')
    }
    /** @param {Event} event - An event the element dispatches */
    const heard = (event) => {
      const name = Object.keys(latest).find((one) => /^on[A-Z]/u.test(one) && eventOf(one) === event.type)
      if (name !== undefined && tell(latest, name, toldOf(name, event), changeOf(event)) === false) {
        event.preventDefault()
      }
    }
    for (const name of Object.keys(props).filter((one) => /^on[A-Z]/u.test(one))) {
      element.addEventListener(eventOf(name), heard)
    }
    const { children } = props
    if (typeof children === 'string') {
      element.append(children)
    }
    Object.assign(element, propertiesOf(props))
    into.append(element)
    return {
      // Read when asked: an element made in a document of its own is upgraded, its shadow root attached, only once it
      // is in the page's
      get drawn() {
        return element.shadowRoot ?? element
      },
      refuses: true,
      slotted: true,
      settled,
      stop: () => {
        element.remove()
      },
      update: (next) => {
        latest = next
        Object.assign(element, propertiesOf(next))
      },
    }
  }
}

for (const light of [false, true]) {
  describe(`the ready widgets as custom elements, ${light ? 'in light DOM' : 'in their own shadow root'}`, () => {
    for (const one of READY_CASES) {
      test(one.name, async () => {
        await runCase(mounting(light), one)
      })
    }
  })
}
