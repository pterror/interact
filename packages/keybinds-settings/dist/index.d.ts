/**
 * A settings panel where people rebind what `@pterror/interact-keybinds` binds, as small modules the app wires by
 * hand: settings() is a few lines wiring the exported pieces with keybinds' rebinding and recording and
 * `@pterror/interact-list`. Each is also its own module.
 */
export { conflictPrompt } from './conflict-prompt.js';
export { settings } from './settings.js';
export { settingsChip } from './settings-chip.js';
export { settingsConflict } from './settings-conflict.js';
export { settingsKeys } from './settings-keys.js';
export { settingsPrompt } from './settings-prompt.js';
export { settingsRecorder } from './settings-recorder.js';
export { settingsRow } from './settings-row.js';
export { defaultStrings, withStrings } from './strings.js';
