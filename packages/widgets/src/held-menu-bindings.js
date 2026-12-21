/**
 * The bindings of the menus a widget holds (held-menus.js): the menu's own table (menu-bindings.js), its commands
 * renamed the widget's (`menuNext` for `next`, and so on), in the menu's scope.
 */

import { menuBindings } from './menu-bindings.js'

/** @import { HeldMenuCommand } from './held-menus.js' */
/** @import { ListboxBinding } from './listbox-bindings.js' */
/** @import { MenuShownCommand } from './menu.js' */

/**
 * The widget's command each of the menu's names
 * @type {Readonly<Record<MenuShownCommand, HeldMenuCommand>>}
 */
const MENU_COMMANDS = {
  activate: 'menuActivate',
  close: 'menuClose',
  first: 'menuFirst',
  into: 'menuInto',
  last: 'menuLast',
  next: 'menuNext',
  out: 'menuOut',
  pick: 'menuPick',
  previous: 'menuPrevious',
  toggle: 'menuToggle',
  type: 'menuType',
}

/**
 * The menu's bindings, in the menu's scope, their commands the widget's
 * @type {Readonly<{ bindings: readonly ListboxBinding<HeldMenuCommand>[], scope: string }>}
 */
const heldMenuBindings = {
  bindings: menuBindings.bindings.map((binding) => ({ ...binding, command: MENU_COMMANDS[binding.command] })),
  scope: menuBindings.scope,
}

export { heldMenuBindings }
