/**
 * A ready-made cheatsheet, wired from small pieces: every command that has a binding, grouped by category under a
 * header row, those that don't apply now marked `aria-disabled`, closed by Escape or a press outside. It reads no key:
 * the app opens it from a command it binds (Ctrl+/), or from a modifier held on its own (keybinds' modifierOpens()).
 * While open it is a manual popover centred on the viewport, that has focus (given back as it closes). Unstyled, in
 * the light DOM: each group is a `role=group` labelled by its header; the only inline style is the popover's place.
 * An app that wants one piece otherwise wires the rest itself: cheatsheetKeys() (which ids), commandRow() (a row's
 * contents), with list's categoryHeaders, render, groupMount, mark, popover, focusWhen, focusReturn and dismiss.
 */

import {
  categoryHeaders,
  dismiss,
  focusReturn,
  focusWhen,
  groupMount,
  mark,
  observable,
  popover,
  render,
} from '@pterror/interact-list'

import { cheatsheetKeys } from './cheatsheet-keys.js'
import { commandRow } from './command-row.js'

/** @import { StringsOption } from './strings.js' */

/**
 * @typedef {Readonly<{ label: string, category?: string, hidden?: boolean }>} Entry
 */

/**
 * @template T
 * @typedef {Readonly<{ get: () => T, watch: (listener: () => void) => () => void }>} Observable
 */

/**
 * @template {Entry} E
 * @typedef {Readonly<{
 *   element: HTMLElement,
 *   entries: Observable<Readonly<Record<string, E>>>,
 *   describe: Observable<(entry: E) => readonly (readonly string[])[]>,
 *   isActive?: (id: string) => boolean,
 *   strings?: StringsOption,
 * }>} CheatsheetOptions
 */

let instances = 0

/**
 * Builds a cheatsheet in an element
 * @template {Entry} E
 * @param {CheatsheetOptions<E>} options - Its element; the commands, by id, with their bindings as they are now
 *   (keybinds' bound() over the schema and the person's overrides); how an entry's bindings are shown, as display
 *   parts, heard as it changes (keybinds' bindingParts() with the person's layout); whether an id's command applies
 *   now (default: all do); and the words to show in place of English
 * @returns {Readonly<{ open: Readonly<{ get: () => boolean, set: (open: boolean) => void,
 *   watch: (listener: () => void) => () => void }>, stop: () => void }>} Whether it is open, and opening and closing
 *   it; and stopping
 * @example
 * const bindings = { get: () => bound(schema, overrides.get()), watch: overrides.watch }
 * const describe = { get: () => (entry) => bindingParts(entry, layout.get()), watch: layout.watch }
 * const sheet = cheatsheet({ describe, element, entries: bindings })
 * keybinds([{ keys: ['$mod+slash'], run: () => sheet.open.set(!sheet.open.get()) }])
 */
function cheatsheet({ describe, element, entries, isActive = () => true, strings }) {
  instances += 1
  const prefix = `interact-cheatsheet-${String(instances)}`
  const open = observable(false)
  const keys = cheatsheetKeys({ describe, entries, open, strings })
  const headers = categoryHeaders({ categoryOf: keys.groupOf, rendered: keys, prefix })
  const handle = render({
    create: (key) => headers.header(key) ?? document.createElement('div'),
    rendered: headers.rendered,
    facets: [
      commandRow({
        entryOf: (id) => entries.get()[id],
        parts: (entry) => describe.get()(entry),
        watch(listener) {
          const stops = [entries.watch(listener), describe.watch(listener)]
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
