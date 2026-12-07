/**
 * Steps' results used as data. The planner turns a function returning a step's result into one appending its effects
 * to the host as it makes them, which takes the result being returned or bound where it is made. A function that holds
 * a result in a `let` (`let now = [state, effects]`, a loop running steps one after another) uses results as data: it is planned as a function returning `[state, effects]`, and so is
 * every function returning a result that it calls (a copy of each, its other callers keeping theirs). The function
 * itself becomes a call of its data form, whose effects are then appended to the host whole.
 */

import { local } from './ir.js'
import { tupleOf } from './types.js'
import { blocksOf, eachInStmt, mapChildren, mapExprs, mapNested } from './walk.js'

/** @import ts from 'typescript' */
/** @import { Binding, Expr, Fn, Stmt } from './ir.js' */

/**
 * What splitting needs
 * @typedef {Readonly<{
 *   checker: ts.TypeChecker,
 *   returnsResult: (fn: Fn) => boolean,
 *   isResultType: (type: ts.Type) => boolean,
 *   fresh: (name: string, type: ts.Type) => Binding,
 *   id: () => number,
 * }>} Tools
 */

/**
 * Splits off the data forms of the functions that use results as data, and of the functions returning results they
 * call. A function using results as data gets, in place of its body, a call of its data form
 * @param {readonly Fn[]} fns - Every function the entries reach, each after those it calls
 * @param {Tools} tools - What splitting needs
 * @returns {ReadonlySet<Fn>} The data forms made
 */
function splitDataUse(fns, tools) {
  const seeds = fns.filter((fn) => tools.returnsResult(fn) && usesData(fn, tools))
  if (seeds.length === 0) {
    return new Set()
  }
  /** @type {Set<Fn>} */
  const reached = new Set()
  const reach = (/** @type {Fn} */ fn) => {
    if (reached.has(fn)) {
      return
    }
    reached.add(fn)
    for (const stmt of fn.body) {
      eachInStmt(stmt, (expr) => {
        if (expr.kind === 'call' && tools.returnsResult(expr.fn)) {
          reach(expr.fn)
        }
      })
    }
  }
  for (const seed of seeds) {
    reach(seed)
  }
  /** @type {Map<Fn, Fn>} */
  const data = new Map()
  for (const fn of reached) {
    data.set(fn, { ...fn, id: tools.id() })
  }
  /**
   * An expression with each call of a function in the data forms' reach calling its data form
   * @param {Expr} expr - The expression
   * @returns {Expr} It
   */
  const retarget = (expr) => {
    const mapped = mapChildren(expr, retarget)
    if (mapped.kind === 'call' || mapped.kind === 'function') {
      const made = data.get(mapped.fn)
      return made === undefined ? mapped : { ...mapped, fn: made }
    }
    if (mapped.kind === 'lambda') {
      return { ...mapped, body: retargetAll(mapped.body) }
    }
    return mapped
  }
  /**
   * @param {readonly Stmt[]} stmts - A block
   * @returns {Stmt[]} It, retargeted
   */
  const retargetAll = (stmts) => stmts.map((stmt) => mapNested(mapExprs(stmt, retarget), retargetAll))
  for (const [fn, made] of data) {
    made.body = retargetAll(fn.body)
  }
  for (const seed of seeds) {
    const made = data.get(seed)
    if (made !== undefined) {
      seed.body = callOf(seed, made, tools)
    }
  }
  return new Set(data.values())
}

/**
 * Whether a function uses results as data: holds one in a `let` (a result returned, bound by `const`, passed to a
 * function taking one, or searched for an effect, the planner takes where it is)
 * @param {Fn} fn - The function
 * @param {Tools} tools - What splitting needs
 * @returns {boolean} Whether it does
 */
function usesData(fn, tools) {
  /**
   * @param {readonly Stmt[]} stmts - A block
   * @returns {boolean} Whether it holds a result in a `let`
   */
  const visit = (stmts) =>
    stmts.some(
      (stmt) =>
        ((stmt.kind === 'let' || stmt.kind === 'assign') && tools.isResultType(stmt.value.type)) ||
        blocksOf(stmt).some((block) => visit(block)),
    )
  return visit(fn.body)
}

/**
 * A body calling a function's data form with its parameters, and returning the result it gives
 * @param {Fn} fn - The function
 * @param {Fn} made - Its data form
 * @param {Tools} tools - What splitting needs
 * @returns {Stmt[]} The body
 */
function callOf(fn, made, tools) {
  const args = fn.params.map((param) => {
    if (param.kind !== 'bind') {
      throw new Error(`${fn.name}: a result used as data in a function whose parameter is a pattern`)
    }
    return local(param.binding, fn.at)
  })
  const returns = tools.checker.getReturnTypeOfSignature(fn.type)
  const [stateType, effectsType] = tupleOf(tools.checker, returns) ?? []
  if (stateType === undefined || effectsType === undefined) {
    throw new Error(`${fn.name}: a result used as data that may be null`)
  }
  const state = tools.fresh('state', stateType)
  const effects = tools.fresh('effects', effectsType)
  /** @type {Expr} */
  const call = { args, at: fn.at, fn: made, kind: 'call', type: returns }
  return [
    {
      at: fn.at,
      kind: 'const',
      pattern: {
        items: [
          { binding: state, kind: 'bind' },
          { binding: effects, kind: 'bind' },
        ],
        kind: 'tuple',
        type: returns,
      },
      value: call,
    },
    {
      at: fn.at,
      kind: 'return',
      value: {
        at: fn.at,
        items: [
          { spread: false, value: local(state, fn.at) },
          { spread: false, value: local(effects, fn.at) },
        ],
        kind: 'array',
        type: returns,
      },
    },
  ]
}

export { splitDataUse }
