/**
 * A ready-made cheatsheet, wired from small pieces: every binding in effect, grouped by category under a header row,
 * those whose command doesn't apply now marked `aria-disabled`, shown while a modifier is held or after it is tapped
 * twice, and closed by Escape or a press outside. While open it is a manual popover centred on the viewport, that
 * has focus (given back as it closes), so by the overlay rule the page's bindings don't fire. Unstyled, in the light
 * DOM: each group is a `role=group` labelled by its header; the only inline style is the popover's place. An app that
 * wants one piece otherwise wires the rest itself: cheatsheetKeys() (which ids), bindingParts() (how bindings look),
 * cheatsheetRow() (a row's contents), cheatsheetTrigger() (when it opens), categoryHeaders(), focusReturn(), with list's
 * render, groupMount, mark, popover, focusWhen and dismiss.
 */

import { dismiss, focusWhen, groupMount, mark, observable, popover, render } from '@pterror/interact-list'

import { bindingParts } from './binding-parts.js'
import { bound } from './bound.js'
import { categoryHeaders } from './category-headers.js'
import { cheatsheetKeys } from './cheatsheet-keys.js'
import { cheatsheetRow } from './cheatsheet-row.js'
import { cheatsheetTrigger } from './cheatsheet-trigger.js'
import { focusReturn } from './focus-return.js'

/** @import { StringsOption } from './strings.js' */

/**
 * @typedef {Readonly<{ label: string, category?: string, hidden?: boolean, keys?: readonly string[],
 *   mouse?: readonly string[], pad?: readonly string[], axes?: readonly string[] }>} Entry
 */

/**
 * @typedef {Readonly<Record<string, Readonly<{ keys?: readonly string[], mouse?: readonly string[],
 *   pad?: readonly string[], axes?: readonly string[] }>>>} Overrides
 */

/**
 * @template T
 * @typedef {Readonly<{ get: () => T, watch: (listener: () => void) => () => void }>} Observable
 */

/**
 * @typedef {Readonly<{
 *   element: HTMLElement,
 *   schema: Readonly<Record<string, Entry>>,
 *   overrides?: Observable<Overrides>,
 *   isActive?: (id: string) => boolean,
 *   layout?: Observable<ReadonlyMap<string, string> | undefined>,
 *   modifier?: string,
 *   delay?: number,
 *   target?: EventTarget,
 *   strings?: StringsOption,
 * }>} CheatsheetOptions
 */

/** @type {Observable<Overrides>} */
const NO_OVERRIDES = { get: () => ({}), watch: () => () => undefined }

let instances = 0

/**
 * Builds a cheatsheet in an element
 * @param {CheatsheetOptions} options - Its element; the schema, and a person's overrides (bindingStore()); whether an
 *   id's command applies now (default: all do); the person's keyboard layout (layout()); and its trigger, as for
 *   cheatsheetTrigger(); and the words to show in place of English
 * @returns {Readonly<{ open: Readonly<{ get: () => boolean, set: (open: boolean) => void,
 *   watch: (listener: () => void) => () => void }>, stop: () => void }>} Whether it is open, and stopping
 * @example
 * const sheet = cheatsheet({ element, overrides: bindingStore(localStorageBindings('app:keys')), schema })
 */
function cheatsheet({
  delay,
  element,
  isActive = () => true,
  layout,
  modifier,
  overrides = NO_OVERRIDES,
  schema,
  strings,
  target,
}) {
  instances += 1
  const prefix = `keybinds-cheatsheet-${String(instances)}`
  const open = observable(false)
  /** @type {Readonly<{ from: Overrides, bindings: Readonly<Record<string, Entry>> }> | undefined} */
  let last = undefined
  /** @type {Observable<Readonly<Record<string, Entry>>>} */
  const bindings = {
    get() {
      const from = overrides.get()
      if (last?.from !== from) {
        last = { bindings: bound(schema, from), from }
      }
      return last.bindings
    },
    watch: overrides.watch,
  }
  const keys = cheatsheetKeys({ bindings, open, strings })
  const headers = categoryHeaders({ categoryOf: keys.groupOf, rendered: keys, prefix })
  const handle = render({
    create: (key) => headers.header(key) ?? document.createElement('div'),
    rendered: headers.rendered,
    facets: [
      cheatsheetRow({
        entryOf: (id) => bindings.get()[id],
        parts: (entry) => bindingParts(entry, layout?.get(), strings),
        watch(listener) {
          const stops = [bindings.watch(listener), ...(layout === undefined ? [] : [layout.watch(listener)])]
          return () => {
            for (const stop of stops) {
              stop()
            }
          }
        },
      }),
      mark({
        attribute: 'aria-disabled',
        on: 'true',
        test: { has: (key) => typeof key === 'string' && !isActive(key), watch: () => () => undefined },
      }),
    ],
    mount: groupMount({ container: element, groupOf: headers.groupOf, labelIdOf: headers.labelIdOf }),
  })
  const viewport = {
    getBoundingClientRect() {
      const view = element.ownerDocument.defaultView
      return { bottom: view?.innerHeight ?? 0, left: 0, right: view?.innerWidth ?? 0, top: 0 }
    },
  }
  element.tabIndex = -1
  const stops = [
    handle.stop,
    focusReturn({ element, open }),
    popover({ anchor: viewport, element, open, side: 'center' }),
    focusWhen({ element, when: open }),
    dismiss({ elements: [element], setOpen: open.set }),
    cheatsheetTrigger({ delay, modifier, open, setOpen: open.set, target }),
  ]
  return {
    open,
    stop() {
      for (const stop of stops) {
        stop()
      }
    },
  }
}

export { cheatsheet }
