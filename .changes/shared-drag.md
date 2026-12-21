---
behavior: minor
codegen: patch
dom: minor
widgets: minor
react: minor
vue: minor
svelte: minor
solid: minor
elements: minor
---

behavior: `sharedDrag`, one drag session across several containers (dnd-kit's `DndContext` model), and
`applyTransfer`/`applyIndexedTransfer`, an item leaving a collection or entering one next to an item. dom:
`dragContext(sharedDrag, { onMove })`, which a host gives each ready widget taking part as `dragContext`: it tells each
the session, the pointer while a drag is under way, and a move once to the app (`onMove`) before each side's change to
its `items`; `render` and the platform give `hit`, what of a widget is under a point, past its own item dragged.
widgets: tabs take `container` (where they can be reordered) and `moveNextGroup`/`movePreviousGroup`, which have no
keys; a tab drag captures the pointer, so a release outside the tablist ends it; tabs count the tabs they show from the
changes not yet settled; `applyItems`/`applyIndexedItems`, and the full listbox's `applyOrder` takes a transfer's side
too. codegen: effects of one tag in more than one shape, made whole, are told apart by the fields the shapes don't
share. svelte: focus Svelte gives a new element (`autofocus`) is told once the platform has adopted it.
