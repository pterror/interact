---
widgets: major
react: major
vue: major
svelte: major
solid: major
elements: major
---

widgets: the grid's and the treegrid's actions cell is a menu button over interact's own menus (`submenus`, `itemKinds`,
`itemGroups`, `groupLabels`, `menuItemLabels`, `disabledMenuItems`, `checked`, `direction`), opened as a press goes
down, a release over an item activating it; an item activated is the `menuAction` effect (`item`, `action`). The
`actions` effect and the `actionsOpen` parameter are gone. The menus a widget holds are one module (`heldMenuItems`,
`heldMenuBindings`, `indexedHeldMenus`), the toolbar's too. A menu button whose menu has no items opens none. Input in a
popup no longer reaches the bindings of the part it is placed against.

react, vue, svelte, solid, elements: the grid and the tree take the menus' props, `checked` a bound value with its
change event, and tell `menuAction`; `actionsOpen` and the `actions` event are gone.
