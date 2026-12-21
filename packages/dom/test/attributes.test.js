import { describe, expect, test } from 'bun:test'

import { part } from '@pterror/interact-behavior/view'

import { anchorName, anchorsOf, attributesOf, childrenOf, idOf } from '../src/attributes.js'

/** @import { Part } from '@pterror/interact-behavior/view' */

const NAMING = { outside: { label: 'field-label' }, prefix: 'w' }
const CONTEXT = { anchor: false, focused: false, naming: NAMING, shadow: false }

/**
 * @param {Part['geometry']} geometry - Where a part is
 * @returns {unknown} Its style attribute
 */
function styleOf(geometry) {
  return attributesOf({ ...part('range', 'range', null), geometry }, CONTEXT).at(-1)
}

describe('ids', () => {
  test('are the prefix, the part id and the item, typed', () => {
    expect(idOf({ item: null, part: 'listbox' }, NAMING)).toBe('w-listbox')
    expect(idOf({ item: 'a b', part: 'option' }, NAMING)).toBe('w-option.sa%20b')
    expect(idOf({ item: 1, part: 'option' }, NAMING)).toBe('w-option.n1')
    expect(idOf({ item: '1', part: 'option' }, NAMING)).not.toBe(idOf({ item: 1, part: 'option' }, NAMING))
  })

  test('keep a part drawn once apart from a part drawn for an item', () => {
    expect(idOf({ item: 'x', part: 'option' }, NAMING)).not.toBe(idOf({ item: null, part: 'option-sx' }, NAMING))
    expect(idOf({ item: 'a.b', part: 'o' }, NAMING)).toBe('w-o.sa%2Eb')
  })

  test('of parts drawn once are the host’s where it gives them, references to them too', () => {
    const naming = { ...NAMING, parts: { listbox: 'choices', trigger: 'fruit' } }
    expect(idOf({ item: null, part: 'trigger' }, naming)).toBe('fruit')
    expect(idOf({ item: null, part: 'root' }, naming)).toBe('w-root')
    expect(idOf({ item: 'a', part: 'trigger' }, naming)).toBe('w-trigger.sa')
    expect(idOf({ item: null, part: 'toString' }, naming)).toBe('w-toString')
    const trigger = { ...part('trigger', 'trigger', null), aria: { controls: { item: null, part: 'listbox' } } }
    expect(attributesOf(trigger, { ...CONTEXT, naming }).slice(0, 2)).toEqual([
      ['id', 'fruit'],
      ['aria-controls', 'choices'],
    ])
  })
})

describe('attributesOf', () => {
  test('gives what a part means, in a fixed order, references resolved to ids', () => {
    /** @type {Part} */
    const option = {
      ...part('option', 'option', 'a'),
      aria: {
        controls: [
          { item: null, part: 'grid' },
          { item: 2, part: 'cell' },
        ],
        describedby: { outside: 'missing' },
        labelledby: { outside: 'label' },
        owns: { item: null, part: 'list' },
        posinset: 1,
        selected: true,
        setsize: null,
      },
      hidden: true,
      role: 'option',
      states: { selected: true },
      tabindex: -1,
    }
    expect(attributesOf(option, CONTEXT)).toEqual([
      ['id', 'w-option.sa'],
      ['role', 'option'],
      ['tabindex', '-1'],
      ['hidden', ''],
      ['aria-controls', 'w-grid w-cell.n2'],
      ['aria-labelledby', 'field-label'],
      ['aria-owns', 'w-list'],
      ['aria-posinset', '1'],
      ['aria-selected', 'true'],
      ['data-part', 'option'],
      ['data-selected', ''],
    ])
  })

  test('draws a button as a button, without its implicit role', () => {
    expect(attributesOf({ ...part('go', 'go', null), role: 'button' }, CONTEXT)).toEqual([
      ['id', 'w-go'],
      ['type', 'button'],
      ['data-part', 'go'],
    ])
  })

  test('in shadow DOM the hooks are a part attribute', () => {
    const shadow = { ...CONTEXT, shadow: true }
    expect(attributesOf({ ...part('go', 'go', null), states: { busy: true } }, shadow)).toEqual([
      ['id', 'w-go'],
      ['part', 'go busy'],
    ])
  })

  test('the part with focus in the view is autofocus, so server HTML carries it', () => {
    expect(attributesOf(part('go', 'go', null), { ...CONTEXT, focused: true })).toContainEqual(['autofocus', ''])
  })

  test('geometry is inline style: the place from the start edges, and the shift', () => {
    const placed = {
      ...part('card', 'card', 'a'),
      geometry: { rect: { height: 20, width: 40, x: 10, y: 30 }, span: null, translate: { x: -5, y: 6 } },
    }
    expect(attributesOf(placed, CONTEXT).at(-1)).toEqual([
      'style',
      'position: absolute; inset-inline-start: 10px; inset-block-start: 30px; inline-size: 40px; block-size: 20px; translate: -5px 6px',
    ])
  })

  test('a place with no width reaches the end edge of what holds it, and one with no height is its content’s', () => {
    const placed = {
      ...part('row', 'row', 'a'),
      geometry: { rect: { height: null, width: null, x: 0, y: 30 }, span: null, translate: null },
    }
    expect(attributesOf(placed, CONTEXT).at(-1)).toEqual([
      'style',
      'position: absolute; inset-inline-start: 0px; inset-block-start: 30px; inset-inline-end: 0',
    ])
  })

  test('a part holding placed parts is marked as what they are placed against, with no inline position, unless it is placed itself or a popup', () => {
    const row = {
      ...part('row', 'row', 'a'),
      geometry: { rect: { height: null, width: null, x: 0, y: 30 }, span: null, translate: null },
    }
    const body = { ...part('body', 'body', null), content: [{ text: 'rows' }, { part: row }] }
    expect(attributesOf(body, CONTEXT).at(-1)).toEqual(['style', '--interact-holds-places: 1'])
    const unplaced = { ...body, content: [{ part: part('row', 'row', 'a') }] }
    expect(attributesOf(unplaced, CONTEXT).map(([name]) => name)).not.toContain('style')
    const placed = { ...body, geometry: { rect: { height: 10, width: 10, x: 0, y: 0 }, span: null, translate: null } }
    expect(attributesOf(placed, CONTEXT).at(-1)?.[1]).not.toContain('holds-places')
    expect(attributesOf(placed, CONTEXT).at(-1)?.[1]).not.toContain('relative')
  })

  test('a span is placed along one axis as fractions of what holds it, from its start and to its end', () => {
    expect(styleOf({ rect: null, span: { axis: 'inline', end: 0.75, start: 0.25 }, translate: null })).toEqual([
      'style',
      'position: absolute; inset-inline-start: 25%; inset-inline-end: 25%',
    ])
    expect(styleOf({ rect: null, span: { axis: 'block', end: null, start: 0.5 }, translate: null })).toEqual([
      'style',
      'position: absolute; inset-block-start: 50%',
    ])
  })

  test('a popup is a manual popover placed against its anchor, which is named for it', () => {
    /** @type {Part} */
    const popup = {
      ...part('menu', 'menu', null),
      popup: {
        anchor: { item: null, part: 'trigger' },
        fallbacks: ['block-start', 'inline-end'],
        modal: false,
        side: 'block-end',
      },
    }
    const attributes = new Map(attributesOf(popup, CONTEXT))
    expect(attributes.get('popover')).toBe('manual')
    expect(attributes.get('style')).toBe(
      'position-anchor: --w-trigger; position-area: block-end span-inline-end; inset: auto; margin: 0; position-try-fallbacks: block-start span-inline-end, inline-end span-block-end',
    )
    const anchor = new Map(attributesOf(part('trigger', 'trigger', null), { ...CONTEXT, anchor: true }))
    expect(anchor.get('style')).toBe('anchor-name: --w-trigger')
    expect(
      anchorsOf({ focus: null, reveal: null, root: { ...part('root', 'root', null), content: [{ part: popup }] } }),
    ).toEqual(new Set(['trigger']))
  })

  test('a popup with no anchor is left in the middle, where the top layer puts it', () => {
    /** @type {Part} */
    const dialog = {
      ...part('dialog', 'dialog', null),
      popup: { anchor: null, fallbacks: [], modal: true, side: 'block-end' },
    }
    expect(new Map(attributesOf(dialog, CONTEXT)).has('style')).toBe(false)
  })

  test('anchor names escape what an identifier can’t hold', () => {
    expect(anchorName('w-option.sa%20b')).toBe(String.raw`--w-option\2e sa\25 20b`)
  })
})

describe('childrenOf', () => {
  test('runs of text are one text, empty runs none, items held', () => {
    const holder = {
      ...part('p', 'p', null),
      content: [
        { text: 'a' },
        { text: 'b' },
        { collection: 'c', item: 1 },
        { text: '' },
        { part: part('q', 'q', null) },
      ],
    }
    expect(childrenOf(holder)).toEqual([{ text: 'ab' }, { collection: 'c', item: 1 }, { part: part('q', 'q', null) }])
  })
})
