/**
 * Rewrites a function into a form the planner reads, keeping what it computes: a step's result chosen by a condition
 * becomes a choice of `return`s, and one bound (`const [next, out] = c ? a : b`) a choice of blocks, each binding its
 * branch and running the rest of the block (`chooseBlocks`, which runs first, before effects are threaded); a call in tail position of a function that takes a step's result is inlined; a local
 * record used only for its fields becomes one local per field; a local that is a literal becomes a module constant.
 */

import { blocksOf, children, completes, eachExpr, eachInStmt, exprsOf, mapChildren } from './walk.js'

/** @import ts from 'typescript' */
/** @import { Binding, Constant, Entry, Expr, Fn, Pattern, Stmt } from './ir.js' */

/** The functions being inlined: one reached again inside itself (a recursion) stays a call */
/** @type {Set<Fn>} */
const inlining = new Set()

/**
 * What normalizing needs: which types are a step's result, a fresh local's id, and the module constants made
 * @typedef {Readonly<{
 *   isResult: (type: ts.Type) => boolean,
 *   isResultOrNull: (type: ts.Type) => boolean,
 *   nullType: ts.Type,
 *   booleanType: ts.Type,
 *   fresh: (name: string, type: ts.Type) => Binding,
 *   constant: (name: string, value: Expr, module: string) => Constant,
 *   resultKind: (fn: Fn) => 'result' | 'nullable' | null,
 *   hasField: (type: ts.Type, name: string) => boolean | null,
 * }>} Context
 */

/**
 * Normalizes a function's body
 * @param {Fn} fn - The function
 * @param {Context} context - What normalizing needs
 * @returns {readonly Stmt[]} Its body, normalized
 */
function normalize(fn, context) {
  const returns = inlineReaders(block(fn.body, context, fn), context, fn)
  const inlined = arraysInPlace(inlineArrays(sliceSearches(propagateAliases(returns))))
  return literalsToConstants(scalarRecords(inlined, context), context, fn.module)
}

/**
 * Normalizes a block
 * @param {readonly Stmt[]} stmts - The block
 * @param {Context} context - What normalizing needs
 * @param {Fn} fn - The function it is in
 * @returns {Stmt[]} The block
 */
function block(stmts, context, fn) {
  return stmts.flatMap((stmt) => statement(stmt, context, fn))
}

/**
 * Each step's result a block binds chosen by a condition (`const [next, out] = c ? a : b`), and what follows it in
 * the block, made a choice of blocks: each binds its branch, and runs the rest of the block
 * @param {readonly Stmt[]} stmts - A block
 * @param {Context} context - What normalizing needs
 * @returns {Stmt[]} The block
 */
function chooseBlocks(stmts, context) {
  const at = stmts.findIndex((stmt) => chosenResult(stmt, context) !== null)
  const chosen = at === -1 ? null : chosenResult(stmts[at], context)
  if (chosen === null) {
    return stmts.map((stmt) => mapBlocks(stmt, (inner) => chooseBlocks(inner, context)))
  }
  const { pattern, stmt, value } = chosen
  const rest = stmts.slice(at + 1)
  /** @type {Map<Binding, Binding>} */
  const renamed = new Map()
  // The branch not taken first gets locals of its own, so that no local is bound twice
  const [falseConst, ...falseRest] = [{ ...stmt, pattern, value: value.whenFalse }, ...rest].map((one) =>
    renameStmt(one, renamed, context),
  )
  const whenFalse = falseConst === undefined ? falseRest : [...bindEach(falseConst), ...falseRest]
  return [
    ...stmts.slice(0, at).map((one) => mapBlocks(one, (inner) => chooseBlocks(inner, context))),
    {
      at: stmt.at,
      kind: 'if',
      test: value.test,
      whenFalse: chooseBlocks(whenFalse, context),
      whenTrue: chooseBlocks([...bindEach({ ...stmt, pattern, value: value.whenTrue }), ...rest], context),
    },
  ]
}

/**
 * A branch's `const` whose result is written out (`const [next, out] = [state, [...out, effect]]`), bound one element at
 * a time, as effects are threaded through a result made in place
 * @param {Stmt} stmt - The `const`
 * @returns {Stmt[]} It, or a `const` per element
 */
function bindEach(stmt) {
  if (stmt.kind !== 'const' || stmt.pattern.kind !== 'tuple' || stmt.value.kind !== 'array') {
    return [stmt]
  }
  const { items } = stmt.value
  const patterns = stmt.pattern.items
  /** @type {Stmt[]} */
  const each = []
  for (const [at, item] of items.entries()) {
    const one = patterns[at]
    if (item.spread || one === null || one === undefined || one.kind !== 'bind') {
      return [stmt]
    }
    each.push({ at: stmt.at, kind: 'const', pattern: one, value: item.value })
  }
  return items.length === patterns.length ? each : [stmt]
}

/**
 * @param {Expr} expr - A conditional's branch
 * @param {Context} context - What normalizing needs
 * @returns {boolean} Whether a branch of it, through the conditionals in it, is a step's result. One written out isn't
 *   typed as one unless something gives it the type (`[state, out]` is an array)
 */
function hasResult(expr, context) {
  if (expr.kind === 'conditional') {
    return hasResult(expr.whenTrue, context) || hasResult(expr.whenFalse, context)
  }
  return context.isResult(expr.type)
}

/**
 * A `const` binding a step's result chosen by a condition, destructured
 * @param {Stmt | undefined} stmt - A statement
 * @param {Context} context - What normalizing needs
 * @returns {Readonly<{ stmt: Stmt & { kind: 'const' }, pattern: Pattern, value: Expr & { kind: 'conditional' } }> | null} It, its pattern
 *   and the condition, or `null` if it is none
 */
function chosenResult(stmt, context) {
  if (
    stmt?.kind !== 'const' ||
    stmt.pattern.kind !== 'tuple' ||
    stmt.value.kind !== 'conditional' ||
    !(context.isResult(stmt.pattern.type) || hasResult(stmt.value, context))
  ) {
    return null
  }
  return { pattern: stmt.pattern, stmt, value: stmt.value }
}

/**
 * Normalizes a statement
 * @param {Stmt} stmt - The statement
 * @param {Context} context - What normalizing needs
 * @param {Fn} fn - The function it is in
 * @returns {Stmt[]} The statements it becomes
 */
function statement(stmt, context, fn) {
  if (stmt.kind === 'return') {
    return returning(stmt.value, stmt.at, context, fn)
  }
  if (stmt.kind === 'if') {
    return [{ ...stmt, whenFalse: block(stmt.whenFalse, context, fn), whenTrue: block(stmt.whenTrue, context, fn) }]
  }
  if (stmt.kind === 'switch') {
    return [
      {
        ...stmt,
        cases: stmt.cases.map((one) => ({ ...one, body: block(one.body, context, fn) })),
        fallback: stmt.fallback === null ? null : block(stmt.fallback, context, fn),
      },
    ]
  }
  if (stmt.kind === 'while') {
    return [{ ...stmt, body: block(stmt.body, context, fn) }]
  }
  return [stmt]
}

/**
 * A `return` of a step's result: one `return` per choice, and a tail call of a function taking a result inlined
 * @param {Expr} value - What is returned
 * @param {ts.Node} at - The `return`
 * @param {Context} context - What normalizing needs
 * @param {Fn} fn - The function it is in
 * @returns {Stmt[]} The statements
 */
function returning(value, at, context, fn) {
  if (context.resultKind(fn) === null) {
    return [{ at, kind: 'return', value }]
  }
  if (value.kind === 'conditional') {
    return [
      {
        at,
        kind: 'if',
        whenFalse: returning(value.whenFalse, at, context, fn),
        test: value.test,
        whenTrue: returning(value.whenTrue, at, context, fn),
      },
    ]
  }
  if (
    value.kind === 'logical' &&
    value.op === '??' &&
    value.left.kind === 'call' &&
    context.resultKind(value.left.fn) === 'nullable'
  ) {
    const held = context.fresh('handled', value.left.type)
    /** @type {Expr} */
    const local = { at: value.left.at, binding: held, kind: 'local', type: value.left.type }
    /** @type {Expr} */
    const nothing = { at, kind: 'literal', type: context.nullType, value: null }
    return [
      { at, kind: 'const', pattern: { binding: held, kind: 'bind' }, value: value.left },
      {
        at,
        kind: 'if',
        whenFalse: [],
        test: { at, kind: 'binary', left: local, op: '!==', right: nothing, type: context.booleanType },
        whenTrue: [{ at, kind: 'return', value: local }],
      },
      ...returning(value.right, at, context, fn),
    ]
  }
  if (value.kind === 'call' && takesResult(value.fn, context) && !inlining.has(value.fn)) {
    inlining.add(value.fn)
    try {
      return block(inline(value.fn, value.args, context), context, value.fn)
    } finally {
      inlining.delete(value.fn)
    }
  }
  const [state, effects] = value.kind === 'array' ? value.items : []
  if (value.kind === 'array' && value.items.length === 2 && state !== undefined && effects !== undefined) {
    /** @type {Stmt[]} */
    const bound = []
    const made = madeEffects(effects.value, bound, context)
    if (made !== effects.value) {
      return [...bound, { at, kind: 'return', value: { ...value, items: [state, { ...effects, value: made }] } }]
    }
  }
  return [{ at, kind: 'return', value }]
}

/**
 * Returned effects with each call of a function that makes an array of effects in a straight line (`cancelOut(state)`:
 * constants, then the array written out) replaced by that array, its parameters and constants bound first: each effect
 * is then seen where it is appended
 * @param {Expr} effects - The effects returned
 * @param {Stmt[]} bound - Where the arguments' bindings go, added to
 * @param {Context} context - What normalizing needs
 * @returns {Expr} The effects, or the same expression if no call was replaced
 */
function madeEffects(effects, bound, context) {
  if (effects.kind === 'call' && context.resultKind(effects.fn) === null) {
    const last = effects.fn.body.at(-1)
    if (
      inlining.has(effects.fn) ||
      last?.kind !== 'return' ||
      !isArrayChoice(last.value) ||
      effects.fn.body.slice(0, -1).some((stmt) => stmt.kind !== 'const')
    ) {
      return effects
    }
    const inlined = inline(effects.fn, effects.args, context)
    const returned = inlined.at(-1)
    if (returned?.kind !== 'return') {
      return effects
    }
    bound.push(...inlined.slice(0, -1))
    inlining.add(effects.fn)
    try {
      return madeEffects(returned.value, bound, context)
    } finally {
      inlining.delete(effects.fn)
    }
  }
  if (effects.kind === 'array' && effects.items.some((item) => item.spread && item.value.kind === 'call')) {
    const items = effects.items.map((item) => {
      const made = item.spread ? madeEffects(item.value, bound, context) : item.value
      return made === item.value ? item : { ...item, value: made }
    })
    return items.some((item, at) => item !== effects.items[at]) ? { ...effects, items } : effects
  }
  return effects
}

/**
 * Whether a function takes a step's result as a parameter
 * @param {Fn} fn - The function
 * @param {Context} context - What normalizing needs
 * @returns {boolean} Whether it does
 */
function takesResult(fn, context) {
  return fn.params.some((param) => param.kind === 'tuple' && context.isResult(param.type))
}

/**
 * A function's body in place of a call of it in tail position: each parameter bound to its argument, in order
 * @param {Fn} fn - The function
 * @param {readonly Expr[]} args - The arguments
 * @param {Context} context - What normalizing needs
 * @returns {Stmt[]} The body, its locals new
 */
function inline(fn, args, context) {
  /** @type {Map<Binding, Binding>} */
  const renamed = new Map()
  /** @type {Stmt[]} */
  const bound = []
  fn.params.forEach((param, at) => {
    const arg = args[at]
    if (arg === undefined) {
      throw new Error(`A call of ${fn.name} has too few arguments`)
    }
    bound.push({ at: arg.at, kind: 'const', pattern: renamePattern(param, renamed, context), value: arg })
  })
  return [...bound, ...fn.body.map((stmt) => renameStmt(stmt, renamed, context))]
}

/**
 * A pattern with new bindings
 * @param {Pattern} pattern - The pattern
 * @param {Map<Binding, Binding>} renamed - Old bindings to new, added to
 * @param {Context} context - What normalizing needs
 * @returns {Pattern} The pattern
 */
function renamePattern(pattern, renamed, context) {
  if (pattern.kind === 'bind') {
    const binding = { ...context.fresh(pattern.binding.name, pattern.binding.type), mutable: pattern.binding.mutable }
    renamed.set(pattern.binding, binding)
    return { binding, kind: 'bind' }
  }
  if (pattern.kind === 'tuple') {
    return {
      ...pattern,
      items: pattern.items.map((item) => (item === null ? null : renamePattern(item, renamed, context))),
    }
  }
  return {
    ...pattern,
    fields: pattern.fields.map((field) => ({ ...field, pattern: renamePattern(field.pattern, renamed, context) })),
  }
}

/**
 * A statement with its locals renamed
 * @param {Stmt} stmt - The statement
 * @param {Map<Binding, Binding>} renamed - Old bindings to new, added to
 * @param {Context} context - What normalizing needs
 * @returns {Stmt} The statement
 */
function renameStmt(stmt, renamed, context) {
  const expr = (/** @type {Expr} */ value) => renameExpr(value, renamed, context)
  const stmts = (/** @type {readonly Stmt[]} */ list) => list.map((one) => renameStmt(one, renamed, context))
  const binding = (/** @type {Binding} */ old) => renamed.get(old) ?? old
  switch (stmt.kind) {
    case 'const': {
      const value = expr(stmt.value)
      return { ...stmt, pattern: renamePattern(stmt.pattern, renamed, context), value }
    }
    case 'let': {
      const value = expr(stmt.value)
      const fresh = { ...context.fresh(stmt.binding.name, stmt.binding.type), mutable: true }
      renamed.set(stmt.binding, fresh)
      return { ...stmt, binding: fresh, value }
    }
    case 'assign': {
      return { ...stmt, binding: binding(stmt.binding), value: expr(stmt.value) }
    }
    case 'return': {
      return { ...stmt, value: expr(stmt.value) }
    }
    case 'if': {
      return { ...stmt, whenFalse: stmts(stmt.whenFalse), test: expr(stmt.test), whenTrue: stmts(stmt.whenTrue) }
    }
    case 'while': {
      return { ...stmt, body: stmts(stmt.body), test: expr(stmt.test) }
    }
    case 'switch': {
      return {
        ...stmt,
        cases: stmt.cases.map((one) => ({ body: stmts(one.body), tests: one.tests.map((test) => expr(test)) })),
        fallback: stmt.fallback === null ? null : stmts(stmt.fallback),
        subject: expr(stmt.subject),
      }
    }
    case 'set':
    case 'emit':
    case 'insert':
    case 'scan':
    case 'splice':
    case 'put':
    case 'compact': {
      throw new Error(`A ${stmt.kind} is not in a source function`)
    }
    default: {
      throw new TypeError('Not a statement')
    }
  }
}

/**
 * An expression with its locals renamed
 * @param {Expr} expr - The expression
 * @param {Map<Binding, Binding>} renamed - Old bindings to new
 * @param {Context} context - What normalizing needs
 * @returns {Expr} The expression
 */
function renameExpr(expr, renamed, context) {
  if (expr.kind === 'local') {
    const binding = renamed.get(expr.binding)
    return binding === undefined ? expr : { ...expr, binding }
  }
  if (expr.kind === 'lambda') {
    const params = expr.params.map((param) => renamePattern(param, renamed, context))
    return { ...expr, body: expr.body.map((stmt) => renameStmt(stmt, renamed, context)), params }
  }
  return mapChildren(expr, (child) => renameExpr(child, renamed, context))
}

/**
 * Replaces each local that only names another (`const before = state`) with the other
 * @param {readonly Stmt[]} stmts - The function's body
 * @returns {readonly Stmt[]} The body
 */
function propagateAliases(stmts) {
  /** @type {Map<Binding, Binding>} */
  const same = new Map()
  return rewriteBlocks(stmts, (stmt) => {
    if (
      stmt.kind === 'const' &&
      stmt.pattern.kind === 'bind' &&
      stmt.value.kind === 'local' &&
      !stmt.value.binding.mutable &&
      !stmt.pattern.binding.mutable
    ) {
      same.set(stmt.pattern.binding, same.get(stmt.value.binding) ?? stmt.value.binding)
      return []
    }
    return [
      mapStmtExprs(stmt, (expr) =>
        deepMap(expr, (one) => {
          const binding = one.kind === 'local' ? same.get(one.binding) : undefined
          return binding === undefined ? one : { ...one, binding }
        }),
      ),
    ]
  })
}

/**
 * Searches a slice without making it: `list.slice(from, to).includes(value)`, or `keysOf(x).includes(value)` where
 * `keysOf` only returns a slice, becomes `includesIn(list, value, from, to)`
 * @param {readonly Stmt[]} stmts - The function's body
 * @returns {readonly Stmt[]} The body
 */
function sliceSearches(stmts) {
  return rewriteBlocks(stmts, (stmt) => [
    mapStmtExprs(stmt, (expr) =>
      deepMap(expr, (one) => {
        if (one.kind !== 'method' || one.name !== 'includes' || one.args.length !== 1) {
          return one
        }
        const [value] = one.args
        const slice = sliceOf(one.object)
        if (value === undefined || slice === null) {
          return one
        }
        return {
          args: [slice.object, value, ...slice.args],
          at: one.at,
          kind: 'builtin',
          name: 'includesIn',
          type: one.type,
        }
      }),
    ),
  ])
}

/**
 * The slice an expression is: a `slice` call, or a call of a function that only returns one, its parameters given
 * as the arguments (each a local, a constant or a literal, so it can be read again)
 * @param {Expr} expr - The expression
 * @returns {(Expr & { kind: 'method' }) | null} The slice
 */
function sliceOf(expr) {
  if (expr.kind === 'method' && expr.name === 'slice' && expr.args.length <= 2) {
    return expr
  }
  if (
    expr.kind !== 'call' ||
    !expr.args.every((arg) => arg.kind === 'local' || arg.kind === 'constant' || arg.kind === 'literal')
  ) {
    return null
  }
  const [only] = expr.fn.body
  if (expr.fn.body.length !== 1 || only?.kind !== 'return') {
    return null
  }
  /** @type {Map<Binding, Expr>} */
  const given = new Map()
  for (const [at, param] of expr.fn.params.entries()) {
    const arg = expr.args[at]
    if (param.kind !== 'bind' || arg === undefined) {
      return null
    }
    given.set(param.binding, arg)
  }
  const body = deepMap(only.value, (one) => (one.kind === 'local' ? (given.get(one.binding) ?? one) : one))
  return body.kind === 'method' && body.name === 'slice' && body.args.length <= 2 ? body : null
}

/**
 * Puts each local holding an array literal, or a choice of arrays (`same ? NONE : [...]`), where it is used, when it is
 * used once, or once in each of the `return`s it is used in and nowhere else (so once on any path) and isn't a literal
 * (which becomes a constant, made once), and not in a loop or a function: an array of effects returned can then be
 * appended without making it
 * @param {readonly Stmt[]} stmts - The function's body
 * @returns {readonly Stmt[]} The body
 */
function inlineArrays(stmts) {
  /** @type {Map<Binding, number>} */
  const uses = new Map()
  /** @type {Set<Binding>} */
  const looped = new Set()
  /** @type {Set<Binding>} */
  const outsideReturns = new Set()
  /** @type {Set<Binding>} */
  const twiceInAReturn = new Set()
  /**
   * Counts the reads of locals in some statements
   * @param {readonly Stmt[]} list - The statements
   * @param {boolean} inLoop - Whether they are in a loop
   * @returns {void}
   */
  const count = (list, inLoop) => {
    for (const stmt of list) {
      /** @type {Set<Binding>} */
      const here = new Set()
      for (const expr of exprsOf(stmt)) {
        eachExpr(expr, (one) => {
          if (one.kind === 'local') {
            uses.set(one.binding, (uses.get(one.binding) ?? 0) + 1)
            if (stmt.kind !== 'return') {
              outsideReturns.add(one.binding)
            } else if (here.has(one.binding)) {
              twiceInAReturn.add(one.binding)
            }
            here.add(one.binding)
            if (inLoop) {
              looped.add(one.binding)
            }
          }
          if (one.kind === 'lambda') {
            for (const inner of one.body) {
              eachInStmt(inner, (read) => {
                if (read.kind === 'local') {
                  looped.add(read.binding)
                }
              })
            }
          }
        })
      }
      for (const inner of blocksOf(stmt)) {
        count(inner, inLoop || stmt.kind === 'while')
      }
    }
  }
  count(stmts, false)
  /** @type {Map<Binding, Expr>} */
  const values = new Map()
  /**
   * @param {Expr} expr - An expression, which may read a local put where it is used
   * @returns {Expr} It, each such local replaced by its value
   */
  const placed = (expr) => deepMap(expr, (one) => (one.kind === 'local' ? (values.get(one.binding) ?? one) : one))
  return rewriteBlocks(stmts, (stmt) => {
    if (
      stmt.kind === 'const' &&
      stmt.pattern.kind === 'bind' &&
      isArrayChoice(stmt.value) &&
      (uses.get(stmt.pattern.binding) === 1 ||
        (!outsideReturns.has(stmt.pattern.binding) &&
          !twiceInAReturn.has(stmt.pattern.binding) &&
          !isLiteral(stmt.value))) &&
      !looped.has(stmt.pattern.binding)
    ) {
      // Its value placed too: it may read a local put where it is used before it, which no statement declares now
      values.set(stmt.pattern.binding, placed(stmt.value))
      return []
    }
    return [mapStmtExprs(stmt, placed)]
  })
}

/** Array methods that read an array and keep nothing of it */
const READING = new Set([
  'at',
  'every',
  'find',
  'findIndex',
  'findLast',
  'findLastIndex',
  'includes',
  'indexOf',
  'join',
  'lastIndexOf',
  'slice',
  'some',
])

/** Array methods that make a new array */
const MAKING = new Set(['concat', 'filter', 'flatMap', 'map', 'slice', 'toReversed', 'toSorted', 'toSpliced'])

/**
 * Items put into an array the function just made, where the source makes a new one around them
 * (`[...a.slice(0, i), x, ...a.slice(i)]`) and the old one is not read again: the array is changed in place
 * @param {readonly Stmt[]} stmts - A block
 * @returns {Stmt[]} The block
 */
function arraysInPlace(stmts) {
  /** @type {Stmt[]} */
  const result = stmts.map((stmt) => mapBlocks(stmt, arraysInPlace))
  for (let at = 0; at < result.length; at += 1) {
    const made = result[at]
    if (made?.kind !== 'const' || made.pattern.kind !== 'bind' || !isMadeArray(made.value)) {
      continue
    }
    const array = made.pattern.binding
    const later = result.slice(at + 1)
    const index = later.findIndex((stmt) => exprsOf(stmt).some((expr) => insertionIn(expr, array) !== null))
    const target = later[index]
    if (target === undefined || blocksOf(target).length > 0) {
      continue
    }
    const between = later.slice(0, index)
    const after = later.slice(index + 1)
    const found = exprsOf(target)
      .map((expr) => insertionIn(expr, array))
      .find((one) => one !== null)
    if (
      found === undefined ||
      !between.every((stmt) => onlyRead(stmt, array)) ||
      after.some((stmt) => readsDeep(stmt, array)) ||
      exprsOf(target).reduce((sum, expr) => sum + readCount(expr, array), 0) !== 2
    ) {
      continue
    }
    const { insertion, index: place, items } = found
    /** @type {Stmt} */
    const splice = { array, at: insertion.at, index: place, items, kind: 'splice' }
    const replaced = mapStmtExprs(target, (expr) =>
      deepMap(expr, (one) => (one === insertion ? { at: one.at, binding: array, kind: 'local', type: one.type } : one)),
    )
    result.splice(at + 1 + index, 1, splice, replaced)
  }
  return result
}

/**
 * Whether an expression makes a new array
 * @param {Expr} expr - The expression
 * @returns {boolean} Whether it does
 */
function isMadeArray(expr) {
  return expr.kind === 'array' || (expr.kind === 'method' && MAKING.has(expr.name))
}

/**
 * The insertion into an array an expression has: `[...array.slice(0, i), ...items, ...array.slice(i)]`, `i` a local
 * or a literal
 * @param {Expr} expr - The expression
 * @param {Binding} array - The array
 * @returns {Readonly<{ insertion: Expr, index: Expr, items: readonly Expr[] }> | null} It
 */
function insertionIn(expr, array) {
  /** @type {Readonly<{ insertion: Expr, index: Expr, items: readonly Expr[] }> | null} */
  let found = null
  eachExpr(expr, (one) => {
    if (found !== null || one.kind !== 'array' || one.items.length < 3) {
      return
    }
    const first = one.items[0]
    const last = one.items.at(-1)
    const middle = one.items.slice(1, -1)
    const head = first?.spread === true ? sliceOfArray(first.value, array) : null
    const tail = last?.spread === true ? sliceOfArray(last.value, array) : null
    if (
      head?.length !== 2 ||
      tail?.length !== 1 ||
      head[0]?.kind !== 'literal' ||
      head[0].value !== 0 ||
      head[1] === undefined ||
      tail[0] === undefined ||
      !sameIndex(head[1], tail[0]) ||
      middle.some((item) => item.spread)
    ) {
      return
    }
    found = { index: tail[0], insertion: one, items: middle.map((item) => item.value) }
  })
  return found
}

/**
 * The arguments of `array.slice(...)`
 * @param {Expr} expr - The expression
 * @param {Binding} array - The array
 * @returns {readonly Expr[] | null} Them, if it is that
 */
function sliceOfArray(expr, array) {
  return expr.kind === 'method' &&
    expr.name === 'slice' &&
    expr.object.kind === 'local' &&
    expr.object.binding === array
    ? expr.args
    : null
}

/**
 * Whether two indices are the same local or literal
 * @param {Expr} a - One
 * @param {Expr} b - The other
 * @returns {boolean} Whether they are
 */
function sameIndex(a, b) {
  if (a.kind === 'local' && b.kind === 'local') {
    return a.binding === b.binding
  }
  return a.kind === 'literal' && b.kind === 'literal' && a.value === b.value
}

/**
 * Whether a statement only reads an array: a method that keeps nothing of it, its length or an element, except in a
 * block that returns, which never reaches what comes after
 * @param {Stmt} stmt - The statement
 * @param {Binding} array - The array
 * @returns {boolean} Whether it does
 */
function onlyRead(stmt, array) {
  const own = exprsOf(stmt).every((expr) => readsOnly(expr, array))
  return own && blocksOf(stmt).every((inner) => !completes(inner) || inner.every((one) => onlyRead(one, array)))
}

/**
 * Whether an expression only reads an array
 * @param {Expr} expr - The expression
 * @param {Binding} array - The array
 * @returns {boolean} Whether it does
 */
function readsOnly(expr, array) {
  const isArray = (/** @type {Expr} */ one) => one.kind === 'local' && one.binding === array
  if (isArray(expr)) {
    return false
  }
  if (expr.kind === 'lambda') {
    return !expr.body.some((stmt) => readsDeep(stmt, array))
  }
  const reads =
    (expr.kind === 'method' && READING.has(expr.name) && isArray(expr.object)) ||
    (expr.kind === 'field' && expr.name === 'length' && isArray(expr.object)) ||
    (expr.kind === 'index' && isArray(expr.object))
  const rest = reads ? children(expr).filter((child) => !isArray(child)) : children(expr)
  return rest.every((child) => readsOnly(child, array))
}

/**
 * Whether a statement reads a local anywhere, lambdas included
 * @param {Stmt} stmt - The statement
 * @param {Binding} binding - The local
 * @returns {boolean} Whether it does
 */
function readsDeep(stmt, binding) {
  return (
    exprsOf(stmt).some((expr) => readCount(expr, binding) > 0) ||
    blocksOf(stmt).some((inner) => inner.some((one) => readsDeep(one, binding)))
  )
}

/**
 * How many times an expression reads a local, lambdas' bodies included
 * @param {Expr} expr - The expression
 * @param {Binding} binding - The local
 * @returns {number} How many
 */
function readCount(expr, binding) {
  if (expr.kind === 'local') {
    return expr.binding === binding ? 1 : 0
  }
  const inLambda = expr.kind === 'lambda' ? (expr.body.some((stmt) => readsDeep(stmt, binding)) ? 1 : 0) : 0
  return inLambda + children(expr).reduce((sum, child) => sum + readCount(child, binding), 0)
}

/**
 * Puts each reader given a record written out (`ready({ ...state, waiting: [] }, first)`) in place of its call, when
 * the reader only returns a value: the record's fields are read where the reader reads them, so the record isn't made.
 * A record given whole on to another reader goes on the same way; a record the reader keeps whole, or reads more than
 * once whole, keeps the call
 * @param {readonly Stmt[]} stmts - A block
 * @param {Context} context - What normalizing needs
 * @param {Fn} fn - The function it is in
 * @returns {Stmt[]} The block
 */
function inlineReaders(stmts, context, fn) {
  return rewriteBlocks(stmts, (stmt) => [
    mapStmtExprs(stmt, (expr) =>
      deepMap(expr, (one) => (one.kind === 'call' ? readerInPlace(one, context, fn) : folded(one))),
    ),
  ])
}

/**
 * A reader's value in place of its call, given a record written out, or the call
 * @param {Expr & { kind: 'call' }} call - The call
 * @param {Context} context - What normalizing needs
 * @param {Fn} fn - The function it is in
 * @returns {Expr} The value, or the call
 */
function readerInPlace(call, context, fn) {
  const callee = call.fn
  const returned = returnedValue(callee)
  if (
    callee === fn ||
    inlining.has(callee) ||
    returned === null ||
    context.resultKind(callee) !== null ||
    !call.args.some((arg) => arg.kind === 'record')
  ) {
    return call
  }
  /** @type {Map<Binding, Expr>} */
  const given = new Map()
  /** @type {Expr[]} */
  const shared = []
  for (const [index, param] of callee.params.entries()) {
    const arg = call.args[index]
    if (param.kind !== 'bind' || arg === undefined) {
      return call
    }
    if (arg.kind === 'record' && wholeReads(returned, param.binding) > 1) {
      shared.push(arg)
    } else if (arg.kind !== 'record' && readCount(returned, param.binding) > 1 && !isSimple(arg)) {
      return call
    }
    given.set(param.binding, arg)
  }
  inlining.add(callee)
  const value = deepMap(returned, (one) => {
    if (one.kind === 'local') {
      return given.get(one.binding) ?? one
    }
    if (one.kind === 'field' && !one.optional && one.object.kind === 'record') {
      return fieldOf(one.object, one.name, one, context) ?? one
    }
    if (one.kind === 'field' && one.name === 'length' && one.object.kind === 'array') {
      return one.object.items.some((item) => item.spread)
        ? one
        : { at: one.at, kind: 'literal', type: one.type, value: one.object.items.length }
    }
    if (one.kind === 'call') {
      return readerInPlace(one, context, fn)
    }
    return folded(one)
  })
  inlining.delete(callee)
  /** @type {Expr[]} */
  const left = []
  eachExpr(value, (one) => {
    if (shared.includes(one)) {
      left.push(one)
    }
  })
  return left.length > 0 ? call : value
}

/**
 * What a reader returns, its locals put where they are read: a body of `const`s of simple values (or fields of one)
 * and a `return`
 * @param {Fn} callee - The reader
 * @returns {Expr | null} The value, or `null` if its body is anything else
 */
function returnedValue(callee) {
  const last = callee.body.at(-1)
  if (last?.kind !== 'return') {
    return null
  }
  let value = last.value
  for (const stmt of callee.body.slice(0, -1).toReversed()) {
    if (stmt.kind !== 'const') {
      return null
    }
    /** @type {Map<Binding, Expr>} */
    const bound = new Map()
    if (stmt.pattern.kind === 'bind') {
      if (!isSimple(stmt.value) && readCount(value, stmt.pattern.binding) > 1) {
        return null
      }
      bound.set(stmt.pattern.binding, stmt.value)
    } else if (stmt.pattern.kind === 'object' && isSimple(stmt.value)) {
      for (const one of stmt.pattern.fields) {
        if (one.pattern.kind !== 'bind') {
          return null
        }
        const { binding } = one.pattern
        bound.set(binding, {
          at: stmt.at,
          kind: 'field',
          name: one.name,
          object: stmt.value,
          optional: false,
          type: binding.type,
        })
      }
    } else {
      return null
    }
    value = deepMap(value, (one) => (one.kind === 'local' ? (bound.get(one.binding) ?? one) : one))
  }
  return value
}

/**
 * An expression over literals the inlining left, worked out: a comparison of two, `&&` or `||` after one, and an
 * element of an array written out
 * @param {Expr} expr - The expression
 * @returns {Expr} It, worked out where it can be
 */
function folded(expr) {
  if (
    expr.kind === 'binary' &&
    (expr.op === '===' || expr.op === '!==') &&
    expr.left.kind === 'literal' &&
    expr.right.kind === 'literal'
  ) {
    return {
      at: expr.at,
      kind: 'literal',
      type: expr.type,
      value: (expr.left.value === expr.right.value) === (expr.op === '==='),
    }
  }
  if (
    expr.kind === 'index' &&
    expr.object.kind === 'array' &&
    expr.index.kind === 'literal' &&
    typeof expr.index.value === 'number' &&
    expr.object.items.every((item) => !item.spread)
  ) {
    return expr.object.items[expr.index.value]?.value ?? expr
  }
  if (
    expr.kind === 'logical' &&
    expr.op !== '??' &&
    expr.left.kind === 'literal' &&
    typeof expr.left.value === 'boolean'
  ) {
    return expr.left.value === (expr.op === '&&') ? expr.right : expr.left
  }
  return expr
}

/**
 * A field of a record written out, read where it is set: by its own entry, or from the last spread that has it (the
 * first spread, if no entry after it sets the field, whatever its type says)
 * @param {Expr & { kind: 'record' }} record - The record
 * @param {string} name - The field
 * @param {Expr} read - The read, for its type and place
 * @param {Context} context - What normalizing needs
 * @returns {Expr | null} The field's value, or `null` if which entry sets it isn't known
 */
function fieldOf(record, name, read, context) {
  const firstSpread = record.entries.findIndex((entry) => entry.kind === 'spread')
  for (const [at, entry] of [...record.entries.entries()].toReversed()) {
    if (entry.kind === 'field' && entry.name === name) {
      return entry.value
    }
    if (entry.kind === 'spread') {
      const has = at === firstSpread ? true : context.hasField(entry.value.type, name)
      if (has === null) {
        return null
      }
      if (has) {
        return { at: read.at, kind: 'field', name, object: entry.value, optional: false, type: read.type }
      }
    }
  }
  return null
}

/**
 * How many times an expression reads a local other than for a field of it
 * @param {Expr} expr - The expression
 * @param {Binding} binding - The local
 * @returns {number} How many
 */
function wholeReads(expr, binding) {
  if (expr.kind === 'field' && expr.object.kind === 'local' && expr.object.binding === binding) {
    return 0
  }
  if (expr.kind === 'lambda') {
    return readCount(expr, binding)
  }
  return readCount(expr, binding) === 0
    ? 0
    : expr.kind === 'local'
      ? 1
      : children(expr).reduce((sum, child) => sum + wholeReads(child, binding), 0)
}

/**
 * Whether an expression is cheap to read again and makes nothing: a local, a constant, a literal or a field of one
 * @param {Expr} expr - The expression
 * @returns {boolean} Whether it is
 */
function isSimple(expr) {
  return (
    expr.kind === 'local' ||
    expr.kind === 'constant' ||
    expr.kind === 'literal' ||
    (expr.kind === 'field' && isSimple(expr.object))
  )
}

/**
 * A statement with its nested blocks mapped
 * @param {Stmt} stmt - The statement
 * @param {(stmts: readonly Stmt[]) => Stmt[]} map - The mapping
 * @returns {Stmt} It
 */
function mapBlocks(stmt, map) {
  if (stmt.kind === 'if') {
    return { ...stmt, whenFalse: map(stmt.whenFalse), whenTrue: map(stmt.whenTrue) }
  }
  if (stmt.kind === 'while') {
    return { ...stmt, body: map(stmt.body) }
  }
  if (stmt.kind === 'switch') {
    return {
      ...stmt,
      cases: stmt.cases.map((one) => ({ ...one, body: map(one.body) })),
      fallback: stmt.fallback === null ? null : map(stmt.fallback),
    }
  }
  return stmt
}

/**
 * Whether an expression is an array literal, a constant array, or a choice between such
 * @param {Expr} expr - The expression
 * @returns {boolean} Whether it is
 */
function isArrayChoice(expr) {
  if (expr.kind === 'conditional') {
    return isArrayChoice(expr.whenTrue) && isArrayChoice(expr.whenFalse)
  }
  return expr.kind === 'array' || (expr.kind === 'constant' && expr.constant.value.kind === 'array')
}

/**
 * Replaces each local record literal used only by its fields (`own.base`, `...own`), or whole as an item of an array a
 * `return` makes (an effect: `[question]`, where it is made again from the fields), with a local per field
 * @param {readonly Stmt[]} stmts - The function's body
 * @param {Context} context - What normalizing needs
 * @returns {readonly Stmt[]} The body
 */
function scalarRecords(stmts, context) {
  /** @type {Map<Binding, Readonly<{ fields: Map<string, Expr> }>>} */
  const candidates = new Map()
  /** @type {Set<Binding>} */
  const escaped = new Set()
  /** @type {Set<Expr>} */
  const fine = new Set()
  const visit = (/** @type {Expr} */ expr) => {
    if (expr.kind === 'field' && expr.object.kind === 'local' && !expr.optional) {
      fine.add(expr.object)
    }
    if (expr.kind === 'record') {
      for (const entry of expr.entries) {
        if (entry.kind === 'spread' && entry.value.kind === 'local') {
          fine.add(entry.value)
        }
      }
    }
  }
  const find = (/** @type {readonly Stmt[]} */ list) => {
    for (const stmt of list) {
      if (
        stmt.kind === 'const' &&
        stmt.pattern.kind === 'bind' &&
        stmt.value.kind === 'record' &&
        stmt.value.entries.every((entry) => entry.kind === 'field')
      ) {
        /** @type {Map<string, Expr>} */
        const fields = new Map()
        for (const entry of stmt.value.entries) {
          fields.set(entry.name, entry.value)
        }
        candidates.set(stmt.pattern.binding, { fields })
      }
      eachInStmt(stmt, visit)
    }
  }
  find(stmts)
  const returned = (/** @type {readonly Stmt[]} */ list) => {
    for (const stmt of list) {
      if (stmt.kind === 'return') {
        eachInStmt(stmt, (expr) => {
          if (expr.kind === 'array') {
            for (const item of expr.items) {
              if (!item.spread && item.value.kind === 'local') {
                fine.add(item.value)
              }
            }
          }
        })
      }
      for (const inner of blocksOf(stmt)) {
        returned(inner)
      }
    }
  }
  returned(stmts)
  for (const stmt of stmts) {
    eachInStmt(stmt, (expr) => {
      if (expr.kind === 'local' && candidates.has(expr.binding) && !fine.has(expr)) {
        escaped.add(expr.binding)
      }
    })
  }
  for (const binding of escaped) {
    candidates.delete(binding)
  }
  if (candidates.size === 0) {
    return stmts
  }
  /** @type {Map<Binding, Map<string, Expr>>} */
  const locals = new Map()
  return rewriteBlocks(stmts, (stmt) => {
    if (stmt.kind === 'const' && stmt.pattern.kind === 'bind' && candidates.has(stmt.pattern.binding)) {
      const { binding } = stmt.pattern
      /** @type {Map<string, Expr>} */
      const fields = new Map()
      /** @type {Stmt[]} */
      const out = []
      for (const [name, value] of candidates.get(binding)?.fields ?? []) {
        if (value.kind === 'local' || value.kind === 'literal' || value.kind === 'constant') {
          fields.set(name, value)
          continue
        }
        const local = context.fresh(`${binding.name}${capital(name)}`, value.type)
        fields.set(name, { at: value.at, binding: local, kind: 'local', type: value.type })
        out.push({ at: stmt.at, kind: 'const', pattern: { binding: local, kind: 'bind' }, value })
      }
      locals.set(binding, fields)
      return out
    }
    return [
      mapStmtExprs(stmt, (expr) =>
        deepMap(expr, (one) => {
          if (one.kind === 'field' && one.object.kind === 'local') {
            const replaced = locals.get(one.object.binding)?.get(one.name)
            return replaced ?? one
          }
          if (
            one.kind === 'array' &&
            one.items.some((item) => item.value.kind === 'local' && locals.has(item.value.binding))
          ) {
            const items = one.items.map((item) => {
              const fields = !item.spread && item.value.kind === 'local' ? locals.get(item.value.binding) : undefined
              if (fields === undefined) {
                return item
              }
              /** @type {Expr} */
              const made = {
                at: item.value.at,
                entries: [...fields].map(([name, value]) => fieldEntry(name, value)),
                kind: 'record',
                type: item.value.type,
              }
              return { ...item, value: made }
            })
            return { ...one, items }
          }
          if (
            one.kind === 'record' &&
            one.entries.some(
              (entry) => entry.kind === 'spread' && entry.value.kind === 'local' && locals.has(entry.value.binding),
            )
          ) {
            /** @type {Entry[]} */
            const entries = one.entries.flatMap((entry) => {
              const fields =
                entry.kind === 'spread' && entry.value.kind === 'local' ? locals.get(entry.value.binding) : undefined
              return fields === undefined ? [entry] : [...fields].map(([name, value]) => fieldEntry(name, value))
            })
            return { ...one, entries }
          }
          return one
        }),
      ),
    ]
  })
}

/**
 * Makes each local bound to a literal (numbers, strings, booleans, `null`, and arrays and records of them) a module
 * constant
 * @param {readonly Stmt[]} stmts - The function's body
 * @param {Context} context - What normalizing needs
 * @param {string} module - The module the constants are in
 * @returns {readonly Stmt[]} The body
 */
function literalsToConstants(stmts, context, module) {
  /** @type {Map<Binding, Constant>} */
  const made = new Map()
  return rewriteBlocks(stmts, (stmt) => {
    if (stmt.kind === 'const' && stmt.pattern.kind === 'bind' && isLiteral(stmt.value)) {
      made.set(stmt.pattern.binding, context.constant(stmt.pattern.binding.name, stmt.value, module))
      return []
    }
    return [
      mapStmtExprs(stmt, (expr) =>
        deepMap(expr, (one) => {
          const constant = one.kind === 'local' ? made.get(one.binding) : undefined
          return constant === undefined ? one : { at: one.at, constant, kind: 'constant', type: one.type }
        }),
      ),
    ]
  })
}

/**
 * Whether an expression is a literal: numbers, strings, booleans, `null`, and arrays and records of them
 * @param {Expr} expr - The expression
 * @returns {boolean} Whether it is
 */
function isLiteral(expr) {
  if (expr.kind === 'literal' || expr.kind === 'constant') {
    return true
  }
  if (expr.kind === 'record') {
    return expr.entries.length > 0 && expr.entries.every((entry) => entry.kind === 'field' && isLiteral(entry.value))
  }
  if (expr.kind === 'array') {
    return expr.items.length > 0 && expr.items.every((item) => !item.spread && isLiteral(item.value))
  }
  return false
}

/**
 * @param {string} name - A field's name
 * @param {Expr} value - Its value
 * @returns {Entry} The record entry
 */
function fieldEntry(name, value) {
  return { kind: 'field', name, value }
}

/**
 * A block with each statement rewritten, nested blocks first
 * @param {readonly Stmt[]} stmts - The block
 * @param {(stmt: Stmt) => Stmt[]} rewrite - What each statement becomes
 * @returns {Stmt[]} The block
 */
function rewriteBlocks(stmts, rewrite) {
  return stmts.flatMap((stmt) => {
    if (stmt.kind === 'if') {
      return rewrite({
        ...stmt,
        whenFalse: rewriteBlocks(stmt.whenFalse, rewrite),
        whenTrue: rewriteBlocks(stmt.whenTrue, rewrite),
      })
    }
    if (stmt.kind === 'while') {
      return rewrite({ ...stmt, body: rewriteBlocks(stmt.body, rewrite) })
    }
    if (stmt.kind === 'switch') {
      return rewrite({
        ...stmt,
        cases: stmt.cases.map((one) => ({ ...one, body: rewriteBlocks(one.body, rewrite) })),
        fallback: stmt.fallback === null ? null : rewriteBlocks(stmt.fallback, rewrite),
      })
    }
    return rewrite(stmt)
  })
}

/**
 * A statement with its own expressions mapped
 * @param {Stmt} stmt - The statement
 * @param {(expr: Expr) => Expr} map - The mapping
 * @returns {Stmt} The statement
 */
function mapStmtExprs(stmt, map) {
  if (stmt.kind === 'const' || stmt.kind === 'let' || stmt.kind === 'assign' || stmt.kind === 'return') {
    return { ...stmt, value: map(stmt.value) }
  }
  if (stmt.kind === 'if' || stmt.kind === 'while') {
    return { ...stmt, test: map(stmt.test) }
  }
  if (stmt.kind === 'switch') {
    return {
      ...stmt,
      cases: stmt.cases.map((one) => ({ ...one, tests: one.tests.map((test) => map(test)) })),
      subject: map(stmt.subject),
    }
  }
  return stmt
}

/**
 * An expression mapped bottom up, lambda bodies included
 * @param {Expr} expr - The expression
 * @param {(expr: Expr) => Expr} map - The mapping
 * @returns {Expr} The expression
 */
function deepMap(expr, map) {
  if (expr.kind === 'lambda') {
    const body = rewriteBlocks(expr.body, (stmt) => [mapStmtExprs(stmt, (inner) => deepMap(inner, map))])
    return map({ ...expr, body })
  }
  return map(mapChildren(expr, (child) => deepMap(child, map)))
}

/**
 * A name with its first letter capital
 * @param {string} name - The name
 * @returns {string} It, capitalized
 */
function capital(name) {
  return `${name.slice(0, 1).toUpperCase()}${name.slice(1)}`
}

export { capital, chooseBlocks, normalize }
