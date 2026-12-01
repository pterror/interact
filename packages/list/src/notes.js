/**
 * Feedback where an action happened: a short note shown against the element or point the action was about (a thing
 * moved, a file saved, a copy made), never in a corner away from it. Each note is its own `role=status` element, so a
 * screen reader announces it politely, in a manual popover placed against its anchor and kept inside the window, as
 * popover() places one; it goes after `duration`, or when hidden. Unstyled: each note is a `data-note` element in the
 * container, its content the app's; the only inline style is its place.
 */

import { observable } from './observable.js'
import { popover } from './popover.js'

/**
 * What a note is shown against: an element, or a point (`{ getBoundingClientRect: () => new DOMRect(x, y, 0, 0) }`)
 * @typedef {Readonly<{
 *   getBoundingClientRect: () => Readonly<{ left: number, top: number, right: number, bottom: number }>,
 * }>} Anchor
 */

/** How long, in ms, a note stays **(P)** */
const DURATION = 2000

/**
 * Shows notes
 * @param {Readonly<{ container: Element, duration?: number }>} options - Where the notes' elements go; and how long, in
 *   ms, a note stays (default 2000; 0 or less: until hidden)
 * @returns {Readonly<{ show: (anchor: Anchor, content: string | Node, options?: Readonly<{ duration?: number }>) =>
 *   () => void, stop: () => void }>} Showing a note against an anchor, for `duration` ms unless given otherwise, which
 *   gives hiding it; and stopping, which hides every note
 */
function notes({ container, duration = DURATION }) {
  /** @type {Set<() => void>} */
  const shown = new Set()
  return {
    show(anchor, content, options = {}) {
      const element = container.ownerDocument.createElement('div')
      element.setAttribute('role', 'status')
      element.dataset['note'] = ''
      element.append(content)
      container.append(element)
      const open = observable(true)
      const stopPlacing = popover({ anchor, element, open, side: 'below' })
      const lasts = options.duration ?? duration
      /** @type {ReturnType<typeof setTimeout> | undefined} */
      let timer = undefined
      const hide = () => {
        if (!shown.delete(hide)) {
          return
        }
        clearTimeout(timer)
        open.set(false)
        stopPlacing()
        element.remove()
      }
      shown.add(hide)
      if (lasts > 0) {
        timer = setTimeout(hide, lasts)
      }
      return hide
    },
    stop() {
      for (const hide of shown) {
        hide()
      }
    },
  }
}

export { notes }
