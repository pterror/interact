/**
 * A menu button: the WAI-ARIA menu button with a menu (https://www.w3.org/WAI/ARIA/apg/patterns/menu-button/),
 * the menu a popup against the button, focus moved to each item in turn. Items are the keys of a collection the
 * host holds (`source`), asked for whole, since a menu draws every item: a first page, then the rest once the
 * count is known; only the answer to the latest ask is used, and `changed` asks again. The host draws each item.
 * Characters typed are typeahead, which the host finds (`request` with `find`). Choosing an item emits
 * `activate`; disabled items are moved to but not chosen.
 */
declare const MenuElement: typeof import("../element.js").InteractElement;
export { MenuElement };
