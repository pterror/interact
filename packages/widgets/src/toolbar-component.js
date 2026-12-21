/**
 * The toolbar of the WAI-ARIA APG (https://www.w3.org/WAI/ARIA/apg/patterns/toolbar/): a row of the app's buttons,
 * drawn by the host (by default as their labels), one stop in the tab order, the arrows moving among them. `items` is
 * the buttons' identities in order, and `pressed` the toggle buttons pressed; each is the app's when its prop is given,
 * and the component's own otherwise, starting from `defaultItems` or `defaultPressed`. `toggles` are the buttons that
 * are toggle buttons; a press on one flips it, told to the app, which settles it, and a press on any other is the
 * `press` event, its `item` the button. A disabled button (`disabledItems`) stays focusable and does nothing.
 * `vertical` runs the toolbar down the page, and `direction` (`ltr` when not given) is the writing direction. The
 * toolbar never changes the buttons.
 *
 * `disclosures` are disclosure buttons: each shows and hides the app's element whose id `controls` gives by its
 * identity's text, `expanded` (or `defaultExpanded`) those showing theirs, a press flipping one, told as a change the
 * app settles. A button that is a key of `submenus` is a menu button: a press, or Down or Up across the page, opens its
 * menu, the items `submenus` gives it (any of which may open a submenu of its own), with the menu button's
 * `itemKinds`, `itemGroups`, `groupLabels` and `checked` (or `defaultChecked`) as the menus have them (menu-parts.js),
 * an item activated the `action` event. The menus' items have labels and are disabled apart from the buttons
 * (`menuItemLabels`, `disabledMenuItems`): a menu item and a button are told apart whatever their identities. Drawn
 * in a shadow root, a disclosure button reaches an element of the id outside the root by ARIA's element reflection
 * (the DOM platform's).
 */

import { heldMenuItems } from './held-menus.js'
import { indexedToolbarImplementations } from './indexed-toolbar.js'
import { indexedMenus } from './menu-parts.js'
import { indexedOptions, optionLabel, optionsDepend } from './options.js'
import { toolbarMessages } from './toolbar-messages.js'
import { toolbar } from './toolbar.js'

/** @import { SetOp } from '@pterror/interact-behavior/selection' */
/** @import { ItemId } from '@pterror/interact-behavior/view' */
/** @import { IndexedItems } from '@pterror/interact-behavior/indexed-items' */
/** @import { IndexedMenu } from './indexed-menu.js' */
/** @import { MenuItemKind } from './menu.js' */
/** @import { Toolbar, ToolbarImplementations, ToolbarInput, ToolbarParams } from './toolbar.js' */

/** @typedef {number} i53 */

/**
 * The toolbar's props as a component. `items` are the buttons, in order (`defaultItems` where the component keeps them
 * itself), `itemLabels` their labels by their identities' text (what a button is drawn as by default; one without a
 * label is labelled by that text), and `disabledItems` those that don't apply now; `toggles` the toggle buttons, and
 * `pressed` those pressed (`defaultPressed` where the component keeps them); `disclosures` the disclosure buttons,
 * `expanded` those showing what they control (`defaultExpanded` where the component keeps them), and `controls` the id
 * of the element each controls; `submenus` the items of the menu each menu button, or menu item, opens, with
 * `itemKinds`, `itemGroups` and `groupLabels` as the menus have them, `menuItemLabels` and `disabledMenuItems` as
 * the buttons' labels and those disabled are, and `checked` their items checked
 * (`defaultChecked` where the component keeps them); `pause` how long the menus' typeahead keeps typed text (ms);
 * `vertical` whether it runs down the page; `direction` its writing direction; `label` its accessible name, if it has
 * no visible label; `implementations` the implementations to swap for the ready ones (`null` lets a Neighbor question
 * leave the widget, for `hostImplementations` to answer)
 * @typedef {Readonly<{
 *   items?: readonly ItemId[] | undefined,
 *   defaultItems?: readonly ItemId[] | undefined,
 *   itemLabels?: Readonly<{ [item: string]: string }> | undefined,
 *   disabledItems?: readonly ItemId[] | undefined,
 *   toggles?: readonly ItemId[] | undefined,
 *   pressed?: readonly ItemId[] | undefined,
 *   defaultPressed?: readonly ItemId[] | undefined,
 *   disclosures?: readonly ItemId[] | undefined,
 *   expanded?: readonly ItemId[] | undefined,
 *   defaultExpanded?: readonly ItemId[] | undefined,
 *   controls?: Readonly<{ [item: string]: string }> | undefined,
 *   submenus?: Readonly<{ [item: string]: readonly ItemId[] }> | undefined,
 *   itemKinds?: Readonly<{ [item: string]: MenuItemKind }> | undefined,
 *   itemGroups?: Readonly<{ [item: string]: string }> | undefined,
 *   groupLabels?: Readonly<{ [group: string]: string }> | undefined,
 *   menuItemLabels?: Readonly<{ [item: string]: string }> | undefined,
 *   disabledMenuItems?: readonly ItemId[] | undefined,
 *   checked?: readonly ItemId[] | undefined,
 *   defaultChecked?: readonly ItemId[] | undefined,
 *   pause?: number | undefined,
 *   vertical?: boolean | undefined,
 *   direction?: 'ltr' | 'rtl' | undefined,
 *   label?: string | null | undefined,
 *   implementations?: Partial<ToolbarImplementations<IndexedItems, IndexedMenu, IndexedItems>> | undefined,
 * }>} ToolbarProps
 */

/** @typedef {ToolbarImplementations<IndexedItems, IndexedMenu, IndexedItems>} Implementations */
/** @typedef {ToolbarInput<IndexedItems, IndexedMenu>} Input */

/** How long the menus' typeahead keeps typed text (ms), as the menus' components have it */
const PAUSE = 500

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
 * @returns {readonly ItemId[]} The disclosure buttons expanded as the component starts with them
 */
function expandedOf(props) {
  return props.expanded ?? props.defaultExpanded ?? []
}

/**
 * @param {ToolbarProps} props - The props
 * @returns {readonly ItemId[]} The menus' items checked as the component starts with them
 */
function checkedOf(props) {
  return props.checked ?? props.defaultChecked ?? []
}

/**
 * @param {ToolbarProps} props - The props
 * @returns {ToolbarParams<IndexedItems, IndexedMenu>} The toolbar's parameters
 */
function paramsOf(props) {
  const items = itemsOf(props)
  return {
    checked: checkedOf(props),
    collection: indexedOptions(items, props),
    controls: props.controls ?? {},
    count: items.length,
    direction: props.direction ?? 'ltr',
    disclosures: props.disclosures ?? [],
    expanded: expandedOf(props),
    label: props.label ?? null,
    menus: indexedMenus([], {
      disabledItems: props.disabledMenuItems,
      groupLabels: props.groupLabels,
      itemGroups: props.itemGroups,
      itemKinds: props.itemKinds,
      itemLabels: props.menuItemLabels,
      submenus: props.submenus,
    }),
    pause: props.pause ?? PAUSE,
    pressed: pressedOf(props),
    toggles: props.toggles ?? [],
    vertical: props.vertical ?? false,
  }
}

/**
 * @param {ToolbarParams<IndexedItems, IndexedMenu>} params - New parameters
 * @returns {Input} The toolbar told them
 */
function paramsInput(params) {
  return { params, type: 'params' }
}

/**
 * @param {unknown} effect - An effect the toolbar made
 * @param {string} value - The value a change is to
 * @returns {effect is Readonly<{ id: i53, op: SetOp }>} Whether it is a change to that value
 */
function isChangeTo(effect, value) {
  return (
    typeof effect === 'object' &&
    effect !== null &&
    'type' in effect &&
    effect.type === 'change' &&
    'value' in effect &&
    effect.value === value &&
    'id' in effect &&
    typeof effect.id === 'number' &&
    'op' in effect
  )
}

/**
 * @param {unknown} effect - An effect the toolbar made
 * @returns {effect is Readonly<{ id: i53, op: SetOp }>} Whether it is a change to the toggle buttons pressed
 */
function isPressedChange(effect) {
  return isChangeTo(effect, 'selection')
}

/**
 * @param {unknown} effect - An effect the toolbar made
 * @returns {effect is Readonly<{ id: i53, op: SetOp }>} Whether it is a change to the disclosure buttons expanded
 */
function isExpandedChange(effect) {
  return isChangeTo(effect, 'expanded')
}

/**
 * @param {unknown} effect - An effect the toolbar made
 * @returns {effect is Readonly<{ id: i53, op: SetOp }>} Whether it is a change to the menus' items checked
 */
function isCheckedChange(effect) {
  return isChangeTo(effect, 'checked')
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
 * @param {Implementations} implementations - The implementations the toolbar is wired with
 * @param {readonly ItemId[]} value - The menus' items checked
 * @param {SetOp} op - A change to them
 * @returns {readonly ItemId[]} Those checked after it
 */
function applyChecked(implementations, value, op) {
  return implementations.menu.applySelection(value, op)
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
 * @param {readonly ItemId[]} value - The disclosure buttons expanded, as the app has them
 * @returns {Input} The toolbar told them
 */
function expandedInput(value) {
  return { items: value, type: 'expanded' }
}

/**
 * @param {i53} id - A change to the disclosure buttons expanded
 * @param {boolean} confirmed - Whether the app took it
 * @returns {Input} The toolbar told it was confirmed or refused
 */
function expandedSettled(id, confirmed) {
  return { id, type: confirmed ? 'confirmed' : 'rejected', value: 'expanded' }
}

/**
 * @param {readonly ItemId[]} value - The menus' items checked, as the app has them
 * @returns {Input} The toolbar told them
 */
function checkedInput(value) {
  return { items: value, type: 'checked' }
}

/**
 * @param {i53} id - A change to the menus' items checked
 * @param {boolean} confirmed - Whether the app took it
 * @returns {Input} The toolbar told it was confirmed or refused
 */
function checkedSettled(id, confirmed) {
  return { id, type: confirmed ? 'confirmed' : 'rejected', value: 'checked' }
}

/**
 * Never called: the component settles only changes the toolbar tells, and it tells none to the buttons
 * @param {i53} _id - A change to the buttons
 * @param {boolean} _confirmed - Whether the app took it
 * @returns {Input} An input the toolbar takes no notice of
 */
function itemsSettled(_id, _confirmed) {
  return { now: 0, type: 'time' }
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
 * @param {ToolbarProps} props - The props
 * @returns {readonly ItemId[] | undefined} The disclosure buttons expanded as the app gives them, if it does
 */
function expandedRead(props) {
  return props.expanded
}

/**
 * @param {ToolbarProps} props - The props
 * @returns {readonly ItemId[] | undefined} The menus' items checked as the app gives them, if it does
 */
function checkedRead(props) {
  return props.checked
}

/**
 * @param {Implementations} implementations - The implementations
 * @returns {Toolbar<IndexedItems, IndexedMenu, IndexedItems>} The toolbar wired with them
 */
function wired(implementations) {
  return toolbar(implementations)
}

/**
 * @param {ToolbarProps} props - The props
 * @param {ItemId} item - A button, or a menu item
 * @param {string} collection - The collection it is drawn from: the buttons, or the menus' items
 * @returns {string} Its label
 */
function toolLabel(props, item, collection) {
  return collection === heldMenuItems
    ? optionLabel({ itemLabels: props.menuItemLabels }, item)
    : optionLabel(props, item)
}

/** The toolbar as a ready component */
const toolbarComponent = {
  collection: 'items',
  implementations: indexedToolbarImplementations,
  itemLabel: toolLabel,
  messages: toolbarMessages,
  params: paramsOf,
  paramsChanged: paramsInput,
  slots: [],
  values: {
    checked: {
      apply: applyChecked,
      change: 'checked',
      initial: checkedOf,
      input: checkedInput,
      isChange: isCheckedChange,
      read: checkedRead,
      settled: checkedSettled,
    },
    expanded: {
      apply: applyPressed,
      change: 'expanded',
      initial: expandedOf,
      input: expandedInput,
      isChange: isExpandedChange,
      read: expandedRead,
      settled: expandedSettled,
    },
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
