/**
 * Pairs JavaScript needn't make: a function that changes its state in place and returns it with something else
 * (`[state, effects]`) gives the caller back the record it was handed, so it returns the other element alone, and its
 * caller reads the state from what it handed over.
 */

import { returnsOf } from './fields.js'
import { blocksOf, eachInStmt, mapNested } from './walk.js'

/** @import ts from 'typescript' */
/** @import { Binding, Fn, Pattern, Stmt } from './ir.js' */
/** @import { Info } from './plan.js' */

/**
 * Drops the record a function gives back as it was handed it from the pair it returns: a function whose every return
 * is `[param, other]`, the parameter it consumes first, returns `other` alone, and each `const [state, other] = f(x)`
 * becomes `const state = x` and `const other = f(state)`. JavaScript then makes no pair; Lua returned the pair as two
 * values already. A function is left as it is where it is called in any other way
 * @param {Map<Fn, Fn>} planned - Each function's planned form, rewritten in place
 * @param {ReadonlyMap<Fn, Info>} infos - What the planner learned of each
 * @param {(name: string, type: ts.Type) => Binding} fresh - A new local
 * @returns {void}
 */
function dropGivenBack(planned, infos, fresh) {
  /** @type {Map<Fn, Fn>} */
  const bySource = new Map()
  for (const [source, one] of planned) {
    bySource.set(one, source)
  }
  /** @type {Set<Fn>} */
  const dropping = new Set()
  for (const [source, one] of planned) {
    const info = infos.get(source)
    const [first, second] = info?.elements ?? []
    const [consumed] = info?.consumes ?? []
    if (
      info === undefined ||
      info.result ||
      info.elements?.length !== 2 ||
      first?.param !== true ||
      second === undefined ||
      consumed === undefined
    ) {
      continue
    }
    const returns = returnsOf(one.body)
    if (
      returns.every(
        (value) =>
          (value.kind === 'array' &&
            value.items.length === 2 &&
            value.items.every((item) => !item.spread) &&
            value.items[0]?.value.kind === 'local') ||
          value.kind === 'call',
      )
    ) {
      dropping.add(source)
    }
  }
  const sourceOf = (/** @type {Fn} */ fn) => bySource.get(fn) ?? fn
  // A function stays as it is if it is called in any other way, or returns a call of one that does
  for (let shrunk = true; shrunk;) {
    shrunk = false
    for (const [source, one] of planned) {
      const tails = new Set()
      for (const value of returnsOf(one.body)) {
        if (value.kind === 'call') {
          tails.add(value)
          if (!dropping.has(source) && dropping.has(sourceOf(value.fn))) {
            dropping.delete(sourceOf(value.fn))
            shrunk = true
          }
          if (dropping.has(source) && !dropping.has(sourceOf(value.fn))) {
            dropping.delete(source)
            shrunk = true
          }
        }
      }
      const bound = new Set()
      const visit = (/** @type {readonly Stmt[]} */ stmts) => {
        for (const stmt of stmts) {
          if (stmt.kind === 'const' && stmt.pattern.kind === 'tuple' && stmt.value.kind === 'call') {
            bound.add(stmt.value)
          }
          for (const block of blocksOf(stmt)) {
            visit(block)
          }
        }
      }
      visit(one.body)
      for (const stmt of one.body) {
        eachInStmt(stmt, (expr) => {
          if (expr.kind === 'call' && dropping.has(sourceOf(expr.fn)) && !bound.has(expr) && !tails.has(expr)) {
            dropping.delete(sourceOf(expr.fn))
            shrunk = true
          }
        })
      }
    }
  }
  /**
   * @param {readonly Stmt[]} stmts - A block
   * @param {boolean} returnsPair - Whether its function's returns are dropped to their second element
   * @returns {Stmt[]} It, rewritten
   */
  const block = (stmts, returnsPair) =>
    stmts.flatMap((stmt) => {
      const nested = mapNested(stmt, (inner) => block(inner, returnsPair))
      if (returnsPair && nested.kind === 'return' && nested.value.kind === 'array') {
        const second = nested.value.items[1]
        return second === undefined ? [nested] : [{ ...nested, value: second.value }]
      }
      if (
        nested.kind !== 'const' ||
        nested.pattern.kind !== 'tuple' ||
        nested.value.kind !== 'call' ||
        !dropping.has(sourceOf(nested.value.fn))
      ) {
        return [nested]
      }
      const call = nested.value
      const [index = 0] = infos.get(sourceOf(call.fn))?.consumes ?? []
      const arg = call.args[index]
      const [state, other] = nested.pattern.items
      if (arg === undefined) {
        return [nested]
      }
      /** @type {Stmt[]} */
      const before = []
      let given = arg
      if (arg.kind !== 'local') {
        const binding = state?.kind === 'bind' ? state.binding : fresh('given', arg.type)
        before.push({ at: nested.at, kind: 'const', pattern: { binding, kind: 'bind' }, value: arg })
        given = { at: arg.at, binding, kind: 'local', type: binding.type }
      } else if (state?.kind === 'bind') {
        before.push({ at: nested.at, kind: 'const', pattern: state, value: arg })
      }
      const args = call.args.map((one, at) => (at === index ? given : one))
      /** @type {Pattern} */
      const pattern = other ?? { binding: fresh('dropped', call.type), kind: 'bind' }
      return [...before, { ...nested, pattern, value: { ...call, args } }]
    })
  for (const [source, one] of planned) {
    planned.set(source, { ...one, body: block(one.body, dropping.has(source)) })
  }
}

export { dropGivenBack }
