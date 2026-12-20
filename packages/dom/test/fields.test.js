/**
 * Fields, as the DOM draws them: an `input` (a `textarea` where it is multiline) with HTML's own attributes, whose text
 * and selection the platform keeps in line with the view, never while an IME composition is under way; its edits,
 * compositions and selection reported as input for its part. The server writes the text, and hydration keeps it.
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

  test('is a textarea where it is multiline', () => {
    const run = drawn(fieldView({ multiline: true, value: 'one\ntwo' }))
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
    for (const view of [fieldView({ value: 'Ada "A" <L>' }), fieldView({ multiline: true, value: 'first\nsecond' })]) {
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
    const written = renderToString(fieldView({ multiline: true, value: '\nsecond' }), { naming: NAMING, shadow: false })
    expect(written).toContain('>\n\nsecond</textarea>')
  })
})
