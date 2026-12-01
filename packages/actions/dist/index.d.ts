/**
 * What an app can do, as small modules it wires by hand: invoking an action and asking for the arguments it lacks,
 * cancelling what is pending latest first, and counting use to keep a marking menu's slots as a person uses them. No
 * DOM: the menus that show actions and what asks for an argument are the app's, or `@pterror/interact-menus`. Each is
 * also its own module.
 */
export { adaptiveSlots } from './adaptive-slots.js';
export { firstAsk, invoke } from './invoke.js';
export { pending } from './pending.js';
export { usage } from './usage.js';
