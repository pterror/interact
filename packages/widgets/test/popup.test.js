import { describe, expect, test } from 'bun:test'

import { bindings, defaultTiming } from '@pterror/interact-bindings/bindings'

import { checkPure } from '../../behavior/test/test-purity.js'
import { below, pick } from '../../behavior/test/test-random.js'
import { popupSyntax, popupTables } from '../src/popup-bindings.js'
import { popup } from '../src/popup.js'
import { runWithBindings } from '../src/run-with-bindings.js'

/** @import { Part, Ref, View } from '@pterror/interact-behavior/view' */
/** @import { PopupInput, PopupParams } from '../src/popup.js' */
/** @import { RendererInput } from '../src/run-with-bindings.js' */

/** @type {PopupParams} */
const CLOSED = { disabled: false, label: 'Filters', open: false, titled: false }

/** @type {Ref} */
const TRIGGER = { item: null, part: 'trigger' }
/** @type {Ref} */
const CONTENT = { item: null, part: 'content' }

/**
 * A mouse press
 * @param {string | null} part - The part it is on
 * @param {'down' | 'up'} phase - Its phase
 * @returns {RendererInput} The press
 */
function press(part, phase) {
  return {
    alt: false,
    button: 0,
    ctrl: false,
    item: null,
    kind: 'mouse',
    meta: false,
    now: 0,
    part,
    phase,
    pointer: 1,
    shift: false,
    type: 'pointer',
    x: 0,
    y: 0,
  }
}

/**
 * A key going down or up
 * @param {string} name - The key
 * @param {'keyDown' | 'keyUp'} type - Which
 * @returns {RendererInput} The input
 */
function key(name, type) {
  const code = name === ' ' ? 'Space' : name
  return { alt: false, code, ctrl: false, key: name, meta: false, now: 0, repeat: false, shift: false, type }
}

/**
 * @param {View} view - A view
 * @param {string} id - A part's id
 * @returns {Part} The part
 */
function partIn(view, id) {
  /** @type {Part[]} */
  const queue = [view.root]
  for (let at = queue.shift(); at !== undefined; at = queue.shift()) {
    if (at.id === id) {
      return at
    }
    for (const content of at.content) {
      if ('part' in content) {
        queue.push(content.part)
      }
    }
  }
  throw new Error(`No part ${id}`)
}

/**
 * A popup run with its bindings, the app taking every change as it comes
 * @param {PopupParams} params - What it starts from
 * @returns {Readonly<{
 *   view: () => View,
 *   effects: unknown[],
 *   input: (input: RendererInput) => void,
 *   send: (input: PopupInput) => void,
 *   params: (params: PopupParams) => void,
 * }>} The run
 */
function started(params) {
  /** @type {View[]} */
  const views = []
  /** @type {unknown[]} */
  const effects = []
  const [bound] = bindings.init({ ...defaultTiming, syntax: { ...popupSyntax, mac: false }, tables: popupTables })
  const run = runWithBindings({
    bindings,
    bound,
    effect: (effect) => {
      effects.push(effect)
    },
    implementations: {},
    now: () => 0,
    params,
    schedule: () => () => {},
    view: (view) => {
      views.push(view)
    },
    widget: popup,
  })
  return {
    effects,
    input: (input) => {
      run.input(input)
    },
    params: (next) => {
      run.params(next)
    },
    send: (input) => {
      run.send(input)
    },
    view: () => {
      const last = views.at(-1)
      if (last === undefined) {
        throw new Error('No view drawn')
      }
      return last
    },
  }
}

/**
 * @param {View} view - A view
 * @returns {boolean} Whether its dialog is shown
 */
function shownIn(view) {
  return !partIn(view, 'content').hidden
}

describe('the popup', () => {
  test('its button has aria-haspopup dialog, aria-expanded and aria-controls; its dialog is a non-modal popup against it', () => {
    const [state] = popup.init(CLOSED)
    const view = popup.view(state, CLOSED)
    const trigger = partIn(view, 'trigger')
    expect(trigger.role).toBe('button')
    expect(trigger.aria).toEqual({ controls: CONTENT, disabled: null, expanded: false, haspopup: 'dialog' })
    expect(trigger.content).toEqual([{ slot: 'trigger' }])
    expect(trigger.tabindex).toBe(null)
    const content = partIn(view, 'content')
    expect(content.role).toBe('dialog')
    expect(content.aria).toEqual({ label: 'Filters', labelledby: null })
    expect(content.popup).toEqual({ anchor: TRIGGER, fallbacks: ['block-start'], modal: false, side: 'block-end' })
    expect(content.hidden).toBe(true)
    expect(content.content).toEqual([{ slot: 'default' }])
    const [open] = popup.init({ ...CLOSED, open: true })
    expect(partIn(popup.view(open, CLOSED), 'trigger').aria['expanded']).toBe(true)
    expect(partIn(popup.view(open, CLOSED), 'content').hidden).toBe(false)
  })

  test('titled, its dialog is named by its title part', () => {
    const params = { ...CLOSED, titled: true }
    const [state] = popup.init(params)
    const content = partIn(popup.view(state, params), 'content')
    expect(content.aria).toEqual({ label: null, labelledby: { item: null, part: 'title' } })
    expect(content.content.map((one) => ('part' in one ? one.part.id : one))).toEqual(['title', { slot: 'default' }])
  })

  test('Enter on the button opens it, focus going into the dialog; a change to `open` the app settles', () => {
    const run = started(CLOSED)
    run.input({ part: TRIGGER, type: 'focused' })
    run.input(key('Enter', 'keyDown'))
    expect(shownIn(run.view())).toBe(true)
    expect(run.view().focus).toEqual(CONTENT)
    expect(run.effects).toEqual([{ id: 1, op: { set: true }, type: 'change', value: 'open' }])
    run.send({ id: 1, type: 'rejected', value: 'open' })
    expect(shownIn(run.view())).toBe(false)
  })

  test('Space opens it as it comes up, not as it goes down', () => {
    const run = started(CLOSED)
    run.input({ part: TRIGGER, type: 'focused' })
    run.input(key(' ', 'keyDown'))
    expect(shownIn(run.view())).toBe(false)
    run.input(key(' ', 'keyUp'))
    expect(shownIn(run.view())).toBe(true)
  })

  test('a press on the button opens it and another closes it, focus on the button', () => {
    const run = started(CLOSED)
    run.input(press('trigger', 'down'))
    run.input(press('trigger', 'up'))
    expect(shownIn(run.view())).toBe(true)
    run.input({ part: CONTENT, type: 'focused' })
    run.input(press('trigger', 'down'))
    run.input({ part: TRIGGER, type: 'focused' })
    run.input(press('trigger', 'up'))
    expect(shownIn(run.view())).toBe(false)
    expect(run.view().focus).toEqual(TRIGGER)
  })

  test('Escape with focus in the dialog closes it and gives focus back to the button', () => {
    const run = started({ ...CLOSED, open: true })
    run.input({ part: CONTENT, type: 'focused' })
    run.input(key('Escape', 'keyDown'))
    expect(shownIn(run.view())).toBe(false)
    expect(run.view().focus).toEqual(TRIGGER)
    expect(run.effects).toEqual([{ id: 1, op: { set: false }, type: 'change', value: 'open' }])
  })

  test('Escape on the button closes it too, and Escape while closed does nothing', () => {
    const run = started({ ...CLOSED, open: true })
    run.input({ part: TRIGGER, type: 'focused' })
    run.input(key('Escape', 'keyDown'))
    expect(shownIn(run.view())).toBe(false)
    run.input(key('Escape', 'keyDown'))
    expect(run.effects).toHaveLength(1)
  })

  test('a press outside closes it, leaving focus where the person puts it; one inside does not', () => {
    const run = started({ ...CLOSED, open: true })
    run.input({ part: CONTENT, type: 'focused' })
    run.input(press('content', 'down'))
    expect(shownIn(run.view())).toBe(true)
    run.input(press(null, 'down'))
    expect(shownIn(run.view())).toBe(false)
    expect(run.view().focus).toBe(null)
  })

  test('focus leaving it closes it, and stays where it went', () => {
    const run = started({ ...CLOSED, open: true })
    run.input({ part: CONTENT, type: 'focused' })
    run.input({ part: TRIGGER, type: 'focused' })
    expect(shownIn(run.view())).toBe(true)
    run.input({ part: null, type: 'focused' })
    expect(shownIn(run.view())).toBe(false)
    expect(run.view().focus).toBe(null)
  })

  test('disabled, its button is out of the tab sequence and nothing opens it; disabling it closes it', () => {
    const run = started({ ...CLOSED, disabled: true })
    expect(partIn(run.view(), 'trigger').tabindex).toBe(-1)
    expect(partIn(run.view(), 'trigger').aria['disabled']).toBe(true)
    run.input({ part: TRIGGER, type: 'focused' })
    run.input(key('Enter', 'keyDown'))
    run.input(press('trigger', 'down'))
    run.input(press('trigger', 'up'))
    expect(shownIn(run.view())).toBe(false)
    const open = started({ ...CLOSED, open: true })
    open.send({ params: { ...CLOSED, disabled: true }, type: 'params' })
    expect(shownIn(open.view())).toBe(false)
  })

  test('the app’s state, changed, shows', () => {
    const run = started(CLOSED)
    run.send({ open: true, type: 'value' })
    expect(shownIn(run.view())).toBe(true)
  })

  test('C2: step, view and reader are pure', () => {
    checkPure(
      popup,
      () => popup.init(CLOSED),
      (draw) => {
        const inputs = /** @type {readonly PopupInput[]} */ ([
          {
            command: pick(draw, /** @type {const} */ (['press', 'pointerPress', 'arm', 'close'])),
            item: null,
            now: 0,
            text: '',
            type: 'command',
          },
          { part: pick(draw, ['trigger', 'content', null]), phase: pick(draw, ['down', 'up']), type: 'pointer' },
          { open: below(draw, 2) === 0, type: 'value' },
          { id: 1 + below(draw, 4), type: pick(draw, /** @type {const} */ (['confirmed', 'rejected'])), value: 'open' },
          { params: { ...CLOSED, disabled: below(draw, 4) === 0 }, type: 'params' },
          { part: pick(draw, [null, TRIGGER, CONTENT]), type: 'focused' },
        ])
        return pick(draw, inputs)
      },
      (state) => ({ open: popup.isOpen(state), view: popup.view(state, CLOSED) }),
      { inputs: 60, runs: 20 },
    )
  })
})
