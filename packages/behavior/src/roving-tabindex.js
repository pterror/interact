/**
 * The roving tabindex of the WAI-ARIA APG
 * (https://www.w3.org/WAI/ARIA/apg/practices/keyboard-interface/#kbd_roving_tabindex): of a composite's items, one is
 * in the page's tab order (its tabindex 0, the rest -1), so Tab enters and leaves the composite in one stop, and while
 * focus is on one of the items it is on that one. That item is the one the widget has current (the active one, which
 * navigation moves), else a fallback the widget names (the tab selected), else the first item, so a composite whose
 * current item went away is still reachable. It holds no state: the current item is the widget's, and focus the
 * platform moves onto another item makes that one current by the widget's wiring, so the two never disagree.
 */

/** @typedef {number} i32 */

/**
 * An item's identity. Opaque: compared with `===`, never read into
 * @typedef {string | number} ItemId
 */

/**
 * A part, by its id, and the item it is drawn for (`null` for a part drawn once)
 * @typedef {Readonly<{ part: string, item: ItemId | null }>} Ref
 */

/**
 * @param {readonly ItemId[]} items - The items, in order
 * @param {ItemId | null} current - The item current
 * @param {ItemId | null} fallback - The item in the tab order while none is current
 * @returns {ItemId | null} The item in the tab order: the current one, else the fallback, else the first, while it is
 *   one of the items; `null` only for no items
 */
function rovingStop(items, current, fallback) {
  if (current !== null && items.includes(current)) {
    return current
  }
  if (fallback !== null && items.includes(fallback)) {
    return fallback
  }
  return items[0] ?? null
}

/**
 * @param {ItemId | null} at - The item in the tab order (`rovingStop`'s)
 * @param {ItemId} item - One of the items
 * @returns {i32} Its tabindex: 0 for the item in the tab order, -1 for the rest
 */
function rovingTabindex(at, item) {
  return item === at ? 0 : -1
}

/**
 * Where focus is to be, with the items drawn as one part per item: focus on any item is on the one in the tab order,
 * and focus anywhere else stays where it is
 * @param {ItemId | null} at - The item in the tab order (`rovingStop`'s)
 * @param {string} part - The id of the items' part
 * @param {Ref | null} focus - Where focus is (`null`: outside the widget)
 * @returns {Ref | null} Where it is to be
 */
function rovingFocus(at, part, focus) {
  if (focus === null || focus.part !== part || at === null) {
    return focus
  }
  return { item: at, part }
}

export { rovingFocus, rovingStop, rovingTabindex }
