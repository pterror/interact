/**
 * Fields, as the DOM draws them: an `input` or a `textarea`, by the field's kind, with HTML’s own attributes, or where
 * it is rich an editable element of its runs, whose text and selection the platform keeps in line with the view, never
 * while an IME composition is under way; its edits, compositions and selection reported as input for its part. The
 * server writes the text, and hydration keeps it.
 */

import { afterEach, describe, expect, test } from 'bun:test'

import { field, part } from '@pterror/interact-behavior/view'

import { render } from '../src/render.js'
import { renderToString } from '../src/ssr.js'

/** @import { Field, View } from '@pterror/interact-behavior/view' */
/** @import { DomInput } from '../src/input.js' */

const NAMING = { outside: {}, prefix: 'f' }

afterEach(() => {
  document.body.replaceChildren()
})

/**
 * Keeps an event from the widget's listeners
 * @param {Event} event - The event
 * @returns {void}
 */
function unheard(event) {
  event.stopPropagation()
}

/**
 * A view of one field, focused
 * @param {Partial<Field>} given - What differs from an empty one-line field
 * @returns {View} The view
 */
function fieldView(given) {
  return {
    focus: { item: null, part: 'name' },
    reveal: null,
    root: {
      ...part('name', 'name', null),
      aria: { label: 'Name' },
      field: { ...field('', null), ...given },
      tabindex: 0,
    },
  }
}

/**
 * A field drawn into the document, with the input it reports
 * @param {View} view - Its first view
 * @returns {Readonly<{
 *   draw: (next: View) => void,
 *   element: () => HTMLInputElement | HTMLTextAreaElement,
 *   inputs: DomInput[],
 *   stop: () => void,
 * }>} The drawing
 */
function drawn(view) {
  const target = document.createElement('div')
  document.body.append(target)
  /** @type {DomInput[]} */
  const inputs = []
  const drawing = render({
    input: (input) => {
      inputs.push(input)
    },
    naming: NAMING,
    target,
  })
  drawing.draw(view)
  return {
    draw: (next) => {
      drawing.draw(next)
    },
    element: () => {
      const element = target.querySelector('input, textarea')
      if (!(element instanceof HTMLInputElement || element instanceof HTMLTextAreaElement)) {
        throw new TypeError('No field drawn')
      }
      return element
    },
    inputs,
    stop: () => {
      drawing.stop()
    },
  }
}

describe('a field', () => {
  test('is an input with HTML’s attributes, its role the one it has anyway', () => {
    const run = drawn(fieldView({ autocomplete: 'off', placeholder: 'Your name', spellcheck: false, type: 'search' }))
    const element = run.element()
    expect(element.localName).toBe('input')
    expect(element.getAttribute('role')).toBe(null)
    expect(element.getAttribute('type')).toBe('search')
    expect(element.getAttribute('placeholder')).toBe('Your name')
    expect(element.getAttribute('autocomplete')).toBe('off')
    expect(element.getAttribute('spellcheck')).toBe('false')
    expect(element.getAttribute('aria-label')).toBe('Name')
    run.draw(fieldView({ disabled: true, readOnly: true }))
    expect(run.element().hasAttribute('disabled')).toBe(true)
    expect(run.element().hasAttribute('readonly')).toBe(true)
    run.stop()
  })

  test('is a textarea where it is one', () => {
    const run = drawn(fieldView({ kind: 'textarea', value: 'one\ntwo' }))
    expect(run.element().localName).toBe('textarea')
    expect(run.element().value).toBe('one\ntwo')
    run.stop()
  })

  test('shows the view’s text, and its selection while it has focus', () => {
    const run = drawn(fieldView({ value: 'Ada' }))
    const element = run.element()
    expect(element.value).toBe('Ada')
    run.draw(fieldView({ selection: { direction: 'backward', end: 3, start: 1 }, value: 'Ada Lovelace' }))
    expect(element.value).toBe('Ada Lovelace')
    expect([element.selectionStart, element.selectionEnd, element.selectionDirection]).toEqual([1, 3, 'backward'])
    run.stop()
  })

  test('reports an edit with the text and selection after it, and each move of the selection', () => {
    const run = drawn(fieldView({ value: 'Ad' }))
    const element = run.element()
    element.value = 'Ada'
    element.setSelectionRange(3, 3)
    element.dispatchEvent(new InputEvent('input', { bubbles: true, inputType: 'insertText' }))
    element.setSelectionRange(0, 2)
    element.dispatchEvent(new Event('select', { bubbles: true }))
    const edited = run.inputs.filter((input) => input.type === 'edited')
    expect(edited).toEqual([
      {
        composing: false,
        inputType: 'insertText',
        part: { item: null, part: 'name' },
        selection: { direction: 'none', end: 3, start: 3 },
        type: 'edited',
        value: 'Ada',
      },
    ])
    expect(run.inputs.findLast((input) => input.type === 'textSelected')).toEqual({
      part: { item: null, part: 'name' },
      selection: { direction: 'none', end: 2, start: 0 },
      type: 'textSelected',
    })
    run.stop()
  })

  test('is left as the person changed it since the view was made, and put back where an edit reported is refused', () => {
    const caret = { direction: /** @type {const} */ ('none'), end: 3, start: 3 }
    const run = drawn(fieldView({ selection: caret, value: 'Ada' }))
    const element = run.element()
    element.focus()
    // The whole text selected, unreported (a browser fires `select` in a task of its own, after a view may be drawn):
    // a view drawn now, made before, keeps it
    document.addEventListener('select', unheard, { capture: true })
    element.setSelectionRange(0, 3)
    document.removeEventListener('select', unheard, { capture: true })
    run.draw(fieldView({ selection: caret, value: 'Ada' }))
    expect([element.selectionStart, element.selectionEnd]).toEqual([0, 3])
    // The whole text replaced, unreported: kept too
    element.value = 'Grace'
    run.draw(fieldView({ selection: caret, value: 'Ada' }))
    expect(element.value).toBe('Grace')
    // Reported, and refused: the view's text again
    element.dispatchEvent(new InputEvent('input', { bubbles: true, inputType: 'insertReplacementText' }))
    run.draw(fieldView({ selection: caret, value: 'Ada' }))
    expect(element.value).toBe('Ada')
    // A view that changes the text writes it, whatever the person changed
    element.value = 'Ad'
    run.draw(fieldView({ selection: caret, value: 'Ada Lovelace' }))
    expect(element.value).toBe('Ada Lovelace')
    run.stop()
  })

  test('keeps the IME’s text while a composition is under way, and the view’s once it ends', () => {
    const run = drawn(fieldView({ value: '' }))
    const element = run.element()
    element.dispatchEvent(new CompositionEvent('compositionstart', { bubbles: true }))
    element.value = 'か'
    run.draw(fieldView({ value: '' }))
    expect(element.value).toBe('か')
    element.dispatchEvent(new CompositionEvent('compositionend', { bubbles: true }))
    run.draw(fieldView({ value: '漢' }))
    expect(element.value).toBe('漢')
    const composing = run.inputs.filter((input) => input.type === 'composing').map((input) => input.composing)
    expect(composing).toEqual([true, false])
    run.stop()
  })

  test('is written by the server with its text, which hydration keeps', () => {
    for (const view of [fieldView({ value: 'Ada "A" <L>' }), fieldView({ kind: 'textarea', value: 'first\nsecond' })]) {
      const target = document.createElement('div')
      document.body.append(target)
      target.innerHTML = renderToString(view, { naming: NAMING, shadow: false })
      const before = target.innerHTML
      const element = target.querySelector('input, textarea')
      const value = element instanceof HTMLInputElement || element instanceof HTMLTextAreaElement ? element.value : null
      expect(value).toBe(view.root.field?.value ?? null)
      const drawing = render({ hydrate: true, input: () => {}, naming: NAMING, target })
      drawing.draw(view)
      expect(target.innerHTML).toBe(before)
      drawing.stop()
      document.body.replaceChildren()
    }
    // HTML's parser drops a textarea's first newline, so one the text starts with is written twice
    const written = renderToString(fieldView({ kind: 'textarea', value: '\nsecond' }), {
      naming: NAMING,
      shadow: false,
    })
    expect(written).toContain('>\n\nsecond</textarea>')
  })
})

/**
 * A view of one rich field holding a run per text, focused
 * @param {Partial<Field>} given - What differs from an empty multiline rich field
 * @param {readonly string[]} runs - The runs' text
 * @param {string} key - What the runs' identities start with
 * @returns {View} The view
 */
function richView(given, runs, key = '') {
  return {
    focus: { item: null, part: 'note' },
    reveal: null,
    root: {
      ...part('note', 'note', null),
      aria: { label: 'Note', multiline: true },
      content: runs.map((text, at) => ({
        part: { ...part('run', 'run', `${key}${String(at)}`), content: [{ text }], inline: true },
      })),
      field: { ...field(runs.join(''), null), kind: 'rich', ...given },
      role: 'textbox',
    },
  }
}

/**
 * A rich field drawn into the document, with the input it reports
 * @param {View} view - Its first view
 * @returns {Readonly<{
 *   draw: (next: View) => void,
 *   element: () => HTMLElement,
 *   inputs: DomInput[],
 *   stop: () => void,
 * }>} The drawing
 */
function drawnRich(view) {
  const target = document.createElement('div')
  document.body.append(target)
  /** @type {DomInput[]} */
  const inputs = []
  const drawing = render({
    input: (input) => {
      inputs.push(input)
    },
    naming: NAMING,
    target,
  })
  drawing.draw(view)
  const element = () => {
    const found = target.querySelector('[contenteditable]')
    if (!(found instanceof HTMLElement)) {
      throw new TypeError('No rich field drawn')
    }
    return found
  }
  return {
    draw: (next) => {
      drawing.draw(next)
    },
    element,
    inputs,
    stop: () => {
      drawing.stop()
    },
  }
}

describe('a rich field', () => {
  test('is an editable element of inline runs and a closing line break, a textbox with ARIA’s states', () => {
    const run = drawnRich(richView({ placeholder: 'Write', spellcheck: false }, ['a', 'b\n']))
    const element = run.element()
    expect(element.localName).toBe('div')
    expect(element.getAttribute('contenteditable')).toBe('true')
    expect(element.getAttribute('role')).toBe('textbox')
    expect(element.getAttribute('aria-multiline')).toBe('true')
    expect(element.getAttribute('aria-placeholder')).toBe('Write')
    expect(element.getAttribute('spellcheck')).toBe('false')
    expect(element.getAttribute('style')).toContain('white-space: pre-wrap')
    expect([...element.children].map((child) => [child.localName, child.textContent])).toEqual([
      ['span', 'a'],
      ['span', 'b\n'],
      ['br', ''],
    ])
    run.draw(richView({ readOnly: true }, ['a']))
    expect(run.element().getAttribute('contenteditable')).toBe('false')
    expect(run.element().getAttribute('aria-readonly')).toBe('true')
    run.draw(richView({ disabled: true }, ['a']))
    expect(run.element().getAttribute('aria-disabled')).toBe('true')
    run.stop()
  })

  test('reports a typed edit from `beforeinput`, taking it from the platform, the caret after what it inserts', () => {
    const run = drawnRich(richView({}, ['ab']))
    const element = run.element()
    const text = element.querySelector('span')?.firstChild
    if (!(text instanceof Text)) {
      throw new TypeError('No text drawn')
    }
    element.focus()
    document.getSelection()?.collapse(text, 1)
    const event = new InputEvent('beforeinput', { bubbles: true, cancelable: true, data: 'x', inputType: 'insertText' })
    element.dispatchEvent(event)
    expect(event.defaultPrevented).toBe(true)
    const edits = run.inputs.filter((input) => input.type === 'edited')
    expect(edits).toEqual([
      {
        composing: false,
        inputType: 'insertText',
        part: { item: null, part: 'note' },
        selection: { direction: 'none', end: 2, start: 2 },
        type: 'edited',
        value: 'axb',
      },
    ])
    run.stop()
  })

  test('is left as the IME has it while it composes, the runs drawn again once it ends', () => {
    const run = drawnRich(richView({}, ['a']))
    const element = run.element()
    element.dispatchEvent(new CompositionEvent('compositionstart', { bubbles: true }))
    const text = element.querySelector('span')?.firstChild
    if (text instanceof Text) {
      text.data = 'aか'
    }
    run.draw(richView({}, ['a']))
    expect(element.textContent).toBe('aか')
    element.dispatchEvent(new CompositionEvent('compositionend', { bubbles: true }))
    run.draw(richView({}, ['aか'], 'next '))
    expect([...element.children].map((child) => child.textContent)).toEqual(['aか', ''])
    const composing = run.inputs.filter((input) => input.type === 'composing').map((input) => input.composing)
    expect(composing).toEqual([true, false])
    run.stop()
  })

  test('draws a placeholder it holds hidden from ARIA, not editable, and none of its text', () => {
    const empty = richView({ placeholder: 'Write' }, [])
    const view = {
      ...empty,
      root: {
        ...empty.root,
        content: [
          {
            part: {
              ...part('placeholder', 'placeholder', null),
              aria: { hidden: true },
              content: [{ text: 'Write' }],
              inline: true,
            },
          },
        ],
      },
    }
    const run = drawnRich(view)
    const element = run.element()
    const shown = element.querySelector('[data-part="placeholder"]')
    expect(shown?.getAttribute('aria-hidden')).toBe('true')
    expect(shown?.getAttribute('contenteditable')).toBe('false')
    expect(shown?.getAttribute('style')).toContain('pointer-events: none')
    expect(shown?.textContent).toBe('Write')
    element.focus()
    document.getSelection()?.collapse(element, 1)
    const event = new InputEvent('beforeinput', { bubbles: true, cancelable: true, data: 'a', inputType: 'insertText' })
    element.dispatchEvent(event)
    expect(run.inputs.filter((input) => input.type === 'edited')).toEqual([
      {
        composing: false,
        inputType: 'insertText',
        part: { item: null, part: 'note' },
        selection: { direction: 'none', end: 1, start: 1 },
        type: 'edited',
        value: 'a',
      },
    ])
    run.stop()
  })

  test('is written by the server with its runs and line break, which hydration keeps', () => {
    const view = richView({}, ['one', '\n', 'two'])
    const target = document.createElement('div')
    document.body.append(target)
    target.innerHTML = renderToString(view, { naming: NAMING, shadow: false })
    const before = target.innerHTML
    expect(before).toContain('<br>')
    const drawing = render({ hydrate: true, input: () => {}, naming: NAMING, target })
    drawing.draw(view)
    expect(target.innerHTML).toBe(before)
    drawing.stop()
  })
})
