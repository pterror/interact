/**
 * C1 as far as it runs without the code generator: C0's listbox, from one source file, driven by one script of
 * normalized inputs (keys, pointer presses and a drag on options, typed text, answers from a source that holds them
 * back, the app settling changes) through behavior's host alone, the DOM renderer in light DOM and in a shadow root
 * (happy-dom), and the terminal renderer (a raw-mode byte stream). After every step each target's view is the same in
 * canonical form, and the same changes and announcements have been made; the DOM is read back and is that view, its
 * hooks by the one rule (C13). C6: the listbox's `next` rebound to `j` through `rebinding` behaves the same on every
 * target, as ArrowDown did.
 */

import { describe, expect, test } from 'bun:test'

import { rebinding } from '@pterror/interact-bindings/rebinding'

import { listboxBindings, listboxSyntax } from '../src/listbox-bindings.js'
import { canonical, refText } from './test-listbox.js'
import { domTarget, hostTarget, keyOf, terminalTarget } from './test-targets.js'

/** @import { Canonical } from './test-listbox.js' */
/** @import { Key, Target } from './test-targets.js' */

/**
 * A step of the script
 * @typedef {Readonly<{ do: 'focus' }>
 *   | Readonly<{ do: 'key', key: Key }>
 *   | Readonly<{ do: 'press', item: string }>
 *   | Readonly<{ do: 'drag', item: string, before: string }>
 *   | Readonly<{ do: 'deliver', kind: string | null }>
 *   | Readonly<{ do: 'settle' }>
 *   | Readonly<{ do: 'advance', by: number }>} Step
 */

/**
 * @param {string} name - A key, as UI Events' `key` names it
 * @param {Partial<Readonly<{ alt: boolean, ctrl: boolean, shift: boolean }>>} [held] - The modifiers held
 * @returns {Step} Pressing it
 */
function key(name, held) {
  return { do: 'key', key: keyOf(name, held) }
}

/** @type {Step} */
const ALL = { do: 'deliver', kind: null }

/** The script: every answer late, some held back while more input comes */
const SCRIPT = /** @type {readonly Step[]} */ ([
  { do: 'focus' },
  ALL,
  key('ArrowDown'),
  key('ArrowDown'),
  { do: 'deliver', kind: 'neighbor' },
  ALL,
  key(' '),
  ALL,
  key('ArrowDown', { shift: true }),
  key('ArrowDown', { shift: true }),
  ALL,
  key('m'),
  { do: 'deliver', kind: 'find' },
  key('e'),
  ALL,
  key(' '),
  ALL,
  { by: 600, do: 'advance' },
  key(' '),
  ALL,
  key('End'),
  ALL,
  key('Home'),
  ALL,
  key('ArrowDown', { alt: true }),
  ALL,
  { do: 'settle' },
  ALL,
  { do: 'press', item: 'banana' },
  ALL,
  { before: 'apple', do: 'drag', item: 'cherry' },
  ALL,
  { do: 'settle' },
  ALL,
  key('a', { ctrl: true }),
  ALL,
  key('PageDown'),
  ALL,
  key('Escape'),
])

/**
 * Takes one step on a target
 * @param {Target} target - The target
 * @param {Step} step - The step
 * @returns {void}
 */
function take(target, step) {
  switch (step.do) {
    case 'focus': {
      target.focus()
      return
    }
    case 'key': {
      target.key(step.key)
      return
    }
    case 'press': {
      target.press(step.item)
      return
    }
    case 'drag': {
      target.drag(step.item, step.before)
      return
    }
    case 'deliver': {
      target.deliver(step.kind)
      return
    }
    case 'settle': {
      target.settle()
      return
    }
    case 'advance': {
      target.advance(step.by)
    }
  }
}

/** The ARIA attributes whose values are references to parts */
const REFERENCES = new Set(['activedescendant', 'controls', 'describedby', 'labelledby', 'owns', 'flowto', 'details'])

/**
 * A part's reference, from its element's id
 * @param {string} id - The id
 * @returns {string} The reference as text (`part/item`)
 */
function refOfId(id) {
  const ref = id.slice('fruit-'.length)
  const dot = ref.indexOf('.')
  if (dot === -1) {
    return refText({ item: null, part: ref })
  }
  const part = ref.slice(0, dot)
  const item = ref.slice(dot + 1)
  return refText({ item: item.startsWith('n') ? Number(item.slice(1)) : decodeURIComponent(item.slice(1)), part })
}

/**
 * What the DOM shows of a part, read back in canonical form: its hooks are taken as the only source of its name and
 * states, so this is the view only if they follow the one rule
 * @param {Element} element - The part's element
 * @param {boolean} shadow - Whether it is in a shadow root (hooks in `part`, light DOM's in `data-`)
 * @returns {Canonical} The part
 */
function readBack(element, shadow) {
  /** @type {Record<string, string>} */
  const aria = {}
  /** @type {Record<string, string>} */
  const states = {}
  let name = ''
  for (const { name: attribute, value } of element.attributes) {
    if (attribute.startsWith('aria-')) {
      const which = attribute.slice('aria-'.length)
      aria[which] = REFERENCES.has(which)
        ? value
            .split(' ')
            .map((id) => refOfId(id))
            .join(' ')
        : value
    } else if (!shadow && attribute === 'data-part') {
      name = value
    } else if (!shadow && attribute.startsWith('data-')) {
      states[attribute.slice('data-'.length)] = value
    } else if (shadow && attribute === 'part') {
      const [first = '', ...rest] = value.split(' ')
      name = first
      for (const state of rest) {
        states[state] = ''
      }
    }
  }
  return {
    aria,
    content: [...element.childNodes].flatMap((child) => {
      if (child instanceof Element) {
        return [child.id === '' ? child.textContent : readBack(child, shadow)]
      }
      return child instanceof Text && child.data !== '' ? [child.data] : []
    }),
    hidden: element.hasAttribute('hidden'),
    name,
    ref: refOfId(element.id),
    role: element.getAttribute('role') ?? (element.localName === 'button' ? 'button' : null),
    states,
    tabindex: element.getAttribute('tabindex'),
  }
}

/**
 * @param {Canonical} part - A part in canonical form
 * @returns {Canonical} It, with each state's value dropped (shadow DOM's `part` carries names only)
 */
function namesOnly(part) {
  return {
    ...part,
    content: part.content.map((one) => (typeof one === 'string' ? one : namesOnly(one))),
    states: Object.fromEntries(Object.keys(part.states).map((state) => [state, ''])),
  }
}

/**
 * What a run of the script on one target shows after each step: the view in canonical form, and the changes and
 * announcements made so far
 * @typedef {Readonly<{ view: ReturnType<typeof canonical>, made: readonly unknown[] }>} Shown
 */

/**
 * Runs a script on a target, checking after every step that what the DOM shows (if it draws into one) is the view
 * @param {Target} target - The target
 * @param {readonly Step[]} script - The script
 * @returns {readonly Shown[]} What it shows after each step
 */
function runOn(target, script) {
  return script.map((step, at) => {
    take(target, step)
    const view = canonical(target.view())
    const drawn = target.drawn()
    if (drawn instanceof Element || drawn instanceof ShadowRoot) {
      const shadow = drawn instanceof ShadowRoot
      const root = drawn.firstElementChild
      expect({ at, dom: root === null ? null : readBack(root, shadow), target: target.name }).toEqual({
        at,
        dom: shadow ? namesOnly(view.root) : view.root,
        target: target.name,
      })
    }
    return { made: [...target.made], view }
  })
}

/**
 * Each target C1 runs here, made when it runs
 * @type {readonly (() => Target)[]}
 */
const TARGETS = [
  () => hostTarget(),
  () => domTarget({ layout: false, shadow: false }),
  () => domTarget({ layout: false, shadow: true }),
  () => terminalTarget(),
]

/**
 * Runs a script on every target, one after another, each stopped after
 * @param {readonly Step[]} script - The script
 * @param {(target: Target) => void} [prepare] - What to do to each target first
 * @returns {readonly Readonly<{ target: string, shown: readonly Shown[] }>[]} What each showed
 */
function runEvery(script, prepare = () => {}) {
  return TARGETS.map((make) => {
    const target = make()
    try {
      prepare(target)
      return { shown: runOn(target, script), target: target.name }
    } finally {
      target.stop()
    }
  })
}

/**
 * Checks that every target showed the same after each step as the first
 * @param {readonly Readonly<{ target: string, shown: readonly Shown[] }>[]} runs - What each target showed
 * @param {readonly Step[]} script - The script they ran
 * @returns {void}
 */
function expectSame(runs, script) {
  const [first] = runs
  for (const run of runs) {
    for (const [at, shown] of run.shown.entries()) {
      expect(/** @type {unknown} */ ({ at, shown, step: script[at], target: run.target })).toEqual({
        at,
        shown: first?.shown[at],
        step: script[at],
        target: run.target,
      })
    }
  }
}

/** The drag of the script, as the change it makes */
const CHERRY_BEFORE_APPLE = { after: false, item: 'cherry', target: 'apple', type: 'reorder' }

describe('C1: one listbox, every target', () => {
  test('the script gives the same view, changes and announcements after every step, and the DOM shows the view', () => {
    const runs = runEvery(SCRIPT)
    expectSame(runs, SCRIPT)
    expect(runs.map((run) => run.shown.length)).toEqual(runs.map(() => SCRIPT.length))
  })

  test('the script reaches what it is for: late answers, selection, typeahead, reorder by keys and by drag', () => {
    const target = hostTarget()
    try {
      runOn(target, SCRIPT)
      expect(target.asked.filter((one) => one.startsWith('neighbor:')).length).toBeGreaterThan(3)
      expect(target.asked.some((one) => one.startsWith('find:'))).toBe(true)
      expect(target.asked.some((one) => one.startsWith('locate:'))).toBe(true)
      const dropped = target.made.filter(
        (one) => typeof one === 'object' && one !== null && 'op' in one && Bun.deepEquals(one.op, CHERRY_BEFORE_APPLE),
      )
      expect(dropped).toHaveLength(1)
      expect(
        target.made.some(
          (one) => typeof one === 'object' && one !== null && 'message' in one && one.message === 'selectedAll',
        ),
      ).toBe(true)
    } finally {
      target.stop()
    }
  })
})

/**
 * The listbox's table with `next` rebound to `j` in place of ArrowDown
 * @returns {typeof listboxBindings} The table
 */
function nextOnJ() {
  const syntax = { ...listboxSyntax, mac: false }
  const [state] = rebinding.init({ defaults: listboxBindings.bindings, overrides: [], syntax })
  const [rebound] = rebinding.step(state, { binding: 'j', field: 'keys', id: 'next', index: 0, type: 'put' })
  return { bindings: rebinding.bindings(rebound), scope: listboxBindings.scope }
}

describe('C6: rebinding one move', () => {
  test('next on j moves as ArrowDown did, the same on every target, and ArrowDown no longer moves', () => {
    const arrows = /** @type {readonly Step[]} */ ([{ do: 'focus' }, ALL, key('ArrowDown'), ALL, key('ArrowDown'), ALL])
    const onJ = /** @type {readonly Step[]} */ ([
      { do: 'focus' },
      ALL,
      key('j'),
      ALL,
      key('j'),
      ALL,
      key('ArrowDown'),
      ALL,
    ])
    const before = runEvery(arrows)
    const after = runEvery(onJ, (target) => {
      target.rebind([nextOnJ()])
    })
    expectSame(after, onJ)
    for (const run of after) {
      expect(/** @type {unknown} */ (run.shown.slice(0, arrows.length))).toEqual(before[0]?.shown)
      expect(run.shown.at(-1)?.view.root.aria['activedescendant']).toBe('option/apricot')
    }
  })
})
