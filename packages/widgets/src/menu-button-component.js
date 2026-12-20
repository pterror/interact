/**
 * The menu button of the WAI-ARIA APG (https://www.w3.org/WAI/ARIA/apg/patterns/menu-button/): a button holding the
 * app's content that opens a menu of the app's items against it, drawn by the host (by default as their labels), with
 * submenus, checkbox and radio items, separators and groups (menu-parts.js has the props). Opening it gives the menu's
 * first item focus (its last, by Up); an item activated tells its action (the `action` event, its `item` the item) or
 * toggles it, told to the app, which settles it, and the menu closes, focus back on the button; Escape closes a menu,
 * and focus leaving or a press outside closes them all. The menus never change the items.
 */

import { menuMessages } from './menu-messages.js'
import { MENU_VALUES, READY_MENU_IMPLEMENTATIONS, menuParams, paramsInput, wired } from './menu-parts.js'
import { optionLabel } from './options.js'

/** @import { IndexedMenu } from './indexed-menu.js' */
/** @import { MenuParams } from './menu.js' */
/** @import { MenuProps } from './menu-parts.js' */

/**
 * @param {MenuProps} props - The props
 * @returns {MenuParams<IndexedMenu>} The menu button's parameters
 */
function paramsOf(props) {
  return menuParams(props, false)
}

/** The menu button as a ready component */
const menuButtonComponent = {
  collection: 'items',
  implementations: READY_MENU_IMPLEMENTATIONS,
  itemLabel: optionLabel,
  messages: menuMessages,
  params: paramsOf,
  paramsChanged: paramsInput,
  slots: ['default'],
  values: { checked: MENU_VALUES.checked, items: MENU_VALUES.items },
  widget: wired,
}

export { menuButtonComponent }
