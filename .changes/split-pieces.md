---
editor: minor
markdown: minor
---

editor: `textEditor` is the view and its text port only; the grammar (`grammarLanguage`), the Rules (`ruleDecorations`)
and the text class are composed in. Key hints are their own piece, `keyHints`, over the buttons `toolbar` and
`selectionBar` give.

markdown: `markdownGrammar` gives way to `htmlInMarkdown`, composed into a grammar with lezer's own pieces; the rules
are `markdownRules`, `gfmRules` and `htmlRules`, composed to match.
