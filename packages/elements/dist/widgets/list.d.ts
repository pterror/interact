/**
 * A listbox over a collection the host holds (on a server, say): the WAI-ARIA listbox
 * (https://www.w3.org/WAI/ARIA/apg/patterns/listbox/), single selection, selection not following focus. It draws
 * a window of `rows` options and holds one more key each side of it, so every drawn option's neighbours are
 * known. Keys come from the host by `request` about its `source`; only the answer to the latest ask is used, and
 * `changed` asks again. The window follows the active option, and, once an option's size is `measured`, the
 * list's `scroll` offset. Characters typed are typeahead: the host finds the option they start (`request` with
 * `find`), and only the answer to the latest find is used. Shown with nothing selected and nothing active, or
 * focused so, the first option is active. Given a visible label outside it (`label`), it is named by it. With
 * `hover`, the option under the pointer becomes active. Selection is the value, by the contract's rule: with
 * `selected` in its props (not `null`), a choice shows at once and is pending until the props confirm it or the
 * app refuses it. The list emits `active` whenever the active option it draws changes, so a parent can name it
 * (`aria-activedescendant`) without reading the list's state.
 */
declare const ListElement: typeof import("../element.js").InteractElement;
export { ListElement };
