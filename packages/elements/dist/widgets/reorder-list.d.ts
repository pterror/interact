/**
 * A listbox whose options can be reordered, by dragging with a pointer or by Alt+ArrowUp and Alt+ArrowDown on
 * the active option, as in the WAI-ARIA listbox with rearrangeable options
 * (https://www.w3.org/WAI/ARIA/apg/patterns/listbox/examples/listbox-rearrangeable/). It is the list with its
 * step and view wrapped: what it handles first is the drag and the move keys, and everything else is the list's.
 * The order is the collection's, by the contract's rule: a move shows at once, is emitted as `move` with an id,
 * and stays pending, applied over the keys the host answers with, until the host has it (`confirmed`, then the
 * next answer holds it) or refuses it (`rejected`, which undoes it). Every move is made against the order shown,
 * pending moves included. ARIA has no word for a dragged item or a drop place (`aria-grabbed` and
 * `aria-dropeffect` are deprecated), so they are `data` states, and a move is announced. A drag starts once the
 * pointer has moved `dragDistance` (in the target's units) from where it was pressed, and lands by which option
 * the pointer is over: after it when that option is later than the dragged one, before it when earlier.
 */
declare const ReorderListElement: typeof import("../element.js").InteractElement;
export { ReorderListElement };
