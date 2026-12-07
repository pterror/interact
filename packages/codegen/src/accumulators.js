/**
 * Effects threaded by hand, made the planner's. A hand-composed widget answers its questions depth first: a function
 * returning a step's result takes the effects made so far (`toNavigation(impl, state, input, extending, out)`) and
 * gives them back first in its result, and a module's effects are handled one after another by
 * `effects.reduce((handled, effect) => handle(handled[0], effect, handled[1]), [state, out])`. Each such parameter is an
 * accumulator: every result the function returns starts with it, once, and it is used nowhere else. A function's
 * accumulator is taken out of it; a call of it gives back only the effects the function makes, which the caller puts
 * after the ones it passed; and the `reduce` is a call of a function made for it, stepping the state through the
 * effects one after another and returning the effects each step makes in order. Then every result's effects are
 * calls' effects and effects written out, in the order they are made, which the planner appends to the host as they are
 * made: no array of effects so far, and no `[state, effects]` pair between the functions, is made.
 */

import { capital } from './normalize.js'
import { tupleOf } from './types.js'
import { blocksOf, eachExpr, eachInStmt, exprsOf, mapChildren, mapExprs, mapNested } from './walk.js'

/** @import ts from 'typescript' */
/** @import { Binding, Expr, Fn, Item, Pattern, Stmt } from './ir.js' */

/**
 * What the effects a value holds are made of, in order: the accumulator (the effects the caller made), effects written
 * out (an item), or the effects a call made (a segment, by the local they are bound to)
 * @typedef {Readonly<{ kind: 'accumulator' }>
 *   | Readonly<{ kind: 'item', item: Item }>
 *   | Readonly<{ kind: 'segment', binding: Binding }>} Piece
 */

/**
 * `xs.reduce((handled, effect) => handle(..., handled[0], ..., effect, ..., handled[1]), [state, effects])`: the
 * function handling each effect, where it takes the state and the effect, its other arguments, and the first value
 * @typedef {Readonly<{
 *   handler: Fn,
 *   items: Expr,
 *   state: Expr,
 *   effects: Expr,
 *   stateAt: number,
 *   itemAt: number,
 *   extras: readonly Readonly<{ at: number, value: Expr }>[],
 *   call: Expr & { kind: 'call' },
 *   at: ts.Node,
 * }>} Fold
 */

/**
 * What taking accumulators out needs
 * @typedef {Readonly<{
 *   checker: ts.TypeChecker,
 *   returnsResult: (fn: Fn) => boolean,
 *   isResult: (type: ts.Type) => boolean,
 *   prefix: (fn: Fn) => number | null,
 *   fresh: (name: string, type: ts.Type) => Binding,
 *   id: () => number,
 * }>} Tools
 */

/** A reason a parameter is no accumulator, or a function's body can't be rewritten: thrown inside one function */
class NotThreadedError extends Error {
  /**
   * @param {string} message - Why
   */
  constructor(message) {
    super(message)
    this.name = 'NotThreadedError'
  }
}

/**
 * Takes the accumulators out of the functions some entries reach, and makes a function of each `reduce` handing a
 * result on. Each function changed is replaced by a new one wherever it is called; an entry is changed in place
 * @param {readonly Fn[]} entries - The entries
 * @param {readonly Fn[]} fns - Every function they reach, each after those it calls
 * @param {Tools} tools - What it needs
 * @returns {void}
 */
function threadEffects(entries, fns, tools) {
  /** Each function's accumulator, by its parameter's index; those found not to be one are taken out until none is */
  /** @type {Map<Fn, number>} */
  const accumulators = new Map()
  for (const fn of fns) {
    const at = candidateOf(fn, tools)
    if (at !== null) {
      accumulators.set(fn, at)
    }
  }
  for (let changed = true; changed;) {
    changed = false
    for (const fn of fns) {
      const failed = check(fn, accumulators, tools)
      for (const one of failed) {
        changed ||= accumulators.delete(one)
      }
    }
  }
  if (accumulators.size === 0) {
    return
  }
  /** @type {Map<string, Fn>} */
  const folds = new Map()
  /** @type {Map<Fn, readonly Stmt[]>} */
  const bodies = new Map()
  for (const fn of fns) {
    bodies.set(fn, rewriteBody(fn, accumulators, folds, tools))
  }
  // Each function but an entry is replaced, so that a function another widget shares is left as it was
  const entrySet = new Set(entries)
  /** @type {Map<Fn, Fn>} */
  const replaced = new Map()
  for (const fn of fns) {
    const at = accumulators.get(fn)
    if (!entrySet.has(fn)) {
      replaced.set(fn, {
        ...fn,
        id: tools.id(),
        paramDocs: at === undefined ? fn.paramDocs : fn.paramDocs.filter((_, index) => index !== at),
        params: at === undefined ? fn.params : fn.params.filter((_, index) => index !== at),
      })
    }
  }
  /**
   * @param {Expr} expr - An expression
   * @returns {Expr} It, calling the functions replaced
   */
  const retarget = (expr) => {
    const mapped = mapChildren(expr, retarget)
    if (mapped.kind === 'call' || mapped.kind === 'function') {
      const made = replaced.get(mapped.fn)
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
  for (const fn of [...fns, ...folds.values()]) {
    const target = replaced.get(fn) ?? fn
    target.body = retargetAll(bodies.get(fn) ?? fn.body)
  }
}

/**
 * The parameter of a function that may be its accumulator: a result's function's parameter, bound to a name, of the
 * effects' type, that the planner doesn't take as effects its callers make first already (every `return` writing out
 * the result, its effects starting with the parameter's)
 * @param {Fn} fn - The function
 * @param {Tools} tools - What it needs
 * @returns {number | null} Its index
 */
function candidateOf(fn, tools) {
  if (!tools.returnsResult(fn)) {
    return null
  }
  const [, effects] = tupleOf(tools.checker, tools.checker.getReturnTypeOfSignature(fn.type)) ?? []
  if (effects === undefined) {
    return null
  }
  const found = fn.params.findIndex(
    (param) =>
      param.kind === 'bind' &&
      tools.checker.isArrayType(param.binding.type) &&
      tools.checker.isTypeAssignableTo(param.binding.type, effects) &&
      tools.checker.isTypeAssignableTo(effects, param.binding.type),
  )
  return found === -1 || tools.prefix(fn) === found ? null : found
}

/**
 * The local an accumulator parameter binds
 * @param {Fn} fn - The function
 * @param {ReadonlyMap<Fn, number>} accumulators - The accumulators
 * @returns {Binding | null} Its local
 */
function accumulatorOf(fn, accumulators) {
  const at = accumulators.get(fn)
  const param = at === undefined ? undefined : fn.params[at]
  return param?.kind === 'bind' ? param.binding : null
}

/**
 * Checks a function against the accumulators: whether its own is one, and whether it gives each function it calls an
 * accumulator a value of pieces
 * @param {Fn} fn - The function
 * @param {ReadonlyMap<Fn, number>} accumulators - The accumulators so far
 * @param {Tools} tools - What it needs
 * @returns {Fn[]} The functions whose accumulator it shows is none
 */
function check(fn, accumulators, tools) {
  /** @type {Fn[]} */
  const failed = []
  const reader = new Reader(fn, accumulators, tools, (callee) => {
    failed.push(callee)
  })
  try {
    reader.block(fn.body)
  } catch (error) {
    if (!(error instanceof NotThreadedError)) {
      throw error
    }
    // Read no further, its calls can't be rewritten: none of them gives up an accumulator, nor does it
    if (accumulators.has(fn)) {
      failed.push(fn)
    }
    for (const stmt of fn.body) {
      eachInStmt(stmt, (expr) => {
        if ((expr.kind === 'call' || expr.kind === 'function') && accumulators.has(expr.fn)) {
          failed.push(expr.fn)
        }
      })
    }
  }
  return failed
}

/**
 * A function's body with its accumulator, and those of what it calls, taken out
 * @param {Fn} fn - The function, which `check` found nothing wrong in
 * @param {ReadonlyMap<Fn, number>} accumulators - The accumulators
 * @param {Map<string, Fn>} folds - The functions made for `reduce`s, by what they call and how, added to
 * @param {Tools} tools - What it needs
 * @returns {readonly Stmt[]} The body
 */
function rewriteBody(fn, accumulators, folds, tools) {
  const reader = new Reader(fn, accumulators, tools, () => {})
  reader.folds = folds
  return reader.block(fn.body)
}

/** Reads a function's effects as pieces, checking that its accumulator is one; rewriting, takes accumulators out */
class Reader {
  /**
   * @param {Fn} fn - The function
   * @param {ReadonlyMap<Fn, number>} accumulators - The accumulators
   * @param {Tools} tools - What it needs
   * @param {(callee: Fn) => void} fail - Called with a function given something other than pieces as its accumulator
   */
  constructor(fn, accumulators, tools, fail) {
    this.fn = fn
    this.accumulators = accumulators
    this.tools = tools
    this.fail = fail
    this.own = accumulatorOf(fn, accumulators)
    /** @type {Map<Binding, readonly Piece[]>} */
    this.pieces = new Map()
    /** @type {Map<string, Fn>} */
    this.folds = new Map()
    /** @type {Map<Binding, Expr & { kind: 'array' }>} */
    this.results = new Map()
  }

  /**
   * @param {Binding} binding - A local
   * @returns {boolean} Whether it holds effects read as pieces
   */
  isThreaded(binding) {
    return binding === this.own || this.pieces.has(binding)
  }

  /**
   * @param {Expr} expr - An expression
   * @returns {boolean} Whether it reads effects held as pieces, or a result held, anywhere in it
   */
  reads(expr) {
    let found = false
    eachExpr(expr, (one) => {
      if (one.kind === 'local' && (this.isThreaded(one.binding) || this.results.has(one.binding))) {
        found = true
      }
    })
    return found
  }

  /**
   * Throws unless an expression reads no effects held as pieces
   * @param {Expr} expr - The expression
   * @returns {Expr} It
   */
  plain(expr) {
    if (this.reads(expr)) {
      throw new NotThreadedError(`${this.fn.name}: effects held as pieces used as data`)
    }
    eachExpr(expr, (one) => {
      if ((one.kind === 'call' || one.kind === 'function') && this.accumulators.has(one.fn)) {
        this.fail(one.fn)
      }
    })
    return expr
  }

  /**
   * The pieces an effects value is
   * @param {Expr} expr - The value
   * @returns {Piece[]} Its pieces
   */
  piecesOf(expr) {
    if (expr.kind === 'local' && expr.binding === this.own) {
      return [{ kind: 'accumulator' }]
    }
    if (expr.kind === 'local' && this.pieces.has(expr.binding)) {
      return [...(this.pieces.get(expr.binding) ?? [])]
    }
    if (expr.kind === 'array') {
      return expr.items.flatMap((item) => {
        if (item.spread && item.value.kind === 'local' && this.isThreaded(item.value.binding)) {
          return this.piecesOf(item.value)
        }
        /** @type {Piece} */
        const piece = { item: { ...item, value: this.held(item.value) }, kind: 'item' }
        return [piece]
      })
    }
    return [{ item: { spread: true, value: this.held(expr) }, kind: 'item' }]
  }

  /**
   * A value put among effects, which is read later than the source reads it: it reads no `let`, which might change
   * @param {Expr} expr - The value
   * @returns {Expr} It
   */
  held(expr) {
    this.plain(expr)
    eachExpr(expr, (one) => {
      if (one.kind === 'local' && one.binding.mutable) {
        throw new NotThreadedError(`${this.fn.name}: effects that read a \`let\``)
      }
    })
    return expr
  }

  /**
   * Returned pieces as an effects array, without the accumulator: the caller's effects, which come before (they must
   * start with it, once)
   * @param {readonly Piece[]} pieces - The pieces
   * @param {Expr} like - An expression of the effects' type, for where and the type
   * @returns {Expr} The array
   */
  arrayOf(pieces, like) {
    const leads = pieces.filter((piece) => piece.kind === 'accumulator').length
    if (leads !== (this.own === null ? 0 : 1) || (this.own !== null && pieces[0]?.kind !== 'accumulator')) {
      throw new NotThreadedError(`${this.fn.name}: a result whose effects don't start with the accumulator, once`)
    }
    /** @type {Item[]} */
    const items = pieces.flatMap((piece) => {
      if (piece.kind === 'item') {
        return [piece.item]
      }
      if (piece.kind === 'segment') {
        return [{ spread: true, value: { at: like.at, binding: piece.binding, kind: 'local', type: like.type } }]
      }
      return []
    })
    return { at: like.at, items, kind: 'array', type: like.type }
  }

  /**
   * The function a call calls, if it takes an accumulator, and where
   * @param {Expr} expr - The expression
   * @returns {Readonly<{ call: Expr & { kind: 'call' }, at: number }> | null} The call and its accumulator's index
   */
  threadedCall(expr) {
    if (expr.kind !== 'call') {
      return null
    }
    const at = this.accumulators.get(expr.fn)
    return at === undefined ? null : { at, call: expr }
  }

  /**
   * A call of a function, its accumulator taken out: the pieces its argument was, and the call
   * @param {Expr & { kind: 'call' }} call - The call
   * @param {number} at - Its accumulator's index
   * @returns {readonly [Piece[], Expr]} The pieces before its effects, and the call
   */
  callWithout(call, at) {
    const given = call.args[at]
    if (given === undefined) {
      throw new NotThreadedError(`${this.fn.name}: a call without its accumulator`)
    }
    let before
    try {
      before = this.piecesOf(given)
    } catch (error) {
      this.fail(call.fn)
      throw error
    }
    const args = call.args.flatMap((arg, index) => (index === at ? [] : [this.plain(arg)]))
    return [before, { ...call, args }]
  }

  /**
   * The `reduce` an expression is, handing a result on (see Fold)
   * @param {Expr} expr - The expression
   * @returns {Fold | null} It
   */
  foldOf(expr) {
    if (expr.kind !== 'method' || expr.name !== 'reduce' || expr.args.length !== 2) {
      return null
    }
    const [fn, given] = expr.args
    const first = given?.kind === 'local' ? this.results.get(given.binding) : given
    if (fn?.kind !== 'lambda' || first?.kind !== 'array' || first.items.length !== 2) {
      return null
    }
    const [handled, item] = fn.params
    const [only] = fn.body
    const [state, effects] = first.items
    if (
      handled?.kind !== 'bind' ||
      item?.kind !== 'bind' ||
      fn.body.length !== 1 ||
      only?.kind !== 'return' ||
      state === undefined ||
      effects === undefined ||
      state.spread ||
      effects.spread
    ) {
      return null
    }
    const threaded = this.threadedCall(only.value)
    if (threaded === null) {
      return null
    }
    const { call } = threaded
    /**
     * @param {Expr} arg - An argument
     * @param {number} index - The element of `handled` it is, if it is one
     * @returns {boolean} Whether it is
     */
    const isElement = (arg, index) =>
      arg.kind === 'index' &&
      arg.object.kind === 'local' &&
      arg.object.binding === handled.binding &&
      arg.index.kind === 'literal' &&
      arg.index.value === index
    const stateAt = call.args.findIndex((arg) => isElement(arg, 0))
    const itemAt = call.args.findIndex((arg) => arg.kind === 'local' && arg.binding === item.binding)
    if (stateAt === -1 || itemAt === -1 || !isElement(call.args[threaded.at] ?? only.value, 1)) {
      return null
    }
    const extras = call.args.flatMap((arg, at) =>
      at === stateAt || at === itemAt || at === threaded.at ? [] : [{ at, value: arg }],
    )
    const free = (/** @type {Expr} */ value) => {
      let uses = false
      eachExpr(value, (one) => {
        if (one.kind === 'local' && (one.binding === handled.binding || one.binding === item.binding)) {
          uses = true
        }
      })
      return !uses
    }
    if (!extras.every((extra) => free(extra.value))) {
      return null
    }
    return {
      at: fn.at,
      call,
      effects: effects.value,
      extras,
      handler: call.fn,
      itemAt,
      items: expr.object,
      state: state.value,
      stateAt,
    }
  }

  /**
   * The call of the function made for a `reduce`, made the first time: the pieces its first effects were, and the call
   * @param {Fold} fold - The `reduce`
   * @returns {readonly [Piece[], Expr & { kind: 'call' }]} The pieces before its effects, and the call
   */
  foldCall(fold) {
    let before
    try {
      before = this.piecesOf(fold.effects)
    } catch (error) {
      this.fail(fold.handler)
      throw error
    }
    const { checker, fresh, id } = this.tools
    const numberType = checker.getNumberType()
    const resultType = fold.call.type
    const key = `${String(fold.handler.id)}:${String(fold.stateAt)}:${String(fold.itemAt)}:${fold.extras.map((one) => one.at).join(',')}`
    const made = this.folds.get(key)
    const args = [this.plain(fold.state), this.plain(fold.items), literal(0, fold.at, numberType)]
    const extraArgs = fold.extras.map((extra) => this.plain(extra.value))
    if (made !== undefined) {
      return [before, { args: [...args, ...extraArgs], at: fold.at, fn: made, kind: 'call', type: resultType }]
    }
    const stateType = fold.state.type
    const effectsType = fold.effects.type
    const state = fresh('state', stateType)
    const items = fresh('items', fold.items.type)
    const at = fresh('at', numberType)
    const extras = fold.extras.map((extra) => fresh('value', extra.value.type))
    const next = fresh('next', stateType)
    const made1 = fresh('made', effectsType)
    const last = fresh('last', stateType)
    const rest = fresh('rest', effectsType)
    const node = fold.at
    const read = (/** @type {Binding} */ binding) => local(binding, node)
    /** @type {Expr[]} */
    const handlerArgs = []
    const extraAt = new Map(fold.extras.map((extra, index) => [extra.at, extras[index]]))
    fold.call.args.forEach((_, index) => {
      if (index === fold.stateAt) {
        handlerArgs.push(read(state))
      } else if (index === fold.itemAt) {
        handlerArgs.push({
          at: node,
          index: read(at),
          kind: 'index',
          object: read(items),
          type: fold.call.args[index]?.type ?? stateType,
        })
      } else if (extraAt.has(index)) {
        const binding = extraAt.get(index)
        if (binding !== undefined) {
          handlerArgs.push(read(binding))
        }
      }
    })
    /** @type {Fn} */
    const folding = {
      at: node,
      body: [],
      doc: `Steps the state through each effect from \`at\` on, ${fold.handler.name} handling each`,
      id: id(),
      module: this.fn.module,
      name: `each${capital(fold.handler.name)}`,
      out: null,
      paramDocs: [
        'The state',
        'The effects',
        'The first effect to handle',
        ...extras.map(() => 'What the handler is given'),
      ],
      params: [state, items, at, ...extras].map((binding) => bindPattern(binding)),
      state: null,
      type: fold.handler.type,
    }
    /** @type {Expr} */
    const empty = { at: node, items: [], kind: 'array', type: effectsType }
    folding.body = [
      {
        at: node,
        kind: 'if',
        test: {
          at: node,
          kind: 'binary',
          left: read(at),
          op: '>=',
          right: { at: node, kind: 'field', name: 'length', object: read(items), optional: false, type: numberType },
          type: checker.getBooleanType(),
        },
        whenFalse: [],
        whenTrue: [
          {
            at: node,
            kind: 'return',
            value: {
              at: node,
              items: [
                { spread: false, value: read(state) },
                { spread: false, value: empty },
              ],
              kind: 'array',
              type: resultType,
            },
          },
        ],
      },
      {
        at: node,
        kind: 'const',
        pattern: { items: [bindPattern(next), bindPattern(made1)], kind: 'tuple', type: resultType },
        value: { args: handlerArgs, at: node, fn: fold.handler, kind: 'call', type: resultType },
      },
      {
        at: node,
        kind: 'const',
        pattern: { items: [bindPattern(last), bindPattern(rest)], kind: 'tuple', type: resultType },
        value: {
          args: [
            read(next),
            read(items),
            {
              at: node,
              kind: 'binary',
              left: read(at),
              op: '+',
              right: literal(1, node, numberType),
              type: numberType,
            },
            ...extras.map((binding) => read(binding)),
          ],
          at: node,
          fn: folding,
          kind: 'call',
          type: resultType,
        },
      },
      {
        at: node,
        kind: 'return',
        value: {
          at: node,
          items: [
            { spread: false, value: read(last) },
            {
              spread: false,
              value: {
                at: node,
                items: [
                  { spread: true, value: read(made1) },
                  { spread: true, value: read(rest) },
                ],
                kind: 'array',
                type: effectsType,
              },
            },
          ],
          kind: 'array',
          type: resultType,
        },
      },
    ]
    this.folds.set(key, folding)
    return [before, { args: [...args, ...extraArgs], at: fold.at, fn: folding, kind: 'call', type: resultType }]
  }

  /**
   * A call handing a result on, its accumulator taken out: a call of a function taking one, or a `reduce`
   * @param {Expr} expr - The expression
   * @returns {readonly [Piece[], Expr & { kind: 'call' }] | null} The pieces before its effects, and the call
   */
  handingOn(expr) {
    const threaded = this.threadedCall(expr)
    if (threaded !== null) {
      const [before, call] = this.callWithout(threaded.call, threaded.at)
      return call.kind === 'call' ? [before, call] : null
    }
    const fold = this.foldOf(expr)
    return fold === null ? null : this.foldCall(fold)
  }

  /**
   * Reads, and rewriting rewrites, a block
   * @param {readonly Stmt[]} stmts - The block
   * @returns {Stmt[]} The block
   */
  block(stmts) {
    return stmts.flatMap((stmt) => this.statement(stmt))
  }

  /**
   * @param {Stmt} stmt - A statement
   * @returns {Stmt[]} What it becomes
   */
  statement(stmt) {
    if (stmt.kind === 'const' && stmt.pattern.kind === 'tuple') {
      const handed = this.handingOn(stmt.value)
      if (handed !== null) {
        const [before, call] = handed
        const [, effects] = stmt.pattern.items
        if (effects?.kind === 'bind') {
          this.pieces.set(effects.binding, [...before, { binding: effects.binding, kind: 'segment' }])
        }
        return [{ ...stmt, value: call }]
      }
    }
    if (
      stmt.kind === 'const' &&
      stmt.pattern.kind === 'bind' &&
      (this.reads(stmt.value) || (stmt.value.kind === 'array' && this.tools.isResult(stmt.pattern.binding.type)))
    ) {
      return this.holding(stmt.pattern.binding, stmt.value, stmt.at)
    }
    if (stmt.kind === 'return') {
      return this.returning(stmt.value, stmt.at)
    }
    if (stmt.kind === 'if' || stmt.kind === 'switch' || stmt.kind === 'while') {
      for (const expr of exprsOf(stmt)) {
        this.plain(expr)
      }
      return [mapNested(stmt, (block) => this.block(block))]
    }
    for (const expr of exprsOf(stmt)) {
      this.plain(expr)
    }
    for (const block of blocksOf(stmt)) {
      this.block(block)
    }
    return [stmt]
  }

  /**
   * A `const` holding effects read as pieces, or a result of them (`[state, out]`, which a `reduce` starts from): it
   * is taken out, the effects read where it is read, a result's state held in a `const` of its own
   * @param {Binding} binding - The local
   * @param {Expr} value - Its value
   * @param {ts.Node} at - The `const`
   * @returns {Stmt[]} What it becomes
   */
  holding(binding, value, at) {
    const [state, effects] = value.kind === 'array' ? value.items : []
    if (value.kind === 'array' && value.items.length === 2 && state !== undefined && effects !== undefined) {
      if (state.spread || effects.spread) {
        throw new NotThreadedError(`${this.fn.name}: a result held, spread`)
      }
      this.piecesOf(effects.value)
      const held = this.tools.fresh(`${binding.name}State`, state.value.type)
      /** @type {Expr} */
      const result = {
        ...value,
        items: [{ spread: false, value: local(held, at) }, effects],
      }
      this.results.set(binding, result)
      return [{ at, kind: 'const', pattern: bindPattern(held), value: this.plain(state.value) }]
    }
    this.pieces.set(binding, this.piecesOf(value))
    return []
  }

  /**
   * A `return`, its effects' pieces put in order
   * @param {Expr} value - What is returned
   * @param {ts.Node} at - The `return`
   * @returns {Stmt[]} The statements
   */
  returning(value, at) {
    if (value.kind === 'conditional') {
      return [
        {
          at,
          kind: 'if',
          test: this.plain(value.test),
          whenFalse: this.returning(value.whenFalse, at),
          whenTrue: this.returning(value.whenTrue, at),
        },
      ]
    }
    const handed = this.handingOn(value)
    if (handed !== null) {
      const [before, call] = handed
      if (before.length === (this.own === null ? 0 : 1) && (this.own === null || before[0]?.kind === 'accumulator')) {
        return [{ at, kind: 'return', value: call }]
      }
      const [stateType, effectsType] = tupleOf(this.tools.checker, call.type) ?? []
      const state = this.tools.fresh('next', stateType ?? call.type)
      const made = this.tools.fresh('made', effectsType ?? call.type)
      const like = local(made, at)
      const effects = this.arrayOf([...before, { binding: made, kind: 'segment' }], like)
      return [
        {
          at,
          kind: 'const',
          pattern: { items: [bindPattern(state), bindPattern(made)], kind: 'tuple', type: call.type },
          value: call,
        },
        {
          at,
          kind: 'return',
          value: {
            at,
            items: [
              { spread: false, value: local(state, at) },
              { spread: false, value: effects },
            ],
            kind: 'array',
            type: call.type,
          },
        },
      ]
    }
    if (value.kind === 'array' && value.items.length === 2 && this.tools.returnsResult(this.fn)) {
      const [state, effects] = value.items
      if (state !== undefined && effects !== undefined && !state.spread && !effects.spread) {
        const pieces = this.piecesOf(effects.value)
        if (this.own === null && pieces.every((piece) => piece.kind === 'item')) {
          this.plain(state.value)
          return [{ at, kind: 'return', value }]
        }
        const array = this.arrayOf(pieces, effects.value)
        return [
          {
            at,
            kind: 'return',
            value: {
              ...value,
              items: [
                { ...state, value: this.plain(state.value) },
                { ...effects, value: array },
              ],
            },
          },
        ]
      }
    }
    this.plain(value)
    if (this.own !== null) {
      throw new NotThreadedError(`${this.fn.name}: a result returned whose effects are not read as pieces`)
    }
    return [{ at, kind: 'return', value }]
  }
}

/**
 * @param {number} value - A number
 * @param {ts.Node} at - Where
 * @param {ts.Type} type - The number type
 * @returns {Expr} It, written out
 */
function literal(value, at, type) {
  return { at, kind: 'literal', type, value }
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
 * @param {Binding} binding - A local
 * @returns {Pattern} A pattern binding it
 */
function bindPattern(binding) {
  return { binding, kind: 'bind' }
}

export { threadEffects }
