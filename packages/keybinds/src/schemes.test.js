import { afterEach, describe, expect, test } from 'bun:test'

import { schemeEvidence } from './scheme-evidence.js'
import { schemes } from './schemes.js'
import { listening } from './test-keys.js'

/** @type {(() => void)[]} */
const cleanups = []

afterEach(() => {
  for (const cleanup of cleanups.splice(0)) {
    cleanup()
  }
})

const CUA = {
  bindings: { find: { keys: ['ctrl+f'] }, selectAll: { keys: ['ctrl+a'] }, undo: { keys: ['ctrl+z'] } },
  name: 'cua',
}
const EMACS = {
  bindings: { forward: { keys: ['ctrl+f'] }, lineStart: { keys: ['ctrl+a'] }, lineEnd: { keys: ['ctrl+e'] } },
  name: 'emacs',
}
const VIM = { bindings: { down: { keys: ['j'] } }, name: 'vim' }

/**
 * Schemes over commands that note what ran, bound on a fresh element
 * @param {Readonly<{ disabled?: readonly string[] }>} [options] - The schemes turned off
 * @returns {Readonly<{ ran: string[], tap: (key: string, init?: KeyboardEventInit) => void,
 *   resolved: ReturnType<typeof schemes> }>} What ran, pressing a key, and the schemes
 */
function bound({ disabled = [] } = {}) {
  /** @type {string[]} */
  const ran = []
  /** @type {Record<string, { run: () => void }>} */
  const commands = {}
  for (const id of ['find', 'selectAll', 'undo', 'forward', 'lineStart', 'lineEnd', 'down']) {
    commands[id] = {
      run() {
        ran.push(id)
      },
    }
  }
  let state = {}
  const resolved = schemes({
    commands,
    disabled: { has: (name) => disabled.includes(name) },
    evidence: schemeEvidence({
      state: {
        get: () => state,
        set(next) {
          state = next
        },
      },
    }),
    native: 'cua',
    reverts: ['undo'],
    schemes: [CUA, EMACS, VIM],
    settle: 1,
  })
  const keys = listening(resolved.commands)
  cleanups.push(keys.stop, resolved.stop)
  return {
    ran,
    resolved,
    tap: (key, init = {}) => {
      keys.tap(key, init)
    },
  }
}

describe('schemes', () => {
  test('native wins a conflict, and another scheme applies where native means nothing', () => {
    const { ran, tap } = bound()
    tap('a', { ctrlKey: true })
    tap('e', { ctrlKey: true })
    tap('j')
    expect(ran).toEqual(['selectAll', 'lineEnd', 'down'])
  })

  test('one distinctive input does not switch a scheme', () => {
    const { ran, tap } = bound()
    tap('e', { ctrlKey: true })
    tap('a', { ctrlKey: true })
    expect(ran).toEqual(['lineEnd', 'selectAll'])
  })

  test('learns what an input means from how the person reacts, and keeps learning', () => {
    const { ran, tap } = bound()
    /**
     * Presses Ctrl+A, then undoes it unless it ran what the person means
     * @param {string} meant - The command the person means
     * @returns {string | undefined} What ran
     */
    const press = (meant) => {
      tap('a', { ctrlKey: true })
      const what = ran.at(-1)
      if (what !== meant) {
        tap('z', { ctrlKey: true })
      }
      return what
    }
    const first = [press('lineStart'), press('lineStart'), press('lineStart')]
    const learned = [press('lineStart'), press('lineStart'), press('lineStart')]
    tap('f', { ctrlKey: true })
    expect([first, learned, ran.at(-1)]).toEqual([
      ['selectAll', 'selectAll', 'selectAll'],
      ['lineStart', 'lineStart', 'lineStart'],
      'find',
    ])
    const again = Array.from({ length: 8 }, () => press('selectAll'))
    expect(again.at(-1)).toBe('selectAll')
  })

  test('a disabled scheme means nothing, native included', () => {
    const { ran, tap } = bound({ disabled: ['vim', 'cua'] })
    tap('j')
    tap('a', { ctrlKey: true })
    expect(ran).toEqual(['lineStart'])
  })

  test('counts a meaning nothing followed as carried on', async () => {
    const { ran, tap } = bound()
    tap('e', { ctrlKey: true })
    await Bun.sleep(5)
    tap('a', { ctrlKey: true })
    expect(ran).toEqual(['lineEnd', 'selectAll'])
  })
})
