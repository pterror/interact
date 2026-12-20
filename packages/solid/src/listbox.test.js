/**
 * C1 items 3 and 4 for Solid: the generated listbox (generic mode) and its headless primitive with the app's own
 * markup show what behavior's host alone shows after every step of C1's script, at every Solid version the fixtures
 * hold (`#test-solid` and `#test-listbox` are the version's). C8: what Solid renders on a server is hydrated with no
 * change to the DOM, and the script then runs as on the client.
 */

import { afterEach, describe, expect, test } from 'bun:test'

import { keyOf, refOf } from '@pterror/interact-dom/attributes'
import { sameData } from '@pterror/interact-dom/component'
import { firstDifference, runC1 } from '@pterror/interact-widgets/test/test-components'
import { SCRIPT } from '@pterror/interact-widgets/test/test-script'
import { createComponent, createRoot, untrack } from 'solid-js'

import { FullListbox, createFullListbox } from '#test-listbox'
import { CONDITIONS, adapter, flush, hydrate, insert } from '#test-solid'

import { SERVER_PROPS } from './test-listbox-server.js'

/** @import { Part } from '@pterror/interact-behavior/view' */
/** @import { ComponentProps, Mounted } from '@pterror/interact-widgets/test/test-components' */
/** @import { Canonical } from '@pterror/interact-widgets/test/test-listbox' */
/** @import { SolidElement } from './adapter.js' */

afterEach(() => {
  document.body.replaceChildren()
})

/**
 * Lets Solid apply what was written, and the component settle and run its effects
 * @returns {Promise<void>} When it has
 */
async function settled() {
  flush()
  await Bun.sleep(0)
  flush()
  await Bun.sleep(0)
  await Bun.sleep(0)
}

/**
 * Every part of a tree, by key
 * @param {Part} root - The root part
 * @returns {ReadonlyMap<string, Part>} Each part
 */
function partsOf(root) {
  /** @type {Map<string, Part>} */
  const parts = new Map()
  /** @type {Part[]} */
  const pending = [root]
  for (let part = pending.pop(); part !== undefined; part = pending.pop()) {
    parts.set(keyOf(refOf(part)), part)
    for (const content of part.content) {
      if ('part' in content) {
        pending.push(content.part)
      }
    }
  }
  return parts
}

/**
 * The listbox drawn with the app's own markup, from the headless primitive: a list of list items, each drawn once by
 * its identity, as a Solid app draws a keyed list
 * @param {ComponentProps} props - Its props
 * @returns {SolidElement} It
 */
function AppListbox(props) {
  const listbox = createFullListbox(props)
  const parts = adapter.memo(
    () => partsOf(listbox.view().root),
    () => false,
  )
  /**
   * @param {Part} part - A part
   * @returns {SolidElement} It, as the app draws it
   */
  const draw = (part) => {
    const key = keyOf(refOf(part))
    let last = part
    const now = adapter.memo(
      () => {
        last = parts().get(key) ?? last
        return last
      },
      (one, other) => one === other,
    )
    const entries = adapter.memo(
      () => now().content.map((content, at) => ('part' in content ? `part ${keyOf(refOf(content.part))}` : `${at}`)),
      sameData,
    )
    const children = adapter.contents(entries, (entry) => {
      const held = untrack(now).content.find(
        (content) => 'part' in content && entry === `part ${keyOf(refOf(content.part))}`,
      )
      if (held !== undefined && 'part' in held) {
        return draw(held.part)
      }
      return () => {
        const content = now().content[Number(entry)]
        return content === undefined || 'part' in content
          ? ''
          : 'text' in content
            ? content.text
            : 'item' in content
              ? String(content.item)
              : ''
      }
    })
    return adapter.element(part.role === 'listbox' ? 'ul' : 'li', listbox.propsOf(part), {
      get children() {
        return children().map((child) => (typeof child === 'function' ? child() : child))
      },
    })
  }
  return [draw(untrack(listbox.view).root), adapter.element('div', listbox.liveRegion)]
}

/**
 * A part read back without the hydration keys Solid 1 leaves on the elements it hydrated (`data-hk`, which reads back as
 * a state): they are Solid's own, not the widget's
 * @param {Canonical} part - The part, read back
 * @returns {Canonical} It, without them
 */
function unkeyed(part) {
  const { hk: _hk, ...states } = part.states
  return { ...part, content: part.content.map((one) => (typeof one === 'string' ? one : unkeyed(one))), states }
}

/**
 * The props an app passes as Solid passes them: those that change followed as they do
 * @param {() => ComponentProps} current - The props now
 * @returns {ComponentProps} The props
 */
function following(current) {
  return {
    ...untrack(current),
    get items() {
      return current().items
    },
    get selected() {
      return current().selected
    },
  }
}

/**
 * Mounts a component with Solid
 * @param {(props: ComponentProps) => SolidElement} component - The component
 * @returns {(into: HTMLElement | ShadowRoot, props: ComponentProps) => Mounted} Mounting it
 */
function mounting(component) {
  return (into, props) => {
    const [current, setCurrent] = adapter.signal(props)
    const stop = createRoot((dispose) => {
      insert(into, createComponent(component, following(current)))
      return dispose
    })
    return { settled, stop, update: setCurrent }
  }
}

describe('C1: the listbox in Solid', () => {
  test('generic mode shows what the host alone shows after every step', async () => {
    const run = await runC1(mounting(FullListbox), SCRIPT, { shadow: false })
    expect(run.shown).toHaveLength(SCRIPT.length)
    expect(firstDifference(run, SCRIPT)).toBeNull()
  })

  test('headless mode, with the app’s own markup, shows the same', async () => {
    const run = await runC1(mounting(AppListbox), SCRIPT, { shadow: false })
    expect(run.shown).toHaveLength(SCRIPT.length)
    expect(firstDifference(run, SCRIPT)).toBeNull()
  })
})

describe('C8: the listbox rendered by Solid on a server', () => {
  test('hydrates with no change to the DOM, and the script then shows what the host alone shows', async () => {
    const server = Bun.spawn(
      [
        process.execPath,
        ...CONDITIONS.flatMap((condition) => ['--conditions', condition]),
        '--conditions',
        'node',
        new URL('test-listbox-server.js', import.meta.url).pathname,
      ],
      { stderr: 'inherit', stdout: 'pipe' },
    )
    const html = await new Response(server.stdout).text()
    await server.exited
    expect(html).toContain('role="listbox"')
    /** @type {string[]} */
    const changes = []
    const run = await runC1(
      async (into, props) => {
        if (!(into instanceof HTMLElement)) {
          throw new TypeError('Solid hydrates into an element')
        }
        const {
          clock: _clock,
          hostImplementations: _hostImplementations,
          messages: _messages,
          onItemsChange: _onItemsChange,
          onSelectedChange: _onSelectedChange,
          ...data
        } = props
        expect(data).toEqual(SERVER_PROPS)
        into.innerHTML = html
        const observer = new MutationObserver((/** @type {readonly MutationRecord[]} */ records) => {
          changes.push(
            ...records.map((record) => `${record.type} ${record.target.nodeName} ${record.attributeName ?? ''}`),
          )
        })
        observer.observe(into, { attributes: true, characterData: true, childList: true, subtree: true })
        Object.assign(globalThis, { _$HY: { completed: new WeakSet(), events: [], fe: () => undefined, r: {} } })
        const [current, setCurrent] = adapter.signal(props)
        const stop = hydrate(() => createComponent(FullListbox, following(current)), into)
        await settled()
        changes.push(...observer.takeRecords().map((record) => `${record.type} ${record.target.nodeName}`))
        observer.disconnect()
        return { settled, stop, update: setCurrent }
      },
      SCRIPT,
      { shadow: false },
    )
    expect(changes).toEqual([])
    const shown = run.shown.map((one) => ({ ...one, dom: one.dom === null ? null : unkeyed(one.dom) }))
    expect(shown).toHaveLength(SCRIPT.length)
    expect(firstDifference({ expected: run.expected, shown }, SCRIPT)).toBeNull()
  })
})
