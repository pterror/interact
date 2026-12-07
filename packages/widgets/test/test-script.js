/**
 * C1's script for C0's listbox, and running it on a target: what Bun's tests and a browser page share. The DOM is read
 * back in canonical form with its hooks as the only source of each part's name and states, so it equals the view only
 * if they follow the one rule (C13).
 */

import { canonical, refText } from './test-listbox.js'
import { keyOf } from './test-targets.js'

/** @import { Canonical } from './test-listbox.js' */
/** @import { Held, Key, Target } from './test-targets.js' */

/**
 * A step of the script
 * @typedef {Readonly<{ do: 'focus' }>
 *   | Readonly<{ do: 'key', key: Key }>
 *   | Readonly<{ do: 'press', item: string, held?: Held }>
 *   | Readonly<{ do: 'drag', item: string, before: string }>
 *   | Readonly<{ do: 'deliver', kind: string | null }>
 *   | Readonly<{ do: 'settle' }>
 *   | Readonly<{ do: 'advance', by: number }>
 *   | Readonly<{ do: 'scroll', rows: number }>} Step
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
      target.press(step.item, step.held)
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
      return
    }
    case 'scroll': {
      target.scroll(step.rows)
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
 * What a run of the script on one target shows after each step: the view in canonical form, the changes and
 * announcements made so far, and, on a target that draws into the DOM, what the DOM shows read back, beside what it
 * would be if it were the view (`null` for both elsewhere)
 * @typedef {Readonly<{
 *   view: ReturnType<typeof canonical>,
 *   made: readonly unknown[],
 *   dom: Canonical | null,
 *   expected: Canonical | null,
 * }>} Shown
 */

/**
 * @param {Target} target - A target
 * @returns {Shown} What it shows now
 */
function shownOf(target) {
  const view = canonical(target.view())
  const drawn = target.drawn()
  if (!(drawn instanceof Element || drawn instanceof ShadowRoot)) {
    return { dom: null, expected: null, made: [...target.made], view }
  }
  const shadow = drawn instanceof ShadowRoot
  const root = drawn.firstElementChild
  return {
    dom: root === null ? null : readBack(root, shadow),
    expected: shadow ? namesOnly(view.root) : view.root,
    made: [...target.made],
    view,
  }
}

/**
 * Runs a script on a target
 * @param {Target} target - The target
 * @param {readonly Step[]} script - The script
 * @returns {readonly Shown[]} What it shows after each step
 */
function runOn(target, script) {
  return script.map((step) => {
    take(target, step)
    return shownOf(target)
  })
}

export { ALL, SCRIPT, key, namesOnly, readBack, refOfId, runOn, shownOf, take }
