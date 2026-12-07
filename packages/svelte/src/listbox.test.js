/**
 * C1 items 3 and 4 for Svelte: the generated listbox (generic mode) and its headless store with the app's own markup
 * show what behavior's host alone shows after every step of C1's script, at every Svelte version the fixtures hold
 * (runes for Svelte 5, the legacy syntax for Svelte 4). C8: what Svelte renders on a server is hydrated with no change
 * to the DOM (Svelte 5; Svelte 4 changes what it claims, but keeps the server's elements), and the script then runs as
 * on the client.
 */

import { afterEach, describe, expect, test } from 'bun:test'

import { firstDifference, runC1 } from '@pterror/interact-widgets/test/test-components'
import { SCRIPT } from '@pterror/interact-widgets/test/test-script'

import { MAJOR, compiled, load } from './test-ready.js'

/** @import { ComponentProps, Mounted } from '@pterror/interact-widgets/test/test-components' */

const svelte = await import('svelte')
const out = await compiled('client')
const under = MAJOR >= 5 ? '' : 'legacy/'
const { default: Listbox } = await load(`${out}/${under}listbox.svelte.js`)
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
    const run = await runC1(mounting(Listbox, { headless: false, hydrating: false }), SCRIPT, { shadow: false })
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
 * Runs C1's script on the listbox hydrated from what Svelte renders on a server
 * @returns {Promise<Readonly<{
 *   changes: readonly string[],
 *   kept: boolean,
 *   run: Awaited<ReturnType<typeof runC1>>,
 * }>>} The changes hydration made to the DOM, whether every element the server drew is still there, and the run
 */
async function hydrated() {
  /** @type {string[]} */
  const changes = []
  let kept = false
  const hydrate = mounting(Listbox, { headless: false, hydrating: true })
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
      const drawn = [...into.querySelectorAll('*')]
      const observer = new MutationObserver((/** @type {readonly MutationRecord[]} */ records) => {
        changes.push(
          ...records.map((record) => `${record.type} ${record.target.nodeName} ${record.attributeName ?? ''}`),
        )
      })
      observer.observe(into, { attributes: true, characterData: true, childList: true, subtree: true })
      const mounted = hydrate(into, props)
      await mounted.settled()
      changes.push(...observer.takeRecords().map((record) => `${record.type} ${record.target.nodeName}`))
      observer.disconnect()
      kept = drawn.length > 0 && drawn.every((element) => element.isConnected)
      return mounted
    },
    SCRIPT,
    { shadow: false },
  )
  return { changes, kept, run }
}

describe(`C8: the listbox rendered by Svelte ${String(MAJOR)} on a server`, () => {
  test.if(MAJOR >= 5)(
    'hydrates with no change to the DOM, and the script then shows what the host alone shows',
    async () => {
      const { changes, run } = await hydrated()
      expect(changes).toEqual([])
      expect(run.shown).toHaveLength(SCRIPT.length)
      expect(firstDifference(run, SCRIPT)).toBeNull()
    },
  )

  // Svelte 4's hydration sets every attribute of an element it claims again, and adds its own text nodes, whatever
  // the server drew: it keeps the server's elements, but not unchanged
  test.if(MAJOR < 5)(
    'hydrates keeping the server’s elements, and the script then shows what the host alone shows',
    async () => {
      const { kept, run } = await hydrated()
      expect(kept).toBe(true)
      expect(run.shown).toHaveLength(SCRIPT.length)
      expect(firstDifference(run, SCRIPT)).toBeNull()
    },
  )
})
