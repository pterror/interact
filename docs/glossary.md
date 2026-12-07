# Glossary

Every name the new stack's packages export, with its one meaning (architecture.md, R12 and C14). A word means one thing
across every package, and where the platform, ARIA or the wider ecosystem already gives it a meaning, it has that one.
`test/architecture.test.js` fails when a package exports a name that isn't here, or when two packages export one name.

| Name                    | Meaning                                                                                                            |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------ |
| `applyOrder`            | `apply` for an ordered collection of items: puts one item before or after another (`reorder`).                     |
| `applyScalar`           | `apply` for a single value: each change sets it.                                                                   |
| `applySet`              | `apply` for a set of items: `add`, `remove`, `replace`.                                                            |
| `applyText`             | `apply` for a text: each change is a set of non-overlapping replacements against the text before it.               |
| `arrayNeighbor`         | A Neighbor over items held in an array, stopping at the ends.                                                      |
| `host`                  | Runs a widget or module in JavaScript: its state, its questions sent to implementations, its timers.               |
| `idPrefixFind`          | A Find over items whose identity is their text: the first, from an item on, starting with a prefix, ignoring case. |
| `navigation`            | The module that keeps which item is active, moved by `neighbor` questions.                                         |
| `optimistic`            | The module that keeps an optimistic value's changes not yet settled, settled by `confirmed` and `rejected`.        |
| `part`                  | A view part with nothing but its id, name and item.                                                                |
| `prefixFind`            | A Find: the first item, from an item on, whose text starts with a prefix, ignoring case.                           |
| `typeahead`             | The module that turns typed text into `find` questions, the prefix clearing after a pause.                         |
| `wordStartFind`         | A Find: the first item, from an item on, with a word in its text that starts with a prefix.                        |
| `wrapNeighbor`          | A Neighbor made from another that goes round from one edge to the other.                                           |
| `applyGroupOrder`       | `apply` for items in groups: puts one item before or after another, across groups.                                 |
| `displacement`          | How many places an item is shifted while another is dragged over the list: -1, 0 or 1.                             |
| `drag`                  | The press-and-drag gesture over normalized pointer input, asking `gap` and `drop` questions.                       |
| `arrayDrop`             | A Drop over items held in an array: the `reorder` change putting the dragged item by its landing.                  |
| `groupsDrop`            | A Drop over items in groups: the `reorder` change putting the dragged item by an item, or first under a header.    |
| `halfGap`               | A Gap: before or after the item under the point, by which half of it the point is in.                              |
| `innermostGap`          | A Gap made from containers' Gaps: the deepest container under the point answers.                                   |
| `leadingGap`            | A Gap by the dragged item's leading edge, remembering the drag across questions.                                   |
| `pointGap`              | A Gap at a point in a container's own coordinates, through an affine map.                                          |
| `reorder`               | The module that moves an item within a collection by moves, making `reorder` changes.                              |
| `arrayItemsAt`          | An ItemsAt over items held in an array: the items at ranks `[from, to)`.                                           |
| `arrayLocate`           | A Locate over items held in an array: an item's rank.                                                              |
| `computedItemsAt`       | An ItemsAt that works items out from their ranks, for a collection too large to hold.                              |
| `computedLocate`        | A Locate that works an item's rank out from the item, for a collection too large to hold.                          |
| `measuredRows`          | RanksIn, Place, PlaceStarts and Extent for rows of measured sizes, held by the widget.                             |
| `rows`                  | RanksIn, Place, PlaceStarts and Extent for rows of one size.                                                       |
| `scrollAnchor`          | The module that holds an item in place in the view as the items around it change size, asking `placeStarts`.       |
| `visibleRanks`          | The module that keeps which ranks are in view, from the view's extent, asking `ranksIn`.                           |
| `windowing`             | The module that keeps which items are drawn: the ranks in view with overscan, and tracked items.                   |
| `selection`             | The module that keeps which items are selected, one at most or any number, making set changes.                     |
| `applyIntervals`        | `apply` for a selection held as intervals between items, later intervals overriding earlier ones.                  |
| `arrayCompare`          | A Compare over items held in an array: where each item is relative to others.                                      |
| `groupsCompare`         | A Compare over items in groups: by group, then by place within the group.                                          |
| `rangeSelection`        | The module that keeps a selection as intervals between items, asking `compare` questions.                          |
| `indexItems`            | Items whose identity is their text, indexed: a record of each item's rank and their texts lowercased, made once.   |
| `indexTextItems`        | Items with texts of their own, indexed: a record of each item's rank and their texts lowercased, made once.        |
| `applyIndexedOrder`     | `apply` for indexed items' order: keeps a move beside the index, indexing again only after many.                   |
| `indexedCompare`        | A Compare over indexed items: both items' ranks looked up.                                                         |
| `indexedDrop`           | A Drop over indexed items: the `reorder` change, both items looked up.                                             |
| `indexedItemsAt`        | An ItemsAt over indexed items: the items at ranks `[from, to)` in their order now.                                 |
| `indexedLocate`         | A Locate over indexed items: an item's rank, looked up.                                                            |
| `indexedNeighbor`       | A Neighbor over indexed items, stopping at the ends: the item counted from looked up.                              |
| `indexedPrefixFind`     | A Find over indexed items: the first, from an item on, whose indexed text starts with a prefix, ignoring case.     |
| `attributesOf`          | A part's HTML attributes as data: id, role, ARIA with references as ids, tabindex, hidden, hooks, geometry.        |
| `declarativeShadowRoot` | Server HTML wrapped in a declarative shadow root's template.                                                       |
| `elementFor`            | The element a part is drawn as, from its role, when the app gives none.                                            |
| `escapeHtml`            | Text escaped for HTML text or a quoted attribute value.                                                            |
| `hooksOf`               | A part's styling hooks under the one rule (D8), light or shadow DOM.                                               |
| `hostStates`            | The custom states a shadow host carries for the states of the parts drawn once.                                    |
| `idOf`                  | A part's id in the document, from the naming's prefix, the part's id and its item.                                 |
| `keyInput`              | A DOM key event as normalized key input.                                                                           |
| `lightHooks`            | The light-DOM hooks: `data-part` and a `data-<state>` per state that holds.                                        |
| `pointerInput`          | A DOM pointer event as normalized pointer input, with the part and item hit.                                       |
| `render`                | The DOM renderer: draws views into a container or shadow root and reports input and facts.                         |
| `renderToString`        | The server renderer: a view as HTML, with no DOM.                                                                  |
| `shadowPart`            | The shadow-DOM hook: a `part` attribute of the part's name and the states that hold.                               |
| `typedText`             | The text a key press types where the platform types none itself.                                                   |
| `wheelInput`            | A DOM wheel event as normalized wheel input.                                                                       |
| `wording`               | An announcement's message id and values worded by the host's messages.                                             |
| `domPlatform`           | The platform's side of drawing views: parts' elements, focus, reveal, popups, modality, announcements, input.      |
| `startComponent`        | Starts a ready widget for a framework's component or a custom element, its bound values settled at its edge.       |
| `boundValue`            | A value a ready component binds under a framework's controlled convention, turned into change ids.                 |
| `initialView`           | The view a widget starts with, before it runs: what a server renders and a framework draws first.                  |
| `readyWidget`           | A ready widget as a generated component or element gives it, typed by its description.                             |
| `onMac`                 | Whether the page runs on Apple's platforms, where bindings' `$mod` is Meta.                                        |
| `reportingOff`          | The terminal control text that turns mouse and bracketed-paste reporting off.                                      |
| `reportingOn`           | The terminal control text that turns mouse and bracketed-paste reporting on.                                       |
| `terminalInput`         | The terminal's input source: raw-mode text decoded into normalized input.                                          |
| `terminalRenderer`      | The terminal renderer: views drawn in cells by role, with focus and popups of its own.                             |
| `bindingLookup`         | keybinds' Lookup in bindings' syntax: what a binding string matches, as data to search tables by.                  |
| `bindingParts`          | A binding as the parts a person reads: keys, buttons and steps, each worded.                                       |
| `bindings`              | The module that matches normalized input to commands through binding tables, with holds, releases and sequences.   |
| `byPlatform`            | A binding string with the platform's primary modifier (`$mod`) and aliases resolved.                               |
| `defaultSchemeTuning`   | The evidence and decay `schemes` uses when the app gives none.                                                     |
| `defaultTiming`         | The hold delay, sequence timeout and wheel stepping `bindings` uses when the app gives none.                       |
| `englishStrings`        | The English words formatting uses for keys, buttons and steps.                                                     |
| `flipRelease`           | A binding string with its press and release (`:up`) swapped.                                                       |
| `formatKey`             | A key binding as text a person reads, in a keyboard layout.                                                        |
| `formatMouse`           | A mouse binding as text a person reads.                                                                            |
| `formatPad`             | A pad binding as text a person reads.                                                                              |
| `formatSteps`           | A sequence binding's steps as text a person reads.                                                                 |
| `keyParse`              | A key binding string parsed into its modifiers, key or code, and phase, or why it doesn't parse.                   |
| `keyQuery`              | A parsed key binding as what to look it up by.                                                                     |
| `mouseParse`            | A mouse binding string parsed, or why it doesn't parse.                                                            |
| `padParse`              | A pad binding string parsed, or why it doesn't parse.                                                              |
| `parseBinding`          | A binding string of any device parsed, or why it doesn't parse.                                                    |
| `rebinding`             | The module that keeps a table's defaults with a person's overrides, and their conflicts.                           |
| `schemeTable`           | A binding table with one binding per meaning of each input in a control scheme.                                    |
| `schemes`               | The module that learns which control scheme a person means from the evidence of what they press.                   |
| `splitBinding`          | A binding string split into its sequence steps.                                                                    |
| `arrayListbox`          | The listbox ready to use over options held in an array of their identities, in rows of one height.                 |
| `listbox`               | The WAI-ARIA listbox, composed by hand from behavior's modules and wired with the implementations it is given.     |
| `listboxBindings`       | The listbox's default bindings, as data: the APG listbox keyboard table and the pointer, in its scope.             |
| `listboxMessages`       | The listbox's default messages, in English, by the ids of its announcements.                                       |
| `listboxSyntax`         | The key syntax the listbox's default bindings are written in.                                                      |
| `runWithBindings`       | Runs a widget on any renderer: its input through bindings to the widget's commands, its views to the renderer.     |
