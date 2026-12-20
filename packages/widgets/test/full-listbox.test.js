import { describe, expect, test } from 'bun:test'

import { indexOptions } from '@pterror/interact-behavior/indexed-items'

import { arrayFullListbox } from '../src/array-full-listbox.js'
import { indexedFullListbox } from '../src/indexed-full-listbox.js'
import { ITEMS, lateListbox, paramsFor } from './test-listbox.js'

/** @import { ItemId, Part, View } from '@pterror/interact-behavior/view' */
/** @import { FullListbox, FullListboxCommand, FullListboxEffect, FullListboxInput, FullListboxParams, FullListboxState } from '../src/full-listbox.js' */

/** @typedef {readonly ItemId[]} Items */
/** @typedef {Readonly<{ height: number }>} Rows */

const PARAMS = paramsFor(10, 100)

/**
 * Runs a listbox in a test: its state, the effects it made, and its view
 * @param {FullListbox<Items, Rows>} widget - The listbox
 * @param {FullListboxParams<Items, Rows>} [params] - Its parameters
 * @returns {Readonly<{
 *   send: (input: FullListboxInput<Items>) => readonly FullListboxEffect[],
 *   command: (command: FullListboxCommand, fields?: Partial<Readonly<{ item: ItemId, text: string, now: number }>>) =>
 *     readonly FullListboxEffect[],
 *   state: () => FullListboxState<Items, Rows>,
 *   view: () => View,
 *   made: readonly FullListboxEffect[],
 * }>} The run
 */
function drive(widget, params = PARAMS) {
  let [state, effects] = widget.init(params)
  /** @type {FullListboxEffect[]} */
  const made = [...effects]
  /**
   * @param {FullListboxInput<Items>} input - An input
   * @returns {readonly FullListboxEffect[]} What it made
   */
  const send = (input) => {
    ;[state, effects] = widget.step(state, input)
    made.push(...effects)
    return effects
  }
  return {
    command: (command, fields = {}) =>
      send({ command, item: fields.item ?? null, now: fields.now ?? 0, text: fields.text ?? '', type: 'command' }),
    made,
    send,
    state: () => state,
    view: () => widget.view(state, params),
  }
}

/**
 * @param {View} view - A view
 * @returns {readonly Part[]} The options drawn
 */
function optionsOf(view) {
  return view.root.content.flatMap((one) => ('part' in one && one.part.role === 'option' ? [one.part] : []))
}

/**
 * @param {View} view - A view
 * @param {ItemId} item - An option
 * @returns {Part | undefined} Its part, if it is drawn
 */
function optionOf(view, item) {
  return optionsOf(view).find((one) => one.item === item)
}

/**
 * @param {View} view - A view
 * @returns {readonly ItemId[]} The options drawn that are selected
 */
function selectedIn(view) {
  return optionsOf(view)
    .filter((one) => one.states['selected'] === true)
    .map((one) => one.item ?? '')
}

describe('the keyboard model', () => {
  test('arrows, Home, End and pages move the active option, which the listbox names and reveals', () => {
    const it = drive(arrayFullListbox)
    expect(it.view().root.aria['activedescendant']).toBeNull()
    it.command('next')
    expect(it.view().root.aria['activedescendant']).toEqual({ item: 'apple', part: 'option' })
    it.command('next')
    it.command('previous')
    expect(arrayFullListbox.active(it.state())).toBe('apple')
    it.command('pageNext')
    expect(arrayFullListbox.active(it.state())).toBe('clementine')
    it.command('last')
    expect(it.view().reveal).toEqual({ item: 'watermelon', part: 'option' })
    expect(optionOf(it.view(), 'watermelon')?.aria).toMatchObject({ posinset: 40, setsize: 40 })
    expect(optionOf(it.view(), 'watermelon')?.states['active']).toBe(true)
    it.command('first')
    expect(arrayFullListbox.active(it.state())).toBe('apple')
  })

  test('only the options near the view are drawn, and the active one wherever it is', () => {
    const it = drive(arrayFullListbox)
    expect(optionsOf(it.view()).map((one) => one.item)).toEqual(ITEMS.slice(0, 10))
    it.command('last')
    expect(optionsOf(it.view()).map((one) => one.item)).toEqual([...ITEMS.slice(0, 10), 'watermelon'])
    it.send({ byPerson: true, item: null, part: 'listbox', type: 'scrolled', x: 0, y: 200 })
    expect(optionsOf(it.view()).map((one) => one.item)).toEqual([...ITEMS.slice(15, 30), 'watermelon'])
    it.send({ height: 100, item: null, part: 'listbox', type: 'measured', width: 100 })
    expect(arrayFullListbox.drawn(it.state()).at(0)).toEqual({ item: 'gooseberry', rank: 10 })
  })

  test('Space toggles the active option, and the change goes to the app', () => {
    const it = drive(arrayFullListbox)
    it.command('next')
    expect(it.command('toggle')).toEqual([
      { id: 1, op: { from: 'apple', to: 'apple', type: 'add' }, type: 'change', value: 'selection' },
    ])
    expect(selectedIn(it.view())).toEqual(['apple'])
    expect(it.view().root.aria['multiselectable']).toBe(true)
    it.command('toggle')
    expect(selectedIn(it.view())).toEqual([])
  })

  test('Shift with arrows selects from the anchor to the active option, growing and shrinking', () => {
    const it = drive(arrayFullListbox)
    it.command('next')
    it.command('next')
    it.command('toggle')
    it.command('extendNext')
    it.command('extendNext')
    expect(selectedIn(it.view())).toEqual(['apricot', 'banana', 'blueberry'])
    it.command('extendPrevious')
    expect(selectedIn(it.view())).toEqual(['apricot', 'banana'])
    it.command('extendPrevious')
    it.command('extendPrevious')
    expect(selectedIn(it.view())).toEqual(['apple', 'apricot'])
    it.command('extendLast')
    expect(arrayFullListbox.isSelected(it.state(), 'watermelon')).toBe(true)
    expect(arrayFullListbox.isSelected(it.state(), 'apple')).toBe(false)
  })

  test('a press activates an option and toggles it; Shift with a press selects from the anchor to it', () => {
    const it = drive(arrayFullListbox)
    it.command('pick', { item: 'banana' })
    expect(arrayFullListbox.active(it.state())).toBe('banana')
    it.command('extendPick', { item: 'date' })
    expect(selectedIn(it.view())).toEqual(['banana', 'blueberry', 'cherry', 'clementine', 'date'])
  })

  test('select all selects every option and says so', () => {
    const it = drive(arrayFullListbox)
    expect(it.command('selectAll')).toEqual([
      { message: 'selectedAll', type: 'announce', values: { count: 40 } },
      {
        id: 1,
        op: { intervals: [{ from: null, selected: true, to: null }], type: 'replace' },
        type: 'change',
        value: 'selection',
      },
    ])
    expect(selectedIn(it.view())).toEqual(ITEMS.slice(0, 10))
  })

  test('disabled options say so, arrows reach them, and a toggle, a press, a range and select all pass over them', () => {
    const disabled = new Set(['apricot', 'blueberry'])
    const collection = indexOptions(ITEMS.map((id) => ({ disabled: disabled.has(id), id, label: id })))
    const [state] = indexedFullListbox.init({ ...PARAMS, collection })
    /** @type {FullListboxState<typeof collection, Rows>} */
    let now = state
    /** @type {FullListboxEffect[]} */
    const made = []
    /**
     * @param {FullListboxCommand} name - A command
     * @param {ItemId | null} [item] - Its option
     */
    const command = (name, item = null) => {
      const [next, effects] = indexedFullListbox.step(now, { command: name, item, now: 0, text: '', type: 'command' })
      now = next
      made.push(...effects)
    }
    const view = () => indexedFullListbox.view(now, { ...PARAMS, collection })
    expect(optionOf(view(), 'apricot')?.aria['disabled']).toBe(true)
    expect(optionOf(view(), 'apricot')?.states['disabled']).toBe(true)
    command('next')
    command('next')
    expect(indexedFullListbox.active(now)).toBe('apricot')
    command('toggle')
    expect(selectedIn(view())).toEqual([])
    command('pick', 'blueberry')
    expect(selectedIn(view())).toEqual([])
    command('pick', 'apple')
    command('extendPick', 'cherry')
    expect(selectedIn(view())).toEqual(['apple', 'banana', 'cherry'])
    command('selectAll')
    expect(selectedIn(view())).toEqual(ITEMS.slice(0, 10).filter((item) => !disabled.has(item)))
    expect(made).toContainEqual({ message: 'selectedAll', type: 'announce', values: { count: 38 } })
  })
})

describe('typeahead', () => {
  test('typed text finds the option it starts, repeating a letter cycles, and the prefix clears after a pause', () => {
    const it = drive(arrayFullListbox)
    expect(it.command('type', { now: 0, text: 'b' })).toContainEqual({ at: 500, type: 'setTimer' })
    expect(arrayFullListbox.active(it.state())).toBe('banana')
    expect(it.view().root.states['typing']).toBe(true)
    it.command('type', { now: 100, text: 'l' })
    expect(arrayFullListbox.active(it.state())).toBe('blueberry')
    it.send({ now: 700, type: 'time' })
    expect(it.view().root.states['typing']).toBe(false)
    it.command('type', { now: 800, text: 'b' })
    expect(arrayFullListbox.active(it.state())).toBe('banana')
    it.command('type', { now: 900, text: 'b' })
    expect(arrayFullListbox.active(it.state())).toBe('blueberry')
  })
})

describe('reordering', () => {
  test('Alt with arrows moves the active option, optimistically, and says where', () => {
    const it = drive(arrayFullListbox)
    it.command('next')
    expect(it.command('moveNext')).toEqual([
      { id: 1, op: { after: true, item: 'apple', target: 'apricot', type: 'reorder' }, type: 'change', value: 'order' },
      { message: 'moved', type: 'announce', values: { after: true, item: 'apple', target: 'apricot' } },
    ])
    expect(arrayFullListbox.order(it.state()).slice(0, 3)).toEqual(['apricot', 'apple', 'banana'])
    expect(
      optionsOf(it.view())
        .map((one) => one.item)
        .slice(0, 3),
    ).toEqual(['apricot', 'apple', 'banana'])
    it.command('moveLast')
    expect(arrayFullListbox.order(it.state()).at(-1)).toBe('apple')
    it.command('moveFirst')
    expect(arrayFullListbox.order(it.state()).at(0)).toBe('apple')
  })

  test('a change settles by id: a refused one leaves what shows, a confirmed one stays in the app’s value', () => {
    const it = drive(arrayFullListbox)
    it.command('next')
    it.command('moveNext')
    it.command('moveNext')
    expect(arrayFullListbox.order(it.state()).slice(0, 3)).toEqual(['apricot', 'banana', 'apple'])
    it.send({ id: 2, type: 'rejected', value: 'order' })
    expect(arrayFullListbox.order(it.state()).slice(0, 3)).toEqual(['apricot', 'apple', 'banana'])
    const confirmed = ['apricot', 'apple', ...ITEMS.slice(2)]
    it.send({ collection: confirmed, count: confirmed.length, type: 'collection' })
    it.send({ id: 1, type: 'confirmed', value: 'order' })
    expect(arrayFullListbox.order(it.state())).toEqual(confirmed)
  })

  test('a refused selection change leaves the selection without it', () => {
    const it = drive(arrayFullListbox)
    it.command('next')
    it.command('toggle')
    it.command('next')
    it.command('toggle')
    it.send({ id: 1, type: 'rejected', value: 'selection' })
    expect(selectedIn(it.view())).toEqual(['apricot'])
  })

  test('a drag moves the option with the pointer, the others make room, and the drop reorders it', () => {
    const it = drive(arrayFullListbox)
    /**
     * @param {'down' | 'move' | 'up'} phase - What happens
     * @param {number} y - Where, from the listbox's top
     * @returns {readonly FullListboxEffect[]} What it made
     */
    const pointer = (phase, y) =>
      it.send({ button: phase === 'move' ? -1 : 0, item: 'cherry', phase, pointer: 3, type: 'pointer', x: 5, y })
    expect(pointer('down', 45)).toEqual([{ pointer: 3, type: 'setPointerCapture' }])
    pointer('move', 12)
    const dragging = it.view()
    expect(dragging.root.states['dragging']).toBe(true)
    expect(optionOf(dragging, 'cherry')?.states['dragging']).toBe(true)
    expect(optionOf(dragging, 'cherry')?.geometry?.translate).toEqual({ x: 0, y: -33 })
    expect(optionOf(dragging, 'apricot')?.states['displaced']).toBe(true)
    expect(optionOf(dragging, 'apricot')?.geometry?.translate).toEqual({ x: 0, y: 10 })
    expect(optionOf(dragging, 'apple')?.states['displaced']).toBe(false)
    expect(pointer('up', 12)).toEqual([
      { pointer: 3, type: 'suppressActivation' },
      {
        id: 1,
        op: { after: false, item: 'cherry', target: 'apricot', type: 'reorder' },
        type: 'change',
        value: 'order',
      },
      { message: 'moved', type: 'announce', values: { after: false, item: 'cherry', target: 'apricot' } },
    ])
    expect(arrayFullListbox.order(it.state()).slice(0, 3)).toEqual(['apple', 'cherry', 'apricot'])
    expect(it.view().root.states['dragging']).toBe(false)
  })

  test('cancel calls off a drag', () => {
    const it = drive(arrayFullListbox)
    it.send({ button: 0, item: 'cherry', phase: 'down', pointer: 1, type: 'pointer', x: 5, y: 45 })
    it.send({ button: -1, item: 'apple', phase: 'move', pointer: 1, type: 'pointer', x: 5, y: 2 })
    expect(it.command('cancel')).toEqual([{ pointer: 1, type: 'suppressActivation' }])
    expect(it.view().root.states['dragging']).toBe(false)
  })
})

describe('questions that leave the widget', () => {
  test('leave under ids unique in the listbox, and their late answers reach the module that asked', () => {
    const it = drive(lateListbox)
    expect(it.made).toEqual([{ from: 0, id: 1, question: 'itemsAt', to: 10 }])
    it.command('next')
    it.command('type', { text: 'c' })
    expect(it.made.flatMap((one) => ('question' in one ? [one.question] : []))).toEqual(['itemsAt', 'neighbor'])
    it.send({ answer: 1, more: true, value: { from: 0, items: ['apple', 'apricot'] } })
    expect(optionsOf(it.view()).map((one) => one.item)).toEqual(['apple', 'apricot'])
    it.send({ answer: 2, more: false, value: 'apple' })
    const find = it.made.find((one) => 'question' in one && one.question === 'find')
    expect(find).toMatchObject({ from: 'apple', next: true, prefix: 'c' })
    it.send({ answer: find !== undefined && 'id' in find ? find.id : 0, more: false, value: 'cherry' })
    expect(lateListbox.active(it.state())).toBe('cherry')
    const ids = it.made.flatMap((one) => ('question' in one ? [one.id] : []))
    expect(new Set(ids).size).toBe(ids.length)
  })

  test('a command that reads the active option waits for the move before it, and those after it wait behind it', () => {
    const it = drive(lateListbox)
    it.send({ answer: 1, more: false, value: { from: 0, items: ITEMS.slice(0, 10) } })
    it.command('next')
    expect(it.command('toggle')).toEqual([])
    expect(it.command('next')).toEqual([])
    const landed = it.send({ answer: 2, more: false, value: 'apple' })
    expect(landed).toContainEqual({
      id: 1,
      op: { from: 'apple', to: 'apple', type: 'add' },
      type: 'change',
      value: 'selection',
    })
    expect(landed).toContainEqual({ by: 1, from: 'apple', id: 3, question: 'neighbor' })
  })

  test('an answer to a question given up changes nothing', () => {
    const it = drive(lateListbox)
    it.command('next')
    expect(it.command('cancel')).toContainEqual({ cancel: 2 })
    const before = it.state()
    it.send({ answer: 2, more: false, value: 'apple' })
    expect(it.state()).toEqual(before)
  })

  test('a failure reaches a reader and the view, and retrying asks again', () => {
    const it = drive(lateListbox)
    it.send({ error: 'offline', failed: 1 })
    expect(lateListbox.failed(it.state())).toBe('offline')
    expect(it.view().root.states['failed']).toBe(true)
    expect(it.command('retry')).toContainEqual({ from: 0, id: 2, question: 'itemsAt', to: 10 })
    it.send({ answer: 2, more: false, value: { from: 0, items: ITEMS.slice(0, 10) } })
    expect(lateListbox.failed(it.state())).toBeNull()
    expect(optionsOf(it.view())).toHaveLength(10)
  })
})
