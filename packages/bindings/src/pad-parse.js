/**
 * Gamepad bindings as strings: one button of the "standard" gamepad layout, by its name ("a", "rt", "start") or an
 * alias ("south", "r2", "dpadUp"). Face buttons are named by position: an Xbox pad's A and a PlayStation pad's cross
 * are both "a". Buttons take no modifiers.
 */

import { NO_MODIFIERS } from './modifiers.js'

/** @import { ParsedStep } from './key-parse.js' */

/** The standard layout's buttons, by index */
const PAD_BUTTONS = [
  'a',
  'b',
  'x',
  'y',
  'lb',
  'rb',
  'lt',
  'rt',
  'back',
  'start',
  'ls',
  'rs',
  'up',
  'down',
  'left',
  'right',
  'home',
]

/**
 * Other names for buttons: by direction, PlayStation's, and the controls' own
 * @type {readonly Readonly<{ button: string, name: string }>[]}
 */
const PAD_ALIASES = [
  { button: 'down', name: 'dpaddown' },
  { button: 'left', name: 'dpadleft' },
  { button: 'right', name: 'dpadright' },
  { button: 'up', name: 'dpadup' },
  { button: 'b', name: 'east' },
  { button: 'home', name: 'guide' },
  { button: 'lb', name: 'l1' },
  { button: 'lt', name: 'l2' },
  { button: 'ls', name: 'l3' },
  { button: 'start', name: 'menu' },
  { button: 'y', name: 'north' },
  { button: 'rb', name: 'r1' },
  { button: 'rt', name: 'r2' },
  { button: 'rs', name: 'r3' },
  { button: 'back', name: 'select' },
  { button: 'a', name: 'south' },
  { button: 'back', name: 'view' },
  { button: 'x', name: 'west' },
]

/**
 * The standard name of a button a binding names
 * @param {string} name - The name, trimmed and lowercase
 * @returns {string} Its standard name, or the name if it has no alias
 */
function padButtonOf(name) {
  const alias = PAD_ALIASES.find((each) => each.name === name)
  return alias === undefined ? name : alias.button
}

/**
 * Parses one gamepad step of a binding, without a suffix or other steps
 * @param {string} step - The step: "south"
 * @returns {ParsedStep} Its button's standard name, as its lookup; or why it doesn't parse (no button has that name)
 */
function padParse(step) {
  const name = step.trim().toLowerCase()
  const button = padButtonOf(name)
  if (!PAD_BUTTONS.includes(button)) {
    return {
      bare: '',
      error: `Unknown gamepad button "${name}" in binding "${step}". Valid: ${PAD_BUTTONS.join(', ')}`,
      lookup: '',
      mods: NO_MODIFIERS,
    }
  }
  return { bare: button, error: null, lookup: button, mods: NO_MODIFIERS }
}

/**
 * The name lookups give a standard layout button
 * @param {number} index - Its index in the standard layout
 * @returns {string} Its name; `''` for a button the layout doesn't name
 */
function padButtonName(index) {
  return index < 0 ? '' : (PAD_BUTTONS.at(index) ?? '')
}

export { padButtonName, padButtonOf, padParse }
