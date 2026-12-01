/**
 * A ready-made right-click menu, wired from small pieces: the commands it is opened with, as a menu at a point or
 * against an element (list's menu, case 4). It opens with the first command active and focus on it; `by(±1)` moves
 * the active command (wrapping at the ends), `edge(±1)` goes to the ends, `choose` or a click runs it, and the pointer
 * resting on one makes it active. A command whose `when` doesn't hold as it is shown is `aria-disabled` and doesn't
 * run. Running a command closes the menu first and gives focus back where it was, and runs it if it applies there.
 *
 * The commands it is opened with may come at once, later, or a batch at a time: each batch is shown as it comes, and
 * an answer still coming when the menu closes is dropped.
 *
 * While open it is a manual popover, kept inside the window, that has focus; Escape or a press outside closes it. It
 * reads no event: the app opens it from a command it binds (`RightClick`, `shift+F10`), and binds `keys`, its moves,
 * on `element` (with keybinds), or replaces them. Unstyled, in the light DOM: the element is `role=menu`, each item a
 * `role=menuitem` holding the command's label and its bindings as `kbd`s, the active one `data-active`. An app that
 * wants one piece otherwise wires the rest itself: list's arrayList, render, flowMount, ids, mark, activeDescendant,
 * move, wrapStep, hoverIntent, popover, focusWhen, focusReturn and dismiss, with commandRow().
 */

import {
  activeDescendant,
  arrayList,
  arrayStep,
  dismiss,
  flowMount,
  focusReturn,
  focusWhen,
  hoverIntent,
  ids,
  mark,
  move,
  observable,
  popover,
  render,
  wrapStep,
} from '@pterror/interact-list'

import { eachBatch } from './answers.js'
import { commandRow } from './command-row.js'
import { withStrings } from './strings.js'

/** @import { Answer } from './answers.js' */
/** @import { StringsOption } from './strings.js' */

/**
 * A command: what it is called, what it does (given the press or click that chose it), and when it applies
 * @typedef {Readonly<{ id: string, label: string, run: (event: Event) => unknown, when?: () => boolean }>} Command
 */

/**
 * A key binding of the menu's own, in the shape keybinds() takes
 * @typedef {Readonly<{ id: string, keys: readonly string[], run: (event: Event) => void }>} Binding
 */

/**
 * What the menu opens against: an element, or a point (`{ getBoundingClientRect: () => new DOMRect(x, y, 0, 0) }`)
 * @typedef {Readonly<{
 *   getBoundingClientRect: () => Readonly<{ left: number, top: number, right: number, bottom: number }>,
 * }>} Anchor
 */

/**
 * @template {Command} C
 * @typedef {Readonly<{
 *   element: HTMLElement,
 *   describe?: (command: C) => readonly (readonly string[])[],
 *   decorate?: (command: C, row: Element) => void,
 *   strings?: StringsOption,
 *   hoverDelay?: number,
 * }>} ContextMenuOptions
 */

/** @type {readonly string[]} */
const NONE = []

/** @type {readonly (readonly string[])[]} */
const NO_PARTS = []

let instances = 0

/**
 * Whether a command applies now
 * @param {Command} command - The command
 * @returns {boolean} Whether its `when` holds, or it has none
 */
function isActive(command) {
  return command.when?.() ?? true
}

/**
 * Builds a right-click menu in an element
 * @template {Command} C
 * @param {ContextMenuOptions<C>} options - Its element; each command's bindings, as display parts (keybinds'
 *   bindingParts(); default none); what the app adds to a command's row once it is filled (its id as an attribute,
 *   an icon); the words to show in place of English (`actions` labels it); and how long the
 *   pointer rests on a command to make it active, as for hoverIntent()
 * @returns {Readonly<{ openAt: (anchor: Anchor, commands: Answer<C>) => void, close: () => void,
 *   open: Readonly<{ get: () => boolean, watch: (listener: () => void) => () => void }>,
 *   by: (n: number) => void, edge: (n: number) => void, choose: (event: Event) => void, keys: readonly Binding[],
 *   stop: () => void }>} Opening it with commands below a point or an element (afresh if it is open; it stays closed
 *   until a command comes); closing it; whether it is open; moving the active command; running it; its keys (Up,
 *   Down, Home, End, Enter, Space); and stopping
 * @example
 * const menu = contextMenu({ element })
 * keybinds(menu.keys, { target: element })
 * keybinds([{ mouse: ['RightClick'], run: (event) => menu.openAt(pointOf(event), messageCommands) }])
 */
function contextMenu({ decorate, describe = () => NO_PARTS, element, hoverDelay, strings }) {
  const label = withStrings(strings).actions
  instances += 1
  const prefix = `interact-menu-${String(instances)}`
  const open = observable(false)
  /** @type {Map<string, C>} */
  const byId = new Map()
  const items = arrayList(NONE)
  /** @type {Set<string>} */
  const enabled = new Set()
  /** @type {Anchor} */
  let at = element
  /** @type {AbortController | undefined} */
  let asking = undefined
  const active = items.track(undefined, 'next')
  const moves = move({ get: active.get, step: wrapStep(arrayStep(items.keys)), set: active.set })
  /** @type {Map<string, number>} */
  const numbers = new Map()
  /** @type {(id: string) => string} */
  const idOf = (id) => {
    const number = numbers.get(id) ?? numbers.size
    numbers.set(id, number)
    return `${prefix}-${String(number)}`
  }
  const handle = render({
    create() {
      const item = document.createElement('div')
      item.setAttribute('role', 'menuitem')
      return item
    },
    rendered: items,
    facets: [
      ids(idOf),
      commandRow({
        entryOf: (id) => byId.get(id),
        parts: describe,
        watch: () => () => undefined,
        ...(decorate === undefined ? {} : { decorate }),
      }),
      activeDescendant({ active, element, idOf }),
      mark({ attribute: 'data-active', on: '', test: active }),
      mark({
        attribute: 'aria-disabled',
        on: 'true',
        test: {
          has: (/** @type {string} */ id) => byId.has(id) && !enabled.has(id),
          watch: (listener) =>
            items.watch(() => {
              listener()
            }),
        },
      }),
    ],
    mount: flowMount(element),
  })
  element.setAttribute('role', 'menu')
  element.setAttribute('aria-label', label)
  element.tabIndex = -1

  /**
   * Closes the menu, giving focus back, and runs a command if it applied as it was shown and still applies there
   * @param {string | undefined} id - The command
   * @param {Event} event - What chose it
   * @returns {void}
   */
  const run = (id, event) => {
    const command = id === undefined ? undefined : byId.get(id)
    if (command === undefined || !enabled.has(id ?? '')) {
      return
    }
    open.set(false)
    if (isActive(command)) {
      command.run(event)
    }
  }
  /**
   * @param {Event} event - A click
   * @returns {void}
   */
  const clicked = (event) => {
    const item = handle.itemOf(event.target)
    if (item !== undefined) {
      run(item.key, event)
    }
  }
  element.addEventListener('click', clicked)
  const anchor = {
    getBoundingClientRect: () => at.getBoundingClientRect(),
  }
  /** @type {(n: number) => void} */
  const by = (n) => {
    void moves.by(n)
  }
  /** @type {(n: number) => void} */
  const edge = (n) => {
    void moves.edge(n)
  }
  /** @type {(event: Event) => void} */
  const choose = (event) => {
    run(active.get(), event)
  }
  const close = () => {
    asking?.abort()
    asking = undefined
    open.set(false)
  }
  const stops = [
    handle.stop,
    open.watch(() => {
      if (!open.get()) {
        asking?.abort()
        asking = undefined
        items.set(NONE)
        byId.clear()
        enabled.clear()
      }
    }),
    focusReturn({ element, open }),
    popover({ anchor, element, open, side: 'below' }),
    focusWhen({ element, when: open }),
    dismiss({ elements: [element], setOpen: open.set }),
    hoverIntent({
      element,
      itemOf: handle.itemOf,
      onHover: active.set,
      ...(hoverDelay === undefined ? {} : { delay: hoverDelay }),
    }),
  ]
  return {
    by,
    choose,
    close,
    edge,
    keys: [
      {
        id: 'menu.next',
        keys: ['ArrowDown'],
        run() {
          by(1)
        },
      },
      {
        id: 'menu.previous',
        keys: ['ArrowUp'],
        run() {
          by(-1)
        },
      },
      {
        id: 'menu.first',
        keys: ['Home'],
        run() {
          edge(1)
        },
      },
      {
        id: 'menu.last',
        keys: ['End'],
        run() {
          edge(-1)
        },
      },
      { id: 'menu.run', keys: ['Enter', 'Space'], run: choose },
    ],
    open,
    openAt(anchorTo, commands) {
      close()
      at = anchorTo
      const controller = new AbortController()
      asking = controller
      void eachBatch(commands, controller.signal, (batch) => {
        for (const command of batch) {
          byId.set(command.id, command)
          if (isActive(command)) {
            enabled.add(command.id)
          }
        }
        if (byId.size === 0) {
          return
        }
        items.set([...byId.keys()])
        if (active.get() === undefined) {
          active.set(items.keys()[0])
        }
        open.set(true)
      })
    },
    stop() {
      close()
      element.removeEventListener('click', clicked)
      for (const stop of stops) {
        stop()
      }
    },
  }
}

export { contextMenu }
