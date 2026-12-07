/**
 * How many cells a character takes in a terminal. This approximates Unicode's East Asian Width (which JavaScript's
 * regular expressions can't name) with its main wide blocks, and emoji with their presentation property; terminals
 * themselves disagree at the edges.
 */

/** Control characters, which a terminal acts on rather than draws */
const CONTROL = /^\p{Cc}$/u

/** Characters drawn over the one before them: combining marks, and format characters (zero-width spaces, joiners) */
const ZERO = /^[\p{Mn}\p{Me}\p{Cf}]$/u

/** Characters two cells wide: emoji, Hangul Jamo, CJK, Hangul syllables, fullwidth forms */
const WIDE =
  /^[\p{Emoji_Presentation}\u{1100}-\u{115F}\u{2E80}-\u{303E}\u{3041}-\u{33FF}\u{3400}-\u{4DBF}\u{4E00}-\u{9FFF}\u{A000}-\u{A4CF}\u{A960}-\u{A97F}\u{AC00}-\u{D7A3}\u{F900}-\u{FAFF}\u{FE10}-\u{FE19}\u{FE30}-\u{FE6F}\u{FF00}-\u{FF60}\u{FFE0}-\u{FFE6}\u{20000}-\u{3FFFD}]$/u

/**
 * The cells a character takes
 * @param {string} character - One code point
 * @returns {number} 0 for a character drawn over the one before it, 2 for a wide one, 1 otherwise; -1 for a control
 *   character
 */
function cellWidth(character) {
  if (CONTROL.test(character)) {
    return -1
  }
  if (ZERO.test(character)) {
    return 0
  }
  return WIDE.test(character) ? 2 : 1
}

/**
 * The cells a text takes, its control characters left out
 * @param {string} text - The text
 * @returns {number} Its width
 */
function textWidth(text) {
  let width = 0
  for (const character of text) {
    width += Math.max(0, cellWidth(character))
  }
  return width
}

export { cellWidth, textWidth }
