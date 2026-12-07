/**
 * Reordering's default bindings, for a listbox it is composed into: the APG names no keys for reordering, so Alt with
 * an arrow moves the active option one place, and Alt with Home or End to an edge.
 */

import { bind } from './listbox-bindings.js'

/** @import { ListboxBinding } from './listbox-bindings.js' */

/** @type {readonly ListboxBinding<'moveNext' | 'movePrevious' | 'moveFirst' | 'moveLast'>[]} */
const listboxReorderBindings = [
  bind('moveNext', ['alt+arrowdown'], [], []),
  bind('movePrevious', ['alt+arrowup'], [], []),
  bind('moveFirst', ['alt+home'], [], []),
  bind('moveLast', ['alt+end'], [], []),
]

export { listboxReorderBindings }
