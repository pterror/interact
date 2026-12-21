import { describe, expect, test } from 'bun:test'

import { indexItems, indexOptions } from '@pterror/interact-behavior/indexed-items'
import { bindings, defaultTiming } from '@pterror/interact-bindings/bindings'

import { checkPure } from '../../behavior/test/test-purity.js'
import { below, pick } from '../../behavior/test/test-random.js'
import { indexedSelect } from '../src/indexed-select.js'
import { runWithBindings } from '../src/run-with-bindings.js'
import { selectBindings, selectSyntax } from '../src/select-bindings.js'

/** @import { ItemId, Part, View } from '@pterror/interact-behavior/view' */
/** @import { IndexedItems } from '@pterror/interact-behavior/indexed-items' */
/** @import { SelectInput, SelectParams } from '../src/select.js' */

const FRUIT = ['apple', 'banana', 'cherry']

/** Enough options to page through: 'o0' to 'o24' */
const MANY = Array.from({ length: 25 }, (_, at) => `o${String(at)}`)

/**
 * @param {ItemId | null} value - The option chosen
 * @param {readonly ItemId[]} options - The options
 * @returns {SelectParams<IndexedItems>} A select of the options (the fruit, when not given)
 */
function paramsOf(value, options = FRUIT) {
  return {
    collection: indexItems(options),
    count: options.length,
    disabled: false,
    groupLabels: {},
    label: 'Fruit',
    pause: 500,
    value,
  }
}

/**
 * @param {View} view - The select's view
 * @returns {readonly Part[]} Its trigger and its listbox
 */
function partsOf(view) {
  return view.root.content.flatMap((content) => ('part' in content ? [content.part] : []))
}

/**
 * @param {Part | undefined} list - The listbox
 * @returns {readonly Part[]} Its options
 */
function optionsOf(list) {
  return (list?.content ?? []).flatMap((content) => ('part' in content ? [content.part] : []))
}

/**
 * A select run with its bindings, focused on its trigger
 * @param {ItemId | null} value - The option chosen at first
 * @param {readonly ItemId[]} options - The options (the fruit, when not given)
 * @param {SelectParams<IndexedItems>} params - What it starts from (the options, when not given)
 * @returns {Readonly<{
 *   view: () => View,
 *   effects: unknown[],
 *   key: (pressed: string, alt?: boolean) => void,
 *   press: (part: string | null, item: ItemId | null) => void,
 *   focus: (part: string | null) => void,
 *   send: (input: SelectInput<IndexedItems>) => void,
 * }>} The run
 */
function started(value, options = FRUIT, params = paramsOf(value, options)) {
  /** @type {View[]} */
  const views = []
  /** @type {unknown[]} */
  const effects = []
  const [bound] = bindings.init({ ...defaultTiming, syntax: { ...selectSyntax, mac: false }, tables: [selectBindings] })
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
    widget: indexedSelect,
  })
  /** @type {(part: string | null) => void} */
  const focus = (part) => {
    run.input({ part: part === null ? null : { item: null, part }, type: 'focused' })
  }
  focus('trigger')
  /** @type {(pressed: string, alt?: boolean) => void} */
  const key = (pressed, alt = false) => {
    const code = pressed === ' ' ? 'Space' : pressed.length === 1 ? `Key${pressed.toUpperCase()}` : pressed
    const base = { alt, code, ctrl: false, key: pressed, meta: false, now: 0, repeat: false, shift: false }
    run.input({ ...base, type: 'keyDown' })
    run.input({ ...base, type: 'keyUp' })
  }
  /** @type {(part: string | null, item: ItemId | null) => void} */
  const press = (part, item) => {
    const base = { alt: false, button: 0, ctrl: false, item, kind: 'mouse', meta: false, now: 0, part, pointer: 1 }
    run.input({ ...base, phase: 'down', shift: false, type: 'pointer', x: 0, y: 0 })
    run.input({ ...base, phase: 'up', shift: false, type: 'pointer', x: 0, y: 0 })
  }
  return {
    effects,
    focus,
    send: run.send,
    key,
    press,
    view: () => {
      const last = views.at(-1)
      if (last === undefined) {
        throw new Error('No view drawn')
      }
      return last
    },
  }
}

describe('the select', () => {
  test('is a combobox trigger showing the option chosen, controlling a listbox in a popup against it', () => {
    const [state] = indexedSelect.init(paramsOf('banana'))
    const [trigger, list] = partsOf(indexedSelect.view(state, paramsOf('banana')))
    expect(trigger?.role).toBe('combobox')
    expect(trigger?.tabindex).toBe(0)
    expect(trigger?.aria['expanded']).toBe(false)
    expect(trigger?.aria['haspopup']).toBe('listbox')
    expect(trigger?.aria['controls']).toEqual({ item: null, part: 'listbox' })
    expect(trigger?.content).toEqual([{ collection: 'options', item: 'banana' }])
    expect(list?.role).toBe('listbox')
    expect(list?.hidden).toBe(true)
    expect(list?.popup?.anchor).toEqual({ item: null, part: 'trigger' })
    expect(optionsOf(list).map((option) => option.states['chosen'])).toEqual([false, true, false])
    expect(optionsOf(list).map((option) => option.aria['selected'])).toEqual([false, false, false])
  })

  test('shows the app’s default slot while no option is chosen', () => {
    const [state] = indexedSelect.init(paramsOf(null))
    expect(partsOf(indexedSelect.view(state, paramsOf(null)))[0]?.content).toEqual([{ slot: 'default' }])
  })

  test('opens on the option chosen, moves, and chooses with Enter, closing', () => {
    const run = started('banana')
    run.key('ArrowDown')
    const [trigger, list] = partsOf(run.view())
    expect(trigger?.aria['expanded']).toBe(true)
    expect(list?.hidden).toBe(false)
    expect(trigger?.aria['activedescendant']).toEqual({ item: 'banana', part: 'option' })
    run.key('ArrowDown')
    expect(partsOf(run.view())[0]?.aria['activedescendant']).toEqual({ item: 'cherry', part: 'option' })
    run.key('Enter')
    expect(partsOf(run.view())[1]?.hidden).toBe(true)
    expect(partsOf(run.view())[0]?.content).toEqual([{ collection: 'options', item: 'cherry' }])
    expect(run.effects).toEqual([
      { id: 1, op: { items: ['cherry'], type: 'replace' }, type: 'change', value: 'selection' },
    ])
  })

  test('Home and End open it on the first and last option; Escape closes without choosing', () => {
    const run = started(null)
    run.key('End')
    expect(partsOf(run.view())[0]?.aria['activedescendant']).toEqual({ item: 'cherry', part: 'option' })
    run.key('Home')
    expect(partsOf(run.view())[0]?.aria['activedescendant']).toEqual({ item: 'apple', part: 'option' })
    run.key('Escape')
    expect(partsOf(run.view())[1]?.hidden).toBe(true)
    expect(run.effects).toEqual([])
  })

  test('choosing the option already chosen tells the app nothing', () => {
    const run = started('apple')
    run.key(' ')
    run.key(' ')
    expect(partsOf(run.view())[1]?.hidden).toBe(true)
    expect(run.effects).toEqual([])
  })

  test('a press on the trigger opens it, and one on an option chooses it, kept from taking focus', () => {
    const run = started(null)
    run.press('trigger', null)
    expect(partsOf(run.view())[1]?.hidden).toBe(false)
    run.press('option', 'banana')
    expect(partsOf(run.view())[1]?.hidden).toBe(true)
    expect(run.effects).toEqual([
      { type: 'preventDefault' },
      { id: 1, op: { items: ['banana'], type: 'replace' }, type: 'change', value: 'selection' },
    ])
  })

  test('a press outside closes it without choosing', () => {
    const run = started(null)
    run.key('ArrowDown')
    run.press(null, null)
    run.focus(null)
    expect(partsOf(run.view())[1]?.hidden).toBe(true)
    expect(run.effects).toEqual([])
  })

  test('Tab (focus leaving the trigger) chooses the active option and closes', () => {
    const run = started(null)
    run.key('ArrowDown')
    run.key('ArrowDown')
    run.focus(null)
    expect(partsOf(run.view())[1]?.hidden).toBe(true)
    expect(run.effects).toEqual([
      { id: 1, op: { items: ['banana'], type: 'replace' }, type: 'change', value: 'selection' },
    ])
  })

  test('closed, Up opens it on the first option, Alt+Down on the one chosen; open, Alt+Up chooses and closes', () => {
    const run = started('cherry')
    run.key('ArrowUp')
    expect(partsOf(run.view())[0]?.aria['activedescendant']).toEqual({ item: 'apple', part: 'option' })
    run.key('Escape')
    run.key('ArrowDown', true)
    expect(partsOf(run.view())[0]?.aria['activedescendant']).toEqual({ item: 'cherry', part: 'option' })
    run.key('ArrowUp')
    expect(optionsOf(partsOf(run.view())[1]).map((option) => option.aria['selected'])).toEqual([false, true, false])
    run.key('ArrowUp', true)
    expect(partsOf(run.view())[1]?.hidden).toBe(true)
    expect(run.effects).toEqual([
      { id: 1, op: { items: ['banana'], type: 'replace' }, type: 'change', value: 'selection' },
    ])
  })

  test('Page Down and Page Up move ten options, or to the end', () => {
    const run = started(null, MANY)
    run.key('Enter')
    run.key('PageDown')
    expect(partsOf(run.view())[0]?.aria['activedescendant']).toEqual({ item: 'o10', part: 'option' })
    run.key('PageDown')
    run.key('PageDown')
    expect(partsOf(run.view())[0]?.aria['activedescendant']).toEqual({ item: 'o24', part: 'option' })
    run.key('PageUp')
    expect(partsOf(run.view())[0]?.aria['activedescendant']).toEqual({ item: 'o14', part: 'option' })
  })

  test('typing opens it on the first option matching, and goes on finding while it is open', () => {
    const run = started('apple')
    run.key('c')
    expect(partsOf(run.view())[1]?.hidden).toBe(false)
    expect(partsOf(run.view())[0]?.aria['activedescendant']).toEqual({ item: 'cherry', part: 'option' })
    expect(partsOf(run.view()).length).toBe(2)
    run.key('h')
    expect(partsOf(run.view())[0]?.aria['activedescendant']).toEqual({ item: 'cherry', part: 'option' })
    expect(run.view().root.states['typing']).toBe(true)
    const again = started(null)
    again.key('b')
    again.key('a')
    expect(partsOf(again.view())[0]?.aria['activedescendant']).toEqual({ item: 'banana', part: 'option' })
  })

  test('a disabled option says so; arrows, Home and End and typeahead reach it, Enter and a press don’t choose it, and typeahead reads labels', () => {
    const collection = indexOptions([
      { disabled: true, id: 'a', label: 'Apple' },
      { disabled: false, id: 'b', label: 'Banana' },
      { disabled: true, id: 'c', label: 'Cherry' },
      { disabled: false, id: 'd', label: 'Date' },
    ])
    const run = started('b', [], { ...paramsOf('b'), collection, count: 4 })
    const options = () => optionsOf(partsOf(run.view())[1])
    expect(options().map((option) => option.aria['disabled'])).toEqual([true, null, true, null])
    expect(options().map((option) => option.states['disabled'])).toEqual([true, false, true, false])
    run.key('ArrowDown')
    run.key('ArrowDown')
    expect(partsOf(run.view())[0]?.aria['activedescendant']).toEqual({ item: 'c', part: 'option' })
    run.key('Enter')
    expect(partsOf(run.view())[1]?.hidden).toBe(false)
    run.key('Home')
    expect(partsOf(run.view())[0]?.aria['activedescendant']).toEqual({ item: 'a', part: 'option' })
    run.press('option', 'c')
    expect(partsOf(run.view())[1]?.hidden).toBe(false)
    run.key('c')
    expect(partsOf(run.view())[0]?.aria['activedescendant']).toEqual({ item: 'c', part: 'option' })
    run.key('Escape')
    const typed = started('b', [], { ...paramsOf('b'), collection, count: 4 })
    typed.key('d')
    expect(partsOf(typed.view())[0]?.aria['activedescendant']).toEqual({ item: 'd', part: 'option' })
    expect(run.effects.filter((effect) => effect !== null && typeof effect === 'object' && 'op' in effect)).toEqual([])
  })

  test('disabled, it is out of the tab sequence, says so, closes, and takes no command until enabled again', () => {
    const run = started('apple')
    run.key('ArrowDown')
    run.send({ params: { ...paramsOf('apple'), disabled: true }, type: 'params' })
    const [trigger, list] = partsOf(run.view())
    expect(trigger?.aria['disabled']).toBe(true)
    expect(trigger?.tabindex).toBe(null)
    expect(trigger?.states['disabled']).toBe(true)
    expect(run.view().root.states['disabled']).toBe(true)
    expect(list?.hidden).toBe(true)
    run.key('ArrowDown')
    run.key('c')
    run.press('trigger', null)
    expect(partsOf(run.view())[1]?.hidden).toBe(true)
    run.send({ params: paramsOf('apple'), type: 'params' })
    expect(partsOf(run.view())[0]?.tabindex).toBe(0)
    run.key('ArrowDown')
    expect(partsOf(run.view())[1]?.hidden).toBe(false)
    expect(run.effects.filter((effect) => effect !== null && typeof effect === 'object' && 'op' in effect)).toEqual([])
  })

  test('C2: step, view and readers are pure', () => {
    const params = paramsOf('apple')
    const commands = /** @type {const} */ ([
      'open',
      'openFirst',
      'openLast',
      'next',
      'previous',
      'first',
      'last',
      'pageNext',
      'pagePrevious',
      'type',
      'choose',
      'press',
      'close',
    ])
    checkPure(
      indexedSelect,
      () => indexedSelect.init(params),
      (draw) => {
        const inputs = /** @type {readonly SelectInput<IndexedItems>[]} */ ([
          {
            command: pick(draw, commands),
            item: pick(draw, [null, ...FRUIT]),
            now: below(draw, 2000),
            text: pick(draw, ['a', 'b', 'c', ' ']),
            type: 'command',
          },
          { now: below(draw, 2000), type: 'time' },
          { part: pick(draw, [null, { item: null, part: 'trigger' }]), type: 'focused' },
          { part: pick(draw, [null, 'trigger', 'option']), phase: pick(draw, ['down', 'up']), type: 'pointer' },
          { items: FRUIT.filter(() => below(draw, 3) === 0), type: 'selected' },
          {
            id: 1 + below(draw, 4),
            type: pick(draw, /** @type {const} */ (['confirmed', 'rejected'])),
            value: 'selection',
          },
        ])
        return pick(draw, inputs)
      },
      (state) => ({
        active: indexedSelect.active(state),
        open: indexedSelect.isOpen(state),
        value: indexedSelect.value(state),
        view: indexedSelect.view(state, params),
      }),
      { inputs: 60, runs: 20 },
    )
  })
})
