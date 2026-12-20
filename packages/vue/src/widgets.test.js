/**
 * The ready widgets beside the listbox, as Vue's generic components: the shared cases of
 * `@pterror/interact-widgets/test/test-ready`, at every Vue version the fixtures hold. A bound value's change is Vue's
 * `update:<value>` event, and the widget's events are emitted by name.
 */

import { afterEach, describe, test } from 'bun:test'

import { READY_CASES, runCase } from '@pterror/interact-widgets/test/test-ready'
import { createApp, h, nextTick, shallowRef } from 'vue'

import { Button } from './button.js'
import { Checkbox } from './checkbox.js'
import { Combobox } from './combobox.js'
import { Dialog } from './dialog.js'
import { Disclosure } from './disclosure.js'
import { Feed } from './feed.js'
import { Grid } from './grid.js'
import { MenuButton } from './menu-button.js'
import { Menubar } from './menubar.js'
import { MultiThumbSlider } from './multi-thumb-slider.js'
import { Popup } from './popup.js'
import { RichTextField } from './rich-text-field.js'
import { Select } from './select.js'
import { Slider } from './slider.js'
import { Spinbutton } from './spinbutton.js'
import { Switch } from './switch.js'
import { Tabs } from './tabs.js'
import { TextField } from './text-field.js'
import { ToggleButton } from './toggle-button.js'
import { Toolbar } from './toolbar.js'
import { Tree } from './tree.js'

/** @import { MountReady, ReadyProps } from '@pterror/interact-widgets/test/test-ready' */
/** @import { Component } from 'vue' */

/** @type {Readonly<Record<string, Component>>} */
const COMPONENTS = {
  button: Button,
  checkbox: Checkbox,
  disclosure: Disclosure,
  select: Select,
  dialog: Dialog,
  combobox: Combobox,
  spinbutton: Spinbutton,
  textField: TextField,
  richTextField: RichTextField,
  tabs: Tabs,
  toolbar: Toolbar,
  tree: Tree,
  grid: Grid,
  feed: Feed,
  popup: Popup,
  menuButton: MenuButton,
  menubar: Menubar,
  multiThumbSlider: MultiThumbSlider,
  slider: Slider,
  switch: Switch,
  toggleButton: ToggleButton,
}

afterEach(() => {
  document.body.replaceChildren()
})

/**
 * Lets Vue update and run its effects
 * @returns {Promise<void>} When it has
 */
async function settled() {
  await nextTick()
  await Bun.sleep(0)
  await nextTick()
}

/**
 * @param {unknown} value - A prop
 * @returns {value is (item: unknown, collection: unknown) => unknown} Whether it is a drawing of items
 */
function isDrawing(value) {
  return typeof value === 'function'
}

/**
 * Props in React's shape as Vue's: `on<Value>Change` as the listener of `update:<value>`, and `children` (the default
 * slot's) and `item` (the item slot's) left to the slots
 * @param {ReadyProps} props - The props
 * @returns {ReadyProps} Vue's
 */
function vueProps(props) {
  /** @type {Record<string, unknown>} */
  const vue = {}
  for (const name of Object.keys(props).filter((one) => one !== 'children' && one !== 'item')) {
    const bound = /^on(?<value>[A-Z]\w*)Change$/u.exec(name)?.groups?.['value']
    vue[bound === undefined ? name : `onUpdate:${bound.charAt(0).toLowerCase()}${bound.slice(1)}`] = props[name]
  }
  return vue
}

/** @type {MountReady} */
const mount = (widget, into, props) => {
  const component = COMPONENTS[widget]
  if (component === undefined) {
    throw new TypeError(`no component for ${widget}`)
  }
  const state = shallowRef(props)
  const app = createApp({
    render: () => {
      const { children, item } = state.value
      return h(component, vueProps(state.value), {
        ...(typeof children === 'string' ? { default: () => children } : {}),
        ...(isDrawing(item)
          ? {
              item: (/** @type {Readonly<{ item: unknown, collection: unknown }>} */ scope) =>
                String(item(scope.item, scope.collection)),
            }
          : {}),
      })
    },
  })
  app.mount(into)
  return {
    drawn: into,
    refuses: true,
    slotted: true,
    settled,
    stop: () => {
      app.unmount()
    },
    update: (next) => {
      state.value = next
    },
  }
}

describe('the ready widgets in Vue', () => {
  for (const one of READY_CASES) {
    test(one.name, async () => {
      await runCase(mount, one)
    })
  }
})
