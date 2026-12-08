/**
 * Searches given a function become loops of their own, for JavaScript: `xs.some((x) => test)` is a call of a function
 * made for it, `some(xs, ...free)`, looping over `xs` until `test` holds. JavaScript makes the callback anew each
 * time the search is reached (for every element, inside another callback); the loop makes nothing. `some`, `every`,
 * `find` and `findIndex` are lifted, each giving what the method gives. Lua writes every search as a loop in place
 * already.
 */

import { bindingsOf, mapChildren, mapExprs, mapNested } from './walk.js'

/** @import ts from 'typescript' */
/** @import { Binding, Expr, Fn, Pattern, Stmt } from './ir.js' */

/** The searches lifted */
const SEARCHES = new Set(['every', 'find', 'findIndex', 'some'])

/**
 * What lifting needs: a fresh local, and the types it makes locals of
 * @typedef {Readonly<{
 *   fresh: (name: string, type: ts.Type) => Binding,
 *   numberType: ts.Type,
 *   booleanType: ts.Type,
 *   nextId: () => number,
 * }>} Context
 */

/**
 * Lifts the searches of a function's body
 * @param {Fn} fn - The function, planned
 * @param {Context} context - What lifting needs
 * @returns {Readonly<{ fn: Fn, made: readonly Fn[] }>} The function, its searches calls of functions made for them,
 *   and those functions
 */
function liftSearches(fn, context) {
  /** @type {Map<string, number>} */
  const names = new Map()
  /** @type {Fn[]} */
  const made = []
  /**
   * @param {Expr} expr - An expression
   * @returns {Expr} It, its searches lifted
   */
  const lift = (expr) => {
    if (expr.kind === 'lambda') {
      return { ...expr, body: block(expr.body) }
    }
    const mapped = mapChildren(expr, (child) => lift(child))
    if (mapped.kind !== 'method' || !SEARCHES.has(mapped.name)) {
      return mapped
    }
    const [callback] = mapped.args
    if (callback?.kind !== 'lambda' || callback.params.length === 0 || callback.params.length > 2) {
      return mapped
    }
    const [only] = callback.body
    if (callback.body.length !== 1 || only?.kind !== 'return') {
      return mapped
    }
    const base = `${fn.name}${mapped.name.slice(0, 1).toUpperCase()}${mapped.name.slice(1)}`
    const count = (names.get(base) ?? 0) + 1
    names.set(base, count)
    const search = searchFn(mapped, callback, only.value, `${base}${count === 1 ? '' : String(count)}`, fn, context)
    made.push(search.fn)
    return {
      args: [mapped.object, ...search.free.map((binding) => local(binding, mapped.at))],
      at: mapped.at,
      fn: search.fn,
      kind: 'call',
      type: mapped.type,
    }
  }
  /**
   * @param {readonly Stmt[]} stmts - Statements
   * @returns {Stmt[]} They, their searches lifted
   */
  const block = (stmts) =>
    stmts.map((stmt) =>
      mapNested(
        mapExprs(stmt, (expr) => lift(expr)),
        (nested) => block(nested),
      ),
    )
  const body = block(fn.body)
  return { fn: { ...fn, body }, made }
}

/**
 * A search's function: the array, and every local its callback reads from outside it
 * @param {Expr & { kind: 'method' }} search - The search
 * @param {Expr & { kind: 'lambda' }} callback - Its callback
 * @param {Expr} test - What the callback returns
 * @param {string} name - The function's name
 * @param {Fn} within - The function the search is in
 * @param {Context} context - What lifting needs
 * @returns {Readonly<{ fn: Fn, free: readonly Binding[] }>} The function, and the locals it is given after the array
 */
function searchFn(search, callback, test, name, within, context) {
  const { at } = search
  const free = freeLocals(callback)
  const list = context.fresh('list', search.object.type)
  const rank = { ...context.fresh('at', context.numberType), mutable: true }
  const [item, index] = callback.params
  const element = item ?? null
  /** @type {Stmt[]} */
  const bind = []
  if (element !== null) {
    bind.push({ at, kind: 'const', pattern: element, value: indexOf(list, rank, element, at) })
  }
  if (index !== undefined) {
    bind.push({ at, kind: 'const', pattern: index, value: local(rank, at) })
  }
  /**
   * @param {Expr} value - What the search gives
   * @returns {Stmt} Its return
   */
  const found = (value) => ({ at, kind: 'return', value })
  const bool = (/** @type {boolean} */ value) => literal(value, context.booleanType, at)
  /** @type {Record<string, readonly [Expr, Expr]>} */
  const gives = {
    every: [bool(false), bool(true)],
    find: [
      element?.kind === 'bind' ? local(element.binding, at) : indexOf(list, rank, null, at),
      { at, kind: 'undefined', type: search.type },
    ],
    findIndex: [local(rank, at), literal(-1, context.numberType, at)],
    some: [bool(true), bool(false)],
  }
  const [hit, miss] = gives[search.name] ?? gives['some'] ?? []
  if (hit === undefined || miss === undefined) {
    throw new Error(`${within.name}: a search other than some, every, find or findIndex`)
  }
  /** @type {Expr} */
  const holds =
    search.name === 'every' ? { at, kind: 'unary', op: '!', operand: test, type: context.booleanType } : test
  /** @type {Stmt[]} */
  const body = [
    { at, binding: rank, kind: 'let', value: literal(0, context.numberType, at) },
    {
      at,
      body: [
        ...bind,
        { at, kind: 'if', test: holds, whenFalse: [], whenTrue: [found(hit)] },
        {
          at,
          binding: rank,
          kind: 'assign',
          value: {
            at,
            kind: 'binary',
            left: local(rank, at),
            op: '+',
            right: literal(1, context.numberType, at),
            type: context.numberType,
          },
        },
      ],
      kind: 'while',
      test: {
        at,
        kind: 'binary',
        left: local(rank, at),
        op: '<',
        right: {
          at,
          kind: 'field',
          name: 'length',
          object: local(list, at),
          optional: false,
          type: context.numberType,
        },
        type: context.booleanType,
      },
    },
    found(miss),
  ]
  /** @type {Pattern[]} */
  const params = [list, ...free].map((binding) => ({ binding, kind: 'bind' }))
  /** @type {Fn} */
  const fn = {
    at: callback.at,
    body,
    doc: `\`${search.name}\` of ${within.name}'s, as a loop`,
    id: context.nextId(),
    module: within.module,
    name,
    out: null,
    paramDocs: params.map(() => ''),
    params,
    state: null,
    type: callback.type.getCallSignatures()[0] ?? within.type,
  }
  return { fn, free }
}

/**
 * `list[rank]`, typed as the callback's element
 * @param {Binding} list - The array
 * @param {Binding} rank - The rank
 * @param {Pattern | null} element - The callback's element
 * @param {ts.Node} at - Where
 * @returns {Expr} The element
 */
function indexOf(list, rank, element, at) {
  const [first] = element === null ? [] : bindingsOf(element)
  return {
    at,
    index: local(rank, at),
    kind: 'index',
    object: local(list, at),
    type: element?.kind === 'bind' ? element.binding.type : (first?.type ?? list.type),
  }
}

/**
 * The locals a callback reads that it doesn't bind, in the order it first reads them
 * @param {Expr & { kind: 'lambda' }} callback - The callback
 * @returns {Binding[]} The locals
 */
function freeLocals(callback) {
  /** @type {Set<Binding>} */
  const bound = new Set(callback.params.flatMap((param) => bindingsOf(param)))
  /** @type {Binding[]} */
  const free = []
  /**
   * @param {Expr} expr - An expression
   */
  const visit = (expr) => {
    if (expr.kind === 'local' && !bound.has(expr.binding) && !free.includes(expr.binding)) {
      free.push(expr.binding)
    }
    if (expr.kind === 'lambda') {
      for (const param of expr.params) {
        for (const binding of bindingsOf(param)) {
          bound.add(binding)
        }
      }
      stmts(expr.body)
      return
    }
    mapChildren(expr, (child) => {
      visit(child)
      return child
    })
  }
  /**
   * @param {readonly Stmt[]} list - Statements
   */
  const stmts = (list) => {
    for (const stmt of list) {
      if (stmt.kind === 'const') {
        for (const binding of bindingsOf(stmt.pattern)) {
          bound.add(binding)
        }
      }
      if (stmt.kind === 'let') {
        bound.add(stmt.binding)
      }
      mapNested(
        mapExprs(stmt, (expr) => {
          visit(expr)
          return expr
        }),
        (nested) => {
          stmts(nested)
          return [...nested]
        },
      )
    }
  }
  stmts(callback.body)
  return free
}

/**
 * @param {Binding} binding - A local
 * @param {ts.Node} at - Where
 * @returns {Expr} Its read
 */
function local(binding, at) {
  return { at, binding, kind: 'local', type: binding.type }
}

/**
 * @param {number | boolean} value - A value
 * @param {ts.Type} type - Its type
 * @param {ts.Node} at - Where
 * @returns {Expr} It, written out
 */
function literal(value, type, at) {
  return { at, kind: 'literal', type, value }
}

export { liftSearches }
