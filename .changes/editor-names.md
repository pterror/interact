---
editor: minor
markdown: minor
---

editor: the selector table `Look` -> `Rules`, `lookDecorations(look)` -> `ruleDecorations(rules)`, `lookChanged` ->
`rulesChanged`, and the option `look` -> `rules`. `reader` -> `viewer`, `Reader` -> `Viewer`, `ReaderOptions` ->
`ViewerOptions`, its `show(text)` -> `setText(text)`, and the Surface `'reader'` -> `'viewer'`. A Rule's `only` ->
`surface` and `piece` -> `widget`. `Piece { same, draw, drop }` -> `Widget { eq, toDOM, destroy }`. `Read` -> `Slice`,
and every `read` of it -> `slice` (a Rule's callbacks, `ruleOf`, Suggest, an overlay's context). An Overlay's
`ranges(from, to, text)` -> `ranges(from, to, context)`, its `Asked` -> `OverlayContext`. tool-buttons' `Drawn` ->
`ToolButton` and `drawButtons` -> `renderButtons`; a Tool's `applies` -> `isEnabled` and `on` -> `isPressed`.
`fromElsewhere` -> `isExternal`, the annotation `elsewhere` -> `external`. textEditor's `unincluded()` ->
`unconfirmed()`, `Unincluded` -> `Unconfirmed`. `Later` -> `MaybePromise`. segments' and segmentData's `made` ->
`created`, `Made` -> `Created`. keyboardInset's `Viewed` -> `ViewportWindow`. Subpaths: `/look` -> `/rules`, `/reader`
-> `/viewer`, `/elsewhere` -> `/external`, `/later` -> `/maybe-promise`. `shared` -> `commonAffixes`, subpath `/shared`
-> `/common-affixes`.

markdown: `markdownLook`, `gfmLook` and `htmlLook` -> `markdownRules`, `gfmRules` and `htmlRules`.
`definitionOf(node, read)` -> `definitionOf(node, slice)`. Paste's `Shows` -> `VisibleText`, and htmlToMarkdown's and
markdownPaste's `shows` -> `visibleText`. Tables' and block HTML's rules apply on the Surface `'viewer'`. Subpath:
`/look` -> `/rules`.
