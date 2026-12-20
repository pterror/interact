import { describe, expect, test } from 'bun:test'

import { applyText } from '../src/apply-text.js'
import { lineParse } from '../src/line-parse.js'
import { overlays } from '../src/overlays.js'
import { rangeOverlay } from '../src/range-overlay.js'
import { ruleRuns } from '../src/rule-runs.js'
import { searchOverlay } from '../src/search-overlay.js'
import { suggestions } from '../src/suggestions.js'
import { syntaxTree } from '../src/syntax-tree.js'
import { textHistory } from '../src/text-history.js'
import { diffText, invertText, mapPlace } from '../src/text-ops.js'
import { triggerSuggest } from '../src/trigger-suggest.js'
import { wordSuggest } from '../src/word-suggest.js'

/** @import { TextHistoryInput } from '../src/text-history.js' */
/** @import { TextSelection } from '../src/view.js' */

/**
 * @param {number} at - Where
 * @returns {TextSelection} A caret there
 */
function caret(at) {
  return { direction: 'none', end: at, start: at }
}

describe('text changes', () => {
  test('an edit at a known caret is the change exactly, even beside the same letter', () => {
    expect(diffText('aa', 'aaa', 2)).toEqual([{ from: 1, insert: 'a', to: 1 }])
    expect(diffText('abc', 'ac', 1)).toEqual([{ from: 1, insert: '', to: 2 }])
    expect(diffText('a😀', 'a😀😁', 5)).toEqual([{ from: 3, insert: '😁', to: 3 }])
  })

  test('otherwise the change is what lies between the lines both texts start and end with', () => {
    expect(diffText('a\nb\nc', 'a\nx\nc', -1)).toEqual([{ from: 2, insert: 'x', to: 3 }])
    expect(diffText('abc', 'axc', 2)).toEqual([{ from: 0, insert: 'ax', to: 2 }])
    expect(diffText('same', 'same', 0)).toEqual([])
  })

  test('the change that undoes a change makes the text before it again', () => {
    const before = 'one two three'
    const op = [
      { from: 0, insert: 'ONE', to: 3 },
      { from: 8, insert: '', to: 13 },
    ]
    const after = applyText(before, op)
    expect(applyText(after, invertText(before, op))).toBe(before)
  })

  test('a place moves with a change, keeping to the side it is told at what is put there', () => {
    const op = [{ from: 2, insert: 'xyz', to: 4 }]
    expect(mapPlace(1, op, 1)).toBe(1)
    expect(mapPlace(2, op, -1)).toBe(2)
    expect(mapPlace(2, op, 1)).toBe(5)
    expect(mapPlace(6, op, 1)).toBe(7)
  })
})

/**
 * Text typed at a caret
 * @param {number} at - Where
 * @param {string} insert - What
 * @returns {TextHistoryInput} The edit, for the history
 */
function edit(at, insert) {
  return {
    after: caret(at + insert.length),
    before: caret(at),
    kind: 'insert',
    op: [{ from: at, insert, to: at }],
    type: 'edit',
    undo: [{ from: at, insert: '', to: at + insert.length }],
  }
}

describe('the text history', () => {
  test('consecutive typing is one step; a break, a line break or an undo starts another', () => {
    const [first] = textHistory.init({ depth: 10 })
    const typed = [edit(0, 'a'), edit(1, 'b'), edit(2, '\n'), edit(3, 'c')].reduce(
      (state, one) => textHistory.step(state, one)[0],
      first,
    )
    expect(typed.done.map((one) => one.ops.length)).toEqual([2, 1, 1])
    const [, restored] = textHistory.step(typed, { type: 'undo' })
    expect(restored).toEqual([{ ops: [[{ from: 3, insert: '', to: 4 }]], selection: caret(3), type: 'restore' }])
    const broken = textHistory.step(textHistory.step(first, edit(0, 'a'))[0], { type: 'break' })[0]
    expect(textHistory.step(broken, edit(1, 'b'))[0].done.length).toBe(2)
  })

  test('redo makes a step again, an edit after an undo drops it, and only `depth` steps are kept', () => {
    const [first] = textHistory.init({ depth: 2 })
    const [one] = textHistory.step(first, edit(0, 'a'))
    const [undone] = textHistory.step(one, { type: 'undo' })
    expect(textHistory.canRedo(undone)).toBe(true)
    expect(textHistory.step(undone, { type: 'redo' })[1]).toEqual([
      { ops: [[{ from: 0, insert: 'a', to: 0 }]], selection: caret(1), type: 'restore' },
    ])
    expect(textHistory.canRedo(textHistory.step(undone, edit(0, 'x'))[0])).toBe(false)
    const many = [edit(0, 'a'), edit(5, 'b'), edit(9, 'c')].reduce(
      (state, step) => textHistory.step(textHistory.step(state, step)[0], { type: 'break' })[0],
      first,
    )
    expect(many.done.length).toBe(2)
    expect(textHistory.canUndo(first)).toBe(false)
  })
})

describe('the syntax tree', () => {
  test('asks for the tree with the edits since the last answered, and keeps only the latest answer', () => {
    const [first, asked] = syntaxTree.init({ text: 'a' })
    expect(asked).toEqual([{ edits: [], id: 1, question: 'parse', since: 0, text: 'a', version: 1 }])
    const op = [{ from: 1, insert: 'b', to: 1 }]
    const [editing, again] = syntaxTree.step(first, { op, text: 'ab', type: 'edited' })
    expect(again).toEqual([{ cancel: 1 }, { edits: [op], id: 2, question: 'parse', since: 0, text: 'ab', version: 2 }])
    expect(syntaxTree.step(editing, { answer: 1, more: false, value: [] })[0]).toBe(editing)
    const nodes = [{ from: 0, name: 'Document', parent: -1, to: 2 }]
    const [answered] = syntaxTree.step(editing, { answer: 2, more: false, value: nodes })
    expect(syntaxTree.nodes(answered)).toEqual(nodes)
    expect(syntaxTree.since(answered)).toEqual([])
    expect(syntaxTree.parsing(answered)).toBe(false)
    const [, next] = syntaxTree.step(answered, { op, text: 'abb', type: 'edited' })
    expect(next).toEqual([{ edits: [op], id: 3, question: 'parse', since: 2, text: 'abb', version: 3 }])
  })

  test('a failure is kept until the next answer, the tree before it standing', () => {
    const [first] = syntaxTree.init({ text: '' })
    const [failed] = syntaxTree.step(first, { error: 'offline', failed: 1 })
    expect(syntaxTree.failed(failed)).toBe('offline')
    expect(syntaxTree.parsing(failed)).toBe(false)
  })
})

describe('lines and rules', () => {
  test('lineParse gives the document and a node per line, the line break in none', () => {
    expect(lineParse('ab\n\nc', [])).toEqual([
      { from: 0, name: 'Document', parent: -1, to: 5 },
      { from: 0, name: 'Line', parent: 0, to: 2 },
      { from: 3, name: 'Line', parent: 0, to: 3 },
      { from: 4, name: 'Line', parent: 0, to: 5 },
    ])
  })

  test('runs take the classes of every node they are in, outer first, a nested selector winning', () => {
    const nodes = [
      { from: 0, name: 'Document', parent: -1, to: 6 },
      { from: 0, name: 'Strong', parent: 0, to: 6 },
      { from: 2, name: 'Mark', parent: 1, to: 4 },
    ]
    const rules = { Mark: ['plain'], Strong: ['strong'], 'Strong/Mark': ['mark'] }
    expect(ruleRuns(8, nodes, rules, [], [])).toEqual([
      { classes: ['strong'], from: 0, to: 2 },
      { classes: ['strong', 'mark'], from: 2, to: 4 },
      { classes: ['strong'], from: 4, to: 6 },
      { classes: [], from: 6, to: 8 },
    ])
    expect(ruleRuns(4, [], {}, [], [1, 3])).toEqual([
      { classes: [], from: 0, to: 1 },
      { classes: [], from: 1, to: 3 },
      { classes: [], from: 3, to: 4 },
    ])
  })

  test('marks add their classes after the rules’, cutting runs where they start and end', () => {
    const nodes = [{ from: 0, name: 'Line', parent: -1, to: 4 }]
    const marks = [
      { classes: ['match'], from: 1, to: 3 },
      { classes: ['lore'], from: 2, to: 4 },
      { classes: [], from: 0, to: 4 },
    ]
    expect(ruleRuns(5, nodes, { Line: ['line'] }, marks, [])).toEqual([
      { classes: ['line'], from: 0, to: 1 },
      { classes: ['line', 'match'], from: 1, to: 2 },
      { classes: ['line', 'match', 'lore'], from: 2, to: 3 },
      { classes: ['line', 'lore'], from: 3, to: 4 },
      { classes: [], from: 4, to: 5 },
    ])
  })
})

describe('suggestions', () => {
  const words = ['alpha', 'Alps', 'beta']

  test('wordSuggest completes the word before the caret from its words, ignoring case', () => {
    expect(wordSuggest(words, 'x al', 4, false)).toEqual({
      from: 2,
      options: [
        { insert: 'alpha', label: 'alpha' },
        { insert: 'Alps', label: 'Alps' },
      ],
      to: 4,
    })
    expect(wordSuggest(words, '😀 al', 5, false)?.from).toBe(3)
    expect(wordSuggest(words, 'x ', 2, false)).toBe(null)
    expect(wordSuggest(words, 'x ', 2, true)?.options.length).toBe(3)
    expect(wordSuggest(words, 'alpha', 5, false)).toBe(null)
  })

  test('triggerSuggest completes the name after a trigger that starts the text or follows a break', () => {
    const triggered = { names: ['ada', 'alan'], trigger: '@' }
    expect(triggerSuggest(triggered, 'hi @al', 6, false)).toEqual({
      from: 3,
      options: [{ insert: '@alan', label: 'alan' }],
      to: 6,
    })
    expect(triggerSuggest(triggered, '@', 1, false)?.options.length).toBe(2)
    expect(triggerSuggest(triggered, 'a@al', 4, false)).toBe(null)
    expect(triggerSuggest(triggered, '@a b', 4, false)).toBe(null)
  })

  test('typing asks; deleting asks only while some are shown; moves stop at the ends; close gives up the question', () => {
    const [first] = suggestions.init()
    const typed = { at: 1, from: 0, text: 'a', to: 0, type: /** @type {const} */ ('edited'), typed: true }
    const [asking, asked] = suggestions.step(first, typed)
    expect(asked).toEqual([{ at: 1, explicit: false, id: 1, question: 'suggest', text: 'a' }])
    expect(suggestions.step(first, { ...typed, typed: false })[1]).toEqual([])
    const shown = {
      from: 0,
      options: [
        { insert: 'ab', label: 'ab' },
        { insert: 'ac', label: 'ac' },
      ],
      to: 1,
    }
    const [open] = suggestions.step(asking, { answer: 1, more: false, value: shown })
    expect(suggestions.shown(open)).toEqual(shown)
    const [moved] = suggestions.step(open, { by: 5, type: 'by' })
    expect(suggestions.active(moved)).toBe(1)
    const [deleting, again] = suggestions.step(open, { ...typed, at: 0, from: 0, text: '', to: 0, typed: false })
    expect(again).toEqual([{ at: 0, explicit: false, id: 2, question: 'suggest', text: '' }])
    expect(suggestions.shown(deleting)).toEqual({ ...shown, to: 0 })
    expect(suggestions.step(deleting, { type: 'close' })).toEqual([
      { ...deleting, active: 0, asked: 0, shown: null },
      [{ cancel: 2 }],
    ])
  })
})

describe('overlays', () => {
  const nodes = [{ from: 0, name: 'Document', parent: -1, to: 3 }]

  test('each is asked once there is a tree, with the text and the tree, and again when it changes', () => {
    const [state, none] = overlays.init({ count: 2 })
    expect(none).toEqual([])
    const [asked, questions] = overlays.step(state, { edits: [], nodes, text: 'abc', type: 'parsed' })
    expect(questions).toEqual([
      { from: 0, id: 1, nodes, overlay: 0, question: 'overlay', text: 'abc', to: 3 },
      { from: 0, id: 2, nodes, overlay: 1, question: 'overlay', text: 'abc', to: 3 },
    ])
    const [, again] = overlays.step(asked, { overlay: 1, type: 'changed' })
    expect(again).toEqual([
      { cancel: 2 },
      { from: 0, id: 3, nodes, overlay: 1, question: 'overlay', text: 'abc', to: 3 },
    ])
    expect(overlays.asking(asked)).toBe(true)
  })

  test('an answer is kept with the edits made since its question, until the next answer; a stale one is dropped', () => {
    const [state] = overlays.init({ count: 1 })
    const [asked] = overlays.step(state, { edits: [], nodes, text: 'abc', type: 'parsed' })
    const op = [{ from: 0, insert: 'x', to: 0 }]
    const [edited] = overlays.step(asked, { op, type: 'edited' })
    const range = { classes: ['mark'], from: 1, to: 2 }
    const [answered] = overlays.step(edited, { answer: 1, more: false, value: [range] })
    expect(overlays.answers(answered)).toEqual([{ asked: 0, pending: [op], ranges: [range], since: [op] }])
    const [stale] = overlays.step(answered, { answer: 1, more: false, value: [] })
    expect(overlays.answers(stale)[0]?.ranges).toEqual([range])
    const [reparsed] = overlays.step(answered, { edits: [], nodes, text: 'xabc', type: 'parsed' })
    expect(overlays.answers(reparsed)[0]).toMatchObject({ asked: 2, ranges: [range], since: [op] })
  })

  test('given anew, those kept keep their answers and every one is asked; a stop gives up every question', () => {
    const [state] = overlays.init({ count: 2 })
    const [asked] = overlays.step(state, { edits: [], nodes, text: 'abc', type: 'parsed' })
    const [answered] = overlays.step(asked, { answer: 1, more: false, value: [{ classes: ['a'], from: 0, to: 1 }] })
    const [fewer, effects] = overlays.step(answered, { count: 1, type: 'count' })
    expect(effects).toEqual([
      { cancel: 2 },
      { from: 0, id: 3, nodes, overlay: 0, question: 'overlay', text: 'abc', to: 3 },
    ])
    expect(overlays.answers(fewer).map((one) => one.ranges.length)).toEqual([1])
    const [, stopped] = overlays.step(fewer, { type: 'stop' })
    expect(stopped).toEqual([{ cancel: 3 }])
  })

  test('a search marks its matches, as written; ranges found elsewhere mark themselves, within the text', () => {
    const search = searchOverlay({ classes: ['match'], query: 'ab' })
    expect(search('ab xab😀ab', [], 0, 10)).toEqual([
      { classes: ['match'], from: 0, to: 2 },
      { classes: ['match'], from: 4, to: 6 },
      { classes: ['match'], from: 8, to: 10 },
    ])
    expect(search('ab Ab', [], 1, 5)).toEqual([])
    expect(searchOverlay({ classes: ['match'], query: '' })('ab', [], 0, 2)).toEqual([])
    const lore = rangeOverlay([
      { classes: ['lore'], from: 0, to: 2 },
      { classes: ['lore'], from: 3, to: 9 },
      { classes: ['lore'], from: 1, to: 1 },
    ])
    expect(lore('abcd', [], 0, 4)).toEqual([{ classes: ['lore'], from: 0, to: 2 }])
  })
})
