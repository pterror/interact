/**
 * C1 items 3 and 4 for Vue: the generated listbox (generic mode) and its headless composable with the app's own markup
 * show what behavior's host alone shows after every step of C1's script, at every Vue version the fixtures hold.
 * C8: what Vue renders on a server is hydrated with no change to the DOM, and the script then runs as on the client.
 */

import { afterEach, describe, expect, test } from 'bun:test'

import { firstDifference, runC1 } from '@pterror/interact-widgets/test/test-components'
import { SCRIPT } from '@pterror/interact-widgets/test/test-script'
import { createApp, createSSRApp, defineComponent, h, nextTick, shallowRef } from 'vue'
import { renderToString } from 'vue/server-renderer'

import { FullListbox, useFullListbox } from './full-listbox.js'

/** @import { ComponentProps, Mounted } from '@pterror/interact-widgets/test/test-components' */
/** @import { Interval } from '@pterror/interact-behavior/range-selection' */
/** @import { Part } from '@pterror/interact-behavior/view' */
/** @import { App, Component, VNode } from 'vue' */

afterEach(() => {
  document.body.replaceChildren()
})

/**
 * Lets Vue render, update and run its post-flush work
 * @returns {Promise<void>} When it has
 */
async function settled() {
  await nextTick()
  await Bun.sleep(0)
  await nextTick()
}

/**
 * C1's props by Vue's convention: each value's callback as `v-model` listens
 * @param {ComponentProps} props - The props, by the harness's
 * @returns {{ [prop: string]: unknown }} Vue's
 */
function vueProps(props) {
  const { onItemsChange, onSelectedChange, ...rest } = props
  return { ...rest, 'onUpdate:items': onItemsChange, 'onUpdate:selected': onSelectedChange }
}

/** The listbox drawn with the app's own markup, from the headless composable: a list of list items */
const AppListbox = defineComponent(
  (/** @type {Readonly<{ listbox: Readonly<{ [prop: string]: unknown }> }>} */ props) => {
    const { liveRegion, propsOf, view } = useFullListbox(() => props.listbox)
    /**
     * @param {Part} part - A part
     * @returns {VNode} It, as the app draws it
     */
    const draw = (part) =>
      h(
        part.role === 'listbox' ? 'ul' : 'li',
        { ...propsOf(part), key: `${part.id} ${String(part.item)}` },
        part.content.map((content) => {
          if ('part' in content) {
            return draw(content.part)
          }
          return 'text' in content ? content.text : 'item' in content ? String(content.item) : ''
        }),
      )
    return () => [draw(view.value.root), h('div', liveRegion)]
  },
  { props: ['listbox'] },
)

/**
 * The app: one listbox, its props the app's state
 * @param {Component} component - The listbox, generic or the app's own
 * @param {(props: ComponentProps) => { [prop: string]: unknown }} propsFor - Its props, from C1's
 * @param {ComponentProps} first - C1's first props
 * @returns {Readonly<{ root: Component, update: (props: ComponentProps) => void }>} The app's root, and giving it new props
 */
function appOf(component, propsFor, first) {
  const state = shallowRef(first)
  return {
    root: { render: () => h(component, propsFor(state.value)) },
    update: (next) => {
      state.value = next
    },
  }
}

/** @type {(props: ComponentProps) => { [prop: string]: unknown }} */
const generic = vueProps

/** @type {(props: ComponentProps) => { [prop: string]: unknown }} */
const headless = (props) => ({ listbox: vueProps(props) })

/**
 * Mounts a component with Vue
 * @param {Component} component - The component
 * @param {(props: ComponentProps) => { [prop: string]: unknown }} propsFor - Its props, from C1's
 * @returns {(into: HTMLElement | ShadowRoot, props: ComponentProps) => Mounted} Mounting it
 */
function mounting(component, propsFor) {
  return (into, props) => {
    if (!(into instanceof HTMLElement)) {
      throw new TypeError('Vue mounts into an element')
    }
    const { root, update } = appOf(component, propsFor, props)
    /** @type {App} */
    const app = createApp(root)
    app.mount(into)
    return {
      settled,
      stop: () => {
        app.unmount()
      },
      update,
    }
  }
}

describe('C1: the listbox in Vue', () => {
  test('generic mode shows what the host alone shows after every step', async () => {
    const run = await runC1(mounting(FullListbox, generic), SCRIPT, { shadow: false })
    expect(run.shown).toHaveLength(SCRIPT.length)
    expect(firstDifference(run, SCRIPT)).toBeNull()
  })

  test('headless mode, with the app’s own markup, shows the same', async () => {
    const run = await runC1(mounting(AppListbox, headless), SCRIPT, { shadow: false })
    expect(run.shown).toHaveLength(SCRIPT.length)
    expect(firstDifference(run, SCRIPT)).toBeNull()
  })
})

describe('v-model:selected', () => {
  for (const confirms of [true, false]) {
    test(`shows a change once the app ${confirms ? 'passes it back' : 'has refused it, as it was'}`, async () => {
      const into = document.createElement('div')
      document.body.append(into)
      /** @type {unknown[]} */
      const told = []
      /** @type {readonly Interval[]} */
      const none = []
      const selected = shallowRef(none)
      const app = createApp({
        render: () =>
          h(FullListbox, {
            id: 'fruit',
            items: ['apple', 'banana'],
            label: 'Fruit',
            'onUpdate:selected': (/** @type {readonly Interval[]} */ value) => {
              told.push(value)
              if (confirms) {
                selected.value = value
              }
            },
            selected: selected.value,
          }),
      })
      app.mount(into)
      await settled()
      const listbox = into.querySelector('[role="listbox"]')
      if (listbox instanceof HTMLElement) {
        listbox.focus()
      }
      for (const key of [
        { code: 'ArrowDown', key: 'ArrowDown' },
        { code: 'Space', key: ' ' },
      ]) {
        listbox?.dispatchEvent(new KeyboardEvent('keydown', { ...key, bubbles: true }))
        listbox?.dispatchEvent(new KeyboardEvent('keyup', { ...key, bubbles: true }))
        // oxlint-disable-next-line no-await-in-loop -- each key lands before the next
        await settled()
      }
      expect(told).toHaveLength(1)
      expect(into.querySelector('[aria-selected="true"]')?.textContent ?? null).toBe(confirms ? 'apple' : null)
      app.unmount()
    })
  }
})

describe('C8: the listbox rendered by Vue on a server', () => {
  test('hydrates with no change to the DOM, and the script then shows what the host alone shows', async () => {
    /** @type {string[]} */
    const changes = []
    const run = await runC1(
      async (into, props) => {
        if (!(into instanceof HTMLElement)) {
          throw new TypeError('Vue hydrates into an element')
        }
        into.innerHTML = await renderToString(createSSRApp(appOf(FullListbox, generic, props).root))
        const observer = new MutationObserver((/** @type {readonly MutationRecord[]} */ records) => {
          changes.push(
            ...records.map((record) => `${record.type} ${record.target.nodeName} ${record.attributeName ?? ''}`),
          )
        })
        observer.observe(into, { attributes: true, characterData: true, childList: true, subtree: true })
        const { root, update } = appOf(FullListbox, generic, props)
        const app = createSSRApp(root)
        app.mount(into)
        await settled()
        changes.push(...observer.takeRecords().map((record) => `${record.type} ${record.target.nodeName}`))
        observer.disconnect()
        return {
          settled,
          stop: () => {
            app.unmount()
          },
          update,
        }
      },
      SCRIPT,
      { shadow: false },
    )
    expect(changes).toEqual([])
    expect(run.shown).toHaveLength(SCRIPT.length)
    expect(firstDifference(run, SCRIPT)).toBeNull()
  })
})
