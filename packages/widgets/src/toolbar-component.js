/**
 * The toolbar of the WAI-ARIA APG (https://www.w3.org/WAI/ARIA/apg/patterns/toolbar/): a row of the app's buttons,
 * drawn by the host (by default as their labels), one stop in the tab order, the arrows moving among them. `items` is
 * the buttons' identities in order, and `pressed` the toggle buttons pressed; each is the app's when its prop is given,
 * and the component's own otherwise, starting from `defaultItems` or `defaultPressed`. `toggles` are the buttons that
 * are toggle buttons; a press on one flips it, told to the app, which settles it, and a press on any other is the
 * `press` event, its `item` the button. A disabled button (`disabledItems`) stays focusable and does nothing.
 * `vertical` runs the toolbar down the page, and `direction` (`ltr` when not given) is the writing direction. The
 * toolbar never changes the buttons.
 */

import { indexedToolbarImplementations } from './indexed-toolbar.js'
import { indexedOptions, optionLabel, optionsDepend } from './options.js'
import { toolbarMessages } from './toolbar-messages.js'
import { toolbar } from './toolbar.js'

/** @import { SetOp } from '@pterror/interact-behavior/selection' */
/** @import { ItemId } from '@pterror/interact-behavior/view' */
/** @import { IndexedItems } from '@pterror/interact-behavior/indexed-items' */
/** @import { ListboxImplementations } from './listbox.js' */
/** @import { Toolbar, ToolbarInput, ToolbarParams } from './toolbar.js' */

/** @typedef {number} i53 */

/**
 * The toolbar's props as a component. `items` are the buttons, in order (`defaultItems` where the component keeps them
 * itself), `itemLabels` their labels by their identities' text (what a button is drawn as by default; one without a
 * label is labelled by that text), and `disabledItems` those that don't apply now; `toggles` the toggle buttons, and
 * `pressed` those pressed (`defaultPressed` where the component keeps them); `vertical` whether it runs down the page;
 * `direction` its writing direction; `label` its accessible name, if it has no visible label; `implementations` the
 * implementations to swap for the ready ones (`null` lets a Neighbor question leave the widget, for
 * `hostImplementations` to answer)
 * @typedef {Readonly<{
 *   items?: readonly ItemId[] | undefined,
 *   defaultItems?: readonly ItemId[] | undefined,
 *   itemLabels?: Readonly<{ [item: string]: string }> | undefined,
 *   disabledItems?: readonly ItemId[] | undefined,
 *   toggles?: readonly ItemId[] | undefined,
 *   pressed?: readonly ItemId[] | undefined,
 *   defaultPressed?: readonly ItemId[] | undefined,
 *   vertical?: boolean | undefined,
 *   direction?: 'ltr' | 'rtl' | undefined,
 *   label?: string | null | undefined,
 *   implementations?: Partial<ListboxImplementations<IndexedItems>> | undefined,
 * }>} ToolbarProps
 */

/** @typedef {ListboxImplementations<IndexedItems>} Implementations */
/** @typedef {ToolbarInput<IndexedItems>} Input */

/**
 * @param {ToolbarProps} props - The props
 * @returns {readonly ItemId[]} The buttons as the app gives them, or as the component starts with them
 */
function itemsOf(props) {
  return props.items ?? props.defaultItems ?? []
}

/**
 * @param {ToolbarProps} props - The props
 * @returns {readonly ItemId[]} The toggle buttons pressed as the component starts with them
 */
function pressedOf(props) {
  return props.pressed ?? props.defaultPressed ?? []
}

/**
 * @param {ToolbarProps} props - The props
 * @returns {ToolbarParams<IndexedItems>} The toolbar's parameters
 */
function paramsOf(props) {
  const items = itemsOf(props)
  return {
    collection: indexedOptions(items, props),
    count: items.length,
    direction: props.direction ?? 'ltr',
    label: props.label ?? null,
    pressed: pressedOf(props),
    toggles: props.toggles ?? [],
    vertical: props.vertical ?? false,
  }
}

/**
 * @param {ToolbarParams<IndexedItems>} params - New parameters
 * @returns {Input} The toolbar told them
 */
function paramsInput(params) {
  return { params, type: 'params' }
}

/**
 * @param {unknown} effect - An effect the toolbar made
 * @returns {effect is Readonly<{ id: i53, op: SetOp }>} Whether it is a change to the toggle buttons pressed
 */
function isPressedChange(effect) {
  return (
    typeof effect === 'object' &&
    effect !== null &&
    'type' in effect &&
    effect.type === 'change' &&
    'value' in effect &&
    effect.value === 'selection' &&
    'id' in effect &&
    typeof effect.id === 'number' &&
    'op' in effect
  )
}

/**
 * @param {unknown} _effect - An effect the toolbar made
 * @returns {_effect is Readonly<{ id: i53, op: never }>} Whether it is a change to the buttons: the toolbar makes none
 */
function isItemsChange(_effect) {
  return false
}

/**
 * @param {Implementations} _implementations - The implementations the toolbar is wired with
 * @param {readonly ItemId[]} value - The buttons, in order
 * @returns {readonly ItemId[]} The same buttons: the toolbar makes no change to them
 */
function applyItems(_implementations, value) {
  return value
}

/**
 * @param {Implementations} implementations - The implementations the toolbar is wired with
 * @param {readonly ItemId[]} value - The toggle buttons pressed
 * @param {SetOp} op - A change to them
 * @returns {readonly ItemId[]} Those pressed after it
 */
function applyPressed(implementations, value, op) {
  return implementations.applySelection(value, op)
}

/**
 * @param {readonly ItemId[]} value - The buttons, in order, as the app has them
 * @param {ToolbarProps} props - The props: the buttons' labels, and those disabled
 * @returns {Input} The toolbar told them
 */
function itemsInput(value, props) {
  return { collection: indexedOptions(value, props), count: value.length, type: 'collection' }
}

/**
 * @param {readonly ItemId[]} value - The toggle buttons pressed, as the app has them
 * @returns {Input} The toolbar told them
 */
function pressedInput(value) {
  return { items: value, type: 'selected' }
}

/**
 * @param {i53} id - A change to the toggle buttons pressed
 * @param {boolean} confirmed - Whether the app took it
 * @returns {Input} The toolbar told it was confirmed or refused
 */
function pressedSettled(id, confirmed) {
  return { id, type: confirmed ? 'confirmed' : 'rejected', value: 'selection' }
}

/**
 * Never called: the component settles only changes the toolbar tells, and it tells none to the buttons
 * @param {i53} _id - A change to the buttons
 * @param {boolean} _confirmed - Whether the app took it
 * @returns {Input} An input the toolbar takes no notice of
 */
function itemsSettled(_id, _confirmed) {
  return { type: 'time' }
}

/**
 * @param {ToolbarProps} props - The props
 * @returns {readonly ItemId[] | undefined} The buttons as the app gives them, if it does
 */
function itemsRead(props) {
  return props.items
}

/**
 * @param {ToolbarProps} props - The props
 * @returns {readonly ItemId[] | undefined} The toggle buttons pressed as the app gives them, if it does
 */
function pressedRead(props) {
  return props.pressed
}

/**
 * @param {Implementations} implementations - The implementations
 * @returns {Toolbar<IndexedItems>} The toolbar wired with them
 */
function wired(implementations) {
  return toolbar(implementations)
}

/** The toolbar as a ready component */
const toolbarComponent = {
  collection: 'items',
  implementations: indexedToolbarImplementations,
  itemLabel: optionLabel,
  messages: toolbarMessages,
  params: paramsOf,
  paramsChanged: paramsInput,
  slots: [],
  values: {
    items: {
      apply: applyItems,
      change: 'items',
      initial: itemsOf,
      depends: optionsDepend,
      input: itemsInput,
      isChange: isItemsChange,
      read: itemsRead,
      settled: itemsSettled,
    },
    pressed: {
      apply: applyPressed,
      change: 'selection',
      initial: pressedOf,
      input: pressedInput,
      isChange: isPressedChange,
      read: pressedRead,
      settled: pressedSettled,
    },
  },
  widget: wired,
}

export { toolbarComponent }
