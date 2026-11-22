# @pterror/interact-markdown

Markdown for `@pterror/interact-editor`: a lossless grammar with HTML parsed inside it, the Rules its editor and viewer
draw it by, formatting read from the syntax tree, and pasted HTML as markdown.

```bash
npm install @pterror/interact-markdown @pterror/interact-editor @lezer/markdown @lezer/html @lezer/common
```

| Module                                                     | Does                                                                                    |
| ---------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| `htmlInMarkdown`                                           | HTML inside markdown, its tags of a block paired into elements, composed into a grammar |
| `markdownRules(html)`, `gfmRules(html)`, `htmlRules(html)` | how CommonMark, GFM's syntax and HTML are drawn, composed to match the grammar          |
| `toggleStyle(style)`, `hasStyle(state, style)`             | bold, italic, strikethrough, code and underline, and whether the selection is in one    |
| `heading`, `quote`, `list`, `codeBlock`, `link`            | commands on the lines or words the selection touches                                    |
| `inHeading`, `inQuote`, `inList`, `inCodeBlock`, `inLink`  | whether the selection is in one, for a tool's `isPressed`                               |
| `htmlToMarkdown(html, visibleText)`                        | HTML as markdown, keeping as HTML each block whose markdown would show other text       |
| `markdownPaste(options)`                                   | pasting HTML as markdown, or whichever text the app chooses                             |

`html(name, attributes, content)` is the app's policy: what is allowed, and how classes and styles are rewritten. It
answers the element to draw, or none to draw the source as text.

`docs/design.md` in the repository, "Editor", is the design.
