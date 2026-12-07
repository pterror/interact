/**
 * The architecture's checks (docs/architecture.md) that read the source rather than run it: C2's subset and platform
 * rules, C3's import rules, C4's registry lint, C5's history of the feature fixtures, C6's key and event grep and
 * C13's hook lint, over the packages of the new stack.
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
const INPUT_FILES = /\/(?:[a-z]+-bindings|run-with-bindings)\.js$/u

/** A widget's default bindings: `<widget>-bindings.js` */
const BINDINGS_FILE = /\/[a-z]+-bindings\.js$/u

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

    // Widgets are left out until the code generator reads a widget that a factory call makes (`listbox({...})`): it
    // reads such a call as the core's `compose(...)` today.
    test.skipIf(WIDGETS.includes(name))(`${name}'s modules are in the code generator's subset`, () => {
      const diagnostics = check({
        contract: 'behavior',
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
    test(`${name}: bindings import nothing, and only the index imports them`, async () => {
      const files = await texts(name)
      const bindings = files.filter(({ file }) => BINDINGS_FILE.test(file))
      expect(bindings.length).toBeGreaterThan(0)
      const found = files.flatMap(({ file, text }) => {
        const imports = importsOf(text.replaceAll(/@import[^\n]*/gu, ''))
        if (bindings.some((one) => one.file === file)) {
          return imports.map((from) => `${file}: ${from}`)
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
