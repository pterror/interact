import { describe, expect, test } from 'bun:test'

import { load } from './program.js'
import { describeReady } from './ready.js'

const ROOT = new URL('../../..', import.meta.url).pathname
const WIDGETS = `${ROOT}packages/widgets/`

describe('describeReady', () => {
  test('reads the listbox: its props and their kinds, its bound values, its parts and their states', () => {
    const { diagnostics, widgets } = describeReady(
      load(`${WIDGETS}tsconfig.json`),
      [`${WIDGETS}src/listbox-component.js`],
      () => '@pterror/interact-widgets/listbox-component',
    )
    expect(diagnostics).toEqual([])
    const [listbox] = widgets
    expect(listbox?.name).toBe('listbox')
    expect(listbox?.values).toEqual(['items', 'selected'])
    expect(listbox?.props).toContainEqual({ kind: 'string', name: 'label', optional: true })
    expect(listbox?.props).toContainEqual({ kind: 'boolean', name: 'multiple', optional: true })
    expect(listbox?.props).toContainEqual({ kind: 'other', name: 'items', optional: true })
    expect(listbox?.parts).toEqual([
      { name: 'option', perItem: true, role: 'option', states: ['active', 'disabled', 'selected'] },
      { name: 'listbox', perItem: false, role: 'listbox', states: ['failed'] },
    ])
  })

  test('reads the full listbox, whose features add parts and states', () => {
    const { diagnostics, widgets } = describeReady(
      load(`${WIDGETS}tsconfig.json`),
      [`${WIDGETS}src/full-listbox-component.js`],
      () => '@pterror/interact-widgets/full-listbox-component',
    )
    expect(diagnostics).toEqual([])
    const [listbox] = widgets
    expect(listbox?.name).toBe('fullListbox')
    expect(listbox?.values).toEqual(['items', 'selected'])
    expect(listbox?.props).toContainEqual({ kind: 'number', name: 'rowHeight', optional: true })
    expect(listbox?.parts).toEqual([
      {
        name: 'option',
        perItem: true,
        role: 'option',
        states: ['active', 'disabled', 'displaced', 'dragging', 'selected'],
      },
      { name: 'sizer', perItem: false, role: 'none', states: [] },
      { name: 'listbox', perItem: false, role: 'listbox', states: ['dragging', 'failed', 'typing'] },
    ])
  })

  test('reports a module that describes no ready widget', () => {
    const { diagnostics } = describeReady(load(`${WIDGETS}tsconfig.json`), [`${WIDGETS}src/listbox.js`], String)
    expect(diagnostics).toHaveLength(1)
  })
})
