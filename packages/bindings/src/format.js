/**
 * Bindings as people see them, as display parts: "$mod+k" is ["⌘", "K"] on a Mac and ["Ctrl", "K"] elsewhere, "g i"
 * is ["G", "then", "I"], "k:up" is ["K", "Release"]. A physical key named in a binding ("slash", "digit1") shows as
 * the character it types on the person's layout, given the layout, or on a US layout without one. Every word is the
 * app's to replace (`englishStrings` are the defaults).
 */

import { isDigit, typedOnUs } from './key-parse.js'
import { mouseButtonOf } from './mouse-parse.js'
import { padButtonOf } from './pad-parse.js'
import { splitBinding } from './split-binding.js'

/** @import { Field } from './binding-parse.js' */
/** @import { Binding } from './bindings.js' */

/**
 * Every word the formats show
 * @typedef {Readonly<{
 *   alt: string,
 *   andThen: string,
 *   back: string,
 *   click: string,
 *   ctrl: string,
 *   dpadDown: string,
 *   dpadLeft: string,
 *   dpadRight: string,
 *   dpadUp: string,
 *   escape: string,
 *   forward: string,
 *   hold: string,
 *   home: string,
 *   middle: string,
 *   release: string,
 *   right: string,
 *   scrollDown: string,
 *   scrollLeft: string,
 *   scrollRight: string,
 *   scrollUp: string,
 *   shift: string,
 *   space: string,
 *   start: string,
 *   tab: string,
 *   tap: string,
 *   touch: string,
 * }>} Strings
 */

/**
 * What a physical key types on the person's layout: its UI Events `code`, and the character
 * @typedef {Readonly<{ code: string, typed: string }>} Glyph
 */

/**
 * Whether modifiers show as a Mac's symbols, the person's layout (empty: a US layout), and the words
 * @typedef {Readonly<{ mac: boolean, layout: readonly Glyph[], strings: Strings }>} FormatOptions
 */

/** @type {Strings} */
const englishStrings = {
  alt: 'Alt',
  andThen: 'then',
  back: 'Back',
  click: 'Click',
  ctrl: 'Ctrl',
  dpadDown: 'D-pad ↓',
  dpadLeft: 'D-pad ←',
  dpadRight: 'D-pad →',
  dpadUp: 'D-pad ↑',
  escape: 'Esc',
  forward: 'Forward',
  hold: 'Hold',
  home: 'Home',
  middle: 'Middle',
  release: 'Release',
  right: 'Right',
  scrollDown: 'Scroll ↓',
  scrollLeft: 'Scroll ←',
  scrollRight: 'Scroll →',
  scrollUp: 'Scroll ↑',
  shift: 'Shift',
  space: 'Space',
  start: 'Start',
  tab: 'Tab',
  tap: 'Tap',
  touch: 'Touch',
}

/**
 * How a modifier in a binding shows: a symbol on a Mac, a name elsewhere
 * @param {string} name - One part of a binding, lowercase
 * @param {FormatOptions} options - The platform and words
 * @returns {string} Its symbol or name, or `''` if it isn't a modifier
 */
function modifierShown(name, options) {
  const { mac, strings } = options
  switch (name) {
    case '$mod': {
      return mac ? '⌘' : strings.ctrl
    }
    case 'alt':
    case 'option': {
      return mac ? '⌥' : strings.alt
    }
    case 'cmd':
    case 'command':
    case 'meta': {
      return '⌘'
    }
    case 'control':
    case 'ctrl': {
      return mac ? '⌃' : strings.ctrl
    }
    case 'shift': {
      return mac ? '⇧' : strings.shift
    }
    default: {
      return ''
    }
  }
}

/**
 * How a key with a symbol or a name of its own shows
 * @param {string} name - The key as a binding writes it, lowercase
 * @param {Strings} strings - The words
 * @returns {string} Its symbol or name, or `''` if it has none
 */
function namedShown(name, strings) {
  switch (name) {
    case 'arrowdown':
    case 'down': {
      return '↓'
    }
    case 'arrowleft':
    case 'left': {
      return '←'
    }
    case 'arrowright':
    case 'right': {
      return '→'
    }
    case 'arrowup':
    case 'up': {
      return '↑'
    }
    case 'backspace': {
      return '⌫'
    }
    case 'delete': {
      return '⌦'
    }
    case 'enter': {
      return '↵'
    }
    case 'esc':
    case 'escape': {
      return strings.escape
    }
    case 'plus': {
      return '+'
    }
    case 'space': {
      return strings.space
    }
    case 'tab': {
      return strings.tab
    }
    default: {
      return ''
    }
  }
}

/**
 * @param {string} name - A key, lowercase
 * @returns {boolean} Whether it is a digit key by its physical name ("digit1")
 */
function isDigitCode(name) {
  return name.length === 'digit0'.length && name.startsWith('digit') && isDigit(name.slice('digit'.length))
}

/**
 * What a physical key types on the person's layout
 * @param {string} name - The key, lowercase: "slash", "digit1"
 * @param {readonly Glyph[]} layout - The layout
 * @returns {string} The character, uppercase; `''` if the layout doesn't say, or the key isn't punctuation or a digit
 */
function typedOnLayout(name, layout) {
  if (typedOnUs(name) === '' && !isDigitCode(name)) {
    return ''
  }
  const glyph = layout.find((each) => each.code.toLowerCase() === name && each.typed !== '')
  return glyph === undefined ? '' : glyph.typed.toUpperCase()
}

/**
 * One part of a key step as shown
 * @param {string} part - The part, as written
 * @param {FormatOptions} options - The platform, layout and words
 * @returns {string} Its symbol or name
 */
function keyPartShown(part, options) {
  const name = part.trim().toLowerCase()
  const shown = [
    modifierShown(name, options),
    typedOnLayout(name, options.layout),
    namedShown(name, options.strings),
    typedOnUs(name),
    isDigitCode(name) ? name.slice('digit'.length) : '',
  ].find((each) => each !== '')
  return shown ?? part.trim().toUpperCase()
}

/**
 * A key step as display parts
 * @param {string} step - One step of a binding, without a suffix: "ctrl+shift+slash"
 * @param {FormatOptions} options - The platform, layout and words
 * @returns {readonly string[]} One part per modifier, and the key
 */
function formatKey(step, options) {
  return step.split('+').map((part) => keyPartShown(part, options))
}

/**
 * How a mouse button or scroll direction shows
 * @param {string} button - Its name as lookups use it
 * @param {Strings} strings - The words
 * @returns {string} Its name, or `''` for none
 */
function mouseShown(button, strings) {
  switch (button) {
    case 'back': {
      return strings.back
    }
    case 'click': {
      return strings.click
    }
    case 'forward': {
      return strings.forward
    }
    case 'middle': {
      return strings.middle
    }
    case 'right': {
      return strings.right
    }
    case 'scrolldown': {
      return strings.scrollDown
    }
    case 'scrollleft': {
      return strings.scrollLeft
    }
    case 'scrollright': {
      return strings.scrollRight
    }
    case 'scrollup': {
      return strings.scrollUp
    }
    case 'touch': {
      return strings.touch
    }
    default: {
      return ''
    }
  }
}

/**
 * A mouse step as display parts
 * @param {string} step - One step of a binding, without a suffix: "alt+RightClick"
 * @param {FormatOptions} options - The platform and words
 * @returns {readonly string[]} One part per modifier, and the button; a part it doesn't know, as written
 */
function formatMouse(step, options) {
  return step.split('+').map((part) => {
    const name = part.trim().toLowerCase()
    const shown = [modifierShown(name, options), mouseShown(mouseButtonOf(name), options.strings)].find(
      (each) => each !== '',
    )
    return shown ?? part
  })
}

/**
 * How a gamepad button shows
 * @param {string} button - Its standard name
 * @param {Strings} strings - The words
 * @returns {string} Its label, or `''` for none
 */
function padShown(button, strings) {
  switch (button) {
    case 'a':
    case 'b':
    case 'x':
    case 'y':
    case 'lb':
    case 'rb':
    case 'lt':
    case 'rt':
    case 'ls':
    case 'rs': {
      return button.toUpperCase()
    }
    case 'back': {
      return strings.back
    }
    case 'down': {
      return strings.dpadDown
    }
    case 'home': {
      return strings.home
    }
    case 'left': {
      return strings.dpadLeft
    }
    case 'right': {
      return strings.dpadRight
    }
    case 'start': {
      return strings.start
    }
    case 'up': {
      return strings.dpadUp
    }
    default: {
      return ''
    }
  }
}

/**
 * A gamepad step as display parts, by its button's standard name whatever name it uses: "south" is ["A"]
 * @param {string} step - One step of a binding, without a suffix: "rt"
 * @param {FormatOptions} options - The words
 * @returns {readonly string[]} The button as shown; one it doesn't know, as written
 */
function formatPad(step, options) {
  const shown = padShown(padButtonOf(step.trim().toLowerCase()), options.strings)
  return [shown === '' ? step : shown]
}

/**
 * @param {Field} field - The field a step is written for
 * @param {string} step - The step
 * @param {FormatOptions} options - The platform, layout and words
 * @returns {readonly string[]} It as display parts
 */
function formatStep(field, step, options) {
  if (field === 'keys') {
    return formatKey(step, options)
  }
  return field === 'mouse' ? formatMouse(step, options) : formatPad(step, options)
}

/**
 * @param {string} suffix - A binding's suffix
 * @param {Strings} strings - The words
 * @returns {readonly string[]} The suffix as shown: nothing for a press
 */
function suffixShown(suffix, strings) {
  switch (suffix) {
    case ':hold': {
      return [strings.hold]
    }
    case ':tap': {
      return [strings.tap]
    }
    case ':up': {
      return [strings.release]
    }
    default: {
      return []
    }
  }
}

/**
 * A whole binding as display parts: each step, "then" between steps, and the suffix last
 * @param {Field} field - The field it is written for
 * @param {string} binding - The binding
 * @param {FormatOptions} options - The platform, layout and words
 * @returns {readonly string[]} The parts
 */
function formatSteps(field, binding, options) {
  const { steps, suffix } = splitBinding(binding)
  return [
    ...steps.flatMap((step, at) => [
      ...(at === 0 ? [] : [options.strings.andThen]),
      ...formatStep(field, step, options),
    ]),
    ...suffixShown(suffix, options.strings),
  ]
}

/**
 * Every string of a binding as display parts: its keys, then mouse and gamepad bindings
 * @template C
 * @param {Binding<C>} binding - The binding
 * @param {FormatOptions} options - The platform, layout and words
 * @returns {readonly (readonly string[])[]} Each string's parts
 */
function bindingParts(binding, options) {
  return [
    ...binding.keys.map((each) => formatSteps('keys', each, options)),
    ...binding.mouse.map((each) => formatSteps('mouse', each, options)),
    ...binding.pad.map((each) => formatSteps('pad', each, options)),
  ]
}

export { bindingParts, englishStrings, formatKey, formatMouse, formatPad, formatSteps }
