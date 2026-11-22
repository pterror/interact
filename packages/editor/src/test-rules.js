/**
 * Small markdown rules for the editor's tests, which know no particular grammar's rules
 */

/**
 * Hears what widgets draw and drop
 * @typedef {Readonly<{ drew: () => void, dropped: () => void }>} Counts
 */

/**
 * A widget drawn as a span holding its text
 * @param {string} shown - Its text
 * @param {Counts} counts - Hears what it draws and drops
 * @returns {import('./rules.js').Widget} The widget
 */
function textWidget(shown, counts) {
  return {
    toDOM() {
      counts.drew()
      const element = document.createElement('span')
      element.dataset['widget'] = shown
      element.textContent = shown
      return element
    },
    destroy() {
      counts.dropped()
    },
    eq: () => false,
  }
}

/**
 * The rules, with inline code drawn as a replaced widget
 * @param {Counts} counts - Hears what the widgets draw and drop
 * @returns {import('./rules.js').Rules} The rules
 */
function testRules(counts) {
  return {
    ATXHeading1: { block: true, element: 'h1' },
    Blockquote: { block: true, element: 'blockquote' },
    Emphasis: { element: 'em' },
    EmphasisMark: { class: 'mark', mark: true },
    HeaderMark: { class: 'mark', mark: true },
    InlineCode: {
      widget: (node, slice) => textWidget(slice(node.from + 1, node.to - 1).toUpperCase(), counts),
      source: 'replaced',
    },
    Paragraph: { block: true, element: 'p' },
    QuoteMark: { class: 'mark', mark: true },
    StrongEmphasis: { element: 'strong' },
  }
}

/**
 * Counts of what widgets draw and drop
 * @returns {Readonly<{ counts: Counts, total: () => Readonly<{ drawn: number, dropped: number }> }>} The counts, and
 *   their totals
 */
function counted() {
  let drawn = 0
  let dropped = 0
  return {
    counts: {
      drew() {
        drawn += 1
      },
      dropped() {
        dropped += 1
      },
    },
    total: () => ({ drawn, dropped }),
  }
}

export { parser as testGrammar } from '@lezer/markdown'
export { counted, testRules }
