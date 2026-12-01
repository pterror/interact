---
keybinds: minor
list: minor
---

keybinds: the UI left the package, which now depends on nothing (breaking, so a minor version while below 1.0). The
palette, right-click menu, radial menu and cheatsheet are `@pterror/interact-menus` (`commandRow` was `cheatsheetRow`);
the settings panel and its pieces (`settings`, `settingsKeys`, `settingsRow`, `settingsChip`, `settingsPrompt`,
`settingsConflict`, `settingsRecorder`, `conflictPrompt`) are `@pterror/interact-keybinds-settings`. `cheatsheetTrigger`
is `modifierOpens`. `focusReturn`, `categoryHeaders` and `radialPlace` (now `radial`) are list's. `defaultStrings` keeps
only the words keybinds shows (the inputs and the formats); each new package has its own.

list: `radial({ slots, radius, size, start })`, a layout of slots round a circle (a Place, with `slotAt(dx, dy)`, the
slot a direction points at); `focusReturn({ element, open })`, focus given back as something closes; and
`categoryHeaders({ rendered, categoryOf, prefix })`, a header row per category for groupMount.
