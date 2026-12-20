import { describe, expect, test } from 'bun:test'

import { applyText } from '@pterror/interact-behavior/apply-text'
import { triggerSuggest } from '@pterror/interact-behavior/trigger-suggest'
import { bindings, defaultTiming } from '@pterror/interact-bindings/bindings'

import { checkPure } from '../../behavior/test/test-purity.js'
import { below, pick } from '../../behavior/test/test-random.js'
import { plainRichTextField, plainRichTextFieldImplementations } from '../src/plain-rich-text-field.js'
import { richTextFieldBindings, richTextFieldSyntax } from '../src/rich-text-field-bindings.js'
import { richTextField } from '../src/rich-text-field.js'
import { runWithBindings } from '../src/run-with-bindings.js'

/** @import { Part, TextSelection, View } from '@pterror/interact-behavior/view' */
/** @import { PlainOverlay } from '../src/plain-rich-text-field.js' */
/** @import { RendererInput } from '../src/run-with-bindings.js' */
/** @import { RichTextField, RichTextFieldInput, RichTextFieldParams } from '../src/rich-text-field.js' */

/** @typedef {RichTextFieldParams<readonly string[], PlainOverlay>} Params */

/** The field's part */
const FIELD = { item: null, part: 'field' }

/**
 * @param {Partial<Params>} given - What differs from an empty single-line field named Note, suggesting three words
 * @returns {Params} The parameters
 */
function paramsOf(given) {
  return {
    collection: ['alpha', 'alphabet', 'alps', 'beta'],
    depth: 100,
    disabled: false,
    invalid: false,
    label: 'Note',
    multiline: false,
    overlays: [],
    placeholder: null,
    readOnly: false,
    required: false,
    rules: {},
    value: '',
    ...given,
  }
}

/**
 * @param {number} at - Where the caret is
 * @returns {TextSelection} A caret there
 */
function caret(at) {
  return { direction: 'none', end: at, start: at }
}

/**
 * @param {View} view - A view
 * @returns {Part} The field's part
 */
function fieldOf(view) {
  const [first] = view.root.content
  if (first === undefined || !('part' in first)) {
    throw new Error('No field')
  }
  return first.part
}

/**
 * @param {View} view - A view
 * @returns {Part} The listbox's part
 */
function listboxOf(view) {
  const second = view.root.content[1]
  if (second === undefined || !('part' in second)) {
    throw new Error('No listbox')
  }
  return second.part
}

/**
 * @param {Part} holder - A part
 * @returns {readonly Part[]} The parts it holds
 */
function partsIn(holder) {
  return holder.content.flatMap((one) => ('part' in one ? [one.part] : []))
}

/**
 * @param {Part} holder - A part holding text
 * @returns {string} Its text
 */
function textOf(holder) {
  return holder.content.map((one) => ('text' in one ? one.text : '')).join('')
}

/**
 * @param {readonly unknown[]} effects - Effects made
 * @param {string} type - A kind of effect
 * @returns {readonly unknown[]} Those of that kind
 */
function ofType(effects, type) {
  return effects.filter(
    (effect) => typeof effect === 'object' && effect !== null && 'type' in effect && effect.type === type,
  )
}

/**
 * A rich text field run with its bindings, focused
 * @param {Params} params - Its parameters
 * @param {RichTextField<readonly string[], PlainOverlay>} widget - The field, wired
 * @param {boolean} mac - Whether it runs on a Mac
 * @returns {Readonly<{
 *   effects: unknown[],
 *   input: (input: RendererInput) => boolean,
 *   key: (key: string, modifiers?: Readonly<{ ctrl?: boolean, shift?: boolean, meta?: boolean }>) => boolean,
 *   press: (part: string, item: number | null) => void,
 *   send: (input: RichTextFieldInput<readonly string[], PlainOverlay>) => void,
 *   edit: (value: string, at?: number, inputType?: string, composing?: boolean) => void,
 *   view: () => View,
 * }>} The run
 */
function started(params, widget = plainRichTextField, mac = false) {
  /** @type {View[]} */
  const views = []
  /** @type {unknown[]} */
  const effects = []
  const [bound] = bindings.init({
    ...defaultTiming,
    syntax: { ...richTextFieldSyntax, mac },
    tables: [richTextFieldBindings],
  })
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
    widget,
  })
  run.input({ part: FIELD, type: 'focused' })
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
    input: (input) => run.input(input),
    key: (key, modifiers = {}) => {
      const code = key === ' ' ? 'Space' : key.length === 1 ? `Key${key.toUpperCase()}` : key
      const base = {
        alt: false,
        code,
        ctrl: modifiers.ctrl ?? false,
        key,
        meta: modifiers.meta ?? false,
        now: 0,
        repeat: false,
        shift: modifiers.shift ?? false,
      }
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
    edit: (value, at = value.length, inputType = 'insertText', composing = false) => {
      run.input({ composing, inputType, part: FIELD, selection: caret(at), type: 'edited', value })
    },
    view,
  }
}

describe('the rich text field', () => {
  test('is a textbox whose text is drawn in runs, named, described, its states ARIA’s and its own HTML’s', () => {
    const params = paramsOf({ invalid: true, multiline: true, placeholder: 'Write', required: true, value: 'a\nb' })
    const [state] = plainRichTextField.init(params)
    const view = plainRichTextField.view(state, params)
    const field = fieldOf(view)
    expect(field.role).toBe('textbox')
    expect(field.aria).toEqual({
      activedescendant: null,
      autocomplete: 'list',
      controls: null,
      describedby: { outside: 'description' },
      haspopup: 'listbox',
      invalid: true,
      label: 'Note',
      labelledby: { outside: 'label' },
      multiline: true,
      required: true,
    })
    expect(field.field).toMatchObject({
      disabled: false,
      kind: 'rich',
      placeholder: 'Write',
      readOnly: false,
      value: 'a\nb',
    })
    expect(partsIn(field).map((run) => [run.inline, textOf(run)])).toEqual([[true, 'a\nb']])
    expect(field.states).toEqual({ disabled: false, empty: false, invalid: true, multiline: true })
  })

  test('read-only and disabled are the field’s own, which the renderer writes as ARIA’s', () => {
    const params = paramsOf({ disabled: true, readOnly: true })
    const [state] = plainRichTextField.init(params)
    const view = plainRichTextField.view(state, params)
    expect(fieldOf(view).field).toMatchObject({ disabled: true, readOnly: true })
    expect(view.root.states).toEqual({ disabled: true, multiline: false, suggesting: false })
  })

  test('its runs take the classes its rules give the nodes of its tree, as states', () => {
    const params = paramsOf({ multiline: true, rules: { 'Document/Line': ['line'] }, value: 'a\nb' })
    const [state] = plainRichTextField.init(params)
    const runs = partsIn(fieldOf(plainRichTextField.view(state, params)))
    expect(runs.map((run) => [textOf(run), run.states])).toEqual([
      ['a', { line: true, suggesting: false }],
      ['\n', { suggesting: false }],
      ['b', { line: true, suggesting: false }],
    ])
  })

  test('each edit is a change for the app, the text after it, shown until the app settles it', () => {
    const run = started(paramsOf({ collection: [] }))
    run.edit('A')
    run.edit('Ad')
    expect(ofType(run.effects, 'change')).toEqual([
      { id: 1, op: { set: 'A' }, type: 'change', value: 'value' },
      { id: 2, op: { set: 'Ad' }, type: 'change', value: 'value' },
    ])
    expect(fieldOf(run.view()).field).toMatchObject({ selection: caret(2), value: 'Ad' })
    run.send({ id: 1, type: 'confirmed', value: 'value' })
    run.send({ type: 'value', value: 'A' })
    expect(fieldOf(run.view()).field?.value).toBe('Ad')
    run.send({ id: 2, type: 'rejected', value: 'value' })
    expect(fieldOf(run.view()).field?.value).toBe('A')
  })

  test('text set from outside clears the steps to undo and hides the suggestions, as an input’s value does', () => {
    const run = started(paramsOf({}))
    run.edit('al')
    expect(listboxOf(run.view()).hidden).toBe(false)
    run.send({ id: 2, type: 'rejected', value: 'value' })
    run.send({ id: 1, type: 'rejected', value: 'value' })
    expect(fieldOf(run.view()).field?.value).toBe('')
    expect(listboxOf(run.view()).hidden).toBe(true)
    expect(run.key('z', { ctrl: true })).toBe(true)
    expect(fieldOf(run.view()).field?.value).toBe('')
  })

  test('the app’s text shows when it changes, its tree parsed again', () => {
    const params = paramsOf({ multiline: true, rules: { Line: ['line'] }, value: 'a' })
    const run = started(params)
    run.send({ type: 'value', value: 'a\nbc' })
    expect(partsIn(fieldOf(run.view())).map((one) => textOf(one))).toEqual(['a', '\n', 'bc'])
  })

  test('a single-line field drops a line break pasted into it, as an input does', () => {
    const run = started(paramsOf({ collection: [] }))
    run.edit('a\nb', 3, 'insertFromPaste')
    expect(fieldOf(run.view()).field?.value).toBe('ab')
  })

  test('the selection stays between code points as line breaks are dropped and text is set (the line changed: after it) or refused', () => {
    const line = started(paramsOf({ collection: [] }))
    line.edit('bl\n😀', 3)
    expect(fieldOf(line.view()).field).toMatchObject({ selection: caret(2), value: 'bl😀' })
    const set = started(paramsOf({ collection: [] }))
    set.edit('é😀')
    set.edit('éa😀', 2)
    set.send({ id: 1, type: 'confirmed', value: 'value' })
    set.send({ type: 'value', value: 'é😀' })
    set.send({ id: 2, type: 'rejected', value: 'value' })
    expect(fieldOf(set.view()).field).toMatchObject({ selection: caret(3), value: 'é😀' })
    const fixed = started(paramsOf({ collection: [], readOnly: true, value: '😀' }))
    fixed.edit('a😀', 1)
    expect(fieldOf(fixed.view()).field).toMatchObject({ selection: caret(2), value: '😀' })
  })

  test('commits on Enter in a single line, and as focus leaves after an edit; not without one', () => {
    const run = started(paramsOf({ collection: [] }))
    expect(run.key('Enter')).toBe(true)
    run.edit('Ada')
    run.key('Enter')
    run.input({ part: null, type: 'focused' })
    run.input({ part: FIELD, type: 'focused' })
    run.edit('Ada!')
    run.input({ part: null, type: 'focused' })
    expect(ofType(run.effects, 'commit')).toEqual([
      { type: 'commit', value: 'Ada' },
      { type: 'commit', value: 'Ada!' },
    ])
  })

  test('Enter in a multiline field is the platform’s new line, no commit', () => {
    const run = started(paramsOf({ collection: [], multiline: true }))
    expect(run.key('Enter')).toBe(false)
    expect(ofType(run.effects, 'commit')).toEqual([])
  })

  test('Ctrl+Z undoes consecutive typing as one step, Ctrl+Shift+Z and Ctrl+Y redo, the selection put back', () => {
    const run = started(paramsOf({ collection: [] }))
    run.edit('a')
    run.edit('ab')
    run.input({ part: FIELD, selection: caret(0), type: 'textSelected' })
    run.edit('xab', 1)
    run.key('z', { ctrl: true })
    expect(fieldOf(run.view()).field).toMatchObject({ selection: caret(0), value: 'ab' })
    run.key('z', { ctrl: true })
    expect(fieldOf(run.view()).field).toMatchObject({ selection: caret(0), value: '' })
    run.key('z', { ctrl: true, shift: true })
    expect(fieldOf(run.view()).field).toMatchObject({ selection: caret(2), value: 'ab' })
    run.key('y', { ctrl: true })
    expect(fieldOf(run.view()).field).toMatchObject({ selection: caret(1), value: 'xab' })
  })

  test('on a Mac, Cmd+Z undoes and Cmd+Shift+Z redoes', () => {
    const run = started(paramsOf({ collection: [] }), plainRichTextField, true)
    run.edit('a')
    run.key('z', { meta: true })
    expect(fieldOf(run.view()).field?.value).toBe('')
    run.key('z', { meta: true, shift: true })
    expect(fieldOf(run.view()).field?.value).toBe('a')
  })

  test('the platform’s own undo and redo (its Edit menu) are the field’s', () => {
    const run = started(paramsOf({ collection: [] }))
    run.edit('a')
    run.edit('a', 1, 'historyUndo')
    expect(fieldOf(run.view()).field?.value).toBe('')
    run.edit('', 0, 'historyRedo')
    expect(fieldOf(run.view()).field?.value).toBe('a')
  })

  test('typing a word shows its suggestions in a listbox the field controls, the first its active descendant', () => {
    const run = started(paramsOf({}))
    run.edit('al')
    const view = run.view()
    const field = fieldOf(view)
    const listbox = listboxOf(view)
    expect(view.root.states).toMatchObject({ suggesting: true })
    expect(field.aria).toMatchObject({
      activedescendant: { item: 0, part: 'option' },
      autocomplete: 'list',
      controls: { item: null, part: 'listbox' },
      haspopup: 'listbox',
    })
    expect(listbox.role).toBe('listbox')
    expect(listbox.hidden).toBe(false)
    expect(listbox.tabindex).toBe(-1)
    expect(listbox.popup).toEqual({
      anchor: { item: '0 0', part: 'run' },
      fallbacks: ['block-start'],
      modal: false,
      side: 'block-end',
    })
    expect(partsIn(listbox).map((option) => [option.role, textOf(option), option.aria])).toEqual([
      ['option', 'alpha', { posinset: 1, selected: true, setsize: 3 }],
      ['option', 'alphabet', { posinset: 2, selected: false, setsize: 3 }],
      ['option', 'alps', { posinset: 3, selected: false, setsize: 3 }],
    ])
    expect(partsIn(field).map((one) => [textOf(one), one.states['suggesting']])).toEqual([['al', true]])
    expect(ofType(run.effects, 'announce')).toEqual([
      { message: 'suggestions', type: 'announce', values: { count: 3 } },
    ])
  })

  test('Down and Up move the active suggestion, stopping at the ends', () => {
    const run = started(paramsOf({}))
    run.edit('al')
    expect(run.key('ArrowUp')).toBe(true)
    expect(fieldOf(run.view()).aria['activedescendant']).toEqual({ item: 0, part: 'option' })
    run.key('ArrowDown')
    run.key('ArrowDown')
    run.key('ArrowDown')
    expect(fieldOf(run.view()).aria['activedescendant']).toEqual({ item: 2, part: 'option' })
    run.key('ArrowUp')
    expect(fieldOf(run.view()).aria['activedescendant']).toEqual({ item: 1, part: 'option' })
    expect(run.view().reveal).toEqual({ item: 1, part: 'option' })
  })

  test('Down and Up with no suggestions shown are the platform’s', () => {
    const run = started(paramsOf({ collection: [], multiline: true }))
    expect(run.key('ArrowDown')).toBe(false)
    expect(run.key('ArrowUp')).toBe(false)
  })

  test('Enter takes the active suggestion in place of the word, the caret after it, and closes the listbox', () => {
    const run = started(paramsOf({}))
    run.edit('x al')
    run.key('ArrowDown')
    run.key('Enter')
    const view = run.view()
    expect(fieldOf(view).field).toMatchObject({ selection: caret(10), value: 'x alphabet' })
    expect(listboxOf(view).hidden).toBe(true)
    expect(fieldOf(view).aria).toMatchObject({ activedescendant: null, controls: null })
    expect(ofType(run.effects, 'commit')).toEqual([])
  })

  test('Escape closes the suggestions, and is the platform’s once they are closed', () => {
    const run = started(paramsOf({}))
    run.edit('al')
    expect(run.key('Escape')).toBe(true)
    expect(listboxOf(run.view()).hidden).toBe(true)
    expect(run.key('Escape')).toBe(false)
  })

  test('Ctrl+Space asks for suggestions at the caret, whatever was typed', () => {
    const run = started(paramsOf({}))
    expect(run.key(' ', { ctrl: true })).toBe(true)
    expect(partsIn(listboxOf(run.view())).map((one) => textOf(one))).toEqual(['alpha', 'alphabet', 'alps', 'beta'])
  })

  test('a press on a suggestion takes it, focus kept in the field', () => {
    const run = started(paramsOf({}))
    run.edit('al')
    run.press('option', 2)
    expect(ofType(run.effects, 'preventDefault').length).toBeGreaterThan(0)
    expect(fieldOf(run.view()).field?.value).toBe('alps')
    expect(listboxOf(run.view()).hidden).toBe(true)
  })

  test('focus leaving, a press outside, and the caret moving off the word close the suggestions', () => {
    const run = started(paramsOf({}))
    run.edit('al')
    run.input({ part: null, type: 'focused' })
    expect(listboxOf(run.view()).hidden).toBe(true)
    run.input({ part: FIELD, type: 'focused' })
    run.edit('al al')
    run.press('', null)
    run.edit('al al al')
    run.input({ part: FIELD, selection: caret(0), type: 'textSelected' })
    expect(listboxOf(run.view()).hidden).toBe(true)
  })

  test('a Suggest let out leaves as a question, and what it answers is shown', () => {
    const widget = richTextField({ applyText, overlay: null, parse: null, suggest: null })
    const run = started(paramsOf({}), widget)
    run.edit('a')
    /** @type {readonly unknown[]} */
    const questions = run.effects.filter(
      (effect) => typeof effect === 'object' && effect !== null && 'question' in effect,
    )
    expect(questions).toEqual([
      { edits: [], id: 1, question: 'parse', since: 0, text: '', version: 1 },
      { edits: [[{ from: 0, insert: 'a', to: 0 }]], id: 2, question: 'parse', since: 0, text: 'a', version: 2 },
      { at: 1, explicit: false, id: 3, question: 'suggest', text: 'a' },
    ])
    run.send({ answer: 3, more: false, value: { from: 0, options: [{ insert: 'ab', label: 'ab' }], to: 1 } })
    expect(partsIn(listboxOf(run.view())).map((one) => textOf(one))).toEqual(['ab'])
  })

  test('a trigger suggests the names after it', () => {
    const widget = richTextField({
      applyText,
      overlay: null,
      parse: null,
      suggest: (/** @type {readonly string[]} */ names, text, at, explicit) =>
        triggerSuggest({ names, trigger: '@' }, text, at, explicit),
    })
    const run = started(paramsOf({ collection: ['ada', 'alan'] }), widget)
    run.edit('hi @a')
    run.key('ArrowDown')
    run.key('Enter')
    expect(fieldOf(run.view()).field?.value).toBe('hi @alan')
  })

  test('while an IME composes, the runs stay as drawn; when it ends, every run takes a new identity', () => {
    const run = started(paramsOf({ collection: [], multiline: true, rules: { Line: ['line'] }, value: 'a' }))
    const before = partsIn(fieldOf(run.view()))
    run.input({ composing: true, part: FIELD, type: 'composing' })
    run.edit('a\nか', 3, 'insertCompositionText', true)
    const during = partsIn(fieldOf(run.view()))
    expect(during).toEqual(before)
    expect(fieldOf(run.view()).field?.value).toBe('a\nか')
    run.input({ composing: false, part: FIELD, type: 'composing' })
    const after = partsIn(fieldOf(run.view()))
    expect(after.map((one) => textOf(one))).toEqual(['a', '\n', 'か'])
    expect(after.map((one) => one.item)).toEqual(['1 0', '1 1', '1 2'])
  })

  test('a read-only or disabled field tells the app no edit', () => {
    for (const given of [{ readOnly: true }, { disabled: true }]) {
      const run = started(paramsOf({ ...given, value: 'al' }))
      run.edit('alx')
      run.key('z', { ctrl: true })
      run.key(' ', { ctrl: true })
      expect(ofType(run.effects, 'change')).toEqual([])
      expect(fieldOf(run.view()).field?.value).toBe('al')
      expect(listboxOf(run.view()).hidden).toBe(true)
    }
  })

  test('while empty it shows its placeholder: a part ARIA hides, not its text, gone once there is text', () => {
    const run = started(paramsOf({ collection: [], placeholder: 'Write' }))
    const [shown] = partsIn(fieldOf(run.view()))
    expect(shown).toMatchObject({
      aria: { hidden: true },
      content: [{ text: 'Write' }],
      inline: true,
      name: 'placeholder',
    })
    expect(fieldOf(run.view()).field).toMatchObject({ placeholder: 'Write', value: '' })
    run.edit('a')
    expect(partsIn(fieldOf(run.view())).map((one) => one.name)).toEqual(['run'])
    run.edit('')
    expect(partsIn(fieldOf(run.view())).map((one) => one.name)).toEqual(['placeholder'])
    run.send({ composing: true, part: FIELD, type: 'composing' })
    expect(partsIn(fieldOf(run.view()))).toEqual([])
  })

  test('overlays mark their ranges with classes after the rules’, asked with the text and its tree', () => {
    /** @type {readonly PlainOverlay[]} */
    const overlays = [
      { search: { classes: ['match'], query: 'ab' } },
      { ranges: [{ classes: ['lore'], from: 3, to: 5 }] },
    ]
    const run = started(paramsOf({ collection: [], overlays, rules: { Line: ['line'] }, value: 'ab ab' }))
    expect(partsIn(fieldOf(run.view())).map((one) => [textOf(one), one.states])).toEqual([
      ['ab', { line: true, match: true, suggesting: false }],
      [' ', { line: true, suggesting: false }],
      ['ab', { line: true, lore: true, match: true, suggesting: false }],
    ])
  })

  test('an overlay let out leaves as a question; its answer, moved through the edits since, is drawn', () => {
    const widget = richTextField({ applyText, overlay: null, parse: null, suggest: null })
    const run = started(paramsOf({ collection: [], overlays: [{ ranges: [] }], value: 'abc' }), widget)
    run.send({ answer: 1, more: false, value: [{ from: 0, name: 'Document', parent: -1, to: 3 }] })
    const asked = run.effects.find(
      (effect) =>
        typeof effect === 'object' && effect !== null && 'question' in effect && effect.question === 'overlay',
    )
    expect(asked).toEqual({
      from: 0,
      id: 2,
      nodes: [{ from: 0, name: 'Document', parent: -1, to: 3 }],
      overlay: 0,
      question: 'overlay',
      text: 'abc',
      to: 3,
    })
    run.input({ part: FIELD, selection: caret(0), type: 'textSelected' })
    run.edit('xabc', 1)
    run.send({ answer: 2, more: false, value: [{ classes: ['mark'], from: 1, to: 2 }] })
    expect(partsIn(fieldOf(run.view())).map((one) => [textOf(one), one.states['mark'] ?? false])).toEqual([
      ['xa', false],
      ['b', true],
      ['c', false],
    ])
  })

  test('an overlay that changes is asked again, only its latest answer taken; new overlays are each asked', () => {
    const widget = richTextField({ ...plainRichTextFieldImplementations, overlay: null })
    const params = paramsOf({ collection: [], overlays: [{ ranges: [] }], value: 'a' })
    const run = started(params, widget)
    run.send({ overlay: 0, type: 'overlayChanged' })
    run.send({ params: { ...params, overlays: [{ ranges: [] }, { ranges: [] }] }, type: 'params' })
    const asked = run.effects.flatMap((effect) =>
      typeof effect === 'object' && effect !== null && 'question' in effect && 'overlay' in effect
        ? [effect.overlay]
        : [],
    )
    expect(asked).toEqual([0, 0, 0, 1])
    const marked = () => partsIn(fieldOf(run.view())).some((one) => one.states['mark'] === true)
    run.send({ answer: 1, more: false, value: [{ classes: ['mark'], from: 0, to: 1 }] })
    expect(marked()).toBe(false)
    run.send({ answer: 3, more: false, value: [{ classes: ['mark'], from: 0, to: 1 }] })
    expect(marked()).toBe(true)
  })

  test('C2: step, view and readers are pure', () => {
    const params = paramsOf({ multiline: true, rules: { Line: ['line'] } })
    checkPure(
      plainRichTextField,
      () => plainRichTextField.init(params),
      (draw) => {
        const value = pick(draw, ['', 'a', 'al', 'al\nb'])
        const inputs = /** @type {readonly RichTextFieldInput<readonly string[], PlainOverlay>[]} */ ([
          {
            command: pick(draw, /** @type {const} */ (['commit', 'undo', 'redo', 'suggest', 'next', 'accept'])),
            item: null,
            now: 0,
            text: '',
            type: 'command',
          },
          {
            composing: below(draw, 4) === 0,
            inputType: 'insertText',
            part: FIELD,
            selection: caret(value.length),
            type: 'edited',
            value,
          },
          { composing: below(draw, 2) === 0, part: FIELD, type: 'composing' },
          { part: FIELD, selection: caret(below(draw, 3)), type: 'textSelected' },
          { type: 'value', value },
          {
            id: 1 + below(draw, 4),
            type: pick(draw, /** @type {const} */ (['confirmed', 'rejected'])),
            value: 'value',
          },
          { part: pick(draw, [null, FIELD]), type: 'focused' },
        ])
        return pick(draw, inputs)
      },
      (state) => ({
        canRedo: plainRichTextField.canRedo(state),
        canUndo: plainRichTextField.canUndo(state),
        nodes: plainRichTextField.nodes(state),
        suggestion: plainRichTextField.suggestion(state),
        value: plainRichTextField.value(state),
        view: plainRichTextField.view(state, params),
      }),
      { inputs: 60, runs: 20 },
    )
  })
})
