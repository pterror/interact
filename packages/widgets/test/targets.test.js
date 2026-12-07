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

import { fullListboxBindings, fullListboxSyntax } from '../src/full-listbox-bindings.js'
import { ALL, SCRIPT, key, runOn as runScript } from './test-script.js'
import { domTarget, hostTarget, terminalTarget } from './test-targets.js'

/** @import { Shown, Step } from './test-script.js' */
/** @import { Target } from './test-targets.js' */

/**
 * Runs a script on a target, checking after every step that what the DOM shows (if it draws into one) is the view
 * @param {Target} target - The target
 * @param {readonly Step[]} script - The script
 * @returns {readonly Shown[]} What it shows after each step
 */
function runOn(target, script) {
  const shown = runScript(target, script)
  for (const [at, one] of shown.entries()) {
    expect({ at, dom: one.dom, target: target.name }).toEqual({ at, dom: one.expected, target: target.name })
  }
  return shown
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
 * @param {readonly (() => Target)[]} [targets] - The targets
 * @returns {readonly Readonly<{ target: string, shown: readonly Shown[] }>[]} What each showed
 */
function runEvery(script, prepare = () => {}, targets = TARGETS) {
  return targets.map((make) => {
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
 * @param {readonly Shown[]} shown - What a target showed after each step
 * @returns {readonly unknown[]} The views, changes and announcements in it, which every target shares
 */
function shared(shown) {
  return shown.map((one) => ({ made: one.made, view: one.view }))
}

/**
 * Checks that every target showed the same after each step as the first
 * @param {readonly Readonly<{ target: string, shown: readonly Shown[] }>[]} runs - What each target showed
 * @param {readonly Step[]} script - The script they ran
 * @returns {void}
 */
function expectSame(runs, script) {
  const expected = shared(runs[0]?.shown ?? [])
  for (const run of runs) {
    for (const [at, shown] of shared(run.shown).entries()) {
      expect({ at, shown, step: script[at], target: run.target }).toEqual({
        at,
        shown: expected[at],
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

describe('scrolling', () => {
  test('windowing follows the listbox scrolled by a person, the same on every target', () => {
    /** @type {readonly Step[]} */
    const script = [{ do: 'focus' }, ALL, { do: 'scroll', rows: 12 }, ALL]
    // The terminal shows five rows of options, as the listbox's parameters say, so it scrolls
    const runs = runEvery(script, () => {}, [...TARGETS.slice(0, -1), () => terminalTarget(6)])
    expectSame(runs, script)
    const drawn = (/** @type {number} */ at) =>
      runs[0]?.shown[at]?.view.root.content.flatMap((one) =>
        typeof one === 'object' && one.role === 'option' ? [one.ref] : [],
      )
    expect(drawn(1)).toContain('option/apple')
    expect(drawn(3)).not.toContain('option/apple')
    expect(drawn(3)).toContain('option/honeydew')
  })
})

describe('modifiers held with the pointer', () => {
  test('Shift with a press selects from the anchor to the option pressed, the same on every target', () => {
    /** @type {readonly Step[]} */
    const script = [
      { do: 'focus' },
      ALL,
      { do: 'press', item: 'apricot' },
      ALL,
      { do: 'press', held: { shift: true }, item: 'cherry' },
      ALL,
    ]
    const runs = runEvery(script)
    expectSame(runs, script)
    const selected = runs[0]?.shown
      .at(-1)
      ?.view.root.content.flatMap((one) =>
        typeof one === 'object' && one.aria['selected'] === 'true' ? [one.ref] : [],
      )
    expect(selected).toEqual(['option/apricot', 'option/banana', 'option/blueberry', 'option/cherry'])
  })
})

/**
 * The listbox's table with `next` rebound to `j` in place of ArrowDown
 * @returns {typeof fullListboxBindings} The table
 */
function nextOnJ() {
  const syntax = { ...fullListboxSyntax, mac: false }
  const [state] = rebinding.init({ defaults: fullListboxBindings.bindings, overrides: [], syntax })
  const [rebound] = rebinding.step(state, { binding: 'j', field: 'keys', id: 'next', index: 0, type: 'put' })
  return { bindings: rebinding.bindings(rebound), scope: fullListboxBindings.scope }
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
      expect(shared(run.shown.slice(0, arrows.length))).toEqual(shared(before[0]?.shown ?? []))
      expect(run.shown.at(-1)?.view.root.aria['activedescendant']).toBe('option/apricot')
    }
  })
})
