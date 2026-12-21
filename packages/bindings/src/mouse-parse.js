/**
 * Mouse bindings as strings: modifiers and one button or scroll direction ("$mod+Click", "MiddleClick", "ScrollUp").
 * Each button has several names; a lookup uses one ("click", "middle", "back", "scrollup"), and so does a pointer or
 * wheel input. "Touch" is the main button of a touch pointer alone ("Touch:hold", a long press), which a touch also
 * presses as "Click".
 */

import { NO_MODIFIERS, modifierPrefix, parseModifiers } from './modifiers.js'

/** @import { ParsedStep } from './key-parse.js' */

/**
 * Every name a binding can give a button, with the name lookups use
 * @type {readonly Readonly<{ button: string, name: string }>[]}
 */
const MOUSE_NAMES = [
  { button: 'back', name: 'back' },
  { button: 'back', name: 'backclick' },
  { button: 'click', name: 'click' },
  { button: 'forward', name: 'forward' },
  { button: 'forward', name: 'forwardclick' },
  { button: 'click', name: 'left' },
  { button: 'click', name: 'leftclick' },
  { button: 'middle', name: 'middle' },
  { button: 'middle', name: 'middleclick' },
  { button: 'right', name: 'right' },
  { button: 'right', name: 'rightclick' },
  { button: 'scrolldown', name: 'scrolldown' },
  { button: 'scrollleft', name: 'scrollleft' },
  { button: 'scrollright', name: 'scrollright' },
  { button: 'scrollup', name: 'scrollup' },
  { button: 'touch', name: 'touch' },
]

/** Buttons by UI Events' `button` number */
const BY_BUTTON = ['click', 'middle', 'right', 'back', 'forward']

const VALID =
  'Click, RightClick, MiddleClick, BackClick, ForwardClick, Touch, ScrollUp, ScrollDown, ScrollLeft, ScrollRight'

/**
 * @param {string} error - Why a step doesn't parse
 * @returns {ParsedStep} The failure
 */
function failed(error) {
  return { bare: '', error, lookup: '', mods: NO_MODIFIERS }
}

/**
 * The name lookups use for a button a binding names
 * @param {string} name - The name, lowercase
 * @returns {string} The lookup's name, or `''` for no button
 */
function mouseButtonOf(name) {
  const known = MOUSE_NAMES.find((each) => each.name === name)
  return known === undefined ? '' : known.button
}

/**
 * Parses one mouse step of a binding, without other steps
 * @param {string} step - The step: "$mod+Click"
 * @param {string} suffix - The binding's suffix (":up", ":hold"), or `''`; scrolling takes none
 * @param {boolean} mac - Whether `$mod` is Meta
 * @returns {ParsedStep} It normalized, or why it doesn't parse: no button, several, an unknown one, or a scroll with
 *   a suffix
 */
function mouseParse(step, suffix, mac) {
  const parts = step
    .toLowerCase()
    .split('+')
    .map((part) => part.trim())
    .filter((part) => part !== '')
  const { mods, rest } = parseModifiers(parts, mac)
  const raw = rest.at(0)
  if (raw === undefined) {
    return failed(`Mouse binding has no button (only modifiers): "${step}"`)
  }
  if (rest.length > 1) {
    return failed(`Mouse binding has multiple buttons: "${step}"`)
  }
  const button = mouseButtonOf(raw)
  if (button === '') {
    return failed(`Unknown mouse button "${raw}" in binding "${step}". Valid: ${VALID}`)
  }
  if (suffix !== '' && button.startsWith('scroll')) {
    return failed(`Scroll has no "${suffix}": "${step}${suffix}"`)
  }
  return { bare: button, error: null, lookup: `${modifierPrefix(mods)}${button}`, mods }
}

/**
 * The name lookups give a pointer's button
 * @param {number} button - UI Events' `button`: 0 the main button, 1 the middle, 2 the secondary, 3 back, 4 forward
 * @returns {string} "click", ...; `''` for a button no binding names
 */
function mouseButtonName(button) {
  return button < 0 ? '' : (BY_BUTTON.at(button) ?? '')
}

/**
 * The names lookups give a pointer's button, the first before the rest: a touch's main button is "touch", then
 * "click"
 * @param {number} button - UI Events' `button`
 * @param {string} kind - The pointer's type, as Pointer Events' `pointerType` names it
 * @returns {readonly string[]} The names; none for a button no binding names
 */
function pointerButtonNames(button, kind) {
  const name = mouseButtonName(button)
  if (name === '') {
    return []
  }
  return kind === 'touch' && name === 'click' ? ['touch', name] : [name]
}

/**
 * The name lookups give a wheel step's direction: vertical if it scrolls so, otherwise horizontal
 * @param {number} dx - How far it scrolls right
 * @param {number} dy - How far it scrolls down
 * @returns {string} "scrollup", ...; `''` if it doesn't scroll
 */
function wheelDirection(dx, dy) {
  if (dy !== 0) {
    return dy < 0 ? 'scrollup' : 'scrolldown'
  }
  if (dx !== 0) {
    return dx < 0 ? 'scrollleft' : 'scrollright'
  }
  return ''
}

export { mouseButtonName, mouseButtonOf, mouseParse, pointerButtonNames, wheelDirection }
