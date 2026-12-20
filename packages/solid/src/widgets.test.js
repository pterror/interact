/**
 * The ready widgets beside the listbox, as Solid's generic components: the shared cases of
 * `@pterror/interact-widgets/test/test-ready`, at every Solid version the fixtures hold.
 */

import { afterEach, describe, test } from 'bun:test'

import { READY_CASES, runCase } from '@pterror/interact-widgets/test/test-ready'
import { createComponent, createRoot } from 'solid-js'

import {
  Button,
  Checkbox,
  Disclosure,
  MultiThumbSlider,
  Select,
  Dialog,
  Combobox,
  Spinbutton,
  RichTextField,
  TextField,
  Tabs,
  Toolbar,
  Tree,
  Feed,
  Grid,
  Popup,
  MenuButton,
  Menubar,
  Slider,
  Switch,
  ToggleButton,
  adapter,
  flush,
  insert,
} from '#test-solid'

/** @import { MountReady, ReadyProps } from '@pterror/interact-widgets/test/test-ready' */

/** @type {Readonly<Record<string, unknown>>} */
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
 * Lets Solid apply what was written and run its effects
 * @returns {Promise<void>} When it has
 */
async function settled() {
  flush()
  await Bun.sleep(0)
  flush()
  await Bun.sleep(0)
  await Bun.sleep(0)
}

/**
 * Props that follow the app's: each read from its props now
 * @param {() => ReadyProps} current - The props now
 * @param {readonly string[]} names - Every prop the app gives
 * @returns {ReadyProps} The props
 */
function following(current, names) {
  /** @type {Record<string, unknown>} */
  const props = {}
  for (const name of names) {
    Object.defineProperty(props, name, { enumerable: true, get: () => current()[name] })
  }
  return props
}

/**
 * @param {unknown} value - A component
 * @returns {value is import('solid-js').Component<ReadyProps>} Whether it is one that takes its case's props, as each
 *   ready component does
 */
function isComponent(value) {
  return typeof value === 'function'
}

/** @type {MountReady} */
const mount = (widget, into, props) => {
  const component = COMPONENTS[widget]
  if (!isComponent(component)) {
    throw new TypeError(`no component for ${widget}`)
  }
  const [current, setCurrent] = adapter.signal(props)
  const names = Object.keys(props)
  const stop = createRoot((dispose) => {
    insert(into, createComponent(component, following(current, names)))
    return dispose
  })
  return {
    drawn: into,
    refuses: true,
    slotted: true,
    settled,
    stop,
    update: (next) => {
      setCurrent(next)
    },
  }
}

describe('the ready widgets in Solid', () => {
  for (const one of READY_CASES) {
    test(one.name, async () => {
      await runCase(mount, one)
    })
  }
})
