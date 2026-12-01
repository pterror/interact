/**
 * A ready-made command palette, wired from small pieces: a field and the commands that apply now, filtered as the
 * person types (list's combobox, case 5). It opens empty with the first command active; `by(±1)` moves the active
 * command (wrapping at the ends), `choose` or a click runs it, and the pointer resting on one makes it active. Running
 * a command closes the palette first and gives focus back where it was, so the command runs, and its `when` is asked,
 * where the person was.
 *
 * Its commands are asked for each time it opens, and may answer at once, later, or a batch at a time: each batch is
 * shown as it comes, and an answer still coming when the palette closes is dropped. So the same palette searches every
 * command, or only the actions on what is selected, by what the app gives it.
 *
 * While open it is a manual popover centred on the viewport, holding focus in its field; Escape or a press outside
 * closes it. It reads no key: `keys` are its moves as bindings, which the app binds on `field` (with keybinds) or
 * replaces. Unstyled, in the light DOM: the element is a `role=dialog` holding a `role=combobox` field and a
 * `role=listbox`, whose options each hold the command's label and its bindings as `kbd`s; the active option is
 * `data-active` and `aria-selected=true`. An app that wants one piece otherwise wires the rest itself: list's
 * textValue, filtered, render, flowMount, ids, mark, reveal, activeDescendant, move, wrapStep, hoverIntent, popover,
 * focusWhen, focusReturn and dismiss, with commandRow().
 */

import {
  activeDescendant,
  arrayList,
  arrayStep,
  dismiss,
  filtered,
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
  reveal,
  textValue,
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
 * A key binding of the palette's own, in the shape keybinds() takes
 * @typedef {Readonly<{ id: string, keys: readonly string[], run: (event: Event) => void, allowInInput: true }>}
 *   Binding
 */

/**
 * @template {Command} C
 * @typedef {Readonly<{
 *   element: HTMLElement,
 *   commands: (signal: AbortSignal) => Answer<C>,
 *   describe?: (command: C) => readonly (readonly string[])[],
 *   decorate?: (command: C, row: Element) => void,
 *   matches?: (command: C, query: string) => boolean,
 *   strings?: StringsOption,
 *   hoverDelay?: number,
 * }>} PaletteOptions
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
 * Whether every word of the query is in the command's label, ignoring case **(P)**
 * @param {Command} command - The command
 * @param {string} query - What was typed
 * @returns {boolean} Whether it matches
 */
function labelHasWords(command, query) {
  const label = command.label.toLocaleLowerCase()
  return query
    .toLocaleLowerCase()
    .split(/\s+/u)
    .every((word) => label.includes(word))
}

/**
 * Builds a command palette in an element
 * @template {Command} C
 * @param {PaletteOptions<C>} options - Its element; its commands, asked for each time it opens (those that apply are
 *   shown); each command's bindings, as display parts (keybinds' bindingParts(); default none); what the app adds to a command's row once it is filled (its
 *   id as an attribute, an icon); whether a command
 *   matches what is typed (default: every word is in its label); the words to show in place of English (`commands`
 *   labels the dialog, `typeCommand` is the field's placeholder); and how long the pointer rests on a command to make
 *   it active, as for hoverIntent()
 * @returns {Readonly<{ open: Readonly<{ get: () => boolean, set: (open: boolean) => void,
 *   watch: (listener: () => void) => () => void }>, field: HTMLInputElement, by: (n: number) => void,
 *   edge: (n: number) => void, choose: (event: Event) => void, keys: readonly Binding[], stop: () => void }>} Whether it
 *   is open, and opening and closing it; its field, where its keys are bound; moving the active command; running it;
 *   its keys (Up, Down, Enter); and stopping
 * @example
 * const shown = palette({ commands: () => commands, describe: (c) => bindingParts(c), element })
 * keybinds(shown.keys, { target: shown.field })
 * keybinds([...commands, { keys: ['$mod+k'], run: () => shown.open.set(true) }])
 */
function palette({
  commands,
  decorate,
  describe = () => NO_PARTS,
  element,
  hoverDelay,
  matches = labelHasWords,
  strings,
}) {
  const words = withStrings(strings)
  const label = words.commands
  instances += 1
  const prefix = `interact-palette-${String(instances)}`
  const open = observable(false)
  /** @type {Map<string, C>} */
  const byId = new Map()
  const available = arrayList(NONE)
  const field = document.createElement('input')
  field.type = 'text'
  field.setAttribute('role', 'combobox')
  field.setAttribute('aria-expanded', 'true')
  field.setAttribute('aria-autocomplete', 'list')
  field.setAttribute('aria-controls', `${prefix}-list`)
  field.setAttribute('aria-label', label)
  field.placeholder = words.typeCommand
  field.autocomplete = 'off'
  field.spellcheck = false
  const options = document.createElement('div')
  options.id = `${prefix}-list`
  options.setAttribute('role', 'listbox')
  options.setAttribute('aria-label', label)
  element.setAttribute('role', 'dialog')
  element.setAttribute('aria-label', label)
  element.append(field, options)

  const query = textValue({ field })
  const shown = filtered({
    list: available,
    matches: (/** @type {string} */ id, /** @type {string} */ typed) => {
      const command = byId.get(id)
      return command !== undefined && matches(command, typed)
    },
    query,
  })
  const active = shown.track(undefined, 'next')
  const moves = move({ get: active.get, step: wrapStep(arrayStep(shown.keys)), set: active.set })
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
      const option = document.createElement('div')
      option.setAttribute('role', 'option')
      return option
    },
    rendered: shown,
    facets: [
      ids(idOf),
      commandRow({
        entryOf: (id) => byId.get(id),
        parts: describe,
        watch: () => () => undefined,
        ...(decorate === undefined ? {} : { decorate }),
      }),
      activeDescendant({ active, element: field, idOf }),
      mark({ attribute: 'data-active', on: '', test: active }),
      mark({ attribute: 'aria-selected', off: 'false', on: 'true', test: active }),
      reveal(active),
    ],
    mount: flowMount(options),
  })

  /**
   * Closes the palette, giving focus back, and runs a command if it applies there
   * @param {string | undefined} id - The command
   * @param {Event} event - What chose it
   * @returns {void}
   */
  const run = (id, event) => {
    const command = id === undefined ? undefined : byId.get(id)
    if (command === undefined) {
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
  options.addEventListener('click', clicked)
  const first = () => {
    void moves.edge(1)
  }
  /** @type {AbortController | undefined} */
  let asking = undefined
  const viewport = {
    getBoundingClientRect() {
      const view = element.ownerDocument.defaultView
      return { bottom: view?.innerHeight ?? 0, left: 0, right: view?.innerWidth ?? 0, top: 0 }
    },
  }
  /** @type {(n: number) => void} */
  const by = (n) => {
    void moves.by(n)
  }
  /** @type {(event: Event) => void} */
  const choose = (event) => {
    run(active.get(), event)
  }
  const stops = [
    handle.stop,
    shown.stop,
    query.watch(first),
    open.watch(() => {
      asking?.abort()
      asking = undefined
      byId.clear()
      field.value = ''
      available.set(NONE)
      if (open.get()) {
        asking = new AbortController()
        void eachBatch(commands(asking.signal), asking.signal, (batch) => {
          for (const command of batch) {
            if (isActive(command)) {
              byId.set(command.id, command)
            }
          }
          available.set([...byId.keys()])
          if (active.get() === undefined) {
            first()
          }
        })
      }
    }),
    focusReturn({ element, open }),
    popover({ anchor: viewport, element, open, side: 'center' }),
    focusWhen({ element: field, when: open }),
    dismiss({ elements: [element], setOpen: open.set }),
    hoverIntent({
      element: options,
      itemOf: handle.itemOf,
      onHover: active.set,
      ...(hoverDelay === undefined ? {} : { delay: hoverDelay }),
    }),
  ]
  return {
    by,
    choose,
    edge(n) {
      void moves.edge(n)
    },
    field,
    keys: [
      {
        allowInInput: true,
        id: 'palette.next',
        keys: ['ArrowDown'],
        run() {
          by(1)
        },
      },
      {
        allowInInput: true,
        id: 'palette.previous',
        keys: ['ArrowUp'],
        run() {
          by(-1)
        },
      },
      { allowInInput: true, id: 'palette.run', keys: ['Enter'], run: choose },
    ],
    open,
    stop() {
      open.set(false)
      options.removeEventListener('click', clicked)
      for (const stop of stops) {
        stop()
      }
      field.remove()
      options.remove()
    },
  }
}

export { palette }
