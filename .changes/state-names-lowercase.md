---
behavior: patch
widgets: patch
---

behavior: a part's state names are typed lowercase, so a camel-case one (which HTML lowercases in its `data-*` hook, and
React refuses as a prop) doesn't type-check. widgets: the toolbar's state for a menu button in the tab order is
`on-menu` (it was `onMenu`, whose hook React drew as `data-onMenu` with a warning).
