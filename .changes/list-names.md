---
list: minor
keybinds: minor
solid: minor
---

list: the keys render draws, typedef `Drawn` -> `RenderedKeys`, and the option that takes them, `drawn` -> `rendered`
(render, adjacent, drag, slideMoved, withHeaders, scrollAnchor, stickToBottom); render's handle, `Rendered` ->
`RenderHandle`. Tracked keys: `hold(initial, whenRemoved)` -> `track(...)` (arrayList, arrayGroups, filtered,
trackedKeys), `Held` -> `TrackedKey`, `HeldListener` -> `TrackedKeyListener`, `heldKeys` -> `trackedKeys`, `HeldKeys` ->
`TrackedKeys`. drag: `held` -> `dragged`, `showing` -> `onDrag`; follow's and displace's `showing` -> `onDrag`.
`makeRoom` -> `displace`, `MakeRoom` -> `Displace`, `MakeRoomOptions` -> `DisplaceOptions`. `keepInPlace` ->
`scrollAnchor`, `KeepInPlaceOptions` -> `ScrollAnchorOptions`, its `hold` -> `setAnchor`. `rested({ value, rest, to })`
-> `debounce({ value, delay, set })`, its `waiting` -> `pending`, `RestedOptions` -> `DebounceOptions`. hoverIntent:
`rest` -> `delay`, `to` -> `onHover`. move: `from` -> `get`, `to` -> `set`. pick: `to` -> `onPick`. dismiss: `to` ->
`setOpen`. windowing: `keep` -> `pinned`. runs: `together` -> `sameRun`, `Together` -> `SameRun`. slideMoved: `leave` ->
`skip`, `Leave` -> `Skip`. content: `show` -> `render`. Mount's `put` -> `insert`; render's and a Facet's `drop` ->
`destroy`. Pages' `read` -> `fetch`. slide's `drawnAt` -> `visualPosition`. Subpaths: `/held-keys` -> `/tracked-keys`,
`/make-room` -> `/displace`, `/keep-in-place` -> `/scroll-anchor`, `/rested` -> `/debounce`.

keybinds: categoryHeaders' option and result `drawn` -> `rendered`.

solid: `toDrawn` -> `toRenderedKeys`, `toDrawnWith` -> `toRenderedKeysWith`, and the subpath `/to-drawn` ->
`/to-rendered-keys`. The type of the keys render draws, `Drawn` -> `RenderedKeys`.
