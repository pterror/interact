import { afterEach, describe, expect, test } from 'bun:test'

import { part } from '@pterror/interact-behavior/view'

import { idOf } from '../src/attributes.js'
import { lightHooks, shadowPart } from '../src/hooks.js'
import { inertOutside } from '../src/modality.js'
import { placingStyle } from '../src/placing.js'
import { render } from '../src/render.js'
import { renderToString } from '../src/ssr.js'
import { mountFruit } from './test-mount.js'
import { FRUIT, NAMING, fruitPicker } from './test-widget.js'

/** @import { Part, View } from '@pterror/interact-behavior/view' */
/** @import { FruitParams } from './test-widget.js' */

afterEach(() => {
  document.body.replaceChildren()
})

/**
 * @returns {HTMLElement} A container in the document
 */
function container() {
  const element = document.createElement('div')
  document.body.append(element)
  return element
}

/**
 * The test widget's view, as the server would render it
 * @param {FruitParams} params - Its parameters
 * @returns {View} The view
 */
function fruitView(params) {
  const [state] = fruitPicker.init(params)
  return fruitPicker.view(state, params)
}

/**
 * Every part of a view
 * @param {View} view - The view
 * @returns {Part[]} Its parts
 */
function partsOf(view) {
  /** @type {Part[]} */
  const found = []
  /** @type {Part[]} */
  const parts = [view.root]
  for (let next = parts.pop(); next !== undefined; next = parts.pop()) {
    found.push(next)
    for (const content of next.content) {
      if ('part' in content) {
        parts.push(content.part)
      }
    }
  }
  return found
}

/**
 * Watches everything under a node
 * @param {Node} node - The node
 * @returns {() => MutationRecord[]} What changed since
 */
function watch(node) {
  const observer = new MutationObserver(() => {})
  observer.observe(node, { attributes: true, characterData: true, childList: true, subtree: true })
  return () => observer.takeRecords()
}

describe('drawing', () => {
  test('draws what the server renderer writes, in light and shadow DOM', () => {
    const light = container()
    mountFruit({ params: FRUIT, target: light })
    expect(light.innerHTML).toBe(renderToString(fruitView(FRUIT), { naming: NAMING, shadow: false }))
    const root = container().attachShadow({ mode: 'open' })
    mountFruit({ params: FRUIT, target: root })
    expect(root.innerHTML).toBe(renderToString(fruitView(FRUIT), { naming: NAMING, shadow: true }))
  })

  test('every element’s hooks are the rule applied to its part (C13)', () => {
    for (const shadow of [false, true]) {
      const host = container()
      const target = shadow ? host.attachShadow({ mode: 'open' }) : host
      const it = mountFruit({ params: FRUIT, target })
      it.send({ by: 1, type: 'by' })
      const view = it.views.at(-1)
      for (const one of view === undefined ? [] : partsOf(view)) {
        const element = it.renderer.elementOf({ item: one.item, part: one.id })
        const hooks = (element?.getAttributeNames() ?? [])
          .filter((name) => name.startsWith('data-') || name === 'part')
          .map((name) => [name, element?.getAttribute(name)])
        expect(hooks).toEqual(
          shadow
            ? [['part', shadowPart(one.name, one.states)]]
            : lightHooks(one.name, one.states).map((pair) => [...pair]),
        )
      }
    }
  })

  test('a new view changes only what differs', () => {
    const target = container()
    const it = mountFruit({ params: { ...FRUIT, open: true }, target })
    const changes = watch(target)
    it.send({ by: 1, type: 'by' })
    const changed = changes().map((record) =>
      record.type === 'attributes'
        ? `${record.target instanceof Element ? record.target.id : ''} ${String(record.attributeName)}`
        : `${record.type} ${record.target instanceof Element ? (record.target.getAttribute('role') ?? '') : ''}`,
    )
    expect(changed.toSorted()).toEqual(
      [
        'childList status',
        'fruit-listbox aria-activedescendant',
        'fruit-option.sapple aria-selected',
        'fruit-option.sapple data-active',
        'fruit-option.sbanana aria-selected',
        'fruit-option.sbanana data-active',
      ].toSorted(),
    )
  })

  test('keeps each part’s element by (part, item), and moves the fewest', () => {
    const target = container()
    const renderer = render({ input: () => {}, naming: NAMING, target })
    renderer.draw(fruitView({ ...FRUIT, items: ['apple', 'banana', 'cherry', 'date'], open: true }))
    const banana = renderer.elementOf({ item: 'banana', part: 'option' })
    const changes = watch(target)
    renderer.draw(fruitView({ ...FRUIT, items: ['banana', 'cherry', 'date', 'apple'], open: true }))
    expect(renderer.elementOf({ item: 'banana', part: 'option' })).toBe(banana)
    const added = changes().flatMap((record) => [...record.addedNodes])
    expect(added.map((node) => (node instanceof Element ? node.id : ''))).toEqual([
      idOf({ item: 'apple', part: 'option' }, NAMING),
    ])
  })

  test('draws items through the host, and lets go of them when they go', () => {
    const target = container()
    /** @type {string[]} */
    const said = []
    const renderer = render({
      input: () => {},
      item: (item, collection, holder) => {
        holder.textContent = `${collection}:${String(item)}`
        said.push(`draw ${String(item)}`)
        return () => {
          said.push(`release ${String(item)}`)
        }
      },
      naming: NAMING,
      target,
    })
    const root = {
      ...part('root', 'root', null),
      content: [
        { collection: 'c', item: 1 },
        { collection: 'c', item: 2 },
      ],
    }
    renderer.draw({ focus: null, reveal: null, root })
    renderer.draw({ focus: null, reveal: null, root: { ...root, content: [{ collection: 'c', item: 2 }] } })
    expect(said).toEqual(['draw 1', 'draw 2', 'release 1'])
    expect(target.firstElementChild?.textContent).toBe('c:2')
  })

  test('carries the host’s custom states for the parts drawn once', () => {
    const states = new Set()
    const root = container().attachShadow({ mode: 'open' })
    const it = mountFruit({ params: FRUIT, states, target: root })
    expect([...states]).toEqual([])
    it.send({ part: { item: null, part: 'trigger' }, type: 'focused' })
    it.send({
      alt: false,
      code: 'ArrowDown',
      ctrl: false,
      key: 'ArrowDown',
      meta: false,
      now: 0,
      repeat: false,
      shift: false,
      type: 'keyDown',
    })
    expect([...states]).toEqual(['open'])
  })

  test('puts the rule placing parts first in the document’s head once, and adopts it in a shadow root once', () => {
    document.head.replaceChildren(document.createElement('style'))
    for (let times = 0; times < 2; times += 1) {
      mountFruit({ params: FRUIT, target: container() })
    }
    expect(document.head.innerHTML).toBe(`${placingStyle()}<style></style>`)
    const root = container().attachShadow({ mode: 'open' })
    const it = mountFruit({ params: FRUIT, target: root })
    it.send({ by: 1, type: 'by' })
    expect(root.adoptedStyleSheets).toHaveLength(1)
    const other = container().attachShadow({ mode: 'open' })
    mountFruit({ params: FRUIT, target: other })
    expect(other.adoptedStyleSheets).toEqual(root.adoptedStyleSheets)
  })

  test('says announcements in the live region, worded by the host', () => {
    const target = container()
    const it = mountFruit({ params: { ...FRUIT, open: true }, target })
    it.send({ by: 2, type: 'by' })
    expect(target.querySelector('[role="status"]')?.textContent).toBe('cherry active')
  })
})

describe('hydration', () => {
  for (const shadow of [false, true]) {
    test(`adopts server HTML without changing it (${shadow ? 'shadow' : 'light'} DOM)`, () => {
      const host = container()
      const target = shadow ? host.attachShadow({ mode: 'open' }) : host
      const params = { ...FRUIT, active: 'banana' }
      target.innerHTML = renderToString(fruitView(params), { naming: NAMING, shadow })
      const option = target.querySelector('[role="option"]')
      const changes = watch(target)
      const it = mountFruit({ hydrate: true, params, target })
      expect(changes()).toEqual([])
      expect(option).toBeInstanceOf(HTMLElement)
      expect(it.renderer.elementOf({ item: 'apple', part: 'option' }) === option).toBe(true)
      it.send({ by: 1, type: 'by' })
      expect(target.innerHTML).toStartWith(
        renderToString(fruitView({ ...params, active: 'cherry' }), { naming: NAMING, shadow }).replace(
          /<div role="status".*$/u,
          '',
        ),
      )
    })
  }

  test('reports focus that was in its elements before it listened, as it first draws', () => {
    const target = container()
    target.innerHTML = renderToString(fruitView(FRUIT), { naming: NAMING, shadow: false })
    const listbox = target.querySelector('[role="listbox"]')
    if (!(listbox instanceof HTMLElement)) {
      throw new TypeError('no listbox drawn')
    }
    listbox.focus()
    const it = mountFruit({ hydrate: true, params: FRUIT, target })
    expect(it.inputs).toContainEqual({ part: { item: null, part: 'listbox' }, type: 'focused' })
  })

  test('hands the host the item holders the server drew in, as hydrated', () => {
    const target = container()
    const root = { ...part('root', 'root', null), content: [{ collection: 'c', item: 1 }] }
    target.innerHTML = renderToString({ focus: null, reveal: null, root }, { naming: NAMING, shadow: false })
    /** @type {boolean[]} */
    const hydrated = []
    const renderer = render({
      hydrate: true,
      input: () => {},
      item: (_item, _collection, holder, adopted) => {
        hydrated.push(adopted && holder.textContent === '1')
      },
      naming: NAMING,
      target,
    })
    renderer.draw({ focus: null, reveal: null, root })
    expect(hydrated).toEqual([true])
  })
})

describe('input', () => {
  test('keys, typed text and pointer presses come with the part hit', () => {
    const target = container()
    const it = mountFruit({ params: { ...FRUIT, open: true }, target })
    const listbox = it.renderer.elementOf({ item: null, part: 'listbox' })
    listbox?.dispatchEvent(
      new KeyboardEvent('keydown', { bubbles: true, code: 'KeyB', composed: true, key: 'b', shiftKey: true }),
    )
    const banana = it.renderer.elementOf({ item: 'banana', part: 'option' })
    banana?.firstElementChild?.dispatchEvent(
      new PointerEvent('pointerdown', {
        bubbles: true,
        button: 0,
        clientX: 3,
        clientY: 4,
        composed: true,
        pointerId: 7,
        pointerType: 'mouse',
      }),
    )
    expect(it.inputs.filter((input) => input.type !== 'focused')).toEqual([
      {
        alt: false,
        code: 'KeyB',
        ctrl: false,
        key: 'b',
        meta: false,
        now: 0,
        repeat: false,
        shift: true,
        type: 'keyDown',
      },
      { now: 0, text: 'b', type: 'text' },
      {
        alt: false,
        button: 0,
        ctrl: false,
        item: 'banana',
        kind: 'mouse',
        meta: false,
        now: 0,
        part: 'option',
        phase: 'down',
        pointer: 7,
        shift: false,
        type: 'pointer',
        x: 3,
        y: 4,
      },
    ])
  })

  test('a key something in the widget took first is not the widget’s, as Escape in a dialog drawn in its content', () => {
    const target = container()
    const it = mountFruit({ params: FRUIT, target })
    const trigger = it.renderer.elementOf({ item: null, part: 'trigger' })
    trigger?.addEventListener('keydown', (event) => {
      event.preventDefault()
    })
    const heard = () => it.inputs.filter((input) => input.type === 'keyDown').length
    trigger?.dispatchEvent(new KeyboardEvent('keydown', { bubbles: true, cancelable: true, key: 'Escape' }))
    expect(heard()).toBe(0)
    // Not cancelable, so not taken
    trigger?.dispatchEvent(new KeyboardEvent('keydown', { bubbles: true, key: 'Escape' }))
    expect(heard()).toBe(1)
  })

  test('a press while a modal popup opened elsewhere makes the widget inert is not a press outside it', () => {
    const target = container()
    const it = mountFruit({ params: { ...FRUIT, open: true }, target })
    const above = container()
    const press = () => {
      above.dispatchEvent(
        new PointerEvent('pointerdown', {
          bubbles: true,
          button: 0,
          composed: true,
          pointerId: 2,
          pointerType: 'mouse',
        }),
      )
      return it.inputs.filter((input) => input.type === 'pointer').length
    }
    const giveBack = inertOutside(above, new Set())
    expect(press()).toBe(0)
    giveBack()
    expect(press()).toBe(1)
  })
  test('the window losing focus is the keyboard lost', () => {
    const it = mountFruit({ params: FRUIT, target: container() })
    globalThis.dispatchEvent(new FocusEvent('blur'))
    expect(it.inputs.filter((input) => input.type === 'keyboardLost')).toEqual([{ now: 0, type: 'keyboardLost' }])
  })

  test('no text for a key with a command modifier', () => {
    const target = container()
    const it = mountFruit({ params: FRUIT, target })
    target.firstElementChild?.dispatchEvent(new KeyboardEvent('keydown', { bubbles: true, ctrlKey: true, key: 'b' }))
    expect(it.inputs.map((input) => input.type)).toEqual(['keyDown'])
  })

  test('a widget keeps the platform’s default for the event it is handling', () => {
    const target = container()
    /** @type {ReturnType<typeof render> | undefined} */
    let renderer = undefined
    renderer = render({
      input: () => {
        renderer?.effect({ type: 'preventDefault' })
      },
      naming: NAMING,
      target,
    })
    renderer.draw({ focus: null, reveal: null, root: part('root', 'root', null) })
    const event = new KeyboardEvent('keydown', { bubbles: true, cancelable: true, key: 'a' })
    target.firstElementChild?.dispatchEvent(event)
    expect(event.defaultPrevented).toBe(true)
    expect(renderer.effect({ type: 'unknown' })).toBe(false)
  })

  test('a suppressed activation swallows the click of that pointer’s release, once', () => {
    const target = container()
    const renderer = render({ input: () => {}, naming: NAMING, target })
    renderer.draw({ focus: null, reveal: null, root: part('root', 'root', null) })
    expect(renderer.effect({ pointer: 5, type: 'suppressActivation' })).toBe(true)
    /**
     * @param {number} pointerId - The pointer
     * @returns {boolean} Whether its click was swallowed
     */
    const click = (pointerId) => {
      const event = new PointerEvent('click', { bubbles: true, cancelable: true, pointerId })
      target.firstElementChild?.dispatchEvent(event)
      return event.defaultPrevented
    }
    expect([click(6), click(5), click(5)]).toEqual([false, true, false])
  })
})
