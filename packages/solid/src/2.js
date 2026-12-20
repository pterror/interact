/**
 * Solid and interact's abstractions, both ways: signals and memos as Values, Observables, RenderedKeys and Sets;
 * Observables and Tests as accessors; a component as what render draws; and interact's ready widgets as Solid
 * components (generic, Solid drawing the view, and headless, for the app's own markup), generated from each ready
 * widget. For Solid 2 (`solid-js` 2 and `@solidjs/web`).
 */

import { fromKeyedWith } from './from-keyed.js'
import { fromObservableWith } from './from-observable.js'
import { fromTestWith } from './from-test.js'
import { adapter } from './solid-2/adapter.js'
import { toObservableWith } from './to-observable.js'
import { toRenderedKeysWith } from './to-rendered-keys.js'

export { componentItems } from './component-items.js'
export { FullListbox, createFullListbox } from './2/full-listbox.js'
export { Listbox, createListbox } from './2/listbox.js'
export { Slider, createSlider } from './2/slider.js'
export { MultiThumbSlider, createMultiThumbSlider } from './2/multi-thumb-slider.js'
export { Button, createButton } from './2/button.js'
export { ToggleButton, createToggleButton } from './2/toggle-button.js'
export { Checkbox, createCheckbox } from './2/checkbox.js'
export { Switch, createSwitch } from './2/switch.js'
export { Disclosure, createDisclosure } from './2/disclosure.js'
export { Select, createSelect } from './2/select.js'
export { Tabs, createTabs } from './2/tabs.js'
export { Toolbar, createToolbar } from './2/toolbar.js'
export { Tree, createTree } from './2/tree.js'
export { Grid, createGrid } from './2/grid.js'
export { Feed, createFeed } from './2/feed.js'
export { Popup, createPopup } from './2/popup.js'
export { MenuButton, createMenuButton } from './2/menu-button.js'
export { Menubar, createMenubar } from './2/menubar.js'
export { Dialog, createDialog } from './2/dialog.js'
export { TextField, createTextField } from './2/text-field.js'
export { RichTextField, createRichTextField } from './2/rich-text-field.js'
export { Spinbutton, createSpinbutton } from './2/spinbutton.js'
export { Combobox, createCombobox } from './2/combobox.js'
export { toSet } from './to-set.js'
export { toValue } from './to-value.js'

const fromKeyed = /* @__PURE__ */ fromKeyedWith(adapter)
const fromObservable = /* @__PURE__ */ fromObservableWith(adapter)
const fromTest = /* @__PURE__ */ fromTestWith(adapter)
const toObservable = /* @__PURE__ */ toObservableWith(adapter)
const toRenderedKeys = /* @__PURE__ */ toRenderedKeysWith(adapter)

export { fromKeyed, fromObservable, fromTest, toObservable, toRenderedKeys }
