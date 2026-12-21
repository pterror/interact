import { describe, expect, test } from 'bun:test'

import { indexGroupedOptions } from '@pterror/interact-behavior/indexed-items'
import { indexedWordFilter } from '@pterror/interact-behavior/indexed-word-filter'
import { rows } from '@pterror/interact-behavior/rows'

import { indexedCombobox } from '../src/indexed-combobox.js'
import { indexedFullListbox } from '../src/indexed-full-listbox.js'
import { indexedListbox } from '../src/indexed-listbox.js'
import { indexedSelect } from '../src/indexed-select.js'
import { groupRuns, groupedExtent, groupedPlace, groupedRanksIn } from '../src/listbox-groups.js'

/** @import { Content, ItemId, Part, View } from '@pterror/interact-behavior/view' */

/** The fruit, in two groups with an ungrouped one first */
const OPTIONS = [
  { disabled: false, group: '', id: 'any', label: 'Any' },
  { disabled: false, group: 'citrus', id: 'lemon', label: 'Lemon' },
  { disabled: false, group: 'citrus', id: 'lime', label: 'Lime' },
  { disabled: false, group: 'berry', id: 'cherry', label: 'Cherry' },
  { disabled: true, group: 'berry', id: 'currant', label: 'Currant' },
]

const LABELS = { citrus: 'Citrus' }

const collection = indexGroupedOptions(OPTIONS)

/**
 * @param {readonly Content[]} content - Content
 * @returns {readonly Part[]} The parts among it
 */
function partsIn(content) {
  return content.flatMap((one) => ('part' in one ? [one.part] : []))
}

/**
 * @param {Part} list - A listbox
 * @returns {readonly unknown[]} What it holds, an option by its item and a group by its header's text and options
 */
function shape(list) {
  return partsIn(list.content)
    .filter((one) => one.name !== 'sizer')
    .map((one) => {
      if (one.role !== 'group') {
        return one.item
      }
      const [header, ...options] = partsIn(one.content)
      return {
        [String(header?.content.map((content) => ('text' in content ? content.text : '')).join(''))]: options.map(
          (option) => option.item,
        ),
      }
    })
}

/**
 * @param {Part} list - A listbox
 * @param {string} name - A part's name
 * @returns {readonly Part[]} Its parts of that name, however deep
 */
function named(list, name) {
  return partsIn(list.content).flatMap((one) => [...(one.name === name ? [one] : []), ...named(one, name)])
}

describe('option groups', () => {
  test('runs follow the order shown, and a header takes the row before its run’s first option', () => {
    const runs = groupRuns({ group: (_c, item) => (item === 'a' ? '' : String(item).slice(0, 1)) }, null, [
      'a',
      'b1',
      'b2',
      'c1',
      'b3',
    ])
    expect(runs).toEqual([
      { group: '', start: 0 },
      { group: 'b', start: 1 },
      { group: 'c', start: 3 },
      { group: 'b', start: 4 },
    ])
    const layout = { height: 10 }
    expect([0, 1, 2, 3, 4].map((rank) => groupedPlace(rows, layout, runs, rank).y)).toEqual([0, 20, 30, 50, 70])
    expect(groupedExtent(rows, layout, runs, 5).height).toBe(80)
    // The rows 1 to 4 (pixels 10 to 50) are the first header, two options and the second header
    expect(groupedRanksIn(rows, layout, runs, 10, 50, 5)).toEqual({ from: 1, to: 3 })
    expect(groupedRanksIn(rows, layout, runs, 0, 80, 5)).toEqual({ from: 0, to: 5 })
  })

  test('the combobox draws each run of a group in a group labelled by its header, in rows of its own', () => {
    const [state] = indexedCombobox.init({
      collection,
      count: OPTIONS.length,
      disabled: false,
      end: 320,
      groupLabels: LABELS,
      invalid: false,
      label: 'Fruit',
      layout: { height: 10 },
      overscan: 1,
      placeholder: null,
      readOnly: false,
      required: false,
      start: 0,
      value: null,
      width: 100,
    })
    /** @type {View} */
    const view = indexedCombobox.view(state, state.params)
    const [, list] = partsIn(view.root.content)
    if (list === undefined) {
      throw new Error('No listbox')
    }
    expect(shape(list)).toEqual(['any', { Citrus: ['lemon', 'lime'] }, { berry: ['cherry', 'currant'] }])
    const groups = named(list, 'group')
    const headers = named(list, 'header')
    // A group is placed from its header's row to its last option's, and what it holds is measured from it
    expect(groups.map((one) => [one.role, one.aria['labelledby'], one.geometry?.rect])).toEqual([
      ['group', { item: 1, part: 'header' }, { height: 30, width: null, x: 0, y: 10 }],
      ['group', { item: 2, part: 'header' }, { height: 30, width: null, x: 0, y: 40 }],
    ])
    expect(headers.map((one) => [one.id, one.item, one.role, one.geometry?.rect])).toEqual([
      ['header', 1, 'presentation', { height: 10, width: null, x: 0, y: 0 }],
      ['header', 2, 'presentation', { height: 10, width: null, x: 0, y: 0 }],
    ])
    expect(named(list, 'option').map((one) => [one.item, one.geometry?.rect?.y, one.aria['posinset']])).toEqual([
      ['any', 0, 1],
      ['lemon', 10, 2],
      ['lime', 20, 3],
      ['cherry', 10, 4],
      ['currant', 20, 5],
    ])
    const sizer = named(list, 'sizer')[0]
    expect(sizer?.geometry?.rect?.height).toBe(70)
  })

  test('a filter keeps each option’s group, and the groups follow what it found', () => {
    const found = indexedWordFilter(collection, 'l')
    expect(found.collection.groups).toEqual(['citrus', 'citrus'])
    const none = indexedWordFilter(collection, 'any')
    expect(none.collection.groups).toEqual([''])
  })

  test('the full listbox and the listbox draw groups too; arrows go on across them', () => {
    const fullParams = {
      active: null,
      collection,
      count: OPTIONS.length,
      end: 100,
      groupLabels: LABELS,
      label: 'Fruit',
      layout: { height: 10 },
      overscan: 1,
      pause: 500,
      selected: [],
      start: 0,
      threshold: 2,
      width: 100,
    }
    const [full] = indexedFullListbox.init(fullParams)
    const fullView = indexedFullListbox.view(full, fullParams)
    expect(shape(fullView.root)).toEqual(['any', { Citrus: ['lemon', 'lime'] }, { berry: ['cherry', 'currant'] }])
    const params = {
      active: 'any',
      collection,
      count: OPTIONS.length,
      groupLabels: LABELS,
      label: 'Fruit',
      multiple: false,
      selected: [],
    }
    const [plain] = indexedListbox.init(params)
    const [moved] = indexedListbox.step(plain, { command: 'next', item: null, now: 0, text: '', type: 'command' })
    const view = indexedListbox.view(moved, params)
    expect(shape(view.root)).toEqual(['any', { Citrus: ['lemon', 'lime'] }, { berry: ['cherry', 'currant'] }])
    expect(view.root.aria['activedescendant']).toEqual({ item: /** @type {ItemId} */ ('lemon'), part: 'option' })
    expect(named(view.root, 'header')[0]?.geometry).toBeNull()
  })

  test('the select draws groups in its listbox; arrows go on across them and the trigger shows the option alone', () => {
    const params = {
      collection,
      count: OPTIONS.length,
      disabled: false,
      groupLabels: LABELS,
      label: 'Fruit',
      pause: 500,
      value: 'lime',
    }
    const [closed] = indexedSelect.init(params)
    const [open] = indexedSelect.step(closed, { command: 'open', item: null, now: 0, text: '', type: 'command' })
    const [moved] = indexedSelect.step(open, { command: 'next', item: null, now: 0, text: '', type: 'command' })
    const view = indexedSelect.view(moved, params)
    const [trigger, list] = partsIn(view.root.content)
    expect(list && shape(list)).toEqual(['any', { Citrus: ['lemon', 'lime'] }, { berry: ['cherry', 'currant'] }])
    expect(trigger?.aria['activedescendant']).toEqual({ item: /** @type {ItemId} */ ('cherry'), part: 'option' })
    expect(trigger?.content).toEqual([{ collection: 'options', item: 'lime' }])
    expect(list && named(list, 'group').map((group) => group.aria['labelledby'])).toEqual([
      { item: 1, part: 'header' },
      { item: 2, part: 'header' },
    ])
  })
})
