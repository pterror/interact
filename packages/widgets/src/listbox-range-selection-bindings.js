/**
 * Range selection's default bindings, for a listbox it is composed into. Where the APG leaves a choice open, Shift with
 * an arrow, Home or End selects from the anchor (the option last toggled) to the option it moves to, as desktop lists
 * do, rather than toggling the option moved to; Shift with a press selects from the anchor to the option pressed.
 */

import { bind } from './listbox-bindings.js'

/** @import { ListboxBinding } from './listbox-bindings.js' */

/**
 * @type {readonly ListboxBinding<
 *   'extendToActive' | 'extendNext' | 'extendPrevious' | 'extendFirst' | 'extendLast' | 'extendPick'
 * >[]}
 */
const listboxRangeSelectionBindings = [
  bind('extendToActive', ['shift+space'], [], []),
  bind('extendNext', ['shift+arrowdown'], [], []),
  bind('extendPrevious', ['shift+arrowup'], [], []),
  bind('extendFirst', ['$mod+shift+home'], [], []),
  bind('extendLast', ['$mod+shift+end'], [], []),
  bind('extendPick', [], ['shift+Click:up'], []),
]

export { listboxRangeSelectionBindings }
