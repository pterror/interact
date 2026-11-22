/**
 * A Solid component as what render draws for each key: `create` runs it for a key, in a root of its own, and `destroy`
 * disposes that root once render is done with the element. The roots are owned by the Solid owner `componentItems`
 * is called in: they see its context, and are disposed with it, if render hasn't dropped them by then. So call it
 * where render is called, and stop render there too (`onCleanup(handle.stop)`).
 *
 * The component runs when render makes the element, which render then puts in place. Its effects run once Solid
 * applies the update under way, which is after the element is in place; in Solid 1, outside an update, they (`onMount`
 * included) run at the end of making the element, before it is in place, while Solid 2 runs them (`onSettled`
 * included) at the next flush, after. Layout is read by facets (`measure`, `place`), which render applies once the
 * element is in place.
 */

/** @import { Component } from 'solid-js' */

import { createComponent, createRoot, getOwner, onCleanup, runWithOwner } from 'solid-js'

/**
 * A component's items, for render
 * @template K
 * @param {Component<Readonly<{ key: K }>>} component - Draws one key, as one element
 * @returns {Readonly<{ create: (key: K) => Element, destroy: (key: K, element: Element) => void }>} Making a key's
 *   element, and disposing it
 */
function componentItems(component) {
  const owner = getOwner()
  /** @type {Map<Element, () => void>} */
  const roots = new Map()

  onCleanup(() => {
    for (const dispose of roots.values()) {
      dispose()
    }
    roots.clear()
  })

  return {
    create(key) {
      const made = runWithOwner(owner, () =>
        createRoot((dispose) => {
          const drawn = createComponent(component, { key })
          if (drawn instanceof Element) {
            roots.set(drawn, dispose)
          } else {
            dispose()
          }
          return drawn
        }),
      )
      if (!(made instanceof Element)) {
        throw new TypeError('An item component must give one element')
      }
      return made
    },
    destroy(_key, element) {
      roots.get(element)?.()
      roots.delete(element)
    },
  }
}

export { componentItems }
