import { describe, expect, test } from 'bun:test'

import { applySet } from '@pterror/interact-behavior/apply-set'
import { arrayItemsAt } from '@pterror/interact-behavior/array-items-at'
import { noneDisabled } from '@pterror/interact-behavior/none-disabled'
import { noneGrouped } from '@pterror/interact-behavior/none-grouped'

import { arrayListbox } from '../src/array-listbox.js'
import { listbox } from '../src/listbox.js'

/** @import { ItemId, Part, View } from '@pterror/interact-behavior/view' */
/** @import { Listbox, ListboxCommand, ListboxEffect, ListboxInput, ListboxParams, ListboxState } from '../src/listbox.js' */

/** @typedef {readonly ItemId[]} Items */

const ITEMS = ['apple', 'banana', 'cherry', 'date']

/**
 * @param {boolean} multiple - Whether any number of options can be selected
 * @returns {ListboxParams<Items>} The parameters of a listbox over the items, nothing active or selected
 */
function paramsOf(multiple) {
  return {
    active: null,
    collection: ITEMS,
    count: ITEMS.length,
    groupLabels: {},
    label: 'Fruit',
    multiple,
    selected: [],
  }
}

/** The listbox with every Neighbor question let out, for the host to answer */
const lateListbox = listbox({
  applySelection: applySet,
  disabled: noneDisabled,
  group: noneGrouped,
  itemsAt: arrayItemsAt,
  neighbor: null,
})

/**
 * Runs a listbox in a test: its state, the effects it made, and its view
 * @param {Listbox<Items>} widget - The listbox
 * @param {ListboxParams<Items>} params - Its parameters
 * @returns {Readonly<{
 *   send: (input: ListboxInput<Items>) => readonly ListboxEffect[],
 *   command: (command: ListboxCommand, item?: ItemId) => readonly ListboxEffect[],
 *   state: () => ListboxState<Items>,
 *   view: () => View,
 * }>} The run
 */
function drive(widget, params) {
  let [state] = widget.init(params)
  /**
   * @param {ListboxInput<Items>} input - An input
   * @returns {readonly ListboxEffect[]} What it made
   */
  const send = (input) => {
    const [next, effects] = widget.step(state, input)
    state = next
    return effects
  }
  return {
    command: (command, item) => send({ command, item: item ?? null, now: 0, text: '', type: 'command' }),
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
  return view.root.content.flatMap((one) => ('part' in one ? [one.part] : []))
}

/**
 * @param {View} view - A view
 * @returns {readonly ItemId[]} The options selected
 */
function selectedIn(view) {
  return optionsOf(view).flatMap((one) => (one.states['selected'] === true && one.item !== null ? [one.item] : []))
}

describe('the listbox', () => {
  test('draws every option, where the platform flows it, and names the active one as its active descendant', () => {
    const run = drive(arrayListbox, paramsOf(false))
    run.command('next')
    run.command('next')
    const view = run.view()
    expect(optionsOf(view).map((one) => [one.item, one.aria['posinset'], one.geometry])).toEqual([
      ['apple', 1, null],
      ['banana', 2, null],
      ['cherry', 3, null],
      ['date', 4, null],
    ])
    expect(view.root.aria['activedescendant']).toEqual({ item: 'banana', part: 'option' })
    expect(view.root.aria['multiselectable']).toBe(false)
    expect(view.reveal).toEqual({ item: 'banana', part: 'option' })
  })

  test('with one option at most, toggling one selects it alone, and each change goes to the app', () => {
    const run = drive(arrayListbox, paramsOf(false))
    expect(run.command('pick', 'banana')).toEqual([
      { id: 1, op: { items: ['banana'], type: 'replace' }, type: 'change', value: 'selection' },
    ])
    run.command('pick', 'date')
    expect(selectedIn(run.view())).toEqual(['date'])
    expect(run.command('selectAll')).toEqual([])
  })

  test('with any number, toggling adds and removes, and selecting all is announced', () => {
    const run = drive(arrayListbox, paramsOf(true))
    run.command('first')
    run.command('toggle')
    run.command('last')
    run.command('toggle')
    expect(selectedIn(run.view())).toEqual(['apple', 'date'])
    expect(run.command('selectAll')).toEqual([
      { message: 'selectedAll', type: 'announce', values: { count: 4 } },
      { id: 3, op: { items: ITEMS, type: 'replace' }, type: 'change', value: 'selection' },
    ])
  })

  test('shows the selection optimistically: a refused change leaves it, the app’s value stays', () => {
    const run = drive(arrayListbox, paramsOf(true))
    run.command('pick', 'banana')
    run.command('pick', 'cherry')
    run.send({ id: 1, type: 'rejected', value: 'selection' })
    expect(selectedIn(run.view())).toEqual(['cherry'])
    run.send({ items: ['cherry', 'date'], type: 'selected' })
    run.send({ id: 2, type: 'confirmed', value: 'selection' })
    expect(selectedIn(run.view())).toEqual(['cherry', 'date'])
  })

  test('lets its Neighbor questions out, and commands wait for their answers', () => {
    const run = drive(lateListbox, paramsOf(true))
    const [asked] = run.command('next')
    expect(asked).toEqual({ by: 1, from: null, id: 1, question: 'neighbor' })
    expect(run.command('toggle')).toEqual([])
    expect(run.send({ answer: 1, more: false, value: 'apple' })).toEqual([
      { id: 1, op: { items: ['apple'], type: 'add' }, type: 'change', value: 'selection' },
    ])
    run.command('next')
    run.command('toggle')
    run.send({ error: 'offline', failed: 2 })
    expect(run.view().root.states['failed']).toBe(true)
    expect(run.state().waiting).toEqual([])
    expect(selectedIn(run.view())).toEqual(['apple'])
  })

  test('takes a new collection from the app', () => {
    const run = drive(arrayListbox, paramsOf(false))
    run.send({ collection: ['fig', 'grape'], count: 2, type: 'collection' })
    run.command('last')
    expect(optionsOf(run.view()).map((one) => one.item)).toEqual(['fig', 'grape'])
    expect(run.view().root.aria['activedescendant']).toEqual({ item: 'grape', part: 'option' })
  })
})
