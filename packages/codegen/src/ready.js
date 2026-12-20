/**
 * Reads the ready widgets a package describes as components (each `<name>-component.js` exporting `<name>Component`,
 * as interact-widgets' listbox-component.js does): what every framework's generated component, the generated custom
 * element and the Custom Elements Manifest are made from. From the description it reads the props (from the type of
 * `params`' parameter), each prop's kind as an attribute can give it, and the values it binds (`values`' keys); from
 * the widget it wires (`widget`), the parts its view draws (each object that spreads `part(id, name, item)`), whether
 * each is drawn once or per item, its role, and the names of its states.
 */

import ts from 'typescript'

import { declarationOf, symbolOf } from './program.js'
import { hasNull, isBoolean, isNumber, isString, nonNullable } from './types.js'

/** @import { Source } from './program.js' */

/**
 * What a prop holds, as an attribute can give it: text, a number, a flag, or something only a property can
 * @typedef {'string' | 'number' | 'boolean' | 'other'} Kind
 */

/**
 * A prop of a ready component: its name, whether it may be left out, and its kind
 * @typedef {Readonly<{ name: string, optional: boolean, kind: Kind }>} Prop
 */

/**
 * A part a ready widget's view draws: its name (what its styling hooks carry), whether it is drawn per item, its role,
 * and the names of its states
 * @typedef {Readonly<{ name: string, perItem: boolean, role: string | null, states: readonly string[] }>} PartInfo
 */

/**
 * A ready widget, read for its components: its name (`listbox`), the module that describes it and the name it exports,
 * what that module says it is, its props, the props that are bound values, its view's parts, its view's slots, and
 * whether its default bindings are tables in more than one scope (its bindings module exports `<name>Tables`, all of
 * them) or the one table `<name>Bindings`
 * @typedef {Readonly<{
 *   name: string,
 *   module: string,
 *   exported: string,
 *   doc: string,
 *   props: readonly Prop[],
 *   values: readonly string[],
 *   parts: readonly PartInfo[],
 *   slots: readonly string[],
 *   tables: boolean,
 * }>} ReadyWidget
 */

/**
 * The JSDoc a file starts with, as text
 * @param {ts.SourceFile} file - The file
 * @returns {string} The text, without its comment markers
 */
function moduleDoc(file) {
  const ranges = ts.getLeadingCommentRanges(file.text, 0) ?? []
  const first = ranges.find((range) => file.text.startsWith('/**', range.pos))
  if (first === undefined) {
    return ''
  }
  return file.text
    .slice(first.pos + 3, first.end - 2)
    .split('\n')
    .map((line) => line.replace(/^\s*\* ?/u, ''))
    .join('\n')
    .trim()
}

/**
 * A prop's kind, from its type
 * @param {ts.TypeChecker} checker - The checker
 * @param {ts.Type} type - Its type
 * @returns {Kind} Its kind
 */
function kindOf(checker, type) {
  const present = nonNullable(checker, type)
  if (isBoolean(present)) {
    return 'boolean'
  }
  if (isNumber(present)) {
    return 'number'
  }
  return isString(present) ? 'string' : 'other'
}

/**
 * A property of an object literal, by name
 * @param {ts.ObjectLiteralExpression} literal - The literal
 * @param {string} name - The property
 * @returns {ts.Expression | null} Its value, or `null` if it has none written out
 */
function propertyOf(literal, name) {
  for (const property of literal.properties) {
    if (ts.isPropertyAssignment(property) && property.name.getText() === name) {
      return property.initializer
    }
    if (ts.isShorthandPropertyAssignment(property) && property.name.text === name) {
      return property.name
    }
  }
  return null
}

/**
 * What a name is declared as, through imports and `const`s, down to a function or an object literal
 * @param {ts.TypeChecker} checker - The checker
 * @param {ts.Node} node - The name, or what it is
 * @returns {ts.Node | null} The declaration's value
 */
function valueOf(checker, node) {
  if (!ts.isIdentifier(node)) {
    return node
  }
  const symbol = symbolOf(checker, node)
  const declaration = symbol === null ? null : declarationOf(symbol)
  if (declaration === null) {
    return null
  }
  if (ts.isVariableDeclaration(declaration)) {
    return declaration.initializer === undefined ? null : valueOf(checker, declaration.initializer)
  }
  return declaration
}

/**
 * The source files a function's body calls into, through the functions it calls by name, for the widget factory it
 * wires
 * @param {ts.TypeChecker} checker - The checker
 * @param {ts.Node} fn - The function
 * @returns {readonly ts.SourceFile[]} The files of the functions it calls, its own last
 */
function calledFiles(checker, fn) {
  /** @type {ts.SourceFile[]} */
  const files = []
  /** @param {ts.Node} node - A node in the body */
  const visit = (node) => {
    if (ts.isCallExpression(node) && ts.isIdentifier(node.expression)) {
      const called = valueOf(checker, node.expression)
      const file = called?.getSourceFile()
      if (file !== undefined && !files.includes(file)) {
        files.push(file)
      }
    }
    ts.forEachChild(node, visit)
  }
  visit(fn)
  return files
}

/**
 * The parts a file's views draw: each object literal that spreads a call to `part(id, name, item)`
 * @param {ts.SourceFile} file - The file
 * @returns {readonly PartInfo[]} The parts, each name once, in the order first drawn
 */
function partsIn(file) {
  /** @type {Map<string, { name: string, perItem: boolean, role: string | null, states: string[] }>} */
  const parts = new Map()
  /** @param {ts.Node} node - A node */
  const visit = (node) => {
    if (ts.isObjectLiteralExpression(node)) {
      const made = node.properties.find(
        (property) =>
          ts.isSpreadAssignment(property) &&
          ts.isCallExpression(property.expression) &&
          ts.isIdentifier(property.expression.expression) &&
          property.expression.expression.text === 'part',
      )
      const call = made !== undefined && ts.isSpreadAssignment(made) ? made.expression : undefined
      const [, nameArgument, itemArgument] = call !== undefined && ts.isCallExpression(call) ? call.arguments : []
      if (nameArgument !== undefined && ts.isStringLiteral(nameArgument)) {
        const role = propertyOf(node, 'role')
        const states = propertyOf(node, 'states')
        const known = parts.get(nameArgument.text) ?? {
          name: nameArgument.text,
          perItem: itemArgument !== undefined && itemArgument.kind !== ts.SyntaxKind.NullKeyword,
          role: role !== null && ts.isStringLiteral(role) ? role.text : null,
          states: [],
        }
        if (states !== null && ts.isObjectLiteralExpression(states)) {
          for (const property of states.properties) {
            const state = property.name?.getText()
            if (state !== undefined && !known.states.includes(state)) {
              known.states.push(state)
            }
          }
        }
        parts.set(known.name, known)
      }
    }
    ts.forEachChild(node, visit)
  }
  visit(file)
  return [...parts.values()]
}

/**
 * @param {ts.TypeChecker} checker - The checker
 * @param {ts.SourceFile | undefined} bindings - A widget's bindings module, if it has one
 * @param {string} name - The widget's name
 * @returns {boolean} Whether the module exports `<name>Tables`
 */
function exportsTables(checker, bindings, name) {
  const symbol = bindings === undefined ? undefined : checker.getSymbolAtLocation(bindings)
  return symbol !== undefined && checker.getExportsOfModule(symbol).some((one) => one.name === `${name}Tables`)
}

/**
 * Reads the ready widgets a package describes as components
 * @param {Source} source - The package's program
 * @param {readonly string[]} files - The modules describing them, absolute (`…/listbox-component.js`)
 * @param {(file: string) => string} specifier - The specifier a module is imported by, from its path
 * @returns {Readonly<{ widgets: readonly ReadyWidget[], diagnostics: readonly string[] }>} Each ready widget, and what
 *   couldn't be read
 */
function describeReady(source, files, specifier) {
  const { checker, program } = source
  /** @type {string[]} */
  const diagnostics = []
  /** @type {ReadyWidget[]} */
  const widgets = []
  for (const path of files) {
    const file = program.getSourceFile(path)
    const name = /(?<name>[\w-]+)-component\.js$/u.exec(path)?.groups?.['name']
    const moduleSymbol = file === undefined ? undefined : checker.getSymbolAtLocation(file)
    if (file === undefined || name === undefined || moduleSymbol === undefined) {
      diagnostics.push(`${path}: not a component module in the program`)
      continue
    }
    const camel = name.replaceAll(/-[a-z]/gu, (dash) => dash.slice(1).toUpperCase())
    const exported = `${camel}Component`
    const symbol = checker.getExportsOfModule(moduleSymbol).find((one) => one.name === exported)
    const resolved =
      symbol !== undefined && (symbol.flags & ts.SymbolFlags.Alias) !== 0 ? checker.getAliasedSymbol(symbol) : symbol
    const declaration = resolved === undefined ? null : declarationOf(resolved)
    const value =
      declaration !== null && ts.isVariableDeclaration(declaration) ? (declaration.initializer ?? null) : null
    if (value === null || !ts.isObjectLiteralExpression(value)) {
      diagnostics.push(`${path}: exports no \`${exported}\` object`)
      continue
    }
    const params = propertyOf(value, 'params')
    const paramsType = params === null ? undefined : checker.getTypeAtLocation(params)
    const [signature] = paramsType?.getCallSignatures() ?? []
    const [propsParameter] = signature?.getParameters() ?? []
    const propsType =
      propsParameter === undefined ? undefined : checker.getTypeOfSymbolAtLocation(propsParameter, value)
    const values = propertyOf(value, 'values')
    const widget = propertyOf(value, 'widget')
    const factory = widget === null ? null : valueOf(checker, widget)
    if (propsType === undefined || values === null || !ts.isObjectLiteralExpression(values) || factory === null) {
      diagnostics.push(`${path}: \`${exported}\` needs \`params\`, \`values\` and \`widget\``)
      continue
    }
    const slots = propertyOf(value, 'slots')
    if (
      slots !== null &&
      !(ts.isArrayLiteralExpression(slots) && slots.elements.every((element) => ts.isStringLiteral(element)))
    ) {
      diagnostics.push(`${path}: \`${exported}.slots\` is not a list of names`)
      continue
    }
    widgets.push({
      doc: moduleDoc(file),
      exported,
      module: specifier(path),
      name: camel,
      parts: calledFiles(checker, factory).flatMap((one) => partsIn(one)),
      props: propsType.getProperties().map((property) => {
        const type = checker.getTypeOfSymbolAtLocation(property, value)
        return {
          kind: kindOf(checker, type),
          name: property.name,
          optional: (property.flags & ts.SymbolFlags.Optional) !== 0 || hasNull(type),
        }
      }),
      slots:
        slots === null || !ts.isArrayLiteralExpression(slots)
          ? []
          : slots.elements.flatMap((element) => (ts.isStringLiteral(element) ? [element.text] : [])),
      tables: exportsTables(checker, program.getSourceFile(path.replace(/-component\.js$/u, '-bindings.js')), camel),
      values: values.properties.flatMap((property) => (property.name === undefined ? [] : [property.name.getText()])),
    })
  }
  return { diagnostics, widgets }
}

export { describeReady }
