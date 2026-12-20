/**
 * The architecture's checks (docs/architecture.md) that read the source or build it rather than run it: C2's subset and
 * platform rules, C3's import and multiplicity rules, C4's registry lint and bundles, C5's history of the feature
 * fixtures, C6's key and event grep and C13's hook lint, over the packages of the new stack.
 */

import { describe, expect, test } from 'bun:test'

import ts from 'typescript'

import { check } from '../packages/codegen/src/generate.js'

const ROOT = new URL('..', import.meta.url).pathname

/** The packages of behavior modules, which name no key and no platform event (C6) */
const BEHAVIOR = ['behavior']

/** The packages of widgets: behavior modules composed by hand, with their default bindings and messages */
const WIDGETS = ['widgets']

/**
 * A widget package's files that handle input by design, which C6's grep leaves out: default bindings (data naming the
 * keys a widget's commands are bound to, kept apart from the widget) and the runner that hands normalized input to the
 * bindings
 */
const INPUT_FILES = /\/[a-z-]+-bindings\.js$/u

/**
 * Default bindings: a widget's (`<widget>-bindings.js`), or those a feature brings to the widgets it is composed into
 * (`<widget>-<feature>-bindings.js`)
 */
const BINDINGS_FILE = /\/(?!run-with-)[a-z-]+-bindings\.js$/u

/** The packages whose modules are pure: same on every target, no platform, in the code generator's subset */
const PURE = [...BEHAVIOR, 'bindings', ...WIDGETS]

/** The packages that depend on nothing: they import only their own files (docs/architecture.md, Packages) */
const STANDALONE = ['behavior', 'bindings']

/** The renderers, each with its input sources */
const RENDERERS = ['dom', 'terminal']

/** Every package of the new stack */
const STACK = [...PURE, ...RENDERERS]

/** What a renderer may import from behavior: the view it draws, and the host that runs a widget */
const RENDERER_IMPORTS = new Set(['@pterror/interact-behavior/view', '@pterror/interact-behavior/host'])

/**
 * A package's source files, tests and test helpers left out
 * @param {string} name - The package's directory under packages/
 * @returns {Promise<string[]>} Their paths, from the repo root
 */
async function sources(name) {
  const found = await Array.fromAsync(new Bun.Glob(`packages/${name}/src/**/*.js`).scan({ cwd: ROOT }))
  return found.filter((file) => !/(?:\.test|\/test-[^/]*)\.js$/u.test(file)).toSorted()
}

/**
 * A package's source files and their text
 * @param {string} name - The package's directory under packages/
 * @returns {Promise<readonly Readonly<{ file: string, text: string }>[]>} Each file, from the repo root, and its text
 */
async function texts(name) {
  const files = await sources(name)
  return Promise.all(files.map(async (file) => ({ file, text: await Bun.file(`${ROOT}${file}`).text() })))
}

/**
 * What a file imports: the specifiers of its import and export-from statements, and of its JSDoc `@import`s and
 * `import()` types
 * @param {string} text - The file's text
 * @returns {string[]} The specifiers
 */
function importsOf(text) {
  return [
    ...text.matchAll(/^\s*(?:import|export)\b[^'"]*?from\s+'(?<from>[^']+)'/gmu),
    ...text.matchAll(/^\s*import\s+'(?<from>[^']+)'/gmu),
    ...text.matchAll(/@import\s+[^'"]*?from\s+'(?<from>[^']+)'/gu),
    ...text.matchAll(/import\('(?<from>[^']+)'\)/gu),
  ].map((match) => match.groups?.['from'] ?? '')
}

/**
 * Where a file writes to a module-level container after load: a `let` at the top level, a container made with `new`
 * at the top level, or a top-level name assigned into or changed by a mutating method anywhere in the file
 * @param {ts.SourceFile} file - The file
 * @returns {string[]} Each place, as `file:line: what`
 */
function registries(file) {
  /** @type {string[]} */
  const found = []
  /** @type {Set<string>} */
  const topLevel = new Set()
  /**
   * @param {ts.Node} node - Where
   * @param {string} what - What
   */
  const report = (node, what) => {
    const { line } = file.getLineAndCharacterOfPosition(node.getStart())
    found.push(`${file.fileName}:${line + 1}: ${what}`)
  }
  for (const statement of file.statements) {
    if (!ts.isVariableStatement(statement)) {
      continue
    }
    if ((statement.declarationList.flags & ts.NodeFlags.Const) === 0) {
      report(statement, 'a module-level `let` or `var`')
    }
    for (const declaration of statement.declarationList.declarations) {
      if (ts.isIdentifier(declaration.name)) {
        topLevel.add(declaration.name.text)
      }
      if (declaration.initializer !== undefined && ts.isNewExpression(declaration.initializer)) {
        report(declaration, `\`${declaration.name.getText()}\` is made with \`new\` at load`)
      }
    }
  }
  const MUTATING = new Set([
    'add',
    'clear',
    'delete',
    'fill',
    'pop',
    'push',
    'set',
    'shift',
    'sort',
    'splice',
    'unshift',
  ])
  /**
   * @param {ts.Expression} target - What is written
   * @returns {string | undefined} The top-level name it writes into, if any
   */
  const rootName = (target) => {
    let at = target
    while (ts.isPropertyAccessExpression(at) || ts.isElementAccessExpression(at)) {
      at = at.expression
    }
    return ts.isIdentifier(at) && at !== target && topLevel.has(at.text) ? at.text : undefined
  }
  /** @param {ts.Node} node - A node */
  const visit = (node) => {
    if (
      ts.isBinaryExpression(node) &&
      node.operatorToken.kind >= ts.SyntaxKind.FirstAssignment &&
      node.operatorToken.kind <= ts.SyntaxKind.LastAssignment
    ) {
      const name = rootName(node.left)
      if (name !== undefined) {
        report(node, `\`${name}\` is written into`)
      }
    }
    if (
      ts.isCallExpression(node) &&
      ts.isPropertyAccessExpression(node.expression) &&
      MUTATING.has(node.expression.name.text)
    ) {
      const { expression } = node.expression
      const name = ts.isIdentifier(expression) && topLevel.has(expression.text) ? expression.text : rootName(expression)
      if (name !== undefined) {
        report(node, `\`${name}\` is changed by \`${node.expression.name.text}\``)
      }
    }
    ts.forEachChild(node, visit)
  }
  visit(file)
  return found
}

/**
 * The string literals in a file that are styling hooks: an attribute starting `data-`, or `part` (other than as the
 * field an `in` tests for)
 * @param {ts.SourceFile} file - The file
 * @returns {string[]} Each, as `file:line: text`
 */
function hookLiterals(file) {
  /** @type {string[]} */
  const found = []
  /** @param {ts.Node} node - A node */
  const visit = (node) => {
    if (
      (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node) || ts.isTemplateHead(node)) &&
      /^(?:data-|part$)/u.test(node.text) &&
      !(
        ts.isBinaryExpression(node.parent) &&
        node.parent.left === node &&
        node.parent.operatorToken.kind === ts.SyntaxKind.InKeyword
      )
    ) {
      const { line } = file.getLineAndCharacterOfPosition(node.getStart())
      found.push(`${file.fileName}:${line + 1}: ${node.text}`)
    }
    ts.forEachChild(node, visit)
  }
  visit(file)
  return found
}

/** Key names and platform event types (C6) */
const KEYS_AND_EVENTS =
  /'(?:Arrow(?:Up|Down|Left|Right)|Escape|Enter|Home|End|PageUp|PageDown|Tab|Backspace|Delete| )'|\b(?:altKey|ctrlKey|metaKey|shiftKey)\b|\b(?:key|code):|\b(?:keydown|keyup|pointerdown|pointerup|pointermove|mousedown|click)\b/u

describe('C2: pure modules', () => {
  for (const name of PURE) {
    test(`${name}'s tsconfig has no platform's library or globals`, () => {
      const parsed = ts.getParsedCommandLineOfConfigFile(
        `${ROOT}packages/${name}/tsconfig.json`,
        {},
        {
          ...ts.sys,
          onUnRecoverableConfigFileDiagnostic: () => {},
        },
      )
      const lib = parsed?.options.lib ?? []
      expect(lib.length).toBeGreaterThan(0)
      expect(lib.filter((one) => /dom/iu.test(one))).toEqual([])
      expect(parsed?.options.types).toEqual([])
    })

    test(`${name}'s modules are in the code generator's subset`, () => {
      const diagnostics = check({
        index: `${ROOT}packages/${name}/src/index.js`,
        root: ROOT,
        tsconfig: `${ROOT}packages/${name}/tsconfig.json`,
      })
      expect(diagnostics).toEqual([])
    })
  }
})

describe('C3: dependency inversion', () => {
  test('a behavior module or implementation imports nothing, not even types', async () => {
    const files = await texts('behavior')
    const importing = files
      .filter(({ file }) => !file.endsWith('/index.js'))
      .map(({ file, text }) => ({ file, imports: importsOf(text) }))
      .filter(({ imports }) => imports.length > 0)
    expect(importing).toEqual([])
  })

  for (const name of WIDGETS) {
    test(`${name} imports behavior and its own files, and no renderer, input source or platform`, async () => {
      const files = await texts(name)
      const outside = files.flatMap(({ file, text }) =>
        importsOf(text)
          .filter((from) => !from.startsWith('./') && !from.startsWith('@pterror/interact-behavior/'))
          .map((from) => `${file}: ${from}`),
      )
      expect(outside).toEqual([])
    })
  }

  for (const name of RENDERERS) {
    test(`${name} imports no module or widget: its own files, and behavior's view and host`, async () => {
      const files = await texts(name)
      const outside = files.flatMap(({ file, text }) =>
        importsOf(text)
          .filter((from) => !from.startsWith('./') && !RENDERER_IMPORTS.has(from))
          .map((from) => `${file}: ${from}`),
      )
      expect(outside).toEqual([])
    })
  }
})

/** The abstractions R2's rule names besides the questions modules ask (docs/architecture.md, C3) */
const NAMED_ABSTRACTIONS = ['Apply', 'InputSource', 'Layout', 'Renderer']

/**
 * The packages that hold implementations: behavior's local ones, the renderers with their input sources, and those
 * over a library (lezer's Parse)
 */
const IMPLEMENTING = [...BEHAVIOR, ...RENDERERS, 'lezer']

/** Where C3 puts the types it checks implementations against, which is in memory only */
const C3_TYPES = `${ROOT}c3-types.js`

/**
 * @param {string} kind - A question's kind, as a module names it (`itemsAt`)
 * @returns {string} Its abstraction's name (`ItemsAt`)
 */
function abstractionOf(kind) {
  return `${kind.charAt(0).toUpperCase()}${kind.slice(1)}`
}

/**
 * @param {string} abstraction - An abstraction's name (`RanksIn`)
 * @returns {string} The member of a record that implements it (`ranksIn`)
 */
function memberOf(abstraction) {
  return `${abstraction.charAt(0).toLowerCase()}${abstraction.slice(1)}`
}

/**
 * The abstractions modules declare: the kind of each question a behavior module asks, and those R2's rule names
 * @returns {Promise<string[]>} Their names, sorted
 */
async function abstractions() {
  const files = await texts('behavior')
  const kinds = files.flatMap(({ text }) =>
    [...text.matchAll(/\bquestion: '(?<kind>[A-Za-z]+)'/gu)].map((match) => match.groups?.['kind'] ?? ''),
  )
  return [...new Set([...kinds.map((kind) => abstractionOf(kind)), ...NAMED_ABSTRACTIONS])].toSorted()
}

const ABSTRACTIONS = await abstractions()

/**
 * An implementation: its file, from the repo root, the name it is exported by, and the abstraction it implements
 * @typedef {Readonly<{ file: string, name: string, abstraction: string }>} Implementation
 */

/**
 * The implementations the stack holds. A file declares that it implements an abstraction with a typedef of the
 * abstraction's name, and each value it exports that is of that type, makes one (a factory), or has one as the member
 * named for it (a layout's `ranksIn`) is an implementation. Type parameters are taken as `any`
 * @returns {Promise<Readonly<{ found: readonly Implementation[], none: readonly string[] }>>} The implementations; and
 *   each file that declares an abstraction but exports none, as `file: abstraction`
 */
async function implementations() {
  const each = await Promise.all(IMPLEMENTING.map(async (name) => sources(name)))
  const files = each.flat()
  const options = {
    ...ts.getParsedCommandLineOfConfigFile(
      `${ROOT}tsconfig.base.json`,
      {},
      { ...ts.sys, onUnRecoverableConfigFileDiagnostic: () => {} },
    )?.options,
    types: [],
  }
  const known = new Set(ABSTRACTIONS)
  /**
   * @param {ts.Program} program - A program over the files
   * @returns {{ file: string, abstraction: string, templates: number, values: ts.Symbol[] }[]} Each abstraction a file
   *   declares, how many type parameters its typedef has, and the values the file exports
   */
  const declaredIn = (program) => {
    const checker = program.getTypeChecker()
    return files.flatMap((file) => {
      const source = program.getSourceFile(`${ROOT}${file}`)
      const module = source === undefined ? undefined : checker.getSymbolAtLocation(source)
      if (module === undefined) {
        return []
      }
      const exported = checker.getExportsOfModule(module)
      const values = exported
        .map((one) => ((one.flags & ts.SymbolFlags.Alias) === 0 ? one : checker.getAliasedSymbol(one)))
        .filter((one) => (one.flags & ts.SymbolFlags.Value) !== 0)
      return exported
        .filter((one) => (one.flags & ts.SymbolFlags.TypeAlias) !== 0 && known.has(one.name))
        .map((alias) => {
          const [tag] = alias.declarations ?? []
          const tags = tag !== undefined && ts.isJSDoc(tag.parent) ? (tag.parent.tags ?? []) : []
          const templates = tags.flatMap((one) => (ts.isJSDocTemplateTag(one) ? [...one.typeParameters] : []))
          return { abstraction: alias.name, file, templates: templates.length, values }
        })
    })
  }
  const declared = declaredIn(
    ts.createProgram(
      files.map((file) => `${ROOT}${file}`),
      options,
    ),
  )
  const typesText = declared
    .map(({ abstraction, file, templates }, at) => {
      const args = templates === 0 ? '' : `<${Array.from({ length: templates }, () => 'any').join(', ')}>`
      return `/** @type {import('./${file}').${abstraction}${args}} */\nexport let type${at}\n`
    })
    .join('')
  const base = ts.createCompilerHost(options)
  /** @type {ts.CompilerHost} */
  const host = {
    ...base,
    fileExists: (name) => name === C3_TYPES || base.fileExists(name),
    getSourceFile: (name, ...rest) =>
      name === C3_TYPES
        ? ts.createSourceFile(name, typesText, ts.ScriptTarget.ESNext, true)
        : base.getSourceFile(name, ...rest),
  }
  const program = ts.createProgram([...files.map((file) => `${ROOT}${file}`), C3_TYPES], options, host)
  const checker = program.getTypeChecker()
  const types = program.getSourceFile(C3_TYPES)
  if (types === undefined) {
    throw new Error("C3's types aren't in the program")
  }
  const problems = program.getSemanticDiagnostics(types)
  if (problems.length > 0) {
    throw new Error(problems.map((one) => ts.flattenDiagnosticMessageText(one.messageText, '\n')).join('\n'))
  }
  const targets = types.statements.flatMap((statement) =>
    ts.isVariableStatement(statement)
      ? statement.declarationList.declarations.map((one) => checker.getTypeAtLocation(one.name))
      : [],
  )
  /** @type {Implementation[]} */
  const found = []
  /** @type {string[]} */
  const none = []
  for (const [at, { abstraction, file }] of declaredIn(program).entries()) {
    const target = targets[at]
    /**
     * @param {ts.Type} type - A type
     * @returns {boolean} Whether it is the abstraction's
     */
    const is = (type) => target !== undefined && checker.isTypeAssignableTo(type, target)
    const implementing = declared[at]?.values.filter((value) => {
      const type = checker.getTypeOfSymbol(value)
      const member = type.getProperty(memberOf(abstraction))
      return (
        is(type) ||
        type.getCallSignatures().some((signature) => is(checker.getReturnTypeOfSignature(signature))) ||
        (member !== undefined && is(checker.getTypeOfSymbol(member)))
      )
    })
    if (implementing === undefined || implementing.length === 0) {
      none.push(`${file}: ${abstraction}`)
    }
    for (const value of implementing ?? []) {
      found.push({ abstraction, file, name: value.name })
    }
  }
  return { found, none }
}

/**
 * Where a static import leads
 * @param {string} from - The importing file, from the repo root
 * @param {string} specifier - What it imports
 * @returns {string | undefined} The file, from the repo root; `undefined` outside the repo's packages
 */
function resolved(from, specifier) {
  if (specifier.startsWith('.')) {
    return new URL(specifier, `file://${ROOT}${from}`).pathname.slice(ROOT.length)
  }
  const match = /^@pterror\/interact-(?<name>[a-z-]+)(?:\/(?<path>.+))?$/u.exec(specifier)
  if (match?.groups === undefined) {
    return undefined
  }
  return `packages/${match.groups['name'] ?? ''}/src/${match.groups['path'] ?? 'index'}.js`
}

/**
 * The files the tests use: every file their static imports reach. Through a package's index, only the files of the
 * names imported are reached
 * @returns {Promise<Set<string>>} Each, from the repo root
 */
async function usedByTests() {
  const tests = await Array.fromAsync(new Bun.Glob('{packages,test}/**/*.test.js').scan({ cwd: ROOT }))
  const reached = new Set(tests.filter((file) => !file.includes('/node_modules/')))
  const queue = [...reached]
  for (let file = queue.shift(); file !== undefined; file = queue.shift()) {
    // oxlint-disable-next-line no-await-in-loop -- each file read adds the files it reaches to the queue
    const text = await Bun.file(`${ROOT}${file}`)
      .text()
      .catch(() => '')
    const statements = [
      ...text.matchAll(/^\s*(?:import|export)\b(?<what>[^'"]*?)from\s+'(?<from>[^']+)'/gmu),
      ...text.matchAll(/^\s*import\s+'(?<from>[^']+)'/gmu),
    ]
    for (const { groups } of statements) {
      const target = resolved(file, groups?.['from'] ?? '')
      if (target === undefined) {
        continue
      }
      const names = /\{(?<names>[^}]*)\}/u.exec(groups?.['what'] ?? '')?.groups?.['names']
      const reexporting = target.endsWith('/src/index.js') && names !== undefined
      // oxlint-disable-next-line no-await-in-loop -- an index's re-exports say which files the names are in
      const index = reexporting ? await Bun.file(`${ROOT}${target}`).text() : ''
      const targets =
        index === ''
          ? [target]
          : (names
              ?.split(',')
              .map((one) => one.trim().split(/\s+as\s+/u)[0] ?? '')
              .filter((one) => one !== '')
              .flatMap((name) =>
                [...index.matchAll(/export\s*\{(?<names>[^}]*)\}\s*from\s*'(?<from>[^']+)'/gu)]
                  .filter((match) => exportsOf(`export {${match.groups?.['names'] ?? ''}}`).includes(name))
                  .map((match) => resolved(target, match.groups?.['from'] ?? '') ?? ''),
              ) ?? [])
      for (const one of targets) {
        if (one !== '' && !reached.has(one)) {
          reached.add(one)
          queue.push(one)
        }
      }
    }
  }
  return reached
}

/**
 * The abstractions single-implementation.md lists: each one with only one implementation, with the reason that is the
 * literal only possible way, which the owner signs off
 * @returns {Promise<Set<string>>} Their names
 */
async function listedSingle() {
  const file = Bun.file(`${ROOT}single-implementation.md`)
  const text = (await file.exists()) ? await file.text() : ''
  return new Set([...text.matchAll(/^#{2,}\s+`(?<name>[A-Za-z]+)`/gmu)].map((match) => match.groups?.['name'] ?? ''))
}

describe('C3: every abstraction has two implementations, each used by a test (R2)', () => {
  const found = implementations()
  const used = usedByTests()
  const listed = listedSingle()

  test('every file that declares an abstraction exports an implementation of it', async () => {
    const { none } = await found
    expect(none).toEqual([])
  })

  test('single-implementation.md lists only abstractions modules declare', async () => {
    expect([...(await listed)].filter((name) => !ABSTRACTIONS.includes(name))).toEqual([])
  })

  for (const abstraction of ABSTRACTIONS) {
    test(`${abstraction} has two implementations used by tests, or is listed as the only possible way`, async () => {
      const [{ found: all }, reached, single] = await Promise.all([found, used, listed])
      const mine = all.filter((one) => one.abstraction === abstraction)
      const tested = mine.filter((one) => reached.has(one.file)).map((one) => one.name)
      const untested = mine.filter((one) => !reached.has(one.file)).map((one) => one.name)
      const enough = tested.length >= (single.has(abstraction) ? 1 : 2)
      expect({ enough, tested, untested }).toMatchObject({ enough: true })
    })
  }
})

describe('Packages: depending on nothing', () => {
  for (const name of STANDALONE) {
    test(`${name} imports only its own files`, async () => {
      const files = await texts(name)
      const outside = files.flatMap(({ file, text }) =>
        importsOf(text)
          .filter((from) => !from.startsWith('./'))
          .map((from) => `${file}: ${from}`),
      )
      expect(outside).toEqual([])
    })
  }
})

describe('C4: no registry', () => {
  for (const name of STACK) {
    test(`${name} writes to no module-level container after load`, async () => {
      const files = await texts(name)
      const found = files.flatMap(({ file, text }) =>
        registries(ts.createSourceFile(file, text, ts.ScriptTarget.ESNext, true)),
      )
      expect(found).toEqual([])
    })
  }
})

/**
 * The modules an app that doesn't use them must not carry (C4), as files from the repo root: the behavior modules C4
 * names, and the files that wire each of the listbox's features into a listbox
 */
const OPTIONAL_MODULES = new Set([
  'packages/behavior/src/typeahead.js',
  'packages/behavior/src/windowing.js',
  'packages/behavior/src/drag.js',
  'packages/behavior/src/range-selection.js',
  'packages/behavior/src/placement.js',
  'packages/widgets/src/listbox-typeahead.js',
  'packages/widgets/src/listbox-range-selection.js',
  'packages/widgets/src/listbox-windowing.js',
  'packages/widgets/src/listbox-order.js',
  'packages/widgets/src/listbox-reorder.js',
  'packages/widgets/src/listbox-drag.js',
])

/** The terminal renderer's files, which an app for the DOM must not carry (C4) */
const TERMINAL = 'packages/terminal/src/'

/** The ready widgets, each with an app that uses it alone (test/bundle/), and the file the widget is made in */
const READY = [
  { app: 'test/bundle/listbox.js', name: 'listbox', source: 'packages/widgets/src/listbox.js' },
  { app: 'test/bundle/full-listbox.js', name: 'fullListbox', source: 'packages/widgets/src/full-listbox.js' },
]

/** An app with a plain listbox, which uses no typeahead, range selection, windowing or reordering */
const PLAIN_LISTBOX_APP = 'test/bundle/listbox.js'

/** Where C4 puts the entry of the app it bundles, which is in memory only */
const ENTRY = '/c4/app.js'

/**
 * @param {string} text - Some text
 * @returns {Promise<number>} Its size gzipped, in bytes
 */
async function gzipped(text) {
  const stream = new Blob([text]).stream().pipeThrough(new CompressionStream('gzip'))
  const bytes = await new Response(stream).arrayBuffer()
  return bytes.byteLength
}

/**
 * An app bundled as C4 bundles it: with Bun's bundler, minified, for the browser, in production
 * @param {string} app - The app's entry: a module that imports only absolute paths
 * @returns {Promise<Readonly<{ size: number, files: readonly string[] }>>} Its size, minified and gzipped, in bytes;
 *   and the files that put code in it, from the repo root
 * @throws {Error} If it doesn't build
 */
async function bundle(app) {
  const built = await Bun.build({
    define: { 'process.env.NODE_ENV': '"production"' },
    entrypoints: [ENTRY],
    files: { [ENTRY]: app },
    metafile: true,
    minify: true,
    target: 'browser',
  })
  const [output] = built.outputs
  if (!built.success || output === undefined || built.metafile === undefined) {
    throw new Error(`the app doesn't build: ${built.logs.map((log) => log.message).join('\n')}`)
  }
  // The metafile's paths are from the working directory.
  const base = `file://${process.cwd()}/`
  const files = Object.values(built.metafile.outputs).flatMap(({ inputs }) =>
    Object.entries(inputs)
      .filter(([, { bytesInOutput }]) => bytesInOutput > 0)
      .map(([path]) => new URL(path, base).pathname)
      .filter((path) => path.startsWith(ROOT))
      .map((path) => path.slice(ROOT.length)),
  )
  return { files, size: await gzipped(await output.text()) }
}

/**
 * @param {readonly string[]} apps - Apps, from the repo root
 * @returns {string} An app that is all of them
 */
function together(apps) {
  return apps.map((app) => `import '${ROOT}${app}'\n`).join('')
}

/**
 * React's cost to an app, at the newest version the framework tests cover
 * @returns {Promise<Readonly<{ version: string, size: number }>>} The version, and the least app React draws, bundled
 *   as C4 bundles it: its size, minified and gzipped, in bytes
 * @throws {Error} If test/frameworks/ has no React
 */
async function reactBaseline() {
  const dirs = await Array.fromAsync(new Bun.Glob('test/frameworks/react-*').scan({ cwd: ROOT, onlyFiles: false }))
  const [version] = dirs
    .map((dir) => dir.slice(dir.lastIndexOf('react-') + 'react-'.length))
    .toSorted((a, b) => Bun.semver.order(b, a))
  if (version === undefined) {
    throw new Error('test/frameworks/ has no React')
  }
  const from = `${ROOT}test/frameworks/react-${version}`
  const [react, client] = await Promise.all([Bun.resolve('react', from), Bun.resolve('react-dom/client', from)])
  const { size } = await bundle(`import { createElement } from '${react}'
import { createRoot } from '${client}'
createRoot(document.body).render(createElement('div'))
`)
  return { size, version }
}

/**
 * What a widget's file composes: the files of its own package it imports, and theirs, down to the behavior modules
 * they import
 * @param {string} source - The file, from the repo root
 * @returns {Promise<Set<string>>} Each file, from the repo root
 */
async function composed(source) {
  /** @type {Set<string>} */
  const found = new Set()
  const queue = [source]
  for (let file = queue.shift(); file !== undefined; file = queue.shift()) {
    // oxlint-disable-next-line no-await-in-loop -- each file read adds the files it imports to the queue
    const text = await Bun.file(`${ROOT}${file}`).text()
    const imports = importsOf(text.replaceAll(/@import[^\n]*/gu, ''))
    for (const from of imports) {
      const module = /^@pterror\/interact-behavior\/(?<module>[a-z-]+)$/u.exec(from)?.groups?.['module']
      const target = module === undefined ? resolved(file, from) : `packages/behavior/src/${module}.js`
      if (target !== undefined && (module !== undefined || from.startsWith('./')) && !found.has(target)) {
        found.add(target)
        if (module === undefined) {
          queue.push(target)
        }
      }
    }
  }
  return found
}

/**
 * What an app carries that it must not
 * @param {readonly string[]} files - The files that put code in its bundle, from the repo root
 * @param {ReadonlySet<string>} used - The optional modules its widgets compose, which it may carry
 * @returns {string[]} The optional modules it doesn't use, and the terminal's files, that put code in it
 */
function unused(files, used) {
  return files.filter((file) => file.startsWith(TERMINAL) || (OPTIONAL_MODULES.has(file) && !used.has(file)))
}

describe('C4: tree shaking', () => {
  const react = reactBaseline()

  test('an app using only a plain listbox carries none of the optional modules nor the terminal', async () => {
    const { files } = await bundle(together([PLAIN_LISTBOX_APP]))
    expect(unused(files, new Set())).toEqual([])
  })

  for (const { app, name, source } of READY) {
    test(`an app using the ready ${name} carries no module it doesn't compose, nor the terminal`, async () => {
      const { files } = await bundle(together([app]))
      expect(unused(files, await composed(source))).toEqual([])
    })

    test(`an app using the ready ${name} is smaller than React`, async () => {
      const [{ size }, baseline] = await Promise.all([bundle(together([app])), react])
      console.info(`C4: ${app}: ${String(size)} B gzipped; React ${baseline.version}: ${String(baseline.size)} B`)
      expect(size).toBeLessThan(baseline.size)
    })
  }

  test('an app using every ready widget carries no module they compose none of, nor the terminal', async () => {
    const [{ files }, used] = await Promise.all([
      bundle(together(READY.map(({ app }) => app))),
      Promise.all(READY.map(async ({ source }) => composed(source))),
    ])
    expect(unused(files, new Set(used.flatMap((one) => [...one])))).toEqual([])
  })

  test('an app using every ready widget is smaller than React', async () => {
    const [{ size }, baseline] = await Promise.all([bundle(together(READY.map(({ app }) => app))), react])
    console.info(
      `C4: every ready widget: ${String(size)} B gzipped; React ${baseline.version}: ${String(baseline.size)} B`,
    )
    expect(size).toBeLessThan(baseline.size)
  })
})

describe('C13: styling hooks are written by one rule, in the renderer', () => {
  for (const name of PURE) {
    test(`${name} writes no hook`, async () => {
      const files = await texts(name)
      const found = files.flatMap(({ file, text }) =>
        hookLiterals(ts.createSourceFile(file, text, ts.ScriptTarget.ESNext, true)),
      )
      expect(found).toEqual([])
    })
  }

  test('the DOM renderer writes hooks only through the rule', async () => {
    const files = await texts('dom')
    const found = files
      .filter(({ file }) => !file.endsWith('/hooks.js'))
      .flatMap(({ file, text }) => hookLiterals(ts.createSourceFile(file, text, ts.ScriptTarget.ESNext, true)))
    expect(found).toEqual([])
  })
})

/** A feature fixture's widget wiring (test/features/<fixture>/widget.js): the one file a feature may change */
const WIRING = /^test\/features\/[^/]+\/widget\.js$/u

/** The features C5 names that have fixtures here, as the commits adding them name them */
const FEATURES = ['range selection', 'reorder by drag', 'typeahead', 'windowing']

/**
 * A git command's output, run at the repo's root
 * @param {readonly string[]} args - Its arguments
 * @returns {Promise<string>} What it printed
 */
async function git(args) {
  return Bun.$`git ${args}`.cwd(ROOT).quiet().text()
}

describe('C5: a feature is a new module', () => {
  test('each feature is added to its fixture by a commit that adds files and changes only the widget wiring', async () => {
    const log = await git(['log', '--format=%H%x09%s', '--', 'test/features'])
    const adds = log
      .trim()
      .split('\n')
      .flatMap((line) => {
        const [hash = '', subject = ''] = line.split('\t')
        const feature = /^test\(features\): add (?<feature>.+) to the \S+$/u.exec(subject)?.groups?.['feature']
        return feature === undefined ? [] : [{ feature, hash }]
      })
    expect(adds.map((one) => one.feature).toSorted()).toEqual(FEATURES)
    const outside = await Promise.all(
      adds.map(async ({ feature, hash }) => {
        const status = await git(['diff-tree', '--no-commit-id', '--name-status', '-r', hash])
        return status
          .trim()
          .split('\n')
          .filter((line) => {
            const [kind = '', path = ''] = line.split('\t')
            return kind !== 'A' && !(kind === 'M' && WIRING.test(path))
          })
          .map((line) => `${feature}: ${line}`)
      }),
    )
    expect(outside.flat()).toEqual([])
  })
})

describe('C6: no keys and no platform events in behavior', () => {
  for (const name of [...BEHAVIOR, ...WIDGETS]) {
    test(`${name} names no key and no platform event`, async () => {
      const all = await texts(name)
      const files = all.filter(({ file }) => !INPUT_FILES.test(file))
      const found = files.flatMap(({ file, text }) =>
        text
          .split('\n')
          .flatMap((line, at) => (KEYS_AND_EVENTS.test(line) ? [`${file}:${at + 1}: ${line.trim()}`] : [])),
      )
      expect(found).toEqual([])
    })
  }
})

describe('C6: default bindings are data apart from the widget', () => {
  for (const name of WIDGETS) {
    test(`${name}: bindings import only bindings, and only the index and bindings import them`, async () => {
      const files = await texts(name)
      const bindings = files.filter(({ file }) => BINDINGS_FILE.test(file))
      expect(bindings.length).toBeGreaterThan(0)
      const found = files.flatMap(({ file, text }) => {
        const imports = importsOf(text.replaceAll(/@import[^\n]*/gu, ''))
        if (bindings.some((one) => one.file === file)) {
          return imports.filter((from) => !BINDINGS_FILE.test(`/${from}`)).map((from) => `${file}: ${from}`)
        }
        return file.endsWith('/index.js')
          ? []
          : imports.filter((from) => BINDINGS_FILE.test(from)).map((from) => `${file}: ${from}`)
      })
      expect(found).toEqual([])
    })
  }
})

/**
 * The names a package's index exports
 * @param {string} text - The index's text
 * @returns {string[]} The names
 */
function exportsOf(text) {
  return [...text.matchAll(/export\s*\{(?<names>[^}]*)\}/gu)].flatMap((match) =>
    (match.groups?.['names'] ?? '')
      .split(',')
      .map(
        (one) =>
          one
            .trim()
            .split(/\s+as\s+/u)
            .at(-1) ?? '',
      )
      .filter((one) => one !== ''),
  )
}

describe('C14: names', () => {
  test('every exported name is in the glossary, and no two packages export one name', async () => {
    const glossary = await Bun.file(`${ROOT}docs/glossary.md`).text()
    const known = new Set([...glossary.matchAll(/^\| `(?<name>[^`]+)`/gmu)].map((match) => match.groups?.['name']))
    const exported = await Promise.all(
      STACK.map(async (name) => ({
        name,
        names: exportsOf(await Bun.file(`${ROOT}packages/${name}/src/index.js`).text()),
      })),
    )
    expect(exported.flatMap(({ names }) => names.filter((one) => !known.has(one)))).toEqual([])
    const all = exported.flatMap(({ names }) => names)
    expect(all.filter((one, at) => all.indexOf(one) !== at)).toEqual([])
  })
})
