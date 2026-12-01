/**
 * Every drawn item, across every render this facet is given to: the innermost item an event target is in, when
 * lists are drawn inside each other's items; and every item whose box meets a rectangle, nested ones too (a box
 * drawn by the pointer).
 */

/**
 * @template K
 * @typedef {Readonly<{
 *   apply: (key: K, element: Element) => void,
 *   destroy: (key: K, element: Element) => void,
 *   watch: () => () => void,
 *   itemOf: (target: EventTarget | null) => Readonly<{ key: K, element: Element }> | undefined,
 *   inRect: (rect: Readonly<{ left: number, top: number, right: number, bottom: number }>) => K[],
 * }>} Items
 */

/**
 * Notes items as render draws them
 * @template K
 * @returns {Items<K>} The facet; the innermost item an event target is in; and the items whose box, in the viewport,
 *   meets a rectangle in the viewport, in the order they were drawn
 */
function items() {
  /** @type {Map<Node, K>} */
  const keys = new Map()
  return {
    apply(key, element) {
      keys.set(element, key)
    },
    destroy(_key, element) {
      keys.delete(element)
    },
    inRect(rect) {
      /** @type {K[]} */
      const found = []
      for (const [node, key] of keys) {
        if (node instanceof Element) {
          const box = node.getBoundingClientRect()
          if (box.left <= rect.right && box.right >= rect.left && box.top <= rect.bottom && box.bottom >= rect.top) {
            found.push(key)
          }
        }
      }
      return found
    },
    itemOf(target) {
      let node = target instanceof Node ? target : undefined
      while (node !== undefined) {
        const key = keys.get(node)
        if (key !== undefined && node instanceof Element) {
          return { element: node, key }
        }
        node = node.parentNode ?? undefined
      }
      return undefined
    },
    watch: () => () => undefined,
  }
}

export { items }
