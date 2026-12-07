/**
 * Typeahead's default bindings, for a listbox it is composed into: every key typing a character types it
 * (`printable`, which the bindings look up after every other key, so a key bound to anything else keeps its binding),
 * and while text is being typed (the listbox's `typing` state) Space and Shift+Space type a space, so these come
 * before any other binding of Space in a table.
 */

import { bind } from './listbox-bindings.js'

/** @import { ListboxBinding } from './listbox-bindings.js' */

/** @type {readonly ListboxBinding<'type'>[]} */
const listboxTypeaheadBindings = [
  { ...bind('type', ['space', 'shift+space'], [], ['typing']), id: 'typeSpace' },
  bind('type', ['printable'], [], []),
]

export { listboxTypeaheadBindings }
