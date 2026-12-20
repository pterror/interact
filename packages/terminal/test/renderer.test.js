import { describe, expect, test } from 'bun:test'

import { field, part } from '@pterror/interact-behavior/view'

import { terminalRenderer } from '../src/renderer.js'

/** @import { ItemId, Part, View } from '@pterror/interact-behavior/view' */
/** @import { KeyDown, PointerInput } from '../src/input.js' */
/** @import { TerminalOptions } from '../src/renderer.js' */

const ESC = '\u001B'

/**
 * A part named as its id, with fields over the defaults
 * @param {string} id - Its id and name
 * @param {Partial<Part>} fields - What it has
 * @param {ItemId | null} item - The item it is drawn for
 * @returns {Part} The part
 */
function p(id, fields = {}, item = null) {
  return { ...part(id, id, item), ...fields }
}

/**
 * @param {string} text - Text
 * @returns {Readonly<{ text: string }>} The content
 */
function t(text) {
  return { text }
}

/**
 * @param {Part} inner - A part
 * @returns {Readonly<{ part: Part }>} The content
 */
function c(inner) {
  return { part: inner }
}

/**
 * @param {Part} root - The root part
 * @param {Partial<View>} rest - Focus and reveal
 * @returns {View} The view
 */
function view(root, rest = {}) {
  return { focus: null, reveal: null, root, ...rest }
}

/**
 * A renderer writing to a list
 * @param {Partial<TerminalOptions>} options - Options over a 30×8 terminal with a status row
 * @returns {Readonly<{ r: ReturnType<typeof terminalRenderer>, writes: string[], reports: unknown[] }>} It, what it
 *   wrote, and what it reported
 */
function setUp(options = {}) {
  /** @type {string[]} */
  const writes = []
  /** @type {unknown[]} */
  const reports = []
  const r = terminalRenderer({
    columns: 30,
    report: (input) => {
      reports.push(input)
    },
    rows: 8,
    write: (text) => {
      writes.push(text)
    },
    ...options,
  })
  return { r, reports, writes }
}

/** No modifier held, at time 0 */
const STILL = { alt: false, ctrl: false, meta: false, now: 0, shift: false }

/**
 * A pointer press at a cell on a part
 * @type {Omit<PointerInput, 'item' | 'part'>}
 */
const press = {
  alt: false,
  button: 0,
  ctrl: false,
  kind: 'mouse',
  meta: false,
  now: 0,
  phase: 'down',
  pointer: 1,
  shift: false,
  type: 'pointer',
  x: 0,
  y: 0,
}

/**
 * Tab pressed
 * @type {KeyDown}
 */
const tab = {
  alt: false,
  code: 'Tab',
  ctrl: false,
  key: 'Tab',
  meta: false,
  now: 0,
  repeat: false,
  shift: false,
  type: 'keyDown',
}

/**
 * @param {string} name - The option that is active
 * @returns {View} Three options
 */
function drawn(name) {
  return view(
    p('list', {
      content: ['a', 'b', 'c'].map((one) =>
        c(p('option', { content: [t(one)], role: 'option', states: { active: one === name } }, one)),
      ),
    }),
  )
}

/**
 * @param {number} before - Lines drawn before the trigger
 * @param {boolean} modal - Whether the popup is modal
 * @returns {View} A trigger with a menu popup of two items under lines of text
 */
function withPopup(before, modal) {
  return view(
    p('root', {
      content: [
        ...Array.from({ length: before }, (_, at) => c(p('line', { content: [t(`line ${String(at)}`)] }, at))),
        c(p('trigger', { content: [t('Open')], role: 'button', tabindex: 0 })),
        c(p('after', { content: [t('after the trigger')], tabindex: 0 })),
        c(
          p('menu', {
            content: ['One', 'Three'].map((name) =>
              c(p('item', { content: [t(name)], role: 'menuitem', tabindex: 0 }, name)),
            ),
            popup: { anchor: { item: null, part: 'trigger' }, fallbacks: ['block-start'], modal, side: 'block-end' },
            role: 'menu',
          }),
        ),
      ],
    }),
  )
}

/**
 * @param {number | null} revealed - The line to reveal
 * @returns {View} Twenty lines
 */
function long(revealed) {
  return view(
    p('root', {
      content: Array.from({ length: 20 }, (_, at) => c(p('line', { content: [t(`line ${String(at)}`)] }, at))),
    }),
    { reveal: revealed === null ? null : { item: revealed, part: 'line' } },
  )
}

/**
 * A list whose rows are placed by their rects, with room for 30 though only those given are drawn
 * @param {readonly number[]} shown - The rows drawn
 * @param {number | null} revealed - The row to reveal
 * @returns {View} The view
 */
function placed(shown, revealed) {
  return view(
    p('list', {
      content: [
        c(p('sizer', { geometry: { rect: { height: 30, width: 0, x: 0, y: 0 }, span: null, translate: null } })),
        ...shown.map((at) =>
          c(
            p(
              'row',
              {
                content: [t(`row ${String(at)}`)],
                geometry: { rect: { height: 1, width: null, x: 0, y: at }, span: null, translate: null },
              },
              at,
            ),
          ),
        ),
      ],
    }),
    { reveal: revealed === null ? null : { item: revealed, part: 'row' } },
  )
}

describe('terminalRenderer: drawing by role', () => {
  test('draws controls with their marks, text inline, and containers line by line', () => {
    const { r } = setUp({ columns: 40, rows: 12, status: false })
    const options = ['Apple', 'Banana'].map((name, at) =>
      p('option', { aria: { selected: at === 1 }, content: [t(name)], role: 'option' }, name),
    )
    r.draw(
      view(
        p('root', {
          content: [
            c(p('title', { content: [t('Fruit')], role: 'heading' })),
            t('Pick '),
            c(p('em', { content: [t('one')] })),
            t(' now'),
            c(p('menu', { aria: { haspopup: 'menu' }, content: [t('Menu')], role: 'button' })),
            c(p('check', { aria: { checked: true }, content: [t('Ripe')], role: 'checkbox' })),
            c(p('radio', { aria: { checked: false }, content: [t('Raw')], role: 'radio' })),
            c(p('list', { content: options.map((one) => c(one)), role: 'listbox' })),
            c(
              p('tabs', {
                content: [
                  c(p('tab-a', { aria: { selected: true }, content: [t('A')], role: 'tab' })),
                  c(p('tab-b', { aria: { selected: false }, content: [t('B')], role: 'tab' })),
                ],
                role: 'tablist',
              }),
            ),
            c(p('gone', { content: [t('hidden')], hidden: true })),
            c(
              p('box', {
                aria: { labelledby: { item: null, part: 'box-title' } },
                content: [c(p('box-title', { content: [t('Sure?')] })), t('Really')],
                role: 'dialog',
              }),
            ),
          ],
        }),
      ),
    )
    expect(r.screen()).toEqual([
      'Fruit',
      'Pick one now',
      '[ Menu ▾ ]',
      '[x] Ripe',
      '( ) Raw',
      '  Apple',
      '✓ Banana',
      '[A]  B',
      '┌─ Sure? ┐',
      '│ Really │',
      '└────────┘',
      '',
    ])
  })

  test('cuts lines at the width, draws wide characters in two cells, and never writes control characters', () => {
    const { r, writes } = setUp({ columns: 6, rows: 3, status: false })
    r.draw(view(p('root', { content: [t('漢字abc\n'), t(`x${ESC}[31my`)] })))
    expect(r.screen()).toEqual(['漢字ab', 'x[31my', ''])
    expect(r.cellAt(1, 0)).toEqual({ ch: '', sgr: '' })
    expect(writes.join('')).not.toContain(`${ESC}[31m`)
  })

  test("draws an item with the app's text for it", () => {
    const { r } = setUp({ item: (id, collection) => `${collection}:${String(id)}`, status: false })
    r.draw(view(p('root', { content: [{ collection: 'fruit', item: 7 }] })))
    expect(r.screen()[0]).toBe('fruit:7')
  })
})

describe('terminalRenderer: styles', () => {
  test("styles a part from the app's table by its name and the states that hold, over what it inherits", () => {
    const { r } = setUp({
      status: false,
      styles: {
        list: { color: 4 },
        option: { bold: true },
        'option.active': { underline: true },
        'option.disabled': { bold: false },
      },
    })
    r.draw(
      view(
        p('list', {
          content: ['a', 'b', 'c'].map((name) =>
            c(
              p(
                'option',
                {
                  content: [t(name)],
                  role: 'option',
                  states: { active: name === 'b', disabled: name === 'c' ? true : null },
                },
                name,
              ),
            ),
          ),
          role: 'listbox',
        }),
      ),
    )
    expect(r.cellAt(2, 0)).toEqual({ ch: 'a', sgr: '1;34' })
    expect(r.cellAt(2, 1)).toEqual({ ch: 'b', sgr: '1;4;34' })
    expect(r.cellAt(2, 2)).toEqual({ ch: 'c', sgr: '34' })
  })

  test('writes colors from the palette and as RGB', () => {
    const { r, writes } = setUp({ status: false, styles: { a: { background: '#ff8000', color: 200 } } })
    r.draw(view(p('a', { content: [t('x')] })))
    expect(r.cellAt(0, 0)?.sgr).toBe('38;5;200;48;2;255;128;0')
    expect(writes.join('')).toContain(`${ESC}[0;38;5;200;48;2;255;128;0mx`)
  })

  test('lights the focused part and the active descendant it names, inverted', () => {
    const { r } = setUp({ status: false })
    const list = p('list', {
      aria: { activedescendant: { item: 'b', part: 'option' } },
      content: ['a', 'b'].map((name) => c(p('option', { content: [t(name)], role: 'option' }, name))),
      role: 'listbox',
      tabindex: 0,
    })
    r.draw(view(p('root', { content: [c(p('button', { content: [t('Go')], role: 'button', tabindex: 0 })), c(list)] })))
    expect(r.cellAt(2, 0)?.sgr).toBe('')
    expect(r.cellAt(2, 2)?.sgr).toBe('')
    r.draw(
      view(p('root', { content: [c(p('button', { content: [t('Go')], role: 'button', tabindex: 0 })), c(list)] }), {
        focus: { item: null, part: 'list' },
      }),
    )
    expect(r.cellAt(2, 1)?.sgr).toBe('')
    expect(r.cellAt(2, 2)).toEqual({ ch: 'b', sgr: '7' })
  })
})

describe('terminalRenderer: redrawing', () => {
  test('writes only the cells that changed', () => {
    const { r, writes } = setUp({ status: false, styles: { 'option.active': { inverse: true } } })
    r.draw(drawn('a'))
    writes.length = 0
    r.draw(drawn('a'))
    expect(writes).toEqual([])
    r.draw(drawn('c'))
    expect(writes).toEqual([`${ESC}[1;1H${ESC}[0m  a${ESC}[0m${ESC}[3;1H${ESC}[0;7m  c${ESC}[0m`])
  })
})

describe('terminalRenderer: popups', () => {
  test('draws a popup over the rest, below its anchor, its room filled', () => {
    const { r } = setUp({ rows: 6, status: false })
    r.draw(withPopup(0, false))
    expect(r.screen()).toEqual(['[ Open ]', 'One   the trigger', 'Three', '', '', ''])
    expect(r.hit(1, 1)).toEqual({ item: 'One', part: 'item' })
    expect(r.hit(3, 1)).toEqual({ item: null, part: 'menu' })
    expect(r.hit(5, 1)).toEqual({ item: null, part: 'after' })
  })

  test('puts a popup on a fallback side where its side has no room', () => {
    const { r } = setUp({ rows: 4, status: false })
    r.draw(withPopup(2, false))
    expect(r.screen()).toEqual(['One  0', 'Three1', '[ Open ]', 'after the trigger'])
  })

  test('makes everything outside a shown modal popup inert, and keeps Tab inside it', () => {
    const { r, reports } = setUp({ rows: 6, status: false })
    r.draw(withPopup(0, true))
    expect(r.hit(0, 0)).toBeNull()
    expect(r.hit(1, 1)).toEqual({ item: 'One', part: 'item' })
    expect(r.defaultAction({ ...press, item: null, part: null })).toBe(false)
    r.focusNext(1)
    r.focusNext(1)
    r.focusNext(1)
    expect(reports).toEqual([
      { part: { item: 'One', part: 'item' }, type: 'focused' },
      { part: { item: 'Three', part: 'item' }, type: 'focused' },
      { part: { item: 'One', part: 'item' }, type: 'focused' },
    ])
  })
})

describe('terminalRenderer: what the terminal does itself', () => {
  const form = view(
    p('root', {
      content: [
        c(p('name', { content: [t('Ann')], role: 'textbox', tabindex: 0 })),
        c(p('later', { content: [t('Later')], role: 'button', tabindex: 0 })),
        c(p('first', { content: [t('First')], role: 'button', tabindex: 2 })),
        c(p('row', { content: [c(p('label', { content: [t('in a row')] }))], tabindex: -1 })),
        c(p('plain', { content: [t('plain')] })),
      ],
    }),
  )

  test('Tab moves focus through positive tabindex first, then tree order, and reports it', () => {
    const { r, reports } = setUp()
    r.draw(form)
    expect(r.defaultAction(tab)).toBe(true)
    expect(r.defaultAction(tab)).toBe(true)
    expect(r.defaultAction({ ...tab, shift: true })).toBe(true)
    expect(r.defaultAction({ ...tab, ctrl: true })).toBe(false)
    expect(reports).toEqual([
      { part: { item: null, part: 'first' }, type: 'focused' },
      { part: { item: null, part: 'name' }, type: 'focused' },
      { part: { item: null, part: 'first' }, type: 'focused' },
    ])
    expect(r.cellAt(2, 2)).toEqual({ ch: 'F', sgr: '7' })
  })

  test("a view's focus is what is drawn: focus the widget doesn't take back is put where the view says", () => {
    const { r } = setUp()
    r.draw(form)
    r.focusNext(1)
    expect(r.cellAt(2, 2)?.sgr).toBe('7')
    r.draw(form)
    expect(r.cellAt(2, 2)?.sgr).toBe('')
  })

  test('a primary press focuses the focusable part pressed or around it, and a press on nothing focusable blurs', () => {
    const { r, reports } = setUp()
    r.draw(form)
    expect(r.hit(1, 3)).toEqual({ item: null, part: 'label' })
    r.defaultAction({ ...press, item: null, part: 'label', y: 3 })
    r.defaultAction({ ...press, button: 2, item: null, part: 'later', y: 1 })
    r.defaultAction({ ...press, item: null, part: 'plain', y: 4 })
    expect(reports).toEqual([
      { part: { item: null, part: 'row' }, type: 'focused' },
      { part: null, type: 'focused' },
    ])
  })

  test('a character typed into a focused text box is text', () => {
    const { r, reports } = setUp()
    r.draw({ ...form, focus: { item: null, part: 'name' } })
    expect(r.defaultAction({ ...tab, code: 'Unidentified', key: 'é' })).toBe(true)
    expect(r.defaultAction({ ...tab, code: 'ArrowLeft', key: 'ArrowLeft' })).toBe(false)
    expect(reports).toEqual([{ now: 0, text: 'é', type: 'text' }])
  })
})

describe('terminalRenderer: reveal and scrolling', () => {
  test('scrolls the least that brings the revealed part into view, when it changes', () => {
    const { r } = setUp({ rows: 5 })
    r.draw(long(10))
    expect(r.screen()).toEqual(['line 7', 'line 8', 'line 9', 'line 10', ''])
    expect(r.hit(0, 3)).toEqual({ item: 10, part: 'line' })
    expect(r.defaultAction({ ...STILL, dx: 0, dy: 3, item: null, part: null, type: 'wheel' })).toBe(true)
    r.draw(long(10))
    expect(r.screen()[0]).toBe('line 10')
    r.draw(long(2))
    expect(r.screen()[0]).toBe('line 2')
  })

  test('reveals a part when it first appears', () => {
    const { r } = setUp({ rows: 5 })
    r.draw(view(p('root'), { reveal: { item: 15, part: 'line' } }))
    r.draw(long(15))
    expect(r.screen()[3]).toBe('line 15')
  })
})

describe('terminalRenderer: placed parts', () => {
  test('draws a part at its rect, from the part that holds it, shifted by its translate', () => {
    const { r } = setUp({ status: false })
    r.draw(
      view(
        p('root', {
          content: [
            t('board'),
            c(
              p('card', {
                content: [t('card')],
                geometry: { rect: { height: 1, width: 6, x: 2, y: 1 }, span: null, translate: { x: 1, y: 1 } },
              }),
            ),
          ],
        }),
      ),
    )
    expect(r.screen().slice(0, 3)).toEqual(['board', '', '   card'])
  })

  test('a rect with no width reaches the end of what holds it, and one with no height is its content’s', () => {
    const { r } = setUp({ columns: 10, status: false })
    r.draw(
      view(
        p('root', {
          content: [
            c(
              p('row', {
                content: [t('row')],
                geometry: { rect: { height: null, width: null, x: 2, y: 0 }, span: null, translate: null },
                states: { active: true },
              }),
            ),
          ],
        }),
      ),
    )
    expect(r.hit(9, 0)).toEqual({ item: null, part: 'row' })
    expect(r.hit(1, 0)).toBeNull()
    expect(r.hit(2, 1)).toBeNull()
  })

  test('reveals a placed part, and reports scrolling: by the renderer, then by a person', () => {
    const { r, reports } = setUp({ rows: 5, status: false })
    r.draw(placed([0, 1, 2, 20], 20))
    expect(r.screen()).toEqual(['', '', '', '', 'row 20'])
    expect(r.defaultAction({ ...STILL, dx: 0, dy: 3, item: null, part: null, type: 'wheel' })).toBe(true)
    expect(reports).toEqual([
      { byPerson: false, item: null, part: 'list', type: 'scrolled', x: 0, y: 16 },
      { byPerson: true, item: null, part: 'list', type: 'scrolled', x: 0, y: 19 },
    ])
  })

  test('when measuring, reports the root’s room on the screen, each part’s extent, and the terminal’s size', () => {
    const { r, reports } = setUp({ columns: 12, measure: true, rows: 5, status: false })
    r.draw(placed([0], null))
    r.draw(placed([0], null))
    r.resize(14, 6)
    expect(reports).toEqual([
      { height: 5, item: null, part: 'list', type: 'measured', width: 12 },
      { height: 30, item: null, part: 'sizer', type: 'measured', width: 0 },
      { height: 1, item: 0, part: 'row', type: 'measured', width: 12 },
      { height: 6, type: 'resized', width: 14 },
      { height: 6, item: null, part: 'list', type: 'measured', width: 14 },
      { height: 1, item: 0, part: 'row', type: 'measured', width: 14 },
    ])
  })
})

describe('terminalRenderer: announcements', () => {
  test("shows an announcement on the status row, in the app's words", () => {
    const { r } = setUp({ messages: { chosen: (values) => `Chose ${String(values['item'])}` }, rows: 3 })
    r.draw(view(p('root', { content: [t('x')] })))
    r.announce({ message: 'chosen', values: { item: 'Fig' } })
    expect(r.screen()).toEqual(['x', '', 'Chose Fig'])
    expect(r.cellAt(0, 2)).toEqual({ ch: 'C', sgr: '2' })
    r.announce({ message: 'unworded', values: {} })
    expect(r.screen()[2]).toBe('unworded')
  })

  test('ignores announcements without a status row', () => {
    const { r } = setUp({ rows: 2, status: false })
    r.draw(view(p('root', { content: [t('x')] })))
    r.announce({ message: 'chosen', values: {} })
    expect(r.screen()).toEqual(['x', ''])
  })
})

/**
 * A form of one field, named, with focus
 * @param {string} value - Its text
 * @param {Partial<import('@pterror/interact-behavior/view').Field>} given - What else differs
 * @returns {import('@pterror/interact-behavior/view').View} The view
 */
const named = (value, given = {}) =>
  view(
    p('form', {
      content: [c(p('name', { aria: { label: 'Name' }, field: { ...field(value, null), ...given }, tabindex: 0 }))],
    }),
    {
      focus: { item: null, part: 'name' },
    },
  )
/**
 * @param {string} name - A key
 * @param {boolean} shift - Whether Shift is held
 * @returns {import('../src/input.js').KeyDown} It going down
 */
const keyed = (name, shift = false) => ({ ...tab, code: name, key: name, shift })

describe('terminalRenderer: fields', () => {
  test('draws its label and text, its caret the one cell not lit, at the end at first', () => {
    const { r } = setUp()
    r.draw(named('Ann'))
    expect(r.screen()[0]).toBe('Name: Ann')
    const lit = r.cellAt(6, 0)?.sgr ?? ''
    expect(lit).toContain('7')
    expect(r.cellAt(9, 0)?.sgr ?? '').not.toContain('7')
  })

  test('shows its placeholder, dimmed, while it has no text', () => {
    const { r } = setUp()
    r.draw(named('', { placeholder: 'Your name' }))
    expect(r.screen()[0]).toBe('Name: Your name')
  })

  test('edits its text as a platform field does, each edit reported with the selection after it', () => {
    const { r, reports } = setUp()
    r.draw(named('Ann'))
    expect(r.defaultAction(keyed('a'))).toBe(true)
    r.draw(named('Anna'))
    expect(r.defaultAction(keyed('ArrowLeft'))).toBe(true)
    expect(r.defaultAction(keyed('Backspace'))).toBe(true)
    r.draw(named('Ana'))
    expect(r.defaultAction(keyed('Home'))).toBe(true)
    expect(r.defaultAction(keyed('Delete'))).toBe(true)
    r.draw(named('na'))
    expect(r.defaultAction(keyed('End', true))).toBe(true)
    expect(r.defaultAction({ now: 0, text: 'X', type: 'text' })).toBe(true)
    const name = { item: null, part: 'name' }
    expect(reports).toEqual([
      {
        composing: false,
        inputType: 'insertText',
        part: name,
        selection: { direction: 'none', end: 4, start: 4 },
        type: 'edited',
        value: 'Anna',
      },
      { part: name, selection: { direction: 'none', end: 3, start: 3 }, type: 'textSelected' },
      {
        composing: false,
        inputType: 'deleteContentBackward',
        part: name,
        selection: { direction: 'none', end: 2, start: 2 },
        type: 'edited',
        value: 'Ana',
      },
      { part: name, selection: { direction: 'none', end: 0, start: 0 }, type: 'textSelected' },
      {
        composing: false,
        inputType: 'deleteContentForward',
        part: name,
        selection: { direction: 'none', end: 0, start: 0 },
        type: 'edited',
        value: 'na',
      },
      { part: name, selection: { direction: 'forward', end: 2, start: 0 }, type: 'textSelected' },
      {
        composing: false,
        inputType: 'insertFromPaste',
        part: name,
        selection: { direction: 'none', end: 1, start: 1 },
        type: 'edited',
        value: 'X',
      },
    ])
  })

  test('a surrogate pair is one character to the caret and to Backspace', () => {
    const { r, reports } = setUp()
    r.draw(named('a😀'))
    r.defaultAction(keyed('Backspace'))
    expect(reports).toEqual([
      {
        composing: false,
        inputType: 'deleteContentBackward',
        part: { item: null, part: 'name' },
        selection: { direction: 'none', end: 1, start: 1 },
        type: 'edited',
        value: 'a',
      },
    ])
  })

  test('Enter is a new line in a multiline field only; a read-only field takes moves and no edits', () => {
    const { r, reports } = setUp()
    r.draw(named('a'))
    expect(r.defaultAction(keyed('Enter'))).toBe(false)
    r.draw(named('a', { kind: 'textarea' }))
    expect(r.defaultAction(keyed('Enter'))).toBe(true)
    expect(reports.at(-1)).toMatchObject({ inputType: 'insertLineBreak', value: 'a\n' })
    r.draw(named('ab', { readOnly: true }))
    expect(r.defaultAction(keyed('x'))).toBe(false)
    expect(r.defaultAction(keyed('ArrowLeft'))).toBe(true)
  })

  test('takes the selection the view gives', () => {
    const { r, reports } = setUp()
    r.draw(named('Ann', { selection: { direction: 'none', end: 1, start: 1 } }))
    r.defaultAction(keyed('x'))
    expect(reports.at(-1)).toMatchObject({ value: 'Axnn' })
  })
})
