/**
 * The grammar and rules the markdown tests read: CommonMark, GFM and HTML inside, composed as an app composes them
 */

import { GFM, parser } from '@lezer/markdown'

import { htmlInMarkdown } from './html-in-markdown.js'
import { gfmRules, htmlRules, markdownRules } from './rules.js'

const testGrammar = parser.configure([GFM, htmlInMarkdown])

/**
 * All the rules composed
 * @param {import('./rules.js').Html} html - The policy
 * @returns {import('@pterror/interact-editor/rules').Rules} The rules
 */
function testRules(html) {
  return { ...markdownRules(html), ...gfmRules(html), ...htmlRules(html) }
}

export { testGrammar, testRules }
