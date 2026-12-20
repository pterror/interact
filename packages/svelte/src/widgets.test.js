/**
 * The ready widgets beside the listbox, as Svelte's generic components: the shared cases of
 * `@pterror/interact-widgets/test/test-ready`, at every Svelte version the fixtures hold (runes for Svelte 5, the
 * legacy syntax for Svelte 4). A bound value's change and the widget's events are callback props, as in React.
 */

import { afterEach, describe, test } from 'bun:test'

import { READY_CASES, runCase } from '@pterror/interact-widgets/test/test-ready'

import { MAJOR, compiled, load } from './test-ready.js'

/** @import { MountReady, ReadyProps } from '@pterror/interact-widgets/test/test-ready' */

const svelte = await import('svelte')
const out = await compiled('client')
const under = MAJOR >= 5 ? '' : 'legacy/'
const { reactive } = MAJOR >= 5 ? await load(`${out}/test-props.svelte.js`) : {}

const { default: Button } = await load(`${out}/${under}button.svelte.js`)
const { default: Checkbox } = await load(`${out}/${under}checkbox.svelte.js`)
const { default: Disclosure } = await load(`${out}/${under}disclosure.svelte.js`)
const { default: Select } = await load(`${out}/${under}select.svelte.js`)
const { default: Dialog } = await load(`${out}/${under}dialog.svelte.js`)
const { default: Combobox } = await load(`${out}/${under}combobox.svelte.js`)
const { default: Spinbutton } = await load(`${out}/${under}spinbutton.svelte.js`)
const { default: TextField } = await load(`${out}/${under}text-field.svelte.js`)
const { default: RichTextField } = await load(`${out}/${under}rich-text-field.svelte.js`)
const { default: Tabs } = await load(`${out}/${under}tabs.svelte.js`)
const { default: Toolbar } = await load(`${out}/${under}toolbar.svelte.js`)
const { default: Tree } = await load(`${out}/${under}tree.svelte.js`)
const { default: Grid } = await load(`${out}/${under}grid.svelte.js`)
const { default: Feed } = await load(`${out}/${under}feed.svelte.js`)
const { default: Popup } = await load(`${out}/${under}popup.svelte.js`)
const { default: MenuButton } = await load(`${out}/${under}menu-button.svelte.js`)
const { default: Menubar } = await load(`${out}/${under}menubar.svelte.js`)
const { default: MultiThumbSlider } = await load(`${out}/${under}multi-thumb-slider.svelte.js`)
const { default: Slider } = await load(`${out}/${under}slider.svelte.js`)
const { default: Switch } = await load(`${out}/${under}switch.svelte.js`)
const { default: ToggleButton } = await load(`${out}/${under}toggle-button.svelte.js`)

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

/**
 * The app's text as a Svelte 5 snippet, the way an app's markup fills a default slot
 * @param {unknown} text - The text
 * @returns {unknown} The snippet
 */
function snippetOf(text) {
  return 'createRawSnippet' in svelte && typeof svelte.createRawSnippet === 'function'
    ? svelte.createRawSnippet(() => ({ render: () => `<span>${String(text)}</span>` }))
    : undefined
}

/**
 * @param {unknown} value - A prop
 * @returns {value is (item: unknown, collection: unknown) => unknown} Whether it is a drawing of items
 */
function isDrawing(value) {
  return typeof value === 'function'
}

/**
 * The app's drawing of items as a Svelte 5 snippet given the item and its collection
 * @param {unknown} draw - The drawing: an item and its collection to text
 * @returns {unknown} The snippet
 */
function itemSnippetOf(draw) {
  return isDrawing(draw) && 'createRawSnippet' in svelte && typeof svelte.createRawSnippet === 'function'
    ? svelte.createRawSnippet((/** @type {() => unknown} */ item, /** @type {() => unknown} */ collection) => ({
        render: () => `<span>${String(draw(item(), collection()))}</span>`,
      }))
    : undefined
}

afterEach(() => {
  document.body.replaceChildren()
})

/**
 * Lets Svelte update and run its effects
 * @returns {Promise<void>} When it has
 */
async function settled() {
  await svelte.tick()
  await Bun.sleep(0)
  await svelte.tick()
  await Bun.sleep(0)
}

/**
 * @param {unknown} made - What the state module made
 * @returns {made is Readonly<{ props: ReadyProps, set: (next: ReadyProps) => void }>} Whether it is the props' state
 */
function isBox(made) {
  return typeof made === 'object' && made !== null && 'props' in made && 'set' in made
}

/**
 * @param {unknown} value - The state module's export
 * @returns {value is (initial: ReadyProps) => unknown} Whether it is the function that makes props state
 */
function isState(value) {
  return typeof value === 'function'
}

/**
 * @param {unknown} value - A compiled module's export
 * @returns {value is import('svelte').Component<Record<string, unknown>>} Whether it is a Svelte 5 component
 */
function isComponent(value) {
  return typeof value === 'function'
}

/**
 * @param {unknown} value - A compiled module's export
 * @returns {value is new (options: Readonly<Record<string, unknown>>) => Readonly<{ $set: (props: ReadyProps) => void, $destroy: () => void }>}
 *   Whether it is a Svelte 4 component
 */
function isLegacy(value) {
  return typeof value === 'function'
}

/** @type {MountReady} */
const mount = (widget, into, props) => {
  const Component = COMPONENTS[widget]
  if (MAJOR >= 5) {
    if (!isComponent(Component)) {
      throw new TypeError(`no component for ${widget}`)
    }
    /** @type {unknown} */
    const box = isState(reactive) ? reactive(props) : null
    if (!isBox(box)) {
      throw new TypeError('no state')
    }
    /** @type {Record<string, unknown>} */
    const read = {}
    for (const name of Object.keys(props)) {
      Object.defineProperty(read, name, {
        enumerable: true,
        get: () => {
          const value = Reflect.get(box.props, name)
          return name === 'children' ? snippetOf(value) : name === 'item' ? itemSnippetOf(value) : value
        },
      })
    }
    // oxlint-disable-next-line typescript/no-unsafe-assignment -- Svelte types a mounted component's exports as any
    const mounted = svelte.mount(Component, { props: read, target: into })
    return {
      drawn: into,
      refuses: false,
      slotted: true,
      settled,
      stop: () => {
        // oxlint-disable-next-line typescript/no-unsafe-argument -- Svelte types a mounted component's exports as any
        void svelte.unmount(mounted)
      },
      update: (next) => {
        box.set(next)
      },
    }
  }
  if (!isLegacy(Component)) {
    throw new TypeError(`no component for ${widget}`)
  }
  const { children: _children, item: _item, ...legacyProps } = props
  const legacy = new Component({ props: legacyProps, target: into })
  return {
    drawn: into,
    refuses: false,
    slotted: false,
    settled,
    stop: () => {
      legacy.$destroy()
    },
    update: (next) => {
      const { children: _left, item: _drawn, ...set } = next
      legacy.$set(set)
    },
  }
}

describe(`the ready widgets in Svelte ${String(MAJOR)}`, () => {
  for (const one of READY_CASES) {
    test(one.name, async () => {
      await runCase(mount, one)
    })
  }
})
