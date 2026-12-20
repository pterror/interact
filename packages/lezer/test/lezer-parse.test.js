import { describe, expect, test } from 'bun:test'

import { parser } from '@lezer/markdown'
import { applyText } from '@pterror/interact-behavior/apply-text'
import { richTextField } from '@pterror/interact-widgets/rich-text-field'

import { lezerParse } from '../src/lezer-parse.js'

/** @import { TextOp } from '@pterror/interact-behavior/apply-text' */

describe('lezerParse', () => {
  test("gives a tree's named nodes, each before those inside it and naming the node it is in", () => {
    const parse = lezerParse(parser)
    const nodes = parse('# Hi\n\n*a*', [])
    expect(nodes.map((node) => node.name)).toEqual([
      'Document',
      'ATXHeading1',
      'HeaderMark',
      'Paragraph',
      'Emphasis',
      'EmphasisMark',
      'EmphasisMark',
    ])
    expect(nodes[0]).toEqual({ from: 0, name: 'Document', parent: -1, to: 9 })
    expect(nodes[2]).toEqual({ from: 0, name: 'HeaderMark', parent: 1, to: 1 })
    expect(nodes[4]).toEqual({ from: 6, name: 'Emphasis', parent: 3, to: 9 })
  })

  test('parses again from the edits since its last tree to the same tree a whole parse makes', () => {
    const parse = lezerParse(parser)
    const before = '# Title\n\nSome *text* here.\n\n- one\n- two\n'
    parse(before, [])
    /** @type {TextOp[]} */
    const edits = [[{ from: 14, insert: '**bold** ', to: 14 }], [{ from: 0, insert: '', to: 2 }]]
    const after = edits.reduce((text, op) => applyText(text, op), before)
    expect(parse(after, edits)).toEqual(lezerParse(parser)(after, []))
  })

  test("parses the text whole where the edits don't lead from its last text to it", () => {
    const parse = lezerParse(parser)
    parse('*a*', [])
    expect(parse('# b', [[{ from: 0, insert: 'x', to: 0 }]])).toEqual(lezerParse(parser)('# b', []))
  })

  test("draws a rich text field's runs from a Markdown tree by its rules", () => {
    const field = richTextField({ applyText, overlay: null, parse: lezerParse(parser), suggest: null })
    const params = {
      collection: null,
      depth: 10,
      disabled: false,
      invalid: false,
      label: 'Note',
      multiline: true,
      overlays: [],
      placeholder: null,
      readOnly: false,
      required: false,
      rules: { Emphasis: ['emphasis'], EmphasisMark: ['mark'] },
      value: 'a *b*',
    }
    const [state] = field.init(params)
    const view = field.view(state, params)
    const [input] = view.root.content
    const runs = input !== undefined && 'part' in input ? input.part.content : []
    expect(runs.map((one) => ('part' in one ? [one.part.content, one.part.states] : null))).toEqual([
      [[{ text: 'a ' }], { suggesting: false }],
      [[{ text: '*' }], { emphasis: true, mark: true, suggesting: false }],
      [[{ text: 'b' }], { emphasis: true, suggesting: false }],
      [[{ text: '*' }], { emphasis: true, mark: true, suggesting: false }],
    ])
  })
})
