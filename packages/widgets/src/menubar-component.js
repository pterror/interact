/**
 * The menubar of the WAI-ARIA APG (https://www.w3.org/WAI/ARIA/apg/patterns/menubar/): a row of the app's items
 * always shown, one stop in the tab order, each opening a submenu or acting itself, drawn by the host (by default as
 * their labels), with submenus, checkbox and radio items, separators and groups (menu-parts.js has the props). The
 * arrows move along it and open, move in and close its submenus; an item activated tells its action (the `action`
 * event, its `item` the item) or toggles it, told to the app, which settles it, and the submenus close, focus back on
 * the menubar; Escape closes a submenu, and focus leaving or a press outside closes them all. The menus never change
 * the items.
 */

import { menuMessages } from './menu-messages.js'
import { MENU_VALUES, READY_MENU_IMPLEMENTATIONS, menuParams, paramsInput, wired } from './menu-parts.js'
import { optionLabel } from './options.js'

/** @import { IndexedMenu } from './indexed-menu.js' */
/** @import { MenuParams } from './menu.js' */
/** @import { MenuProps } from './menu-parts.js' */

/**
 * @param {MenuProps} props - The props
 * @returns {MenuParams<IndexedMenu>} The menubar's parameters
 */
function paramsOf(props) {
  return menuParams(props, true)
}

/** The menubar as a ready component */
const menubarComponent = {
  collection: 'items',
  implementations: READY_MENU_IMPLEMENTATIONS,
  itemLabel: optionLabel,
  messages: menuMessages,
  params: paramsOf,
  paramsChanged: paramsInput,
  slots: [],
  values: { checked: MENU_VALUES.checked, items: MENU_VALUES.items },
  widget: wired,
}

export { menubarComponent }
