/**
 * Markdown for the interact editor: a lossless grammar with HTML parsed inside it, how its nodes are drawn, and
 * formatting read from the syntax tree. Each is also its own module (`@pterror/interact-markdown/rules`, ...).
 */

export {
  codeBlock,
  hasStyle,
  heading,
  inCodeBlock,
  inHeading,
  inLink,
  inList,
  inQuote,
  link,
  list,
  quote,
  toggleStyle,
} from './format.js'
export { htmlInMarkdown } from './html-in-markdown.js'
export { overtype } from './overtype.js'
export { htmlToMarkdown, markdownPaste } from './paste.js'
export { definitionOf, gfmRules, htmlRules, markdownRules } from './rules.js'
