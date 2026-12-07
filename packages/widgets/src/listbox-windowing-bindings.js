/**
 * Windowing's default bindings, for a listbox it is composed into: Page Up and Page Down move the active option by the
 * options in view (the APG makes them optional, and the options in view are windowing's to know).
 */

import { bind } from './listbox-bindings.js'

/** @import { ListboxBinding } from './listbox-bindings.js' */

/** @type {readonly ListboxBinding<'pageNext' | 'pagePrevious'>[]} */
const listboxWindowingBindings = [bind('pageNext', ['pagedown'], [], []), bind('pagePrevious', ['pageup'], [], [])]

export { listboxWindowingBindings }
