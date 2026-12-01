/**
 * Menus of commands as small modules the app wires by hand: a command palette, a right-click menu, a marking menu and
 * a cheatsheet, each a few lines wiring exported pieces over `@pterror/interact-list`. None reads a key: each gives
 * its moves as bindings the app binds (with keybinds) or replaces. Each is also its own module.
 */
export { cheatsheet } from './cheatsheet.js';
export { cheatsheetKeys } from './cheatsheet-keys.js';
export { commandRow } from './command-row.js';
export { contextMenu } from './context-menu.js';
export { palette } from './palette.js';
export { radialMenu } from './radial-menu.js';
export { radialStep } from './radial-step.js';
export { defaultStrings, withStrings } from './strings.js';
