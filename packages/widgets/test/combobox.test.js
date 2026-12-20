import { describe, expect, test } from 'bun:test'

import { arrayWordFilter } from '@pterror/interact-behavior/array-word-filter'
import { indexItems } from '@pterror/interact-behavior/indexed-items'
import { indexedWordFilter } from '@pterror/interact-behavior/indexed-word-filter'
import { bindings, defaultTiming } from '@pterror/interact-bindings/bindings'

import { checkPure } from '../../behavior/test/test-purity.js'
import { below, pick } from '../../behavior/test/test-random.js'
import { comboboxBindings, comboboxSyntax } from '../src/combobox-bindings.js'
import { combobox } from '../src/combobox.js'
import { indexedCombobox, indexedComboboxImplementations } from '../src/indexed-combobox.js'
import { runWithBindings } from '../src/run-with-bindings.js'

/** @import { ItemId, Part, View } from '@pterror/interact-behavior/view' */
/** @import { IndexedItems } from '@pterror/interact-behavior/indexed-items' */
/** @import { ComboboxInput, ComboboxParams } from '../src/combobox.js' */

/** @typedef {Readonly<{ height: number }>} Rows */

const FRUIT = ['apple', 'apricot', 'banana', 'blackberry', 'cherry']

/**
 * @param {ItemId | null} value - The option chosen
 * @param {readonly ItemId[]} options - The options
 * @returns {ComboboxParams<IndexedItems, Rows>} A combobox of the options (the fruit, when not given)
 */
function paramsOf(value, options = FRUIT) {
  return {
    collection: indexItems(options),
    count: options.length,
    disabled: false,
    end: 320,
    invalid: false,
    groupLabels: {},
    label: 'Fruit',
    layout: { height: 32 },
    overscan: 1,
    placeholder: null,
    readOnly: false,
    required: false,
    start: 0,
    value,
    width: 200,
  }
}

/**
 * @param {View} view - The combobox's view
 * @returns {Readonly<{ field: Part, list: Part }>} Its field and its listbox
 */
function partsOf(view) {
  const [field, list] = view.root.content.flatMap((content) => ('part' in content ? [content.part] : []))
  if (field === undefined || list === undefined) {
    throw new Error('No field or listbox')
  }
  return { field, list }
}

/**
 * @param {View} view - The combobox's view
 * @returns {readonly Part[]} The options drawn
 */
function optionsOf(view) {
  return partsOf(view)
    .list.content.flatMap((content) => ('part' in content ? [content.part] : []))
    .filter((one) => one.name === 'option')
}

/**
 * @param {View} view - The combobox's view
 * @returns {readonly (ItemId | null)[]} The options drawn, by their items
 */
function shownOf(view) {
  return optionsOf(view).map((one) => one.item)
}

/**
 * @param {View} view - The combobox's view
 * @returns {unknown} The option the field names as its active descendant
 */
function activeOf(view) {
  return partsOf(view).field.aria['activedescendant']
}

/**
 * A combobox run with its bindings, focused on its field
 * @param {ItemId | null} value - The option chosen at first
 * @param {readonly ItemId[]} options - The options (the fruit, when not given)
 * @returns {Readonly<{
 *   view: () => View,
 *   effects: unknown[],
 *   key: (pressed: string, alt?: boolean) => boolean,
 *   type: (text: string) => void,
 *   press: (part: string | null, item: ItemId | null) => void,
 *   focus: (part: string | null) => void,
 *   send: (input: ComboboxInput<IndexedItems, Rows>) => void,
 * }>} The run
 */
function started(value, options = FRUIT) {
  /** @type {View[]} */
  const views = []
  /** @type {unknown[]} */
  const effects = []
  const [bound] = bindings.init({
    ...defaultTiming,
    syntax: { ...comboboxSyntax, mac: false },
    tables: [comboboxBindings],
  })
  const run = runWithBindings({
    bindings,
    bound,
    effect: (effect) => {
      effects.push(effect)
    },
    implementations: {},
    now: () => 0,
    params: paramsOf(value, options),
    schedule: () => () => {},
    view: (view) => {
      views.push(view)
    },
    widget: indexedCombobox,
  })
  /** @type {(part: string | null) => void} */
  const focus = (part) => {
    run.input({ part: part === null ? null : { item: null, part }, type: 'focused' })
  }
  focus('field')
  /** @type {() => View} */
  const view = () => {
    const last = views.at(-1)
    if (last === undefined) {
      throw new Error('No view drawn')
    }
    return last
  }
  return {
    effects,
    focus,
    key: (pressed, alt = false) => {
      const code = pressed.length === 1 ? `Key${pressed.toUpperCase()}` : pressed
      const base = { alt, code, ctrl: false, key: pressed, meta: false, now: 0, repeat: false, shift: false }
      const consumed = run.input({ ...base, type: 'keyDown' })
      run.input({ ...base, type: 'keyUp' })
      return consumed
    },
    press: (part, item) => {
      const base = { alt: false, button: 0, ctrl: false, item, kind: 'mouse', meta: false, now: 0, part, pointer: 1 }
      run.input({ ...base, phase: 'down', shift: false, type: 'pointer', x: 0, y: 0 })
      run.input({ ...base, phase: 'up', shift: false, type: 'pointer', x: 0, y: 0 })
    },
    send: (input) => {
      run.send(input)
    },
    type: (text) => {
      run.input({
        composing: false,
        inputType: 'insertText',
        part: { item: null, part: 'field' },
        selection: { direction: 'none', end: text.length, start: text.length },
        type: 'edited',
        value: text,
      })
    },
    view,
  }
}

/**
 * @param {readonly unknown[]} effects - Effects made
 * @returns {readonly unknown[]} The changes to the value among them, by their ops
 */
function changesOf(effects) {
  return effects.flatMap((effect) =>
    typeof effect === 'object' && effect !== null && 'type' in effect && effect.type === 'change' && 'op' in effect
      ? [effect.op]
      : [],
  )
}

describe('the combobox', () => {
  test('is a combobox field with list autocomplete, controlling a listbox in a popup against it, named by its label', () => {
    const { field, list } = partsOf(started('banana').view())
    expect(field.role).toBe('combobox')
    expect(field.aria).toMatchObject({
      activedescendant: null,
      autocomplete: 'list',
      controls: { item: null, part: 'listbox' },
      describedby: { outside: 'description' },
      expanded: false,
      label: 'Fruit',
      labelledby: { outside: 'label' },
    })
    expect(field.field?.value).toBe('banana')
    expect(field.field?.autocomplete).toBe('off')
    expect(list.role).toBe('listbox')
    expect(list.hidden).toBe(true)
    expect(list.popup).toEqual({
      anchor: { item: null, part: 'field' },
      fallbacks: ['block-start'],
      modal: false,
      side: 'block-end',
    })
  })

  test('typing opens the listbox on the options with each word typed, the first suggested, focus staying in the field', () => {
    const run = started(null)
    run.type('AP')
    const { field, list } = partsOf(run.view())
    expect(field.aria['expanded']).toBe(true)
    expect(list.hidden).toBe(false)
    expect(shownOf(run.view())).toEqual(['apple', 'apricot'])
    expect(activeOf(run.view())).toBe(null)
    expect(optionsOf(run.view()).map((one) => one.aria['selected'])).toEqual([true, false])
    expect(optionsOf(run.view()).map((one) => one.aria['setsize'])).toEqual([2, 2])
    expect(run.effects).toContainEqual({ message: 'found', type: 'announce', values: { count: 2 } })
    run.type('b rr')
    expect(shownOf(run.view())).toEqual(['blackberry'])
    run.type('xyz')
    expect(shownOf(run.view())).toEqual([])
    expect(partsOf(run.view()).list.states['empty']).toBe(true)
  })

  test('tells the app each new query, the text typed, even one that finds no option', () => {
    const run = started(null)
    run.type('ap')
    run.type('xyz')
    const queries = run.effects.filter(
      (effect) => typeof effect === 'object' && effect !== null && 'type' in effect && effect.type === 'query',
    )
    expect(queries).toEqual([
      { query: 'ap', type: 'query' },
      { query: 'xyz', type: 'query' },
    ])
    const [first] = indexedCombobox.init(paramsOf(null))
    const [typed] = indexedCombobox.step(first, {
      composing: false,
      inputType: 'insertText',
      part: { item: null, part: 'field' },
      selection: { direction: 'none', end: 2, start: 2 },
      type: 'edited',
      value: 'ch',
    })
    expect([indexedCombobox.query(first), indexedCombobox.query(typed)]).toEqual(['', 'ch'])
  })

  test('Enter in the field accepts the suggestion: the value, its text in the field, the caret after, closed', () => {
    const run = started(null)
    run.type('ban')
    expect(run.key('Enter')).toBe(true)
    expect(changesOf(run.effects)).toEqual([{ items: ['banana'], type: 'replace' }])
    const { field, list } = partsOf(run.view())
    expect(field.field?.value).toBe('banana')
    expect(field.field?.selection).toEqual({ direction: 'none', end: 6, start: 6 })
    expect(list.hidden).toBe(true)
    expect(field.aria['expanded']).toBe(false)
  })

  test('Enter with the listbox closed is the platform’s', () => {
    const run = started('apple')
    expect(run.key('Enter')).toBe(false)
    expect(changesOf(run.effects)).toEqual([])
  })

  test('Down from the field opens it on the option after the suggestion, or the first, with visual focus in it', () => {
    const run = started(null)
    run.key('ArrowDown')
    expect(partsOf(run.view()).list.hidden).toBe(false)
    expect(activeOf(run.view())).toEqual({ item: 'apple', part: 'option' })
    expect(optionsOf(run.view())[0]?.states).toMatchObject({ active: true, focused: true })
    const typed = started(null)
    typed.type('a')
    typed.key('ArrowDown')
    expect(activeOf(typed.view())).toEqual({ item: 'apricot', part: 'option' })
  })

  test('Up from the field opens it on the last option', () => {
    const run = started(null)
    run.key('ArrowUp')
    expect(activeOf(run.view())).toEqual({ item: 'cherry', part: 'option' })
  })

  test('in the listbox, Down and Up move visual focus, and stay at the ends', () => {
    const run = started(null)
    run.key('ArrowDown')
    run.key('ArrowDown')
    expect(activeOf(run.view())).toEqual({ item: 'apricot', part: 'option' })
    run.key('ArrowUp')
    run.key('ArrowUp')
    expect(activeOf(run.view())).toEqual({ item: 'apple', part: 'option' })
    run.key('ArrowUp')
    run.key('ArrowUp')
    expect(activeOf(run.view())).toEqual({ item: 'apple', part: 'option' })
  })

  test('Enter in the listbox accepts the option with visual focus', () => {
    const run = started(null)
    run.key('ArrowUp')
    run.key('Enter')
    expect(changesOf(run.effects)).toEqual([{ items: ['cherry'], type: 'replace' }])
    expect(partsOf(run.view()).field.field?.value).toBe('cherry')
    expect(partsOf(run.view()).list.hidden).toBe(true)
  })

  test('Alt+Down opens it without moving visual focus; Alt+Up closes it, visual focus back in the field', () => {
    const run = started('banana')
    run.key('ArrowDown', true)
    expect(partsOf(run.view()).list.hidden).toBe(false)
    expect(activeOf(run.view())).toBe(null)
    run.key('ArrowDown')
    run.key('ArrowUp', true)
    expect(partsOf(run.view()).list.hidden).toBe(true)
    expect(activeOf(run.view())).toBe(null)
    expect(changesOf(run.effects)).toEqual([])
    expect(partsOf(run.view()).field.field?.value).toBe('banana')
  })

  test('Escape closes the listbox, visual focus back in the field, choosing nothing; closed, it clears the field', () => {
    const run = started('banana')
    run.key('ArrowDown')
    expect(run.key('Escape')).toBe(true)
    expect(partsOf(run.view()).list.hidden).toBe(true)
    expect(activeOf(run.view())).toBe(null)
    expect(partsOf(run.view()).field.field?.value).toBe('banana')
    run.key('Escape')
    expect(partsOf(run.view()).field.field?.value).toBe('')
    run.focus(null)
    expect(changesOf(run.effects)).toEqual([{ items: [], type: 'replace' }])
  })

  test('Left, Right, Home and End in the listbox give visual focus back to the field and go on to the platform', () => {
    for (const key of ['ArrowLeft', 'ArrowRight', 'Home', 'End']) {
      const run = started(null)
      run.type('b')
      run.key('ArrowDown')
      expect(activeOf(run.view())).toEqual({ item: 'blackberry', part: 'option' })
      expect(run.key(key)).toBe(false)
      expect(activeOf(run.view())).toBe(null)
      expect(partsOf(run.view()).list.hidden).toBe(false)
      expect(run.effects).not.toContainEqual({ type: 'keepDefault' })
    }
  })

  test('Left, Right, Home and End in the field are the platform’s', () => {
    const run = started('banana')
    for (const key of ['ArrowLeft', 'ArrowRight', 'Home', 'End']) {
      expect(run.key(key)).toBe(false)
    }
  })

  test('typing in the listbox is an edit: visual focus back in the field, the query the text', () => {
    const run = started(null)
    run.key('ArrowDown')
    run.type('ch')
    expect(activeOf(run.view())).toBe(null)
    expect(shownOf(run.view())).toEqual(['cherry'])
  })

  test('a press on an option accepts it, kept from taking focus off the field', () => {
    const run = started(null)
    run.type('b')
    run.press('option', 'blackberry')
    expect(run.effects).toContainEqual({ type: 'preventDefault' })
    expect(changesOf(run.effects)).toEqual([{ items: ['blackberry'], type: 'replace' }])
    expect(partsOf(run.view()).field.field?.value).toBe('blackberry')
    expect(partsOf(run.view()).list.hidden).toBe(true)
  })

  test('a press outside closes it, choosing nothing', () => {
    const run = started(null)
    run.key('ArrowDown')
    run.press(null, null)
    expect(partsOf(run.view()).list.hidden).toBe(true)
    expect(changesOf(run.effects)).toEqual([])
  })

  test('focus leaving with text typed and the listbox open accepts the suggestion', () => {
    const run = started(null)
    run.type('cher')
    run.focus(null)
    expect(changesOf(run.effects)).toEqual([{ items: ['cherry'], type: 'replace' }])
    expect(partsOf(run.view()).field.field?.value).toBe('cherry')
  })

  test('focus leaving with text that names no option goes back to the value’s text', () => {
    const run = started('apple')
    run.type('zz')
    run.focus(null)
    expect(changesOf(run.effects)).toEqual([])
    expect(partsOf(run.view()).field.field?.value).toBe('apple')
  })

  test('the value the app gives shows in the field, unless text is typed', () => {
    const run = started('apple')
    run.send({ items: ['cherry'], type: 'selected' })
    expect(partsOf(run.view()).field.field?.value).toBe('cherry')
    run.type('ba')
    run.send({ items: ['apple'], type: 'selected' })
    expect(partsOf(run.view()).field.field?.value).toBe('ba')
  })

  test('the app’s options change: the query finds among the new ones', () => {
    const run = started(null)
    run.type('a')
    run.send({ collection: indexItems(['grape', 'date']), count: 2, type: 'collection' })
    expect(shownOf(run.view())).toEqual(['grape', 'date'])
  })

  test('disabled or read-only, it takes no command and no edit opens it', () => {
    const run = started('apple')
    run.send({ params: { ...paramsOf('apple'), readOnly: true }, type: 'params' })
    run.key('ArrowDown')
    run.type('b')
    expect(partsOf(run.view()).list.hidden).toBe(true)
  })

  test('draws only the options near the listbox’s view', () => {
    const many = Array.from({ length: 1000 }, (_, at) => `item ${String(at)}`)
    const run = started(null, many)
    run.key('ArrowDown')
    const drawn = shownOf(run.view())
    expect(drawn.length).toBeLessThan(40)
    expect(drawn[0]).toBe('item 0')
    run.key('Escape')
    run.key('ArrowUp')
    expect(activeOf(run.view())).toEqual({ item: 'item 999', part: 'option' })
    expect(shownOf(run.view())).toContain('item 999')
  })

  test('a Filter let out is asked; a newer edit gives up the one out, and only its answer is taken', () => {
    const asking = combobox({ ...indexedComboboxImplementations, filter: null })
    const [first] = asking.init(paramsOf(null))
    /** @type {ComboboxInput<IndexedItems, Rows>} */
    const edit = {
      composing: false,
      inputType: 'insertText',
      part: { item: null, part: 'field' },
      selection: { direction: 'none', end: 1, start: 1 },
      type: 'edited',
      value: 'a',
    }
    const [asked, out] = asking.step(first, edit)
    const question = out.find((effect) => 'question' in effect && effect.question === 'filter')
    expect(question).toMatchObject({ query: 'a', question: 'filter' })
    const [again, more] = asking.step(asked, { ...edit, value: 'ch' })
    const id = question !== undefined && 'id' in question ? question.id : -1
    expect(more).toContainEqual({ cancel: id })
    const next = more.find((effect) => 'question' in effect && effect.question === 'filter')
    const nextId = next !== undefined && 'id' in next ? next.id : -1
    const [stale] = asking.step(again, {
      answer: id,
      more: false,
      value: { collection: indexItems(['apple']), count: 1 },
    })
    const [found] = asking.step(stale, {
      answer: nextId,
      more: false,
      value: { collection: indexItems(['cherry']), count: 1 },
    })
    expect(asking.active(found)).toBe('cherry')
    expect(asking.isOpen(found)).toBe(true)
  })

  test('the array Filter keeps the items with each word typed in their text, ignoring case, in order', () => {
    expect(arrayWordFilter(['Open recent', 'Record'], 'REC')).toEqual({
      collection: ['Open recent', 'Record'],
      count: 2,
    })
    expect(arrayWordFilter(['Open recent', 'Record'], 'op re')).toEqual({ collection: ['Open recent'], count: 1 })
    expect(arrayWordFilter([1, 12, 3], '1')).toEqual({ collection: [1, 12], count: 2 })
    expect(arrayWordFilter(['a', 'b'], '  ')).toEqual({ collection: ['a', 'b'], count: 2 })
    const tab = String.fromCodePoint(9)
    const ideographic = String.fromCodePoint(12_288)
    expect(arrayWordFilter(['北京 大学', '东京'], `京${ideographic}大${tab}`)).toEqual({
      collection: ['北京 大学'],
      count: 1,
    })
  })

  test('the indexed Filter finds in the order now, after moves, and indexes what it keeps', () => {
    const indexed = { ...indexItems(['ant', 'bee', 'ape']), moves: [{ from: 2, item: 'ape', to: 0 }] }
    const { collection, count } = indexedWordFilter(indexed, 'a')
    expect(count).toBe(2)
    expect(collection.items).toEqual(['ape', 'ant'])
    expect(collection.texts).toEqual(['ape', 'ant'])
    expect(collection.moves).toEqual([])
  })

  test('the listbox measured while closed keeps its view; measured open, it draws what fits', () => {
    const run = started(
      null,
      Array.from({ length: 100 }, (_, at) => `item ${String(at)}`),
    )
    run.send({ height: 0, item: null, part: 'listbox', type: 'measured', width: 0 })
    run.key('ArrowDown', true)
    const drawn = shownOf(run.view()).length
    expect(drawn).toBeGreaterThan(10)
    run.send({ height: 64, item: null, part: 'listbox', type: 'measured', width: 200 })
    expect(shownOf(run.view()).length).toBeLessThan(drawn)
    expect(shownOf(run.view()).length).toBeGreaterThan(1)
  })

  test('C2: step, view and readers are pure', () => {
    const params = paramsOf('apple')
    const commands = /** @type {const} */ (['next', 'previous', 'show', 'hide', 'accept', 'escape', 'toField', 'press'])
    checkPure(
      indexedCombobox,
      () => indexedCombobox.init(params),
      (draw) => {
        const inputs = /** @type {readonly ComboboxInput<IndexedItems, Rows>[]} */ ([
          { command: pick(draw, commands), item: pick(draw, [null, ...FRUIT]), now: 0, text: '', type: 'command' },
          {
            composing: false,
            inputType: 'insertText',
            part: { item: null, part: 'field' },
            selection: { direction: 'none', end: 1, start: 1 },
            type: 'edited',
            value: pick(draw, ['', 'a', 'b', 'ch', 'zz']),
          },
          { part: pick(draw, [null, { item: null, part: 'field' }]), type: 'focused' },
          {
            part: pick(draw, [null, 'field', 'listbox', 'option']),
            phase: pick(draw, ['down', 'up']),
            type: 'pointer',
          },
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
        active: indexedCombobox.active(state),
        open: indexedCombobox.isOpen(state),
        text: indexedCombobox.text(state),
        value: indexedCombobox.value(state),
        view: indexedCombobox.view(state, params),
      }),
      { inputs: 60, runs: 20 },
    )
  })
})
