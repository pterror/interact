/**
 * Rules turn a syntax tree into how its text is drawn, as `text`'s Rules table does: each rule names the classes the
 * text of a kind of node is drawn with. A selector is a node's name, or `Parent/Name` for a node directly inside a
 * parent of that name, which wins over the plain name. Marks (overlays' ranges, overlays.js) add their classes to the
 * text they cover, after the rules'. The text is cut into runs where the classes change, each with the classes of
 * every node it is in, the outer node's first, then its marks' in order; text nothing styles is a run with none.
 */

/** @typedef {number} i32 */

/**
 * A node of a syntax tree (syntax-tree.js): its kind, where it is in the text (UTF-16 offsets), and the node it is in,
 * by its place among the nodes (`-1`: none)
 * @typedef {Readonly<{ name: string, from: i32, to: i32, parent: i32 }>} SyntaxNode
 */

/**
 * The classes each kind of node's text is drawn with, by selector
 * @typedef {Readonly<{ [selector: string]: readonly string[] }>} Rules
 */

/**
 * A run of text drawn with the same classes: from `from` to `to` (UTF-16 offsets)
 * @typedef {Readonly<{ from: i32, to: i32, classes: readonly string[] }>} TextRun
 */

/**
 * The classes a node's rule gives it
 * @param {Rules} rules - The rules
 * @param {readonly SyntaxNode[]} nodes - The tree
 * @param {SyntaxNode} node - One of its nodes
 * @returns {readonly string[]} Its classes (none where no rule names it)
 */
function classesOf(rules, nodes, node) {
  const parent = node.parent < 0 ? null : (nodes[node.parent] ?? null)
  const nested = parent === null ? '' : `${parent.name}/${node.name}`
  if (nested !== '' && Object.hasOwn(rules, nested)) {
    return rules[nested] ?? []
  }
  const { name } = node
  return Object.hasOwn(rules, name) ? (rules[name] ?? []) : []
}

/**
 * @param {readonly string[]} one - Classes
 * @param {readonly string[]} other - Other classes
 * @returns {boolean} Whether they are the same, in the same order
 */
function sameClasses(one, other) {
  return one.length === other.length && one.every((name, at) => (other[at] ?? null) === name)
}

/**
 * The runs a text is drawn in
 * @param {i32} length - The text's length, in UTF-16 units
 * @param {readonly SyntaxNode[]} nodes - Its syntax tree, each node before the nodes inside it
 * @param {Rules} rules - The rules
 * @param {readonly TextRun[]} marks - Ranges marked with classes of their own
 * @param {readonly i32[]} cuts - Further places to cut runs at, whatever their classes (where a suggestion starts and
 *   ends)
 * @returns {readonly TextRun[]} The runs, in order, together the whole text
 */
function ruleRuns(length, nodes, rules, marks, cuts) {
  /** @type {readonly TextRun[]} */
  const ruled = nodes.flatMap((node) => {
    const classes = classesOf(rules, nodes, node)
    return classes.length > 0 && node.from < node.to ? [{ classes, from: node.from, to: node.to }] : []
  })
  const styled = [...ruled, ...marks.filter((mark) => mark.classes.length > 0 && mark.from < mark.to)]
  const places = [...cuts, ...styled.flatMap((node) => [node.from, node.to])]
  /** @type {readonly TextRun[]} */
  let runs = []
  /** @type {i32} */
  let from = 0
  while (from < length) {
    const start = from
    /** @type {i32} */
    const to = places.reduce((/** @type {i32} */ best, at) => (at > start && at < best ? at : best), length) | 0
    const classes = styled.filter((node) => node.from <= start && to <= node.to).flatMap((node) => node.classes)
    const last = runs.at(-1) ?? null
    runs =
      last !== null && !cuts.includes(start) && sameClasses(last.classes, classes)
        ? [...runs.slice(0, -1), { classes, from: last.from, to }]
        : [...runs, { classes, from: start, to }]
    from = to
  }
  return runs
}

export { ruleRuns }
