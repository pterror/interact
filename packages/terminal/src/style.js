/**
 * Styles as the terminal draws them, and the app's style table. The table's keys are the one hook rule's terminal form:
 * `<part>` for a part by its name, and `<part>.<state>` for each state that holds for it. A part's style is what it
 * inherits from the part that holds it, then the renderer's own look for its role, then its name's entry, then each
 * holding state's entry in the order the part lists its states; a later field wins.
 */

/** @import { Part } from '@pterror/interact-behavior/view' */

/**
 * A color: an index into the terminal's 256-color palette (0–15 are its sixteen named colors), or `#rrggbb`
 * @typedef {number | string} Color
 */

/**
 * @typedef {Readonly<{
 *   bold?: boolean,
 *   dim?: boolean,
 *   italic?: boolean,
 *   underline?: boolean,
 *   inverse?: boolean,
 *   strikethrough?: boolean,
 *   color?: Color,
 *   background?: Color,
 * }>} Style
 */

/**
 * The app's styles, by hook: `<part>` and `<part>.<state>`
 * @typedef {Readonly<{ [hook: string]: Style }>} StyleTable
 */

const ESC = '\u001B'

/**
 * The hooks that hold for a part: its name, then `<name>.<state>` for each state that holds
 * @param {Part} part - The part
 * @returns {string[]} The hooks
 */
function hooksOf(part) {
  const hooks = [part.name]
  for (const [state, value] of Object.entries(part.states)) {
    if (value !== false && value !== null) {
      hooks.push(`${part.name}.${state}`)
    }
  }
  return hooks
}

/**
 * The SGR parameters for a color
 * @param {Color} color - The color
 * @param {boolean} background - Whether it is the background
 * @returns {string | null} The parameters, or `null` for a value that is no color
 */
function colorParameters(color, background) {
  if (typeof color === 'number') {
    if (!Number.isInteger(color) || color < 0 || color > 255) {
      return null
    }
    if (color < 8) {
      return String((background ? 40 : 30) + color)
    }
    if (color < 16) {
      return String((background ? 100 : 90) + color - 8)
    }
    return `${background ? 48 : 38};5;${String(color)}`
  }
  const rgb = /^#(?<red>[\da-f]{2})(?<green>[\da-f]{2})(?<blue>[\da-f]{2})$/iu.exec(color)?.groups
  if (rgb === undefined) {
    return null
  }
  const channels = [rgb['red'], rgb['green'], rgb['blue']].map((hex) => String(Number.parseInt(hex ?? '0', 16)))
  return `${background ? 48 : 38};2;${channels.join(';')}`
}

/**
 * A style's SGR parameters, in a fixed order, so two equal styles give the same text
 * @param {Style} style - The style
 * @returns {string} The parameters, `''` for the terminal's default
 */
function sgrOf(style) {
  /** @type {string[]} */
  const parameters = []
  if (style.bold === true) {
    parameters.push('1')
  }
  if (style.dim === true) {
    parameters.push('2')
  }
  if (style.italic === true) {
    parameters.push('3')
  }
  if (style.underline === true) {
    parameters.push('4')
  }
  if (style.inverse === true) {
    parameters.push('7')
  }
  if (style.strikethrough === true) {
    parameters.push('9')
  }
  const color = style.color === undefined ? null : colorParameters(style.color, false)
  if (color !== null) {
    parameters.push(color)
  }
  const background = style.background === undefined ? null : colorParameters(style.background, true)
  if (background !== null) {
    parameters.push(background)
  }
  return parameters.join(';')
}

/**
 * The escape sequence that sets a style from any other
 * @param {string} sgr - The style's SGR parameters
 * @returns {string} The sequence
 */
function setStyle(sgr) {
  return sgr === '' ? `${ESC}[0m` : `${ESC}[0;${sgr}m`
}

export { hooksOf, setStyle, sgrOf }
