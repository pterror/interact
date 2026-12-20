/**
 * The ready widgets beside the listbox, as React's generic components: the shared cases of
 * `@pterror/interact-widgets/test/test-ready`, at every React version the fixtures hold.
 */

import { afterEach, describe, test } from 'bun:test'

import { READY_CASES, runCase } from '@pterror/interact-widgets/test/test-ready'
import { createElement } from 'react'
import { createRoot } from 'react-dom/client'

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

/** @import { MountReady } from '@pterror/interact-widgets/test/test-ready' */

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
 * Lets React render, commit and run its effects
 * @returns {Promise<void>} When it has
 */
async function settled() {
  await Bun.sleep(0)
  await Bun.sleep(0)
  await Bun.sleep(0)
}

/**
 * @param {unknown} value - A component
 * @returns {value is import('react').FunctionComponent<Readonly<Record<string, unknown>>>} Whether it is one that
 *   takes its case's props, as each ready component does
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
  const root = createRoot(into)
  const draw = (/** @type {Readonly<Record<string, unknown>>} */ next) => {
    root.render(createElement(component, next))
  }
  draw(props)
  return {
    drawn: into,
    refuses: true,
    slotted: true,
    settled,
    stop: () => {
      root.unmount()
    },
    update: draw,
  }
}

describe('the ready widgets in React', () => {
  for (const one of READY_CASES) {
    test(one.name, async () => {
      await runCase(mount, one)
    })
  }
})
