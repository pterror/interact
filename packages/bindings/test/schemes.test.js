import { describe, expect, test } from 'bun:test'

import { bindings, defaultTiming } from '../src/bindings.js'
import { defaultSchemeTuning, schemeTable, schemes } from '../src/schemes.js'
import { SYNTAX, bind } from './test-input.js'
import { checkPure } from './test-purity.js'
import { below, pick } from './test-random.js'

/**
 * @import { Binding, BindingsEffect, BindingsState, Where } from '../src/bindings.js'
 * @import { Evidence, Scheme, SchemeCommand, SchemeRule, SchemesInput, SchemesState } from '../src/schemes.js'
 */

/**
 * @param {string} id - A command
 * @param {readonly string[]} keys - Its keys in a scheme
 * @returns {import('../src/schemes.js').SchemeBinding} The scheme's binding of it
 */
function keysOf(id, keys) {
  return { id, keys, mouse: [], pad: [] }
}

/** @type {Scheme} */
const CUA = {
  bindings: [keysOf('find', ['ctrl+f']), keysOf('selectAll', ['ctrl+a']), keysOf('undo', ['ctrl+z'])],
  name: 'cua',
}
/** @type {Scheme} */
const EMACS = {
  bindings: [keysOf('forward', ['ctrl+f']), keysOf('lineStart', ['ctrl+a']), keysOf('lineEnd', ['ctrl+e'])],
  name: 'emacs',
}
/** @type {Scheme} */
const VIM = { bindings: [keysOf('down', ['j'])], name: 'vim' }

/** @type {readonly SchemeRule[]} */
const COMMANDS = ['find', 'selectAll', 'undo', 'forward', 'lineStart', 'lineEnd', 'down'].map((id) => ({
  id,
  typing: false,
  unless: [],
  when: [],
}))

/** @type {Where} */
const APP = { path: [{ conditions: [], modal: false, scope: 'app' }], text: false }

/** @type {Evidence} */
const NONE = { clocks: [], records: [] }

/**
 * The schemes wired as an app would: the bindings module over the scheme table, and each scheme binding that runs
 * handed to the schemes module, whose choice runs
 * @param {Readonly<{ disabled?: readonly string[], custom?: readonly Binding<SchemeCommand>[] }>} [options] - The
 *   schemes turned off, and the app's own bindings ahead of them
 * @returns {Readonly<{ ran: string[], tap: (key: string, ctrl?: boolean) => void, wait: (ms: number) => void,
 *   evidence: () => Evidence }>} What ran, pressing a key, the time passing, and the evidence
 */
function wired({ custom = [], disabled = [] } = {}) {
  /** @type {BindingsState<SchemeCommand>} */
  let keys = bindings.init({
    ...defaultTiming,
    syntax: SYNTAX,
    tables: [
      { bindings: custom, scope: 'app' },
      { bindings: schemeTable({ commands: COMMANDS, disabled, schemes: [CUA, EMACS, VIM] }), scope: 'app' },
    ],
  })[0]
  /** @type {SchemesState} */
  let chooser = schemes.init({ ...defaultSchemeTuning, evidence: NONE, native: 'cua', reverts: ['undo'] })[0]
  let now = 0
  /** @type {number[]} */
  const timers = []
  /** @type {string[]} */
  const ran = []
  /** @param {SchemesInput} input - An input for the schemes */
  const choose = (input) => {
    const [next, effects] = schemes.step(chooser, input)
    chooser = next
    for (const effect of effects) {
      if (effect.type === 'run') {
        ran.push(effect.id)
      } else if (effect.type === 'setTimer') {
        timers.push(effect.at)
      }
    }
  }
  /** @param {readonly BindingsEffect<SchemeCommand>[]} effects - What the bindings did */
  const follow = (effects) => {
    for (const effect of effects) {
      if (effect.type === 'command') {
        choose({
          command: effect.command,
          context: 'editor',
          now,
          scope: effect.scope,
          type: 'choose',
          where: effect.where,
        })
      }
    }
  }
  return {
    evidence: () => schemes.evidence(chooser),
    ran,
    tap(key, ctrl = false) {
      for (const type of /** @type {const} */ (['keyDown', 'keyUp'])) {
        const input = {
          alt: false,
          code: `Key${key.toUpperCase()}`,
          ctrl,
          key,
          meta: false,
          now,
          repeat: false,
          shift: false,
          type,
        }
        const [next, effects] = bindings.step(keys, { input, type: 'input', where: APP })
        keys = next
        follow(effects)
      }
    },
    wait(ms) {
      now += ms
      for (const at of timers.splice(0).filter((each) => each <= now)) {
        choose({ now: at, type: 'time' })
      }
    },
  }
}

describe('schemes', () => {
  test('native wins a conflict, and another scheme applies where native means nothing', () => {
    const { ran, tap } = wired()
    tap('a', true)
    tap('e', true)
    tap('j')
    expect(ran).toEqual(['selectAll', 'lineEnd', 'down'])
  })

  test('one distinctive input does not switch a scheme', () => {
    const { ran, tap } = wired()
    tap('e', true)
    tap('a', true)
    expect(ran).toEqual(['lineEnd', 'selectAll'])
  })

  test('learns what an input means from how the person reacts, and keeps learning', () => {
    const { ran, tap } = wired()
    /**
     * Presses Ctrl+A, then undoes it unless it ran what the person means
     * @param {string} meant - The command the person means
     * @returns {string | undefined} What ran
     */
    const press = (meant) => {
      tap('a', true)
      const what = ran.at(-1)
      if (what !== meant) {
        tap('z', true)
      }
      return what
    }
    const first = [press('lineStart'), press('lineStart'), press('lineStart')]
    const learned = [press('lineStart'), press('lineStart'), press('lineStart')]
    tap('f', true)
    expect([first, learned, ran.at(-1)]).toEqual([
      ['selectAll', 'selectAll', 'selectAll'],
      ['lineStart', 'lineStart', 'lineStart'],
      'find',
    ])
    const again = Array.from({ length: 8 }, () => press('selectAll'))
    expect(again.at(-1)).toBe('selectAll')
  })

  test('a disabled scheme means nothing, native included', () => {
    const { ran, tap } = wired({ disabled: ['vim', 'cua'] })
    tap('j')
    tap('a', true)
    expect(ran).toEqual(['lineStart'])
  })

  test('counts a meaning nothing followed as carried on, once it settles', () => {
    const { evidence, ran, tap, wait } = wired()
    tap('e', true)
    expect(evidence().records).toEqual([])
    wait(defaultSchemeTuning.settle)
    expect(evidence().records).toEqual([{ at: 1, context: 'editor', input: 'keys:ctrl+e', scheme: 'emacs', weight: 1 }])
    tap('a', true)
    expect(ran).toEqual(['lineEnd', 'selectAll'])
  })

  test("leaves the input to the app's own binding ahead of the schemes", () => {
    const own = /** @type {Binding<SchemeCommand>} */ ({
      ...bind('mine', { keys: ['ctrl+a'] }),
      command: {
        field: 'keys',
        input: 'ctrl+a',
        meanings: [{ id: 'mine', scheme: 'custom', typing: false, unless: [], when: [] }],
        type: 'scheme',
      },
    })
    const { ran, tap } = wired({ custom: [own] })
    tap('a', true)
    expect(ran).toEqual(['mine'])
  })

  test('falls to another scheme where the native meaning does not apply', () => {
    const table = schemeTable({
      commands: COMMANDS.map((rule) => (rule.id === 'selectAll' ? { ...rule, when: ['hasText'] } : rule)),
      disabled: [],
      schemes: [CUA, EMACS],
    })
    expect(table.filter((one) => one.keys.includes('ctrl+a')).map((one) => [one.id, one.when])).toEqual([
      ['keys ctrl+a cua selectAll', ['hasText']],
      ['keys ctrl+a emacs lineStart', []],
    ])
  })
})

describe('schemes is pure (C2)', () => {
  test('step and readers', () => {
    const table = schemeTable({ commands: COMMANDS, disabled: [], schemes: [CUA, EMACS, VIM] })
    const commands = table.map((one) => one.command)
    checkPure(
      schemes,
      () => schemes.init({ ...defaultSchemeTuning, evidence: NONE, native: 'cua', reverts: ['undo'] }),
      (draw, state) => {
        const now = (state.settleAt ?? 0) + below(draw, 4000) - 1000
        /** @type {readonly SchemesInput[]} */
        const inputs = [
          {
            command: pick(draw, commands),
            context: pick(draw, ['a', 'b']),
            now,
            scope: 'app',
            type: 'choose',
            where: APP,
          },
          { now, type: 'time' },
          { type: 'reverted' },
          { type: 'stop' },
        ]
        return pick(draw, inputs)
      },
      (state) => ({ evidence: schemes.evidence(state) }),
      { inputs: 40, runs: 40 },
    )
  })
})
