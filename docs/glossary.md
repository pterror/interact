# Glossary

Every name the new stack's packages export, with its one meaning (architecture.md, R12 and C14). A word means one thing
across every package, and where the platform, ARIA or the wider ecosystem already gives it a meaning, it has that one.
`test/architecture.test.js` fails when a package exports a name that isn't here, or when two packages export one name.

| Name              | Meaning                                                                                                     |
| ----------------- | ----------------------------------------------------------------------------------------------------------- |
| `applyOrder`      | `apply` for an ordered collection of items: puts one item before or after another (`reorder`).              |
| `applyScalar`     | `apply` for a single value: each change sets it.                                                            |
| `applySet`        | `apply` for a set of items: `add`, `remove`, `replace`.                                                     |
| `applyText`       | `apply` for a text: each change is a set of non-overlapping replacements against the text before it.        |
| `arrayNeighbor`   | A Neighbor over items held in an array, stopping at the ends.                                               |
| `host`            | Runs a widget or module in JavaScript: its state, its questions sent to implementations, its timers.        |
| `navigation`      | The module that keeps which item is active, moved by `neighbor` questions.                                  |
| `optimistic`      | The module that keeps an optimistic value's changes not yet settled, settled by `confirmed` and `rejected`. |
| `part`            | A view part with nothing but its id, name and item.                                                         |
| `prefixFind`      | A Find: the first item, from an item on, whose text starts with a prefix, ignoring case.                    |
| `typeahead`       | The module that turns typed text into `find` questions, the prefix clearing after a pause.                  |
| `wordStartFind`   | A Find: the first item, from an item on, with a word in its text that starts with a prefix.                 |
| `wrapNeighbor`    | A Neighbor made from another that goes round from one edge to the other.                                    |
| `applyGroupOrder` | `apply` for items in groups: puts one item before or after another, across groups.                          |
| `displacement`    | How many places an item is shifted while another is dragged over the list: -1, 0 or 1.                      |
| `drag`            | The press-and-drag gesture over normalized pointer input, asking `gap` and `drop` questions.                |
| `halfGap`         | A Gap: before or after the item under the point, by which half of it the point is in.                       |
| `innermostGap`    | A Gap made from containers' Gaps: the deepest container under the point answers.                            |
| `leadingGap`      | A Gap by the dragged item's leading edge, remembering the drag across questions.                            |
| `pointGap`        | A Gap at a point in a container's own coordinates, through an affine map.                                   |
| `reorder`         | The module that moves an item within a collection by moves, making `reorder` changes.                       |
| `arrayItemsAt`    | An ItemsAt over items held in an array: the items at ranks `[from, to)`.                                    |
| `arrayLocate`     | A Locate over items held in an array: an item's rank.                                                       |
| `computedItemsAt` | An ItemsAt that works items out from their ranks, for a collection too large to hold.                       |
| `computedLocate`  | A Locate that works an item's rank out from the item, for a collection too large to hold.                   |
| `measuredRows`    | RanksIn, Place and Extent for rows of measured sizes, held by the widget.                                   |
| `rows`            | RanksIn, Place and Extent for rows of one size.                                                             |
| `scrollAnchor`    | The module that holds an item in place in the view as the items around it change size.                      |
| `visibleRanks`    | The module that keeps which ranks are in view, from the view's extent, asking `ranksIn`.                    |
| `windowing`       | The module that keeps which items are drawn: the ranks in view with overscan, and tracked items.            |
| `selection`       | The module that keeps which items are selected, one at most or any number, making set changes.              |
| `applyIntervals`  | `apply` for a selection held as intervals between items, later intervals overriding earlier ones.           |
| `arrayCompare`    | A Compare over items held in an array: where each item is relative to others.                               |
| `groupsCompare`   | A Compare over items in groups: by group, then by place within the group.                                   |
| `rangeSelection`  | The module that keeps a selection as intervals between items, asking `compare` questions.                   |
