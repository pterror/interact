/**
 * Key bindings as strings, and key presses as the lookups bindings are found by. A binding is modifiers and one key:
 * "$mod+k", "shift+slash", "Escape". More syntax is opt-in, each piece a flag of `KeySyntax`: `symbols` ("?"),
 * `aliases` ("up", "plus"), `printable` (any key typing a character). A key whose piece isn't on is an error naming
 * it. Keys are UI Events `key` and `code` values, lowercase in lookups.
 */

import { NO_MODIFIERS, modifierPrefix, parseModifiers } from './modifiers.js'

/** @import { Modifiers } from './modifiers.js' */

/**
 * The key syntax on, and the platform (`mac`: `$mod` is Meta, not Ctrl)
 * @typedef {Readonly<{ mac: boolean, aliases: boolean, symbols: boolean, printable: boolean }>} KeySyntax
 */

/**
 * One step of a binding parsed: its lookup, its lookup without modifiers, and the modifiers it needs; or, when it
 * doesn't parse, why (`error`, `null` when it does)
 * @typedef {Readonly<{ lookup: string, bare: string, mods: Modifiers, error: string | null }>} ParsedStep
 */

/**
 * What a press is looked up by: its lookups, best first; the same without modifiers; and the modifiers held
 * @typedef {Readonly<{ exact: readonly string[], bare: readonly string[], mods: Modifiers }>} Query
 */

/**
 * What a key press says of its key: UI Events `key` and `code`, and the modifiers held
 * @typedef {Readonly<{ key: string, code: string, alt: boolean, ctrl: boolean, meta: boolean, shift: boolean }>}
 *   KeyFacts
 */

/** Named keys, as a binding writes them: a key's `key`, or its `code` for a physical key, lowercase */
const NAMED_KEYS = [
  'f1',
  'f2',
  'f3',
  'f4',
  'f5',
  'f6',
  'f7',
  'f8',
  'f9',
  'f10',
  'f11',
  'f12',
  'escape',
  'enter',
  'tab',
  'space',
  'backspace',
  'delete',
  'insert',
  'home',
  'end',
  'pageup',
  'pagedown',
  'arrowup',
  'arrowdown',
  'arrowleft',
  'arrowright',
  'bracketleft',
  'bracketright',
  'backslash',
  'semicolon',
  'quote',
  'comma',
  'period',
  'slash',
  'backquote',
  'minus',
  'equal',
  'digit0',
  'digit1',
  'digit2',
  'digit3',
  'digit4',
  'digit5',
  'digit6',
  'digit7',
  'digit8',
  'digit9',
]

/**
 * Short names for keys (with `aliases`): the arrow keys, and "plus" for "+", which separates a binding's parts and so
 * can't be written as itself (it needs `symbols` too)
 * @type {readonly Readonly<{ key: string, name: string }>[]}
 */
const KEY_ALIASES = [
  { key: 'arrowdown', name: 'down' },
  { key: 'arrowleft', name: 'left' },
  { key: '+', name: 'plus' },
  { key: 'arrowright', name: 'right' },
  { key: 'arrowup', name: 'up' },
]

/**
 * Punctuation keys, and the physical key that types each on a US layout (`code`, lowercase): what a binding with Shift
 * means by one ("shift+/" is "shift+slash"), and how a physical key is shown without a layout
 * @type {readonly Readonly<{ code: string, typed: string }>[]}
 */
const PUNCTUATION = [
  { code: 'quote', typed: "'" },
  { code: 'comma', typed: ',' },
  { code: 'minus', typed: '-' },
  { code: 'period', typed: '.' },
  { code: 'slash', typed: '/' },
  { code: 'semicolon', typed: ';' },
  { code: 'equal', typed: '=' },
  { code: 'bracketleft', typed: '[' },
  { code: 'backslash', typed: '\\' },
  { code: 'bracketright', typed: ']' },
  { code: 'backquote', typed: '`' },
]

const DIGITS = '0123456789'

/** The key name that any key typing one character is also looked up by, with `printable` */
const PRINTABLE = 'printable'

/**
 * @param {string} key - A key name
 * @returns {boolean} Whether it is one character
 */
function isOneCharacter(key) {
  return /^.$/u.test(key)
}

/**
 * @param {string} key - A key name
 * @returns {boolean} Whether it is one digit
 */
function isDigit(key) {
  return isOneCharacter(key) && DIGITS.includes(key)
}

/**
 * @param {string} key - A key name
 * @returns {boolean} Whether it is a letter (in any script) or a digit: bindable as itself
 */
function isLetterOrDigit(key) {
  return isOneCharacter(key) && (key.toLowerCase() !== key.toUpperCase() || DIGITS.includes(key))
}

/**
 * @param {string} key - A key name, as a key press reports it
 * @returns {boolean} Whether it is one printable character that isn't a letter or digit ("?", "!", "+"; "é" is a
 *   letter)
 */
function isSymbol(key) {
  return isOneCharacter(key) && key.trim() !== '' && key.toLowerCase() === key.toUpperCase() && !DIGITS.includes(key)
}

/**
 * @param {string} name - A key as a binding writes it, lowercase
 * @param {KeySyntax} syntax - The syntax on
 * @returns {string} The key it stands for
 */
function aliasOf(name, syntax) {
  const alias = KEY_ALIASES.find((each) => each.name === name)
  return !syntax.aliases || alias === undefined ? name : alias.key
}

/**
 * @param {string} key - A key, lowercase
 * @returns {string} The physical key that types it on a US layout, if it is punctuation; otherwise the key
 */
function physicalOf(key) {
  const punctuation = PUNCTUATION.find((each) => each.typed === key)
  return punctuation === undefined ? key : punctuation.code
}

/**
 * @param {string} key - A punctuation key's physical name, lowercase
 * @returns {string} What it types on a US layout, or `''` if it isn't one
 */
function typedOnUs(key) {
  const punctuation = PUNCTUATION.find((each) => each.code === key)
  return punctuation === undefined ? '' : punctuation.typed
}

/**
 * The piece of syntax a key needs, for an error that names it
 * @param {string} raw - The key as written
 * @param {string} key - The key after aliases
 * @returns {string} What to turn on, or nothing known
 */
function missingSyntax(raw, key) {
  if (key === PRINTABLE) {
    return ' (needs the printable syntax)'
  }
  if (isOneCharacter(key)) {
    return ' (needs the symbols syntax)'
  }
  return KEY_ALIASES.some((each) => each.name === raw) ? ' (needs the aliases syntax)' : ''
}

/**
 * @param {string} error - Why a step doesn't parse
 * @returns {ParsedStep} The failure
 */
function failed(error) {
  return { bare: '', error, lookup: '', mods: NO_MODIFIERS }
}

/**
 * Parses one key step of a binding, without a suffix or other steps
 * @param {string} step - The step: "ctrl+shift+k"
 * @param {KeySyntax} syntax - The syntax on
 * @returns {ParsedStep} It normalized, or why it doesn't parse: it is empty, has no key or several, or a key that
 *   can't be bound with the syntax on
 */
function keyParse(step, syntax) {
  if (step.trim() === '') {
    return failed('Invalid key binding: an empty string')
  }
  const parts = step
    .toLowerCase()
    .split('+')
    .map((part) => part.trim())
    .filter((part) => part !== '')
  const { mods, rest } = parseModifiers(parts, syntax.mac)
  const raw = rest.at(0)
  if (raw === undefined) {
    return failed(`Key binding has no key (only modifiers): "${step}"`)
  }
  if (rest.length > 1) {
    return failed(`Key binding has multiple keys: "${step}" (got: ${rest.join(', ')})`)
  }
  const named = aliasOf(raw, syntax)
  const printable = syntax.printable && named === PRINTABLE
  if (printable && (mods.ctrl || mods.alt || mods.meta || mods.shift)) {
    return failed(`Key "${raw}" can't be bound with modifiers: "${step}"`)
  }
  if (!printable && !isLetterOrDigit(named) && !NAMED_KEYS.includes(named) && !(syntax.symbols && isSymbol(named))) {
    return failed(`Unknown key "${raw}" in binding "${step}"${missingSyntax(raw, named)}`)
  }
  // With Shift held a digit or punctuation key types a different character, so the binding means the physical key
  const digit = mods.shift && isDigit(named) ? `digit${named}` : named
  const key = mods.shift && syntax.symbols ? physicalOf(digit) : digit
  return { bare: key, error: null, lookup: `${modifierPrefix(mods)}${key}`, mods }
}

/**
 * A key press's lookups for some modifiers: by the key it typed, its physical key, and its letter; then the character
 * without the Shift it took (with `symbols`); then `printable` (with `printable`), after every other
 * @param {KeyFacts} press - The press
 * @param {Modifiers} mods - The modifiers the lookups carry
 * @param {KeySyntax} syntax - The syntax on
 * @returns {readonly string[]} The lookups, best first
 */
function lookupsOf(press, mods, syntax) {
  const prefix = modifierPrefix(mods)
  const key = press.key.toLowerCase()
  const code = press.code.toLowerCase()
  const letter = code.startsWith('key') ? code.slice('key'.length) : ''
  const typed = syntax.printable && isOneCharacter(press.key) && !press.ctrl && !press.alt && !press.meta
  return [
    `${prefix}${key}`,
    ...(code === key || code === '' ? [] : [`${prefix}${code}`]),
    ...(letter === '' || letter === key ? [] : [`${prefix}${letter}`]),
    ...(syntax.symbols && mods.shift && isSymbol(press.key)
      ? [`${modifierPrefix({ ...mods, shift: false })}${press.key}`]
      : []),
    ...(typed ? [PRINTABLE] : []),
  ]
}

/**
 * What a key press is looked up by
 * @param {KeyFacts} press - The press
 * @param {KeySyntax} syntax - The syntax on
 * @returns {Query} Its lookups, best first; the same without modifiers; and the modifiers held
 */
function keyQuery(press, syntax) {
  const held = { alt: press.alt, ctrl: press.ctrl, meta: press.meta, shift: press.shift }
  return { bare: lookupsOf(press, NO_MODIFIERS, syntax), exact: lookupsOf(press, held, syntax), mods: held }
}

export { NAMED_KEYS, isDigit, keyParse, keyQuery, typedOnUs }
