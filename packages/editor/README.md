# @pterror/interact-editor

Text as the source of truth, drawn from its syntax tree. An editor over it and a viewer of it draw by the same Rules, a
table from syntax nodes to elements, classes, marks and widgets, and differ only in the marks and in how widgets look.
The grammar is passed in: the editor knows no markdown (`@pterror/interact-markdown` has a grammar and its Rules).

```bash
npm install @pterror/interact-editor @codemirror/state @codemirror/view @codemirror/language @lezer/common
```

| Module                                | Does                                                                                           |
| ------------------------------------- | ---------------------------------------------------------------------------------------------- |
| `textEditor(options)`                 | a CodeMirror view over a text held elsewhere; each edit goes out with an id as it is made      |
| `segments(options)`                   | one CodeMirror view over many texts held apart (a page's blocks), each through its own port    |
| `segmentData(options)`                | a value kept with each segment by its key (a block's type), moved, joined and undone with it   |
| `segmentGaps(options)`                | where a segment dragged to a point would land, for list's `drag`                               |
| `isExternal(transaction)`             | whether a transaction lays in a change made elsewhere, not the person's                        |
| `viewer(options)`                     | the text drawn for reading into an element, redrawn from the first part a new text changes     |
| `overlays(list)`                      | ranges drawn over the editor's text without changing it (search matches, lore marks)           |
| `suggestions(sources)`                | one completion mechanism fed by every source of suggestions (macros, slash commands)           |
| `toolbar(options)`                    | a button per tool, `aria-pressed` and `aria-disabled` following the editor, keys in tooltips   |
| `toolbarKeys(options)`                | a toolbar's moves among its buttons and its roving tabindex; the app binds the keys            |
| `selectionBar(options)`               | the tools beside the selection, in a popover                                                   |
| `topLayerTooltips()`                  | every CodeMirror tooltip drawn in a popover, in the top layer; `textEditor` composes it in     |
| `keyboardInset()`                     | how much of the window an on-screen keyboard covers, so a toolbar can sit above it             |
| `viewUpdates(view, listener)`         | every update of an editor made elsewhere, until stopped                                        |
| `ruleDecorations(rules)`              | the editor's drawing of Rules, for an editor made some other way                               |
| `ruleOf(rules, node, slice, surface)` | the rule a node is drawn by                                                                    |
| `walk(node, from, to, visit)`         | the nodes touching a range, including trees mounted over parts of a node (HTML in a paragraph) |

The text held elsewhere says which of the editor's edits it includes. The editor shows it with the edits it doesn't
include yet laid over it, so an echo of an earlier edit, or someone else's edit, never undoes what was typed since.

`docs/design.md` in the repository, "Editor", is the design.
