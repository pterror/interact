import { describe, expect, test } from 'bun:test'

import { lower } from './lower.js'
import { loadFiles } from './program.js'
import { checkWidths } from './widths.js'

/**
 * What the subset checker says about a widget whose step has a body, and a module with more before it
 * @param {string} body - The step's body: `state` and `input` are in scope
 * @param {string} more - Declarations before the step
 * @returns {readonly string[]} The diagnostics
 */
function diagnose(body, more = '') {
  const widget = `
/** @typedef {Readonly<{ n: number, name: string, list: readonly number[] }>} S */
/** @typedef {Readonly<{ type: 'go', by: number }>} I */
/** @typedef {Readonly<{ type: 'said', n: number }>} E */
${more}
/**
 * The step
 * @param {S} state - The state
 * @param {I} input - The input
 * @returns {readonly [S, readonly E[]]} The result
 */
function step(state, input) {
${body}
}

export const widget = {
  init: (/** @type {number} */ n) => [{ list: [], n, name: '' }, []],
  step,
}
`
  const source = loadFiles({ '/v/index.js': "export { widget } from './widget.js'\n", '/v/widget.js': widget })
  return lower(source, '/v/index.js', '/v/').diagnostics
}

/**
 * What the width checker says about a step storing values in an i32 field
 * @param {string} value - What the step stores in \`n\`: \`state\` and \`input\` are in scope
 * @param {string} more - Declarations before the step
 * @returns {readonly string[]} The diagnostics
 */
function widths(value, more = '') {
  const widget = `
/** @typedef {number} i32 */
/** @typedef {number} u32 */
/** @typedef {number} i53 */
/** @typedef {Readonly<{ n: i32, id: i53, list: readonly i32[] }>} S */
/** @typedef {Readonly<{ type: 'go', by: i32, at: number }>} I */
${more}
/**
 * The step
 * @param {S} state - The state
 * @param {I} input - The input
 * @returns {readonly [S, readonly never[]]} The result
 */
function step(state, input) {
  return [{ ...state, id: state.id + 1, n: ${value} }, []]
}

export const widget = {
  init: (/** @type {i32} */ n) => [{ id: 0, list: [], n }, []],
  step,
}
`
  const source = loadFiles({ '/v/index.js': "export { widget } from './widget.js'\n", '/v/widget.js': widget })
  const lowered = lower(source, '/v/index.js', '/v/')
  return checkWidths(lowered.widgets, source.checker, '/v/').diagnostics.map((one) => one.split(':').slice(3).join(':'))
}

describe('checkWidths', () => {
  test('accepts integers shown to fit', () => {
    for (const value of [
      'input.by',
      '(state.n + input.by) | 0',
      'Math.max(0, Math.min(state.n - 1, state.list.length - 1))',
      'Math.floor(input.at) | 0',
      'Math.min(state.list.indexOf(input.by), state.n)',
      '(state.list[0] ?? 0) >> 1',
      'state.n & 255',
    ]) {
      expect([value, widths(value)]).toEqual([value, []])
    }
  })

  test('takes the index an array method gives its function as an index of an array', () => {
    const past =
      '/**\n * @param {i53} at - An index\n * @returns {boolean} Whether it is past the first two\n */\nfunction past(at) {\n  return at > 1\n}'
    expect(widths('state.list.some((_, at) => past(at)) ? 1 : 0', past)).toEqual([])
    expect(widths('state.list.reduce((most, _, at) => (past(at) ? 1 : most), 0) | 0', past)).toEqual([])
    expect(widths('state.list.some((_, at) => past(at - 1)) ? 1 : 0', past)).toEqual([])
  })

  test('reports a value that may not be an i32', () => {
    expect(widths('state.n + 1')[0]).toStartWith(' `state.n + 1` may be integers [-2147483647, 2147483648], not an i32')
    expect(widths('input.at')[0]).toStartWith(' `input.at` may be any number, not an i32')
    expect(widths('state.n / 2')[0]).toStartWith(' `state.n / 2` may be numbers')
    expect(widths('Math.floor(input.at)')[0]).toStartWith(' `Math.floor(input.at)` may be any number')
    expect(widths('state.list.length')[0]).toStartWith(' `state.list.length` may be integers [0, 4294967295]')
    expect(widths('+input.by')[0]).toStartWith(' `+input.by` may be')
  })
})

describe('check', () => {
  test('accepts plain data conditions and local calls', () => {
    expect(
      diagnose(
        "if (input.by > 0 && state.list.includes(input.by)) {\n  return [{ ...state, n: state.n + 1 }, []]\n}\nreturn [state, [{ n: state.n, type: 'said' }]]",
      ),
    ).toEqual([])
  })

  test.each([
    [
      '`undefined` as a value',
      'const none = undefined\nreturn [state, []]',
      'widget.js:13:14: `undefined` is not a value in the subset: use null',
    ],
    [
      'a value that may be undefined, given on',
      'return [{ ...state, n: state.list[0] }, []]',
      'widget.js:13:24: `state.list[0]` may be undefined here: test it (`=== undefined`), default it (`??`) or keep it in a local first',
    ],
    [
      'a number as a condition',
      'if (state.n) {\n  return [state, []]\n}\nreturn [state, []]',
      'widget.js:13:5: `state.n` is number, not a boolean: conditions are booleans (compare it)',
    ],
    [
      'records compared by identity',
      'return [state === state ? state : state, []]',
      'widget.js:13:9: `state === state` compares by identity: plain data has none; compare what identifies it',
    ],
    [
      'a field changed in place',
      'state.n = 1\nreturn [state, []]',
      'widget.js:13:1: a statement that is an expression changes something: only assigning a `let` is in the subset',
    ],
    [
      'an array changed in place',
      'state.list.push(1)\nreturn [state, []]',
      'widget.js:13:1: a statement that is an expression changes something: only assigning a `let` is in the subset',
    ],
    [
      '`new`',
      'const seen = new Set()\nreturn [state, []]',
      'widget.js:13:14: `new` is not in the subset: values are plain data',
    ],
    ['`this`', 'return [this, []]', 'widget.js:13:9: `this` is not in the subset'],
    [
      'a function kept in data',
      'return [{ ...state, n: 0, name: () => 1 }, []]',
      'widget.js:13:33: a function here is a value: functions are only arguments to array methods',
    ],
    [
      '`typeof`',
      "return [typeof state.n === 'number' ? state : state, []]",
      'widget.js:13:9: `typeof` reads what a value is at run time: the subset knows it from its type',
    ],
    [
      'reflection',
      'return [Object.keys(state).length > 0 ? state : state, []]',
      "widget.js:13:9: `Object.keys` reads a value's shape at run time: the subset knows it from its type",
    ],
    [
      'a sort',
      'return [{ ...state, list: state.list.toSorted() }, []]',
      'widget.js:13:27: `toSorted`: a sort with ties depends on whether it is stable; not in the subset',
    ],
    [
      'a Math function an engine may approximate',
      'return [{ ...state, n: Math.hypot(state.n, 1) }, []]',
      "widget.js:13:24: `Math.hypot` may be approximated by the engine (ECMA-262 lets it), so a step's result would depend on where it runs",
    ],
    [
      'a global',
      'return [{ ...state, n: Date.now() }, []]',
      'widget.js:13:24: `Date.now` is outside the widget: not in the subset',
    ],
    ['an exception', "throw new Error('no')", 'widget.js:13:1: a step is total: `throw` is not in the subset'],
  ])('reports %s where it is', (_, body, message) => {
    expect(diagnose(body)).toContain(message)
  })

  test('reads a string as a number with `Number`, and nothing else with it', () => {
    expect(diagnose('const n = Number(state.name.trim())\nreturn [{ ...state, n: n === n ? n : 0 }, []]')).toEqual([])
    expect(diagnose('return [{ ...state, n: Number(state.n) }, []]')).toEqual([
      'widget.js:13:24: `Number` reads one string as a number: anything else is already one, or converts by rules the subset leaves out',
    ])
  })

  test('accepts recursion', () => {
    expect(
      diagnose('if (state.n > 0) {\n  return step({ ...state, n: state.n - 1 }, input)\n}\nreturn [state, []]'),
    ).toEqual([])
  })

  test('accepts a default in a pattern, and a ?? chain whose operands but the last may be undefined', () => {
    expect(diagnose('  const [first = 0] = state.list\n  return [{ ...state, n: first }, []]')).toEqual([])
    expect(diagnose('  const { n = 1 } = state\n  return [{ ...state, n }, []]')).toEqual([])
    expect(diagnose('  return [{ ...state, n: state.list[0] ?? state.list[1] ?? 0 }, []]')).toEqual([])
    expect(diagnose('  return [{ ...state, n: state.list[0] ?? state.list[1] }, []]').join('\n')).toContain(
      '`state.list[1]` may be undefined here',
    )
  })

  test('reports an optional field at the field', () => {
    expect(
      diagnose(
        'return [state, []]',
        '/** @typedef {Readonly<{ maybe?: number }>} Unused */\n/** @param {Readonly<{ maybe?: number }>} given - It\n@returns {number} It */\nfunction read(given) { return given.maybe ?? 0 }\nvoid read',
      ),
    ).toEqual([])
    const optional = diagnose(
      'return [{ ...state, n: read({ maybe: 1 }) }, []]',
      '/**\n * Reads it\n * @param {Readonly<{ maybe?: number }>} given - It\n * @returns {number} It\n */\nfunction read(given) {\n  return given.maybe ?? 0\n}',
    )
    expect(optional).toContain(
      'widget.js:7:23: field `maybe` is optional: an absent field reads as undefined; give it a value, null for none',
    )
  })

  test('reports an unknown type', () => {
    const unknown = ['/** @param {a', 'ny} given - It\n * @returns {number} It */'].join('')
    expect(
      diagnose(
        'return [{ ...state, n: read(1) }, []]',
        `/**\n * Reads it\n ${unknown}\nfunction read(given) {\n  return given\n}`,
      ),
    ).toContain("widget.js:9:15: the type of `given` isn't known (any): every value has a type")
  })
})

/**
 * What the subset and width checks say about an index exporting implementations and no widget
 * @param {string} text - The module
 * @returns {readonly string[]} The diagnostics, places taken off
 */
const checked = (text) => {
  const source = loadFiles({ '/i/index.js': text })
  const lowered = lower(source, '/i/index.js', '/i/')
  return [
    ...lowered.diagnostics,
    ...checkWidths(lowered.widgets, source.checker, '/i/', lowered.implementations).diagnostics,
  ].map((one) => one.split(':').slice(3).join(':'))
}

describe('implementations (the behavior contract)', () => {
  const HEAD = '/** @typedef {number} i53 */\n'

  test('checks each exported function of data, and each of a record of them, though no widget calls it', () => {
    const broken = checked(
      `${HEAD}/**\n * @param {number} at - A pixel\n * @returns {i53} A rank\n */\nfunction rankOf(at) {\n  return Math.floor(at)\n}\nconst layout = { rankOf }\nexport { layout }\n`,
    )
    expect(broken).toEqual([expect.stringContaining('`Math.floor(at)` may be any number, not an i53')])
  })

  test('narrows a value where a comparison holds, so a clamp of a double into ranks is shown to fit', () => {
    expect(
      checked(
        `${HEAD}/**\n * @param {number} at - A pixel\n * @param {i53} count - The ranks\n * @returns {i53} A rank\n */\nfunction rankOf(at, count) {\n  const rank = at / 10\n  return rank >= 0 ? Math.min(Math.floor(rank), count) : 0\n}\nexport { rankOf }\n`,
      ),
    ).toEqual([])
  })

  test('narrows past an early return and an unequal constant, so a wrap by a count shown not 0 fits', () => {
    expect(
      checked(
        `${HEAD}/** @typedef {number} i32 */\n/**\n * @param {i53} at - A rank\n * @param {i32} by - How far\n * @param {i53} count - The ranks\n * @returns {i53} The rank after\n */\nfunction wrapped(at, by, count) {\n  if (count === 0) {\n    return 0\n  }\n  return (((at + by) % count) + count) % count\n}\nexport { wrapped }\n`,
      ),
    ).toEqual([])
    expect(
      checked(
        `${HEAD}/**\n * @param {i53} at - A rank\n * @param {i53} count - The ranks\n * @returns {i53} The rank after\n */\nfunction wrapped(at, count) {\n  return count !== 0 ? at % count : 0\n}\nexport { wrapped }\n`,
      ),
    ).toEqual([])
    expect(
      checked(
        `${HEAD}/**\n * @param {i53} at - A rank\n * @param {i53} count - The ranks\n * @returns {i53} The rank after\n */\nfunction wrapped(at, count) {\n  return at % count\n}\nexport { wrapped }\n`,
      ),
    ).toEqual([expect.stringContaining('may be any number, not an i53')])
  })

  test('leaves a function of functions to the widgets that give it its functions', () => {
    expect(
      checked(
        '/**\n * @param {(n: number) => number} f - A function\n * @returns {(n: number) => number} It twice\n */\nfunction twice(f) {\n  return (n) => f(f(n))\n}\nexport { twice }\n',
      ),
    ).toEqual([])
  })
})

describe('dictionaries', () => {
  const HEAD = [
    '/** @typedef {number} i53 */',
    '/**',
    ' * @param {readonly string[]} names - Names',
    ' * @returns {Readonly<Record<string, i53>>} Each name’s rank',
    ' */',
    'function ranksOf(names) {',
    '  return Object.fromEntries(names.map((name, at) => [name, at]))',
    '}',
    '',
  ].join('\n')

  /**
   * @param {string} body - The body of `rankOf(ranks, name)`, returning an i53
   * @returns {readonly string[]} What the checks say about it, and the dictionary it reads
   */
  const reading = (body) =>
    checked(
      `${HEAD}/**\n * @param {Readonly<Record<string, i53>>} ranks - Ranks\n * @param {string | number} name - A name\n * @returns {i53} Its rank\n */\nfunction rankOf(ranks, name) {\n${body}\n}\nexport { rankOf, ranksOf }\n`,
    )

  test('are made by `Object.fromEntries` and read where `Object.hasOwn` holds, their values of a declared width', () => {
    expect(reading('  return Object.hasOwn(ranks, name) ? (ranks[name] ?? -1) : -1')).toEqual([])
    expect(reading('  if (Object.hasOwn(ranks, name)) {\n    return ranks[name] ?? -1\n  }\n  return -1')).toEqual([])
  })

  test('refuses a read where the dictionary may not hold the key, which JavaScript answers for keys it inherits', () => {
    expect(reading('  return ranks[name] ?? -1')).toEqual([
      expect.stringContaining('`ranks[name]` reads a dictionary where it may not hold the key'),
    ])
    expect(reading('  return Object.hasOwn(ranks, name) ? -1 : (ranks[name] ?? -1)')).toEqual([
      expect.stringContaining('`ranks[name]` reads a dictionary where it may not hold the key'),
    ])
    expect(reading("  return 'toString' in ranks ? 0 : -1")).toEqual([
      expect.stringContaining('`in` also finds the keys a JavaScript record inherits'),
    ])
  })

  test('refuses values that may be `null`, which a target without `null` in its tables couldn’t hold', () => {
    expect(
      checked(
        '/**\n * @param {readonly string[]} names - Names\n * @returns {Readonly<Record<string, string | null>>} Each name, or none\n */\nfunction namesOf(names) {\n  return Object.fromEntries(names.map((name) => [name, null]))\n}\nexport { namesOf }\n',
      ),
    ).toEqual([expect.stringContaining("a dictionary's values are never `null`")])
  })
})

/**
 * What the subset checker says about a widget a factory wires with a record of implementations of a type
 * @param {string} type - The record's type: `twice` and `named` are its fields
 * @returns {readonly string[]} The diagnostics
 */
function wired(type) {
  const widget = `
/** @typedef {Readonly<{ n: number }>} S */
/** @typedef {Readonly<{ type: 'go' }>} I */
/** @typedef {Readonly<{ twice: (n: number) => number }>} Twice */
/** @typedef {${type}} Impl */
/**
 * @param {Impl} impl - The implementations
 * @param {S} state - The state
 * @param {I} _input - The input
 * @returns {readonly [S, readonly never[]]} The result
 */
function step(impl, state, _input) {
  return [{ n: impl.twice(state.n) + impl.named('a').length }, []]
}

/**
 * @param {Impl} implementations - The implementations
 * @returns {Readonly<{ init: (n: number) => readonly [S, readonly never[]], step: (state: S, input: I) => readonly [S, readonly never[]] }>} The widget
 */
function made(implementations) {
  return {
    init: (n) => [{ n }, []],
    step: (state, input) => step(implementations, state, input),
  }
}

/**
 * @param {number} n - A number
 * @returns {number} Twice it
 */
function twice(n) {
  return n * 2
}

/**
 * @param {string} name - A name
 * @returns {string} The name
 */
function named(name) {
  return name
}

/** @type {Impl} */
const implementations = { named, twice }

export const widget = made(implementations)
`
  const source = loadFiles({ '/w/index.js': "export { widget } from './widget.js'\n", '/w/widget.js': widget })
  return lower(source, '/w/index.js', '/w/').diagnostics
}

describe('a widget wired with implementations', () => {
  test('reads a record whose type joins records (`A & B`) as it reads one record', () => {
    const flat = 'Readonly<{ twice: (n: number) => number, named: (name: string) => string }>'
    expect(wired(flat)).toEqual([])
    expect(wired('Twice & Readonly<{ named: (name: string) => string }>')).toEqual([])
  })
})
