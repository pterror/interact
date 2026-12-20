/**
 * Parsing with lezer (https://lezer.codemirror.net): a text's syntax tree from a lezer parser, as the plain nodes
 * behavior's syntax tree keeps. Each implementation keeps the last tree it made and the text it parsed, and where the
 * edits it is given lead from that text to the one asked about, parses again only what they touched (lezer's
 * incremental parsing, by the tree's fragments); otherwise it parses the text whole. Only named nodes are kept: lezer's
 * anonymous ones hold the named ones inside them in their place.
 */

import { TreeFragment } from '@lezer/common'
import { applyText } from '@pterror/interact-behavior/apply-text'

/** @import { ChangedRange, Parser, Tree } from '@lezer/common' */
/** @import { TextOp } from '@pterror/interact-behavior/apply-text' */
/** @import { SyntaxNode } from '@pterror/interact-behavior/syntax-tree' */

/**
 * A Parse implementation: the tree of a text, from the edits made since the tree an implementation answered last,
 * which it may use or not
 * @typedef {(text: string, edits: readonly TextOp[]) => readonly SyntaxNode[]} Parse
 */

/**
 * An edit as lezer takes it: what each replacement covers in the text before and after
 * @param {TextOp} op - The edit
 * @returns {ChangedRange[]} Its ranges
 */
function rangesOf(op) {
  /** @type {ChangedRange[]} */
  const ranges = []
  let shift = 0
  for (const one of op) {
    const fromB = one.from + shift
    ranges.push({ fromA: one.from, fromB, toA: one.to, toB: fromB + one.insert.length })
    shift += one.insert.length - (one.to - one.from)
  }
  return ranges
}

/**
 * A tree's named nodes, each before the nodes inside it
 * @param {Tree} tree - The tree
 * @returns {SyntaxNode[]} The nodes
 */
function nodesOf(tree) {
  /** @type {SyntaxNode[]} */
  const nodes = []
  /** @type {number[]} */
  const holders = []
  tree.iterate({
    enter: (node) => {
      if (node.type.isAnonymous) {
        return
      }
      nodes.push({ from: node.from, name: node.name, parent: holders.at(-1) ?? -1, to: node.to })
      holders.push(nodes.length - 1)
    },
    leave: (node) => {
      if (!node.type.isAnonymous) {
        holders.pop()
      }
    },
  })
  return nodes
}

/**
 * @param {Parser} parser - The lezer parser (a grammar's, or Markdown's)
 * @returns {Parse} The implementation, keeping its last tree
 */
function lezerParse(parser) {
  /** @type {Readonly<{ text: string, tree: Tree }> | null} */
  let last = null
  return (text, edits) => {
    const from = last
    const follows = from !== null && edits.reduce((done, op) => applyText(done, op), from.text) === text
    const fragments =
      from === null || !follows
        ? []
        : edits.reduce(
            (/** @type {readonly TreeFragment[]} */ kept, op) => TreeFragment.applyChanges(kept, rangesOf(op)),
            TreeFragment.addTree(from.tree),
          )
    const tree = parser.parse(text, fragments)
    last = { text, tree }
    return nodesOf(tree)
  }
}

export { lezerParse }
