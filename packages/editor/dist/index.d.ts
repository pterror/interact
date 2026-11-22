/**
 * Text as the source of truth, drawn from its syntax tree: an editor over it and a viewer of it, drawn by the same Rules,
 * and what an app adds to them, as small modules the app wires by hand. Each is also its own module
 * (`@pterror/interact-editor/viewer`, ...).
 */
export { ruleDecorations, rulesChanged } from './decorations.js';
export { isExternal } from './external.js';
export { grammarLanguage } from './grammar-language.js';
export { keyHints } from './key-hints.js';
export { keyboardInset } from './keyboard-inset.js';
export { overlays } from './overlays.js';
export { ruleOf } from './rules.js';
export { segmentData } from './segment-data.js';
export { segmentGaps } from './segment-gaps.js';
export { segments } from './segments.js';
export { selectionBar } from './selection-bar.js';
export { suggestions } from './suggestions.js';
export { textEditor } from './text-editor.js';
export { toolbar } from './toolbar.js';
export { toolbarKeys } from './toolbar-keys.js';
export { topLayerTooltips } from './top-layer-tooltips.js';
export { viewUpdates } from './view-updates.js';
export { viewer } from './viewer.js';
export { walk } from './walk.js';
