/**
 * interact's bindings: normalized key, pointer and gamepad input matched to commands as data (`bindings`), control
 * schemes resolved by what the person means (`schemeTable`, `schemes`), people's rebindings (`rebinding`), the binding
 * syntax, and bindings formatted for people. Pure and platform-free: the input sources that make normalized input, and
 * the renderers that say where it happened, are other packages'.
 */

export { bindingLookup, parseBinding } from './binding-parse.js'
export { bindings, defaultTiming } from './bindings.js'
export { bindingParts, englishStrings, formatKey, formatMouse, formatPad, formatSteps } from './format.js'
export { keyParse, keyQuery } from './key-parse.js'
export { byPlatform } from './modifiers.js'
export { mouseParse } from './mouse-parse.js'
export { padParse } from './pad-parse.js'
export { rebinding } from './rebinding.js'
export { defaultSchemeTuning, schemeTable, schemes } from './schemes.js'
export { flipRelease, splitBinding } from './split-binding.js'
