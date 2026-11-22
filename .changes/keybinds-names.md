---
keybinds: minor
---

keybinds: run-first's `applies(handler, typing)` -> `isActive(handler, inInput)` and `take` -> `consume`. A Handler's
and a Command's `typing` -> `allowInInput`; a Press's and a Release's `typing` -> `inInput`. presses' and holds'
`took(id)` -> `handledBy(id)`, and releases' option `took` -> `handledBy`. The Sink option `to` -> `sink` (holds,
releases, sequences, keyListen, mouseListen, padButtons). cheatsheetTrigger's `to` -> `setOpen`, modifierHold's `to` ->
`setHeld`, modifierAlone's `spoiled` -> `cancel`. cheatsheet's `applies` -> `isActive`; contextMenu's, palette's and
radialMenu's `rest` -> `hoverDelay`. recording's and settingsRecorder's `heard` -> `receive`. `printed` -> `printable`,
`Printed` -> `Printable`, and the key name `printed` -> `printable`. `conflictQuestion` -> `conflictPrompt`,
`ConflictQuestionOptions` -> `ConflictPromptOptions`, its `offer` -> `assign` and its conflict's `taken` -> `owner`;
`settingsQuestion` -> `settingsConflict`, `SettingsQuestionOptions` -> `SettingsConflictOptions`; settingsChip's `offer`
-> `assign`; settingsRow's `question` -> `conflict` and `ask` -> `conflictElement`. Subpaths: `/printed` ->
`/printable`, `/conflict-question` -> `/conflict-prompt`, `/settings-question` -> `/settings-conflict`.
