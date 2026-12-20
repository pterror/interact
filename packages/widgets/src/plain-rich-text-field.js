/**
 * The rich text field ready to use over plain text: every question answered in place, its tree parsed as lines
 * (behavior's line-parse.js) and its suggestions the words of a list the word being written starts (word-suggest.js).
 */

import { applyText } from '@pterror/interact-behavior/apply-text'
import { lineParse } from '@pterror/interact-behavior/line-parse'
import { wordSuggest } from '@pterror/interact-behavior/word-suggest'

import { richTextField } from './rich-text-field.js'

/** @import { RichTextFieldImplementations } from './rich-text-field.js' */

/**
 * The implementations the rich text field is wired with here
 * @type {RichTextFieldImplementations<readonly string[]>}
 */
const plainRichTextFieldImplementations = { applyText, parse: lineParse, suggest: wordSuggest }

const plainRichTextField = richTextField(plainRichTextFieldImplementations)

export { plainRichTextField, plainRichTextFieldImplementations }
