/**
 * The rich text field ready to use over plain text: every question answered in place, its tree parsed as lines
 * (behavior's line-parse.js), its suggestions the words of a list the word being written starts (word-suggest.js),
 * and its overlays a search's matches (search-overlay.js) or ranges the app found (range-overlay.js).
 */

import { applyText } from '@pterror/interact-behavior/apply-text'
import { lineParse } from '@pterror/interact-behavior/line-parse'
import { rangesWithin } from '@pterror/interact-behavior/range-overlay'
import { searchMatches } from '@pterror/interact-behavior/search-overlay'
import { wordSuggest } from '@pterror/interact-behavior/word-suggest'

import { richTextField } from './rich-text-field.js'

/** @import { OverlayRange } from '@pterror/interact-behavior/overlays' */
/** @import { Search } from '@pterror/interact-behavior/search-overlay' */
/** @import { SyntaxNode } from '@pterror/interact-behavior/syntax-tree' */
/** @import { RichTextFieldImplementations } from './rich-text-field.js' */

/** @typedef {number} i32 */

/**
 * An overlay as data: a search, whose matches it marks, or ranges found elsewhere in the text as it is
 * @typedef {Readonly<{ search: Search }> | Readonly<{ ranges: readonly OverlayRange[] }>} PlainOverlay
 */

/**
 * @param {PlainOverlay} overlay - The overlay
 * @param {string} text - The text
 * @param {readonly SyntaxNode[]} _nodes - Its tree, which neither kind reads
 * @param {i32} from - Where the place asked about starts
 * @param {i32} to - Where it ends
 * @returns {readonly OverlayRange[]} The ranges it marks there
 */
function plainOverlay(overlay, text, _nodes, from, to) {
  return 'search' in overlay
    ? searchMatches(overlay.search, text, from, to)
    : rangesWithin(overlay.ranges, text, from, to)
}

/**
 * The implementations the rich text field is wired with here
 * @type {RichTextFieldImplementations<readonly string[], PlainOverlay>}
 */
const plainRichTextFieldImplementations = { applyText, overlay: plainOverlay, parse: lineParse, suggest: wordSuggest }

const plainRichTextField = richTextField(plainRichTextFieldImplementations)

export { plainRichTextField, plainRichTextFieldImplementations }
