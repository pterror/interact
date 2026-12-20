import { describe, expect, test } from 'bun:test'

import { bindings, defaultTiming } from '@pterror/interact-bindings/bindings'

import { checkPure } from '../../behavior/test/test-purity.js'
import { below, pick } from '../../behavior/test/test-random.js'
import { dialogBindings, dialogSyntax } from '../src/dialog-bindings.js'
import { dialog } from '../src/dialog.js'
import { runWithBindings } from '../src/run-with-bindings.js'

/** @import { View } from '@pterror/interact-behavior/view' */
/** @import { DialogInput, DialogParams } from '../src/dialog.js' */
/** @import { RendererInput } from '../src/run-with-bindings.js' */

/** @type {DialogParams} */
const OPEN = { alert: false, described: false, label: 'Settings', open: true, titled: false }

/**
 * A mouse press outside the dialog
 * @type {RendererInput}
 */
const PRESS = {
  alt: false,
  button: 0,
  ctrl: false,
  item: null,
  kind: 'mouse',
  meta: false,
  now: 0,
  part: null,
  phase: 'down',
  pointer: 1,
  shift: false,
  type: 'pointer',
  x: 0,
  y: 0,
}

/**
 * An open dialog run with its bindings
 * @returns {Readonly<{
 *   view: () => View,
 *   effects: unknown[],
 *   input: (input: RendererInput) => void,
 *   send: (input: DialogInput) => void,
 *   params: (params: DialogParams) => void,
 * }>} The run
 */
function started() {
  /** @type {View[]} */
  const views = []
  /** @type {unknown[]} */
  const effects = []
  const [bound] = bindings.init({ ...defaultTiming, syntax: { ...dialogSyntax, mac: false }, tables: [dialogBindings] })
  const run = runWithBindings({
    bindings,
    bound,
    effect: (effect) => {
      effects.push(effect)
    },
    implementations: {},
    now: () => 0,
    params: OPEN,
    schedule: () => () => {},
    view: (view) => {
      views.push(view)
    },
    widget: dialog,
  })
  return {
    effects,
    input: (input) => {
      run.input(input)
    },
    params: (params) => {
      run.params(params)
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

describe('the dialog', () => {
  test('is a modal popup holding the app’s content, hidden while closed, with focus while open', () => {
    const [state] = dialog.init(OPEN)
    const view = dialog.view(state, OPEN)
    expect(view.root.role).toBe('dialog')
    expect(view.root.aria).toEqual({ describedby: null, label: 'Settings', labelledby: null, modal: true })
    expect(view.root.popup?.modal).toBe(true)
    expect(view.root.content).toEqual([{ slot: 'default' }])
    expect(view.focus).toEqual({ item: null, part: 'dialog' })
    const [shut] = dialog.init({ ...OPEN, open: false })
    expect(dialog.view(shut, OPEN).root.hidden).toBe(true)
    expect(dialog.view(shut, OPEN).focus).toBe(null)
  })

  test('titled and described, it is named by its title part and described by its description part', () => {
    const params = { ...OPEN, described: true, titled: true }
    const [state] = dialog.init(params)
    const { root } = dialog.view(state, params)
    expect(root.aria).toEqual({
      describedby: { item: null, part: 'description' },
      label: null,
      labelledby: { item: null, part: 'title' },
      modal: true,
    })
    const held = root.content.map((content) =>
      'part' in content ? { content: content.part.content, id: content.part.id } : content,
    )
    expect(held).toEqual([
      { content: [{ slot: 'title' }], id: 'title' },
      { content: [{ slot: 'description' }], id: 'description' },
      { slot: 'default' },
    ])
  })

  test('an alert dialog has the role alertdialog, modal too', () => {
    const params = { ...OPEN, alert: true, described: true }
    const [state] = dialog.init(params)
    const { root } = dialog.view(state, params)
    expect(root.role).toBe('alertdialog')
    expect(root.aria['modal']).toBe(true)
    expect(root.aria['describedby']).toEqual({ item: null, part: 'description' })
  })

  test('focus on its title stays there, in it', () => {
    const run = started()
    run.input({ part: { item: null, part: 'title' }, type: 'focused' })
    expect(run.view().focus).toEqual({ item: null, part: 'title' })
  })

  test('new parameters rename it', () => {
    const run = started()
    run.params({ ...OPEN, label: 'Preferences' })
    expect(run.view().root.aria['label']).toBe('Preferences')
  })

  test('Escape closes it, a change to `open` the app settles; a press inside does nothing, one outside closes', () => {
    const run = started()
    run.input({ part: { item: null, part: 'dialog' }, type: 'focused' })
    run.input({ ...PRESS, part: 'dialog' })
    expect(run.effects).toEqual([])
    const key = {
      alt: false,
      code: 'Escape',
      ctrl: false,
      key: 'Escape',
      meta: false,
      now: 0,
      repeat: false,
      shift: false,
    }
    run.input({ ...key, type: 'keyDown' })
    expect(run.view().root.hidden).toBe(true)
    expect(run.effects).toEqual([{ id: 1, op: { set: false }, type: 'change', value: 'open' }])
    run.send({ id: 1, type: 'rejected', value: 'open' })
    expect(run.view().root.hidden).toBe(false)
    run.input(PRESS)
    expect(run.view().root.hidden).toBe(true)
  })

  test('C2: step, view and reader are pure', () => {
    checkPure(
      dialog,
      () => dialog.init(OPEN),
      (draw) => {
        const inputs = /** @type {readonly DialogInput[]} */ ([
          { command: 'close', item: null, now: 0, text: '', type: 'command' },
          { part: pick(draw, ['dialog', null]), phase: pick(draw, ['down', 'up']), type: 'pointer' },
          { open: below(draw, 2) === 0, type: 'value' },
          { id: 1 + below(draw, 4), type: pick(draw, /** @type {const} */ (['confirmed', 'rejected'])), value: 'open' },
          { part: pick(draw, [null, { item: null, part: 'dialog' }]), type: 'focused' },
        ])
        return pick(draw, inputs)
      },
      (state) => ({ open: dialog.isOpen(state), view: dialog.view(state, OPEN) }),
      { inputs: 60, runs: 20 },
    )
  })
})
