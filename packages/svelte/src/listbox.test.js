/**
 * C1 items 3 and 4 for Svelte: the generated listbox (generic mode) and its headless store with the app's own markup
 * show what behavior's host alone shows after every step of C1's script, at every Svelte version the fixtures hold
 * (runes for Svelte 5, the legacy syntax for Svelte 4). C8: what Svelte renders on a server is hydrated with no change
 * to the DOM, and the script then runs as on the client. Svelte 4 can't pass C8: its hydration removes and sets again
 * every attribute it claims and adds empty text nodes, which its test shows is all it changes.
 */

import { afterEach, describe, expect, test } from 'bun:test'

import { firstDifference, runC1 } from '@pterror/interact-widgets/test/test-components'
import { SCRIPT } from '@pterror/interact-widgets/test/test-script'

import { MAJOR, compiled, load } from './test-ready.js'

/** @import { ComponentProps, Mounted } from '@pterror/interact-widgets/test/test-components' */

const svelte = await import('svelte')
const out = await compiled('client')
const under = MAJOR >= 5 ? '' : 'legacy/'
const { default: FullListbox } = await load(`${out}/${under}full-listbox.svelte.js`)
const { default: AppListbox } = await load(`${out}/${under}test-headless.svelte.js`)
const { reactive } = MAJOR >= 5 ? await load(`${out}/test-props.svelte.js`) : {}

afterEach(() => {
  document.body.replaceChildren()
})

/**
 * Lets Svelte update and run its effects
 * @returns {Promise<void>} When it has
 */
async function settled() {
  await svelte.tick()
  await Bun.sleep(0)
  await svelte.tick()
  await Bun.sleep(0)
}

/**
 * Props as Svelte 5 state
 * @typedef {Readonly<{ props: ComponentProps, set: (next: ComponentProps) => void }>} Box
 */

/**
 * @param {unknown} value - An export
 * @returns {value is (initial: unknown) => unknown} Whether it is a function
 */
function isCallback(value) {
  return typeof value === 'function'
}

/**
 * @param {unknown} value - What the state module made
 * @returns {value is Box} Whether it is the props' state
 */
function isBox(value) {
  return typeof value === 'object' && value !== null && 'props' in value && 'set' in value
}

/**
 * The props as state that the components read, Svelte 5's
 * @param {ComponentProps} initial - The props
 * @returns {Box} Them
 */
function stateOf(initial) {
  /** @type {unknown} */
  const made = isCallback(reactive) ? reactive(initial) : null
  if (!isBox(made)) {
    throw new TypeError('No state')
  }
  return made
}

/**
 * Whether a compiled module's export is a Svelte 5 component: a function
 * @param {unknown} value - The export
 * @returns {value is import('svelte').Component<Record<string, unknown>>} Whether it is
 */
function isComponent(value) {
  return typeof value === 'function'
}

/**
 * Whether a compiled module's export is a Svelte 4 component: a class
 * @param {unknown} value - The export
 * @returns {value is new (options: Readonly<Record<string, unknown>>) => Readonly<{ $set: (props: Readonly<Record<string, unknown>>) => void, $destroy: () => void }>}
 *   Whether it is
 */
function isLegacy(value) {
  return typeof value === 'function'
}

/**
 * Mounts a component, as the Svelte the tests run on does: its props each read from the app's props now, or (headless)
 * the app's props as the one prop `props`
 * @param {unknown} Component - The component
 * @param {Readonly<{ headless: boolean, hydrating: boolean }>} how - Whether it is the headless app, and whether it
 *   hydrates what it is mounted into
 * @returns {(into: HTMLElement | ShadowRoot, props: ComponentProps) => Mounted} Mounting it
 */
function mounting(Component, how) {
  return (into, props) => {
    if (!(into instanceof HTMLElement)) {
      throw new TypeError('Svelte mounts into an element here')
    }
    if (MAJOR >= 5) {
      if (!isComponent(Component)) {
        throw new TypeError('Not a component')
      }
      const box = stateOf(props)
      /** @type {Record<string, unknown>} */
      const read = {}
      if (how.headless) {
        read['props'] = () => box.props
      } else {
        for (const name of Object.keys(props)) {
          Object.defineProperty(read, name, {
            enumerable: true,
            get: () => {
              /** @type {unknown} */
              const value = Reflect.get(box.props, name)
              return value
            },
          })
        }
      }
      // oxlint-disable-next-line typescript/no-unsafe-assignment -- Svelte types a mounted component's exports as any
      const mounted = how.hydrating
        ? svelte.hydrate(Component, { props: read, target: into })
        : svelte.mount(Component, { props: read, target: into })
      return {
        settled,
        stop: () => {
          // oxlint-disable-next-line typescript/no-unsafe-argument -- Svelte types a mounted component's exports as any
          void svelte.unmount(mounted)
        },
        update: (next) => {
          box.set(next)
        },
      }
    }
    if (!isLegacy(Component)) {
      throw new TypeError('Not a component')
    }
    const legacy = new Component({ hydrate: how.hydrating, props: how.headless ? { props } : props, target: into })
    return {
      settled,
      stop: () => {
        legacy.$destroy()
      },
      update: (next) => {
        legacy.$set(how.headless ? { props: next } : next)
      },
    }
  }
}

describe(`C1: the listbox in Svelte ${String(MAJOR)}`, () => {
  test('generic mode shows what the host alone shows after every step', async () => {
    const run = await runC1(mounting(FullListbox, { headless: false, hydrating: false }), SCRIPT, { shadow: false })
    expect(run.shown).toHaveLength(SCRIPT.length)
    expect(firstDifference(run, SCRIPT)).toBeNull()
  })

  test('headless mode, with the app’s own markup, shows the same', async () => {
    const run = await runC1(mounting(AppListbox, { headless: true, hydrating: false }), SCRIPT, { shadow: false })
    expect(run.shown).toHaveLength(SCRIPT.length)
    expect(firstDifference(run, SCRIPT)).toBeNull()
  })
})

/**
 * A node's tree, apart from what Svelte 4's hydration changes in every tree it claims (see the C8 tests): its empty
 * text nodes, which a server can't draw, and how each style is written, compared by its declarations
 * @param {Node} node - The node
 * @returns {string} Its tree, as text
 */
function treeOf(node) {
  if (node instanceof Text) {
    return node.data === '' ? '' : JSON.stringify(node.data)
  }
  if (!(node instanceof Element)) {
    return `#${node.nodeName}`
  }
  const attributes = node.getAttributeNames().map((name) => {
    const value = node.getAttribute(name) ?? ''
    const text =
      name === 'style'
        ? value
            .split(';')
            .map((declaration) => declaration.trim())
            .filter((declaration) => declaration !== '')
            .join('; ')
        : value
    return ` ${name}=${JSON.stringify(text)}`
  })
  return `<${node.localName}${attributes.join('')}>${[...node.childNodes].map((child) => treeOf(child)).join('')}</${node.localName}>`
}

/**
 * Nodes a change added or removed, as text
 * @param {readonly Node[]} nodes - The nodes
 * @returns {readonly string[]} Each node's name and text
 */
function nodesOf(nodes) {
  return nodes.map((node) => `${node.nodeName} ${JSON.stringify(node.textContent)}`)
}

/**
 * A change hydration made, as text
 * @param {MutationRecord} record - The change
 * @returns {string} What it changed: an attribute and what it was, or the nodes added and removed
 */
function changeOf(record) {
  const target =
    record.target instanceof Element && record.target.id !== '' ? `#${record.target.id}` : record.target.nodeName
  return record.type === 'attributes'
    ? `attributes ${target} ${record.attributeName ?? ''} was ${JSON.stringify(record.oldValue)}`
    : `${record.type} ${target} added ${JSON.stringify(nodesOf([...record.addedNodes]))} removed ${JSON.stringify(nodesOf([...record.removedNodes]))}`
}

/**
 * Runs C1's script on the listbox hydrated from what Svelte renders on a server
 * @returns {Promise<Readonly<{
 *   records: readonly MutationRecord[],
 *   kept: boolean,
 *   drawn: string,
 *   hydrated: string,
 *   run: Awaited<ReturnType<typeof runC1>>,
 * }>>} The changes hydration made to the DOM, whether every element the server drew is still there, the tree the
 *   server drew and the tree once hydrated (each as `treeOf` gives it), and the run
 */
async function hydrated() {
  /** @type {MutationRecord[]} */
  const records = []
  let kept = false
  let drawn = ''
  let after = ''
  const hydrate = mounting(FullListbox, { headless: false, hydrating: true })
  const run = await runC1(
    async (into, props) => {
      if (!(into instanceof HTMLElement)) {
        throw new TypeError('Svelte hydrates into an element')
      }
      const rendering = Bun.spawn(
        [
          process.execPath,
          '--conditions',
          'node',
          new URL('test-ready-server.js', import.meta.url).pathname,
          JSON.stringify(props),
        ],
        { stderr: 'inherit', stdout: 'pipe' },
      )
      into.innerHTML = await new Response(rendering.stdout).text()
      await rendering.exited
      const elements = [...into.querySelectorAll('*')]
      drawn = treeOf(into)
      const observer = new MutationObserver((/** @type {readonly MutationRecord[]} */ made) => {
        records.push(...made)
      })
      observer.observe(into, {
        attributeOldValue: true,
        attributes: true,
        characterData: true,
        characterDataOldValue: true,
        childList: true,
        subtree: true,
      })
      const mounted = hydrate(into, props)
      await mounted.settled()
      records.push(...observer.takeRecords())
      observer.disconnect()
      kept = elements.length > 0 && elements.every((element) => element.isConnected)
      after = treeOf(into)
      return mounted
    },
    SCRIPT,
    { shadow: false },
  )
  return { drawn, hydrated: after, kept, records, run }
}

/**
 * Whether a change is one Svelte 4's hydration makes in every tree it claims: an attribute (removed and set again), or
 * empty text nodes added as anchors, nothing removed
 * @param {MutationRecord} record - The change
 * @returns {boolean} Whether it is
 */
function svelte4Makes(record) {
  return (
    record.type === 'attributes' ||
    (record.type === 'childList' &&
      record.removedNodes.length === 0 &&
      [...record.addedNodes].every((node) => node instanceof Text && node.data === ''))
  )
}

describe(`C8: the listbox rendered by Svelte ${String(MAJOR)} on a server`, () => {
  test.if(MAJOR >= 5)(
    'hydrates with no change to the DOM, and the script then shows what the host alone shows',
    async () => {
      const { records, run } = await hydrated()
      expect(records.map((record) => changeOf(record))).toEqual([])
      expect(run.shown).toHaveLength(SCRIPT.length)
      expect(firstDifference(run, SCRIPT)).toBeNull()
    },
  )

  /*
   * Svelte 4 fails C8: it can't hydrate a generic component without changing the DOM, whatever the server drew (as of
   * svelte 4.0.0 to 4.2.20, paths under svelte/src):
   * - Attributes. An element's spread attributes aren't among those the compiler tells `claim_element` to keep
   *   (compiler/compile/render_dom/wrappers/Element/index.js, `get_claim_statement`), so it removes every attribute
   *   the server drew (runtime/internal/dom.js, `claim_element_base`), and `set_attributes` sets each again, a style by
   *   `style.cssText` (written back as the browser serializes it), on every update too.
   * - Anchors. Each `{#if}`, `{#each}` and `<svelte:element>` that is neither followed by an element or text nor
   *   the last child of an element gets an anchor (wrappers/IfBlock.js, wrappers/EachBlock.js,
   *   wrappers/shared/Wrapper.js `get_or_create_anchor`), as does each item of a keyed `{#each}` that doesn't start
   *   with an element or text (EachBlock.js, `render_keyed`): an empty text node that `empty()` makes rather than
   *   claims, and `insert_hydration` inserts. A generic component chooses per child whether it is a part, a text or an item, and
   *   each part's tag, so that choice is in an each block or at a component's top, where it always needs an anchor.
   * So this checks that hydration changes nothing else: the tree, apart from empty text nodes and how styles are
   * written, is what the server drew (so its accessibility tree is too), with the server's elements, and every change
   * is one of those two.
   */
  test.if(MAJOR < 5)(
    'fails C8 only by what Svelte 4 changes in every tree it hydrates, and the script then shows what the host alone shows',
    async () => {
      const { drawn, hydrated: after, kept, records, run } = await hydrated()
      expect(records.filter((record) => !svelte4Makes(record)).map((record) => changeOf(record))).toEqual([])
      expect(after).toBe(drawn)
      expect(kept).toBe(true)
      expect(run.shown).toHaveLength(SCRIPT.length)
      expect(firstDifference(run, SCRIPT)).toBeNull()
    },
  )
})
