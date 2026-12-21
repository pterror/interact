import { afterAll, beforeAll, describe, expect, test } from 'bun:test'

import {
  collapse,
  cursorPages,
  drag,
  navigation,
  optimistic,
  rangeSelection,
  reorder,
  scrollAnchor,
  selection,
  sharedDrag,
  steppedValues,
  suggestions,
  syntaxTree,
  overlays,
  textHistory,
  treeCache,
  typeahead,
  visibleRanks,
  windowing,
} from '@pterror/interact-behavior'
import { bindings, rebinding, schemeTable, schemes } from '@pterror/interact-bindings'
import {
  arrayFullListbox,
  arrayListbox,
  button,
  checkbox,
  defaultSlider,
  dialog,
  disclosure,
  indexedFullListbox,
  indexedListbox,
  indexedMenu,
  indexedSelect,
  indexedCombobox,
  indexedTabs,
  indexedToolbar,
  indexedTree,
  indexedGrid,
  arrayFeed,
  plainRichTextField,
  popup,
  switchWidget,
  textField,
  toggleButton,
  defaultSpinbutton,
} from '@pterror/interact-widgets'
import ts from 'typescript'

import { lowerHelper, upperHelper } from './case.js'
import { generate } from './generate.js'
import { luaHelper } from './lua.js'
import {
  BEHAVIOR_DRIVER,
  INPUTS,
  stateRuns,
  difference,
  generatedLines,
  lateListboxRuns,
  navigationRuns,
  optimisticRuns,
  runsLua,
  schemesInputs,
  sourceLines,
} from './test-behavior.js'
import { bits, count, guard, keys, nest, relay, route, search, stale, tally } from './test-beyond.js'
import { random, toLua } from './test-data.js'
import { indexed } from './test-indexed.js'
import { lateListbox } from './test-late-listbox.js'
import { fixture } from './test-listbox.js'

/** @import { Generated } from './generate.js' */
/** @import { ModuleRun } from './test-behavior.js' */

const ROOT = new URL('../../../', import.meta.url).pathname
const RUNS = 200
const LENGTH = 80

/**
 * How long one module's runs may take, in milliseconds (the listbox's, with every module it composes, take longest),
 * and the lowercasing of every code point; each takes seconds alone, and more beside the rest of the suite
 */
const RUN_TIMEOUT = 60_000

/**
 * What is generated in the behavior contract: the packages of pure modules, the widgets, the hand-composed fixture,
 * and the modules using what those don't
 */
const INDEXES = [
  { index: 'packages/behavior/src/index.js', tsconfig: 'packages/behavior/tsconfig.json' },
  { index: 'packages/bindings/src/index.js', tsconfig: 'packages/bindings/tsconfig.json' },
  { index: 'packages/widgets/src/index.js', tsconfig: 'packages/widgets/tsconfig.json' },
  { index: 'packages/codegen/src/test-listbox.js', tsconfig: 'packages/codegen/tsconfig.json' },
  { index: 'packages/codegen/src/test-late-listbox.js', tsconfig: 'packages/codegen/tsconfig.json' },
  { index: 'packages/codegen/src/test-beyond.js', tsconfig: 'packages/codegen/tsconfig.json' },
  { index: 'packages/codegen/src/test-indexed.js', tsconfig: 'packages/codegen/tsconfig.json' },
]

/** A scheme table for the schemes module's runs: two schemes binding the same keys to different commands, and one more */
const SCHEME_TABLE = schemeTable({
  commands: ['find', 'selectAll', 'undo', 'forward', 'lineStart', 'down'].map((id) => ({
    id,
    typing: false,
    unless: [],
    when: [],
  })),
  disabled: [],
  schemes: [
    {
      bindings: [
        { id: 'find', keys: ['ctrl+f'], mouse: [], pad: [] },
        { id: 'selectAll', keys: ['ctrl+a'], mouse: [], pad: [] },
        { id: 'undo', keys: ['ctrl+z'], mouse: [], pad: [] },
      ],
      name: 'cua',
    },
    {
      bindings: [
        { id: 'forward', keys: ['ctrl+f'], mouse: [], pad: [] },
        { id: 'lineStart', keys: ['ctrl+a'], mouse: [], pad: [] },
      ],
      name: 'emacs',
    },
    { bindings: [{ id: 'down', keys: ['j'], mouse: [], pad: [] }], name: 'vim' },
  ],
})

/**
 * Each module the packages export, as its source runs, and the runs it is checked over
 * @type {readonly Readonly<{ name: string, source: unknown, runs: () => readonly ModuleRun[] }>[]}
 */
const MODULES = [
  { name: 'navigation', runs: () => navigationRuns(navigation, 11, RUNS, LENGTH), source: navigation },
  { name: 'optimistic', runs: () => optimisticRuns(optimistic, 12, RUNS, LENGTH), source: optimistic },
  { name: 'lateListbox', runs: () => lateListboxRuns(lateListbox, 31, RUNS, LENGTH), source: lateListbox },
  ...Object.entries({
    arrayFullListbox,
    arrayListbox,
    bindings,
    bits,
    button,
    checkbox,
    count,
    defaultSlider,
    dialog,
    disclosure,
    drag,
    fixture,
    guard,
    indexed,
    indexedCombobox,
    indexedFullListbox,
    indexedListbox,
    indexedSelect,
    indexedTabs,
    indexedToolbar,
    keys,
    nest,
    popup,
    stale,
    rangeSelection,
    rebinding,
    relay,
    reorder,
    switchWidget,
    toggleButton,
    route,
    scrollAnchor,
    search,
    selection,
    steppedValues,
    tally,
    typeahead,
    visibleRanks,
    windowing,
    textField,
    defaultSpinbutton,
    plainRichTextField,
    suggestions,
    syntaxTree,
    textHistory,
    overlays,
    indexedMenu,
    indexedTree,
    indexedGrid,
    arrayFeed,
    collapse,
    cursorPages,
    sharedDrag,
    treeCache,
  }).map(([name, source]) => ({ name, runs: () => runsOf(name, source, seedOf(name)), source })),
  {
    name: 'schemes',
    runs: () => stateRuns(schemes, schemesInputs(SCHEME_TABLE.map((one) => one.command)), 30, RUNS, LENGTH),
    source: schemes,
  },
]

/**
 * A module's seed, from its name (32-bit FNV-1a over its UTF-16 units), so adding a module or moving one in the list changes no other's runs
 * @param {string} name - The module
 * @returns {number} The seed
 */
function seedOf(name) {
  return name
    .split('')
    .reduce((hash, unit) => Math.imul(hash ^ (unit.codePointAt(0) ?? 0), 16_777_619) >>> 0, 2_166_136_261)
}

/**
 * A module's runs, as `INPUTS` makes them
 * @param {string} name - The module
 * @param {unknown} source - Its source
 * @param {number} seed - The seed
 * @returns {readonly ModuleRun[]} The runs
 */
function runsOf(name, source, seed) {
  const inputs = INPUTS[name]
  if (inputs === undefined) {
    throw new Error(`No inputs for ${name}`)
  }
  return stateRuns(source, inputs, seed, RUNS, LENGTH)
}

let dir = ''
/** @type {readonly Generated[]} */
let modules = []
/** @type {readonly string[]} */
let diagnostics = []
/** @type {readonly unknown[]} */
let unplanned = []

beforeAll(async () => {
  const made = await Bun.$`mktemp -d -t interact-codegen-behavior-XXXXXX`.text()
  dir = made.trim()
  const generated = INDEXES.map(({ index, tsconfig }) =>
    generate({
      header: '// generated by the behavior equivalence tests',
      index: `${ROOT}${index}`,
      root: ROOT,
      source: (module) => `${ROOT}${module}`,
      tsconfig: `${ROOT}${tsconfig}`,
    }),
  )
  diagnostics = generated.flatMap((one) => one.diagnostics)
  unplanned = generated.flatMap((one) => one.unplanned)
  modules = generated.flatMap((one) => one.widgets)
  /** @type {Promise<number>[]} */
  const writes = [Bun.write(`${dir}/driver.lua`, BEHAVIOR_DRIVER)]
  for (const module of modules) {
    writes.push(Bun.write(`${dir}/${module.name}.js`, module.js), Bun.write(`${dir}/${module.name}.d.ts`, module.dts))
    if (module.lua !== null) {
      writes.push(Bun.write(`${dir}/${module.name}.lua`, module.lua))
    }
  }
  await Promise.all(writes)
})

afterAll(async () => {
  await Bun.$`rm -rf ${dir}`
})

/**
 * The generated Lua's lines over runs
 * @param {string} name - The module
 * @param {readonly ModuleRun[]} runs - The runs
 * @returns {Promise<string[]>} One line per point, `--` after each run
 */
async function luaLines(name, runs) {
  const file = `${dir}/${name}.data.lua`
  await Bun.write(file, runsLua(runs))
  const output = await Bun.$`luajit ${dir}/driver.lua ${dir} ${name} ${name} ${file}`.text()
  return output.split('\n').slice(0, -1)
}

/**
 * A string's UTF-8 bytes, in hex
 * @param {string} text - The string
 * @returns {string} Its bytes
 */
function hex(text) {
  return [...new TextEncoder().encode(text)].map((byte) => byte.toString(16).padStart(2, '0')).join('')
}

/**
 * A generated module's export
 * @param {string} name - The module, and its export
 * @returns {Promise<unknown>} The export
 */
async function generatedExport(name) {
  /** @type {unknown} */
  const module = await import(`${dir}/${name}.js`)
  return typeof module === 'object' && module !== null ? Reflect.get(module, name) : undefined
}

describe('generate (behavior)', () => {
  test('generates every module the packages export, with nothing broken', () => {
    expect(diagnostics).toEqual([])
    expect(unplanned).toEqual([])
    expect(modules.map((module) => module.name).toSorted()).toEqual(MODULES.map((module) => module.name).toSorted())
  })

  test('writes numbers in Lua as JavaScript does', async () => {
    const pick = random(9)
    const doubles = Array.from({ length: 4000 }, () => {
      const word = new DataView(new ArrayBuffer(8))
      word.setUint32(0, pick.int(2 ** 31) * 2 + pick.int(2))
      word.setUint32(4, pick.int(2 ** 31) * 2 + pick.int(2))
      return word.getFloat64(0)
    }).filter((one) => Number.isFinite(one))
    const scaled = Array.from({ length: 4000 }, () => (pick.int(2 ** 30) / 2 ** 30) * 10 ** (pick.int(50) - 25))
    const values = [
      0,
      -0,
      0.1,
      0.1 + 0.2,
      1e21,
      1e20,
      1e-6,
      1e-7,
      5e-324,
      Number.MAX_VALUE,
      2 ** 53,
      1 / 3,
      4.35,
      ...doubles,
      ...scaled,
    ]
    const lua = `${luaHelper('numberString')}
local xs = { ${values.map((one) => (Object.is(one, -0) ? '-0.0' : one.toPrecision(17))).join(', ')} }
for i = 1, #xs do io.write(number_string(xs[i]), "\\n") end
`
    await Bun.write(`${dir}/numbers.lua`, lua)
    const output = await Bun.$`luajit ${dir}/numbers.lua`.text()
    const made = output.split('\n').slice(0, -1)
    const wrong = values.flatMap((one, at) => (made[at] === String(one) ? [] : [[String(one), made[at]]]))
    expect(wrong).toEqual([])
  })

  test('reads strings as numbers in Lua as JavaScript’s Number does', async () => {
    const pick = random(11)
    const written = Array.from({ length: 2000 }, () => {
      const word = new DataView(new ArrayBuffer(8))
      word.setUint32(0, pick.int(2 ** 31) * 2 + pick.int(2))
      word.setUint32(4, pick.int(2 ** 31) * 2 + pick.int(2))
      const one = word.getFloat64(0)
      return pick.pick([String(one), one.toExponential(pick.int(20)), one.toPrecision(1 + pick.int(21))])
    })
    const samples = [
      ' ',
      '12',
      '-0',
      '+1.5',
      '.5',
      '5.',
      '1e3',
      '1E-3',
      '-.5e+2',
      '00012',
      '4.35',
      '0.1',
      '1e400',
      '-1e-400',
      '0x1F',
      '0XfF',
      '0o17',
      '0b101',
      '0B2',
      '0o8',
      '-0x1',
      '+0x1',
      '0x',
      '0x1p4',
      '0x1.8',
      '1e',
      'e1',
      '1e+',
      'Infinity',
      '-Infinity',
      '+Infinity',
      'infinity',
      'inf',
      'nan',
      'NaN',
      '1_000',
      String.fromCodePoint(1633),
      '1,5',
      '1 2',
      '\t42\n',
      `${String.fromCodePoint(160)}42${String.fromCodePoint(12_288)}`,
      `${String.fromCodePoint(65_279)}-7${String.fromCodePoint(8232)}`,
      `${String.fromCodePoint(8203)}1`,
      '..',
      '.',
      '+',
      '-',
      '1..2',
      '.e1',
      '0.0e0',
      ...written.filter((one) => one !== 'NaN'),
    ]
    const lua = `${luaHelper('numberString')}
${luaHelper('stringNumber')}
local lines = {}
${samples.map((one) => `lines[#lines + 1] = number_string(string_number(${toLua(one)}))`).join('\n')}
io.write(table.concat(lines, "\\n"))
`
    await Bun.write(`${dir}/parse.lua`, lua)
    const output = await Bun.$`luajit ${dir}/parse.lua`.text()
    const made = output.split('\n')
    const wrong = samples.flatMap((one, at) =>
      made[at] === String(Number(one)) ? [] : [[one, String(Number(one)), made[at]]],
    )
    expect(wrong).toEqual([])
  })

  test('uppercases every code point, trims and slices UTF-16 in Lua as JavaScript does', async () => {
    const points = Array.from({ length: 1_114_112 }, (_, cp) => cp).filter((cp) => cp < 55_296 || cp > 57_343)
    const samples = ['  a b ', '\u00A0\u2028x\u3000', '\uFEFFé\t', '\u200B y', 'ǅ𐐀', '', ' \n\r\v\f']
    const lua = `local bit = require("bit")
${upperHelper().join('\n')}
${luaHelper('trim')}
${luaHelper('utf16')}
local function hex(s) return (s:gsub(".", function(c) return string.format("%02x", c:byte()) end)) end
local lines = {}
for cp = 0, 0x10FFFF do
  if cp < 0xD800 or cp > 0xDFFF then lines[#lines + 1] = hex(upper(upper_char(cp))) end
end
${samples.map((one) => `lines[#lines + 1] = hex(trim(${toLua(one)}))`).join('\n')}
lines[#lines + 1] = hex(utf16_slice("a𐐀b", 0, 1)) .. " " .. hex(utf16_slice("a𐐀b", 1, 3)) .. " " .. hex(utf16_slice("a𐐀b", -1))
lines[#lines + 1] = tostring(utf16_length("a𐐀é"))
io.write(table.concat(lines, "\\n"))
`
    await Bun.write(`${dir}/strings.lua`, lua)
    const output = await Bun.$`luajit ${dir}/strings.lua`.text()
    const made = output.split('\n')
    const expected = [
      ...points.map((cp) => hex(String.fromCodePoint(cp).toUpperCase())),
      ...samples.map((one) => hex(one.trim())),
      [hex('a𐐀b'.slice(0, 1)), hex('a𐐀b'.slice(1, 3)), hex('a𐐀b'.slice(-1))].join(' '),
      String('a𐐀é'.length),
    ]
    const wrong = expected.findIndex((line, at) => line !== made[at])
    expect(wrong === -1 ? null : { at: wrong, expected: expected[wrong], made: made[wrong] }).toBeNull()
  })

  test(
    'lowercases every code point in Lua as JavaScript does',
    async () => {
      const script = `${lowerHelper().join('\n')}
local out = {}
for cp = 0, 0x10FFFF do
  if cp < 0xD800 or cp > 0xDFFF then
    local c = utf8_char(cp)
    out[#out + 1] = lower(c) .. "|" .. lower("A" .. c .. "\\206\\163") .. "|" .. lower("A\\206\\163" .. c)
  end
end
io.write(table.concat(out, "\\255"))
`
      await Bun.write(`${dir}/lower.lua`, `local bit = require("bit")\n${script}`)
      const bytes = new Uint8Array(await Bun.$`luajit ${dir}/lower.lua`.arrayBuffer())
      const decoder = new TextDecoder('utf-8', { fatal: true, ignoreBOM: true })
      /** @type {string[]} */
      const made = []
      let from = 0
      for (let at = 0; at <= bytes.length; at += 1) {
        if (at === bytes.length || bytes[at] === 255) {
          made.push(decoder.decode(bytes.subarray(from, at)))
          from = at + 1
        }
      }
      /** @type {string[]} */
      const expected = []
      for (let cp = 0; cp <= 1_114_111; cp += 1) {
        if (cp < 55_296 || cp > 57_343) {
          const c = String.fromCodePoint(cp)
          expected.push(`${c.toLowerCase()}|${`A${c}Σ`.toLowerCase()}|${`AΣ${c}`.toLowerCase()}`)
        }
      }
      const wrong = expected.findIndex((line, at) => line !== made[at])
      expect(wrong === -1 ? null : { at: wrong, expected: expected[wrong], made: made[wrong] }).toBeNull()
      expect(made.length).toBe(expected.length)
    },
    RUN_TIMEOUT,
  )

  test('changes in place only records the state owns', () => {
    const made = modules.find((module) => module.name === 'nest')?.js ?? ''
    expect(made).toContain('at.x = ')
    expect(made).not.toContain('kept.x = ')
  })

  test("specializes the fixture for its Neighbor: wrapNeighbor's closure over arrayNeighbor is a function called directly", () => {
    const made = modules.find((module) => module.name === 'fixture')
    const js = made?.js ?? ''
    expect(js).toContain('function wrapNeighborNeighbor(collection, from, by) {')
    expect(js).toContain('arrayNeighborArrayNeighbor(collection, from, by)')
    expect(js).toContain('wrapNeighborNeighbor(items, effect.from, effect.by)')
    expect(js).not.toContain('implementations')
    expect(made?.lua ?? '').toContain('local function wrap_neighbor_neighbor(collection, from, by)')
  })

  test("gives the fixture's view the same in JavaScript and Lua over a script", async () => {
    const reads = [{ args: [{ label: 'Letters' }], reader: 'view' }]
    /** @type {ModuleRun} */
    const run = {
      first: reads,
      params: { active: null, items: ['a', 'b', 'c', 7, 0.5] },
      steps: [
        { by: 1, type: 'by' },
        { by: 1, type: 'by' },
        { edge: -1, type: 'edge' },
        { by: 1, type: 'by' },
        { items: ['c', 'a'], type: 'items' },
        { item: 'a', type: 'toItem' },
        { by: -1, type: 'by' },
        { type: 'stop' },
        { items: [], type: 'items' },
        { by: 1, type: 'by' },
      ].map((input) => ({ input, reads })),
    }
    const expected = sourceLines(fixture, run)
    const views = expected.map((line) => line.split('\t')[2])
    expect(views[1]).toContain('"active":true')
    expect(generatedLines(await generatedExport('fixture'), run)).toEqual(expected)
    expect(await luaLines('fixture', [run])).toEqual([...expected, '--'])
  })

  test('refuses Lua only with a reason', () => {
    expect(modules.filter((module) => module.lua === null && module.luaErrors.length === 0)).toEqual([])
  })

  test('declarations type the generated modules', () => {
    const files = Object.fromEntries(
      modules.flatMap((module) => [
        [`${dir}/${module.name}.d.ts`, module.dts],
        [
          `${dir}/use-${module.name}.ts`,
          `import { ${module.name} } from './${module.name}.js'\nexport const step = ${module.name}.step\n`,
        ],
      ]),
    )
    /** @type {ts.CompilerOptions} */
    const options = {
      lib: ['lib.esnext.d.ts'],
      module: ts.ModuleKind.ESNext,
      moduleResolution: ts.ModuleResolutionKind.Bundler,
      noEmit: true,
      allowJs: true,
      strict: true,
      target: ts.ScriptTarget.ESNext,
      types: [],
    }
    const host = ts.createCompilerHost(options)
    const read = host.readFile.bind(host)
    host.readFile = (name) => files[name] ?? read(name)
    const exists = host.fileExists.bind(host)
    host.fileExists = (name) => name in files || exists(name)
    const program = ts.createProgram({ host, options, rootNames: Object.keys(files) })
    const errors = ts
      .getPreEmitDiagnostics(program)
      .map((one) => ts.flattenDiagnosticMessageText(one.messageText, '\n'))
    expect(errors).toEqual([])
  })

  test.each(MODULES)(
    'matches $name in JavaScript and Lua over random runs',
    async ({ name, runs: runsMade, source }) => {
      const made = modules.find((module) => module.name === name)
      const generated = await generatedExport(name)
      const runs = runsMade()
      /** @type {string[]} */
      const expected = []
      for (const run of runs) {
        const lines = sourceLines(source, run)
        expect(
          difference(
            lines,
            generatedLines(generated, run),
            run.steps.map((one) => one.input),
          ),
        ).toBeNull()
        expected.push(...lines, '--')
      }
      expect(made?.luaErrors ?? []).toEqual([])
      const inputs = runs.flatMap((run) => [...run.steps.map((one) => one.input), 'the next run'])
      expect(difference(expected, await luaLines(name, runs), inputs)).toBeNull()
    },
    RUN_TIMEOUT,
  )
})
