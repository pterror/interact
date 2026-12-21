/**
 * Prints a planned behavior module or widget as a JavaScript module, and the declarations that type it as its source
 * is typed. The module is a record of `init(params, host)` and `step(state, input, host)`, which give the state and
 * call the host for each effect as it is made, and the source's readers; `step` may change the state it is handed.
 */

import ts from 'typescript'

import { effectsOf } from './effects.js'
import { dropGivenBack } from './given.js'
import { liftSearches } from './lift.js'
import { capital } from './normalize.js'
import { blocksOf, eachInStmt, isLengthOf } from './walk.js'

/** @import { Binding, Constant, Expr, Fn, Item, Pattern, Stmt } from './ir.js' */
/** @import { Call, Effects, Method } from './effects.js' */
/** @import { Plan } from './plan.js' */

const IDENTIFIER = /^[A-Za-z_$][\w$]*$/u

/** Names the module's own code uses, which no function or constant of the widget's may take */
const TEMPLATE_NAMES = [
  'putKey',
  'EFFECTS',
  'eachEffect',
  'onlyFields',
  'COUNTED',
  'oneEffect',
  'recorder',
  'counted',
  'current',
  'includesIn',
  'sliceIndex',
  'start',
]

/**
 * Lines of the helpers that, where the module counts effects, count those that reach the host: a recorder takes back
 * the count of an effect it records, and an effect made whole is counted when it reaches a host
 */
const COUNTING = new Map([
  ['      list.push(effect)', '      list.push(effect)\n      counted -= COUNTED.has(method) ? 1 : 0'],
])

/** Functions a module defines when it uses them: JavaScript's operations without the arrays they would make */
const HELPERS = {
  putKey: [
    '/**',
    ' * Sets a key of a dictionary as `{ ...dictionary, [key]: value }` holds it: `__proto__` as a key of its own',
    ' * @param dictionary - The dictionary',
    ' * @param key - The key',
    ' * @param value - Its value',
    ' */',
    'function putKey(dictionary, key, value) {',
    "  if (key === '__proto__') {",
    '    Object.defineProperty(dictionary, key, { configurable: true, enumerable: true, value, writable: true })',
    '  } else {',
    '    dictionary[key] = value',
    '  }',
    '}',
  ],
  recorder: [
    '/**',
    ' * A host that records the effects it is called for in a list, as their source makes them',
    ' * @param list - The list',
    ' */',
    'function recorder(list) {',
    '  const host = {}',
    '  for (const [method, { fields, tuples = {}, ...tag }] of Object.entries(EFFECTS)) {',
    '    host[method] = (...args) => {',
    '      const effect = { ...tag }',
    '      let at = 0',
    '      for (const field of fields) {',
    '        const length = tuples[field] ?? 1',
    '        effect[field] = tuples[field] === undefined ? args[at] : args.slice(at, at + length)',
    '        at += length',
    '      }',
    '      list.push(effect)',
    '    }',
    '  }',
    '  return host',
    '}',
  ],
  eachEffect: [
    '/**',
    ' * Calls the host for each effect of an array made whole',
    ' * @param host - The host',
    ' * @param effects - The effects',
    ' */',
    'function eachEffect(host, effects) {',
    '  for (const effect of effects) {',
    '    oneEffect(host, effect)',
    '  }',
    '}',
    '',
    '/**',
    ' * Whether a record has no field but some',
    ' * @param effect - The record',
    ' * @param fields - The fields',
    ' */',
    'function onlyFields(effect, fields) {',
    '  for (const field in effect) {',
    '    if (!fields.includes(field)) {',
    '      return false',
    '    }',
    '  }',
    '  return true',
    '}',
  ],
  includesIn: [
    '/**',
    ' * Whether `list.slice(from, to)` includes `value`, without making the slice',
    ' * @param list - The array',
    ' * @param value - What is looked for, by SameValueZero as `includes` looks',
    ' * @param from - Where the slice starts',
    ' * @param to - Where it ends',
    ' */',
    'function includesIn(list, value, from, to = list.length) {',
    '  const start = sliceIndex(from, list.length)',
    '  const end = sliceIndex(to, list.length)',
    '  for (let index = start; index < end; index += 1) {',
    '    const item = list[index]',
    '    if (item === value || (item !== item && value !== value)) {',
    '      return true',
    '    }',
    '  }',
    '  return false',
    '}',
    '',
    '/**',
    ' * An index as `slice` takes it: truncated, from the end if negative, within the array',
    ' * @param index - The index',
    ' * @param count - The length',
    ' */',
    'function sliceIndex(index, count) {',
    '  const whole = Math.trunc(index) || 0',
    '  return whole < 0 ? Math.max(count + whole, 0) : Math.min(whole, count)',
    '}',
  ],
}
const RESERVED = new Set([
  'break',
  'case',
  'catch',
  'class',
  'const',
  'continue',
  'debugger',
  'default',
  'delete',
  'do',
  'else',
  'export',
  'extends',
  'finally',
  'for',
  'function',
  'if',
  'import',
  'in',
  'instanceof',
  'let',
  'new',
  'return',
  'super',
  'switch',
  'this',
  'throw',
  'try',
  'typeof',
  'var',
  'void',
  'while',
  'with',
  'yield',
])

/**
 * Where the generated module's declarations find its source, and the checker that types them
 * @typedef {Readonly<{
 *   source: (module: string) => string,
 *   header: string,
 *   checker: ts.TypeChecker,
 *   root: string,
 * }>} Imports
 */

/**
 * Prints a planned behavior module or widget: its functions, and its record of `init`, `step` and readers, with the
 * host methods its effects are calls of
 * @param {Plan} plan - The plan
 * @param {Imports} imports - Where its source is, and its header
 * @returns {Readonly<{ js: string, dts: string }>} The module and its declarations
 */
function printJs(plan, imports) {
  const { widget } = plan
  let ids = 2_000_000
  /** @type {(name: string, type: ts.Type) => Binding} */
  const fresh = (name, type) => {
    ids += 1
    return { id: ids, mutable: false, name, type }
  }
  const forms = new Map(plan.planned)
  const sources = new Map([...plan.planned].map(([source, one]) => [one, source]))
  dropGivenBack(forms, plan.infos, fresh)
  const lifted = plan.fns
    .map((one) => forms.get(sources.get(one) ?? one) ?? one)
    .map((fn) =>
      liftSearches(fn, {
        booleanType: imports.checker.getBooleanType(),
        fresh,
        nextId: () => {
          ids += 1
          return ids
        },
        numberType: imports.checker.getNumberType(),
      }),
    )
  /** @type {Plan} */
  const planned = { ...plan, fns: lifted.flatMap((one) => [...one.made, one.fn]) }
  const nameOf = moduleNames(planned)
  const effects = effectsOf(planned, imports.checker)
  const printer = makePrinter(nameOf, effects)
  const name = (/** @type {Fn} */ fn) => nameOf(planned.planned.get(fn) ?? fn)
  /** @type {string[]} */
  const body = []
  for (const constant of planned.constants) {
    body.push(`const ${nameOf(constant)} = ${printer.expr(constant.value)}`, '')
  }
  for (const fn of planned.fns) {
    body.push(...printer.fn(fn, ''), '')
  }
  const fields = [
    'effects: EFFECTS',
    `init: ${name(widget.init)}`,
    `step: ${name(widget.step)}`,
    ...widget.readers.map((reader) => {
      const own = name(reader.fn)
      return own === reader.name ? own : `${reader.name}: ${own}`
    }),
  ]
  const js = [
    imports.header,
    '',
    `const EFFECTS = ${effectsText(effects)}`,
    '',
    ...(effects.counted.size > 0
      ? [
          '/** How many of the effects a test reads the module has made, and the methods they are made by */',
          'let counted = 0',
          `const COUNTED = new Set([${[...effects.counted].map((one) => quote(one)).join(', ')}])`,
          '',
        ]
      : []),
    ...(effects.counted.size > 0 ? printer.helpers().map((line) => COUNTING.get(line) ?? line) : printer.helpers()),
    ...body,
    `export const ${widget.name} = {\n${fields.map((field) => `  ${field},`).join('\n')}\n}`,
  ]
  return { dts: declarations(planned, effects, imports), js: `${js.join('\n')}\n` }
}

/**
 * The host methods a module gives, as data: each method's effect type and fields, for a host that turns calls back
 * into effects
 * @param {Effects} effects - The module's effects
 * @returns {string} The object's source
 */
function effectsText(effects) {
  const entries = effects.methods.map(
    (one) =>
      `  ${one.method}: { fields: [${one.fields.map((field) => quote(field)).join(', ')}], ${
        Object.keys(one.tuples).length === 0
          ? ''
          : `tuples: { ${Object.entries(one.tuples)
              .map(([field, length]) => `${field}: ${String(length)}`)
              .join(', ')} }, `
      }${one.tag === null ? '' : `${one.tag.field}: ${quote(one.tag.value)} `}},`,
  )
  return entries.length === 0 ? '{}' : `{\n${entries.join('\n')}\n}`
}

/**
 * The declarations of a module: the host it calls, typed from its source's effects, and the module typed from its
 * source's functions, generic as they are
 * @param {Plan} planned - The plan
 * @param {Effects} effects - Its effects
 * @param {Imports} imports - Where the source is, and the checker
 * @returns {string} The .d.ts source
 */
function declarations(planned, effects, imports) {
  const { widget } = planned
  const { checker } = imports
  const hostName = `${capital(widget.name)}Host`
  const stepParameters = typeParametersOf(widget.step)
  /**
   * A signature's type parameters, declared
   * @param {Fn} fn - The function
   * @returns {string} `<O>`, or nothing
   */
  const declared = (fn) => {
    const list = typeParametersOf(fn).map((one) => {
      const constraint = one.getConstraint()
      return constraint === undefined ? one.symbol.name : `${one.symbol.name} extends ${typeText(constraint)}`
    })
    return list.length === 0 ? '' : `<${list.join(', ')}>`
  }
  /**
   * The type parameters a function passes on: to the source's function, and to the host (which takes `step`'s)
   * @param {Fn} fn - The function
   * @param {boolean} host - Whether they are the host's
   * @returns {string} `<O>`, or nothing
   */
  const passed = (fn, host) => {
    const own = typeParametersOf(fn).map((one) => one.symbol.name)
    const list = host && own.length !== stepParameters.length ? stepParameters.map(() => 'unknown') : own
    return list.length === 0 ? '' : `<${list.join(', ')}>`
  }
  /**
   * A type, every name declared in a module written as that module's import
   * @param {ts.Type} type - The type
   * @returns {string} Its source
   */
  const typeText = (type) =>
    checker
      .typeToString(type, undefined, TYPE_FORMAT)
      .replaceAll(
        /import\("(?<path>[^"]+)"\)/gu,
        (_, path) => `import('${imports.source(`${String(path).slice(imports.root.length)}.js`)}')`,
      )
  const stepOf = `typeof source.step${passed(widget.step, false)}`
  const methods = effects.methods.map((one) => {
    const kind = capital(one.method)
    const params = one.fields.flatMap((field, at) => {
      const length = one.tuples[field]
      const names = one.params.slice(paramIndex(one, at), paramIndex(one, at) + (length ?? 1))
      return length === undefined
        ? [`${field}: ${kind}${passed(widget.step, false)}[${quote(field)}]`]
        : names.map(
            (param, index) => `${param}: ${kind}${passed(widget.step, false)}[${quote(field)}][${String(index)}]`,
          )
    })
    return `  ${one.method}(${params.join(', ')}): void`
  })
  const effectTypes = effects.methods.map((one) => {
    const tagged = one.tag === null ? [] : [`${one.tag.field}: ${quote(one.tag.value)}`]
    const shape = `{ ${[...tagged, ...one.fields.map((field) => `${field}: unknown`)].join('; ')} }`
    return `type ${capital(one.method)}${declared(widget.step)} = Extract<Effect${passed(widget.step, false)}, ${shape}>`
  })
  /**
   * An entry taking the host, typed from the source's: its parameters, the host, and the state it gives
   * @param {string} key - The entry
   * @param {Fn} fn - Its source function
   * @param {readonly string[]} names - Its parameters' names
   * @returns {string} The declaration
   */
  const entry = (key, fn, names) => {
    const sourceType = `typeof source.${key}${passed(fn, false)}`
    const params = names.map((one, at) =>
      at < fn.params.length ? `${one}: Parameters<${sourceType}>[${String(at)}]` : `_${one}: unknown`,
    )
    return `  ${key}${declared(fn)}(${[...params, `host: ${hostName}${passed(fn, true)}`].join(', ')}): ReturnType<${sourceType}>[0]`
  }
  return [
    imports.header,
    `import type { ${widget.name} as source } from '${imports.source(widget.source)}'`,
    '',
    `type Effect${declared(widget.step)} = ReturnType<${stepOf}>[1][number]`,
    ...effectTypes,
    '',
    `/** What ${widget.name} calls for each effect it makes */`,
    `export type ${hostName}${declared(widget.step)} = {`,
    ...methods,
    '}',
    '',
    `/** ${widget.name}, generated: \`init\` and \`step\` give the state and call the host for each effect; \`step\` may change the state it is given, and a reader's result is read before the next \`step\` */`,
    `export declare const ${widget.name}: {`,
    '  effects: Readonly<Record<string, Readonly<{ fields: readonly string[] }>>>',
    entry('init', widget.init, ['params']),
    entry('step', widget.step, ['state', 'input']),
    ...widget.readers.map((reader) => `  ${reader.name}: typeof source.${reader.name}`),
    '}',
    '',
  ].join('\n')
}

/**
 * @param {Fn} fn - A function
 * @returns {readonly ts.TypeParameter[]} Its signature's type parameters
 */
function typeParametersOf(fn) {
  return fn.type.getTypeParameters() ?? []
}

/**
 * How declarations write a type: whole, every name from where it is declared
 * @type {ts.TypeFormatFlags}
 */
const TYPE_FORMAT = ts.TypeFormatFlags.NoTruncation | ts.TypeFormatFlags.UseFullyQualifiedType

/**
 * The function calling the host for an effect made whole: the method of its kind (its tag, or no tag and only its
 * fields), with its fields as the method's parameters, counted where a test counts them
 * @param {Effects} effects - The module's effects, as host methods
 * @returns {string[]} Its lines
 */
function oneEffectLines(effects) {
  const branches = effects.methods.map((one) => {
    const test =
      one.tag === null
        ? `onlyFields(effect, EFFECTS${member(one.method, false)}.fields)`
        : [
            `effect${member(one.tag.field, false)} === ${quote(one.tag.value)}`,
            ...one.present.map((field) => `effect${member(field, false)} !== undefined`),
            ...one.absent.map((field) => `effect${member(field, false)} === undefined`),
          ].join(' && ')
    const args = one.fields.flatMap((field) => {
      const length = one.tuples[field]
      const read = `effect${member(field, false)}`
      return length === undefined ? [read] : Array.from({ length }, (_, at) => `${read}[${String(at)}]`)
    })
    return [
      `if (${test}) {`,
      `    host${member(one.method, false)}(${args.join(', ')})`,
      ...(effects.counted.has(one.method) ? ['    counted += 1'] : []),
    ]
  })
  return [
    '/**',
    ' * Calls the host for an effect made whole: the method of its kind (its tag, or no tag and only its fields), with',
    " * its fields as the method's parameters",
    ' * @param host - The host',
    ' * @param effect - The effect',
    ' */',
    'function oneEffect(host, effect) {',
    ...branches.flatMap(([test = '', ...body], at) => [`  ${at === 0 ? '' : '} else '}${test}`, ...body]),
    ...(branches.length === 0 ? [] : ['  } else {']),
    "    throw new Error('An effect of no kind the module makes')",
    ...(branches.length === 0 ? [] : ['  }']),
    '}',
  ]
}

/**
 * Where a field's parameters start among a host method's
 * @param {Method} method - The method
 * @param {number} field - The field's place
 * @returns {number} Its first parameter's place
 */
function paramIndex(method, field) {
  return method.fields.slice(0, field).reduce((sum, name) => sum + (method.tuples[name] ?? 1), 0)
}

/**
 * Names for a plan's functions and constants, unique in the module: a function from another source module than the
 * widget's takes that module's name before its own
 * @param {Plan} planned - The plan
 * @returns {(owner: Fn | Constant) => string} The names
 */
function moduleNames(planned) {
  const { widget } = planned
  /** @type {Map<number, string>} */
  const names = new Map()
  const taken = new Set([...TEMPLATE_NAMES, widget.name])
  /**
   * @param {Fn | Constant} owner - What is named
   * @returns {string} Its name
   */
  const nameOf = (owner) => {
    const known = names.get(owner.id)
    if (known !== undefined) {
      return known
    }
    const own = owner.module === widget.module ? owner.name : `${prefixOf(owner.module)}${capital(owner.name)}`
    const base = RESERVED.has(own) ? `${own}_` : own
    let name = base
    for (let count = 2; taken.has(name); count += 1) {
      name = `${base}${String(count)}`
    }
    taken.add(name)
    names.set(owner.id, name)
    return name
  }
  for (const fn of planned.fns) {
    nameOf(fn)
  }
  for (const constant of planned.constants) {
    nameOf(constant)
  }
  return nameOf
}

/**
 * The module-level functions and constants some statements read, by their names
 * @param {readonly Stmt[]} stmts - The statements
 * @param {(owner: Fn | Constant) => string} nameOf - Module-level names
 * @returns {Set<string>} Their names
 */
function moduleNamesIn(stmts, nameOf) {
  /** @type {Set<string>} */
  const found = new Set()
  for (const stmt of stmts) {
    eachInStmt(stmt, (expr) => {
      if (expr.kind === 'call' || expr.kind === 'function') {
        found.add(nameOf(expr.fn))
      } else if (expr.kind === 'constant') {
        found.add(nameOf(expr.constant))
      }
    })
  }
  return found
}

/**
 * The name a module's functions take in another module's output: its file's base name
 * @param {string} module - The module's path
 * @returns {string} The prefix
 */
function prefixOf(module) {
  const base = module.split('/').at(-1) ?? module
  return base.replace(/\.js$/u, '').replaceAll(/-(?<letter>\w)/gu, (_, letter) => String(letter).toUpperCase())
}

/**
 * A JSDoc comment for a function
 * @param {string} doc - Its description
 * @param {readonly (readonly [string, string])[]} params - Its parameters' names and descriptions
 * @param {string} indent - The indent
 * @returns {string[]} The comment's lines
 */
function docLines(doc, params, indent) {
  const text = [
    ...doc.split('\n').filter((line) => line.trim() !== ''),
    ...params.filter(([, said]) => said !== '').map(([name, said]) => `@param ${name} - ${said.replaceAll('\n', ' ')}`),
  ]
  if (text.length === 0) {
    return []
  }
  return [`${indent}/**`, ...text.map((line) => `${indent} * ${line}`), `${indent} */`]
}

/**
 * The printer of functions, statements and expressions
 * @param {(owner: Fn | Constant) => string} nameOf - Module-level names
 * @param {Effects} effects - The module's effects, as host methods
 * @returns {Readonly<{
 *   fn: (fn: Fn, indent: string) => string[],
 *   expr: (value: Expr) => string,
 *   helpers: () => string[],
 * }>} The printer
 */
function makePrinter(nameOf, effects) {
  /** @type {Map<Binding, string>} */
  let locals = new Map()
  /** @type {Set<string>} */
  let used = new Set()
  /** @type {ReadonlySet<Binding>} */
  let read = new Set()
  /** @type {Set<keyof typeof HELPERS>} */
  const helpers = new Set()

  /**
   * A local's name, unique in its function
   * @param {Binding} binding - The local
   * @returns {string} Its name
   */
  const localName = (binding) => {
    const known = locals.get(binding)
    if (known !== undefined) {
      return known
    }
    const base = RESERVED.has(binding.name) ? `${binding.name}_` : binding.name
    let name = base
    for (let count = 2; used.has(name); count += 1) {
      name = `${base}${String(count)}`
    }
    used.add(name)
    locals.set(binding, name)
    return name
  }

  /**
   * A function
   * @param {Fn} one - The function, planned
   * @param {string} indent - The indent
   * @returns {string[]} Its lines
   */
  const printFn = (one, indent) => {
    locals = new Map()
    used = new Set(['host'])
    // A local never takes the name of a module-level function or constant the function reads
    for (const name of moduleNamesIn(one.body, nameOf)) {
      used.add(name)
    }
    read = readBindings(one.body)
    const params = one.params.map((param) => patternText(param, localName))
    if (one.out !== null) {
      locals.set(one.out, 'host')
    }
    /** @type {(readonly [string, string])[]} */
    const docParams = params.map((param, at) => [param, one.paramDocs[at] ?? ''])
    return [
      ...docLines(one.doc, docParams, indent),
      `${indent}function ${nameOf(one)}(${[...params, ...(one.out === null ? [] : ['host'])].join(', ')}) {`,
      ...block(one.body, `${indent}  `),
      `${indent}}`,
    ]
  }

  /**
   * A block's lines
   * @param {readonly Stmt[]} stmts - The block
   * @param {string} indent - The indent
   * @returns {string[]} The lines
   */
  const block = (stmts, indent) => stmts.flatMap((one) => printStmt(one, indent))

  /**
   * A statement
   * @param {Stmt} one - The statement
   * @param {string} indent - The indent
   * @returns {string[]} Its lines
   */
  const printStmt = (one, indent) => {
    const inner = `${indent}  `
    switch (one.kind) {
      case 'const': {
        if (one.pattern.kind === 'bind' && !read.has(one.pattern.binding) && one.value.kind === 'call') {
          return [`${indent}${printExpr(one.value)}`]
        }
        return [`${indent}const ${patternText(one.pattern, localName)} = ${printExpr(one.value)}`]
      }
      case 'let': {
        const name = localName(one.binding)
        return [
          one.value.kind === 'undefined' ? `${indent}let ${name}` : `${indent}let ${name} = ${printExpr(one.value)}`,
        ]
      }
      case 'assign': {
        return [`${indent}${localName(one.binding)} = ${printExpr(one.value)}`]
      }
      case 'set': {
        return [`${indent}${localName(one.object)}${member(one.name, false)} = ${printExpr(one.value)}`]
      }
      case 'return': {
        return [`${indent}return ${printExpr(one.value)}`]
      }
      case 'if': {
        const lines = [`${indent}if (${printExpr(one.test)}) {`, ...block(one.whenTrue, inner)]
        const [only] = one.whenFalse
        if (one.whenFalse.length === 1 && only?.kind === 'if') {
          const [first, ...others] = printStmt(only, indent)
          return [...lines, `${indent}} else ${(first ?? '').trimStart()}`, ...others]
        }
        if (one.whenFalse.length > 0) {
          lines.push(`${indent}} else {`, ...block(one.whenFalse, inner))
        }
        return [...lines, `${indent}}`]
      }
      case 'switch': {
        const clauses = one.cases.flatMap((clause) => [
          ...clause.tests.map(
            (test, at) => `${inner}case ${printExpr(test)}:${at === clause.tests.length - 1 ? ' {' : ''}`,
          ),
          ...block(clause.body, `${inner}  `),
          `${inner}}`,
        ])
        const fallback =
          one.fallback === null ? [] : [`${inner}default: {`, ...block(one.fallback, `${inner}  `), `${inner}}`]
        return [`${indent}switch (${printExpr(one.subject)}) {`, ...clauses, ...fallback, `${indent}}`]
      }
      case 'while': {
        return [`${indent}while (${printExpr(one.test)}) {`, ...block(one.body, inner), `${indent}}`]
      }
      case 'emit': {
        return callLines(localName(one.out), effects.calls(one.items), indent)
      }
      case 'insert': {
        throw new Error('effects put before ones already made: no host call order gives them')
      }
      case 'scan': {
        return [`${indent}const ${localName(one.target)} = ${printExpr(one.to)} !== ${printExpr(one.from)}`]
      }
      case 'compact': {
        const array = localName(one.array)
        const kept = localName(one.kept)
        const at = localName(one.rank)
        return [
          `${indent}let ${kept} = 0`,
          `${indent}for (let ${at} = 0; ${at} < ${array}.length; ${at} += 1) {`,
          `${indent}  const ${patternText(one.item, localName)} = ${array}[${at}]`,
          ...(one.index === null ? [] : [`${indent}  const ${patternText(one.index, localName)} = ${at}`]),
          `${indent}  if (${printExpr(one.test)}) {`,
          `${indent}    ${array}[${kept}] = ${array}[${at}]`,
          `${indent}    ${kept} += 1`,
          `${indent}  }`,
          `${indent}}`,
          `${indent}${array}.length = ${kept}`,
        ]
      }
      case 'put': {
        helpers.add('putKey')
        return [`${indent}putKey(${localName(one.object)}, ${printExpr(one.key)}, ${printExpr(one.value)})`]
      }
      case 'splice': {
        const items = one.items.map((item) => printExpr(item))
        if (isLengthOf(one.index, one.array)) {
          return [`${indent}${localName(one.array)}.push(${items.join(', ')})`]
        }
        return [`${indent}${localName(one.array)}.splice(${[printExpr(one.index), '0', ...items].join(', ')})`]
      }
      default: {
        throw new TypeError('Not a statement')
      }
    }
  }

  /**
   * Calls on the host for effects appended, the ones a test over effects counts counted first
   * @param {string} host - The host
   * @param {readonly Call[]} calls - The calls
   * @param {string} indent - The indent
   * @returns {string[]} The lines
   */
  const callLines = (host, calls, indent) =>
    calls.flatMap((call) => {
      if (call.kind === 'each') {
        helpers.add('eachEffect')
        return [`${indent}${call.many ? 'eachEffect' : 'oneEffect'}(${host}, ${printExpr(call.value)})`]
      }
      if (call.kind === 'call') {
        const args = call.args.map((arg) => printExpr(arg)).join(', ')
        const count = effects.counted.has(call.method.method) ? [`${indent}counted += 1`] : []
        return [...count, `${indent}${host}${member(call.method.method, false)}(${args})`]
      }
      const whenTrue = callLines(host, call.whenTrue, `${indent}  `)
      const whenFalse = callLines(host, call.whenFalse, `${indent}  `)
      if (whenTrue.length === 0) {
        return whenFalse.length === 0 ? [] : [`${indent}if (!${operand(call.test)}) {`, ...whenFalse, `${indent}}`]
      }
      const otherwise = whenFalse.length > 0 ? [`${indent}} else {`, ...whenFalse] : []
      return [`${indent}if (${printExpr(call.test)}) {`, ...whenTrue, ...otherwise, `${indent}}`]
    })

  /**
   * An array item
   * @param {Item} item - The item
   * @returns {string} Its source
   */
  const itemText = (item) => (item.spread ? `...${operand(item.value)}` : printExpr(item.value))

  /**
   * An expression, parenthesized unless it is an atom
   * @param {Expr} value - The expression
   * @returns {string} Its source
   */
  const operand = (value) => {
    const text = printExpr(value)
    return isAtom(value) ? text : `(${text})`
  }

  /**
   * A record literal: a later field of one name replaces an earlier one (the values are only read)
   * @param {Expr & { kind: 'record' }} value - The literal
   * @returns {string} Its source
   */
  const recordText = (value) => {
    /** @type {Map<string, string>} */
    const fields = new Map()
    /** @type {string[]} */
    const parts = []
    for (const entry of value.entries) {
      if (entry.kind === 'spread') {
        parts.push(`...${operand(entry.value)}`)
        continue
      }
      const text = printExpr(entry.value)
      const key = IDENTIFIER.test(entry.name) ? entry.name : quote(entry.name)
      const part = text === entry.name ? entry.name : `${key}: ${text}`
      const before = fields.get(entry.name)
      if (before !== undefined) {
        parts.splice(parts.indexOf(before), 1)
      }
      fields.set(entry.name, part)
      parts.push(part)
    }
    return parts.length === 0 ? '{}' : `{ ${parts.join(', ')} }`
  }

  /**
   * An expression
   * @param {Expr} value - The expression
   * @returns {string} Its source
   */
  const printExpr = (value) => {
    switch (value.kind) {
      case 'literal': {
        return typeof value.value === 'string' ? quote(value.value) : String(value.value)
      }
      case 'undefined': {
        return 'undefined'
      }
      case 'local': {
        return localName(value.binding)
      }
      case 'constant': {
        return nameOf(value.constant)
      }
      case 'function': {
        return nameOf(value.fn)
      }
      case 'field': {
        if (value.name === 'length' && value.object.kind === 'local' && locals.get(value.object.binding) === 'host') {
          return 'counted'
        }
        return `${operand(value.object)}${member(value.name, value.optional)}`
      }
      case 'index': {
        return `${operand(value.object)}[${printExpr(value.index)}]`
      }
      case 'record': {
        return recordText(value)
      }
      case 'array': {
        return `[${value.items.map((item) => itemText(item)).join(', ')}]`
      }
      case 'call': {
        return `${nameOf(value.fn)}(${value.args.map((arg) => printExpr(arg)).join(', ')})`
      }
      case 'builtin': {
        if (value.name === 'includesIn') {
          helpers.add('includesIn')
        }
        if (value.name === 'recorder') {
          helpers.add('recorder')
        }
        if (value.name === 'withKey') {
          const [dictionary, key, given] = value.args.map((arg) => printExpr(arg))
          return `{ ...${dictionary ?? ''}, [${key ?? ''}]: ${given ?? ''} }`
        }
        return `${value.name}(${value.args.map((arg) => printExpr(arg)).join(', ')})`
      }
      case 'method': {
        return `${operand(value.object)}.${value.name}(${value.args.map((arg) => printExpr(arg)).join(', ')})`
      }
      case 'unary': {
        return `${value.op}${operand(value.operand)}`
      }
      case 'binary':
      case 'logical': {
        return `${operand(value.left)} ${value.op} ${operand(value.right)}`
      }
      case 'conditional': {
        return `${operand(value.test)} ? ${operand(value.whenTrue)} : ${operand(value.whenFalse)}`
      }
      case 'has': {
        return `${quote(value.name)} in ${operand(value.object)}`
      }
      case 'template': {
        const parts = value.parts.map((part) =>
          typeof part === 'string' ? part.replaceAll(/[`$\\]/gu, (char) => `\\${char}`) : `\${${printExpr(part)}}`,
        )
        return `\`${parts.join('')}\``
      }
      case 'regex': {
        return `/${value.pattern}/${value.flags}`
      }
      case 'lambda': {
        const params = value.params.map((param) => patternText(param, localName))
        const head =
          params.length === 1 && value.params[0]?.kind === 'bind' ? (params[0] ?? '') : `(${params.join(', ')})`
        const [only] = value.body
        if (value.body.length === 1 && only?.kind === 'return') {
          const body = printExpr(only.value)
          return `${head} => ${only.value.kind === 'record' ? `(${body})` : body}`
        }
        return `${head} => {\n${block(value.body, '    ').join('\n')}\n  }`
      }
      default: {
        throw new TypeError('Not an expression')
      }
    }
  }

  return {
    expr: printExpr,
    fn: printFn,
    helpers: () =>
      [...helpers].flatMap((name) =>
        name === 'eachEffect' ? [...HELPERS[name], '', ...oneEffectLines(effects), ''] : [...HELPERS[name], ''],
      ),
  }
}

/**
 * The locals a function's body reads, or changes a field of
 * @param {readonly Stmt[]} body - The body
 * @returns {Set<Binding>} Them
 */
function readBindings(body) {
  /** @type {Set<Binding>} */
  const found = new Set()
  /**
   * @param {readonly Stmt[]} stmts - A block
   * @returns {void}
   */
  const visit = (stmts) => {
    for (const stmt of stmts) {
      if (stmt.kind === 'set') {
        found.add(stmt.object)
      }
      for (const inner of blocksOf(stmt)) {
        visit(inner)
      }
    }
  }
  for (const stmt of body) {
    eachInStmt(stmt, (expr) => {
      if (expr.kind === 'local') {
        found.add(expr.binding)
      }
    })
  }
  visit(body)
  return found
}

/**
 * A pattern's source
 * @param {Pattern} pattern - The pattern
 * @param {(binding: Binding) => string} name - Names of locals
 * @returns {string} Its source
 */
function patternText(pattern, name) {
  if (pattern.kind === 'bind') {
    return name(pattern.binding)
  }
  if (pattern.kind === 'tuple') {
    return `[${pattern.items.map((item) => (item === null ? '' : patternText(item, name))).join(', ')}]`
  }
  const fields = pattern.fields.map((field) => {
    const inner = patternText(field.pattern, name)
    return inner === field.name ? inner : `${field.name}: ${inner}`
  })
  return `{ ${fields.join(', ')} }`
}

/**
 * Whether an expression needs no parentheses as an operand
 * @param {Expr} value - The expression
 * @returns {boolean} Whether it is an atom
 */
function isAtom(value) {
  if (value.kind === 'literal') {
    return typeof value.value !== 'number' || value.value >= 0
  }
  return !['binary', 'logical', 'conditional', 'unary', 'has', 'lambda'].includes(value.kind)
}

/**
 * A member access
 * @param {string} name - The field
 * @param {boolean} optional - Whether it is `?.`
 * @returns {string} `.name`, `?.name`, `['name']` or `?.['name']`
 */
function member(name, optional) {
  const access = IDENTIFIER.test(name) ? `.${name}` : `[${quote(name)}]`
  if (!optional) {
    return access
  }
  return access.startsWith('.') ? `?${access}` : `?.${access}`
}

/**
 * A string literal
 * @param {string} text - The string
 * @returns {string} Its source, single-quoted
 */
function quote(text) {
  return `'${text.replaceAll(/[\\']/gu, (char) => `\\${char}`).replaceAll('\n', String.raw`\n`)}'`
}

export { printJs }
