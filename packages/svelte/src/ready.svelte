<!--
  A ready widget drawn by Svelte 5 (generic mode): each part as the element the DOM renderer would draw, with its
  attributes, then the live region. `props` gives the component's props now, `write` writes a bound value's bindable
  prop, the `item` snippet draws an item the host draws (by default its identity as text), and `slots` holds the
  snippet that fills each slot of the view, by its name. Ids start with the `id` prop, or with one from `$props.id()`,
  the same on a server and in the hydration of what it drew.
-->
<script>
  import { childrenOf } from '@pterror/interact-dom/attributes'
  import { onDestroy, untrack } from 'svelte'

  import { ITEM_ATTRIBUTES, LIVE_ATTRIBUTES, childKey, prefixOf, readyRun, tagOf } from './ready.js'

  /** @type {{ ready: import('@pterror/interact-dom/component').Ready<Record<string, unknown>, object, unknown, unknown, unknown, unknown>, props: () => Record<string, unknown>, write: (prop: string, value: unknown) => void, item?: import('svelte').Snippet<[import('@pterror/interact-behavior/view').ItemId, string]>, slots?: Readonly<Record<string, import('svelte').Snippet | undefined>> }} */
  let { ready, props, write, item, slots = {} } = $props()

  const id = $props.id()
  const run = readyRun(ready, { headless: false, prefix: prefixOf(id), props: () => props(), write: (prop, value) => write(prop, value) })
  const drawn = run.drawn

  $effect(() => {
    const now = props()
    untrack(() => {
      run.update(now)
    })
  })
  onDestroy(run.destroy)
</script>

{#snippet inside(/** @type {import('@pterror/interact-behavior/view').Part} */ part)}{#each childrenOf(part) as child, at (childKey(child, at))}{#if 'part' in child}{@render draw(child.part)}{:else if 'text' in child}{child.text}{:else if 'lineEnd' in child}<br />{:else if 'slot' in child}{@const fill = slots[child.slot]}<span {...ITEM_ATTRIBUTES}>{#if fill}{@render fill()}{/if}</span>{:else}<span {...ITEM_ATTRIBUTES}>{#if item}{@render item(child.item, child.collection)}{:else}{$drawn.label(child.item, child.collection)}{/if}</span>{/if}{/each}{/snippet}

{#snippet draw(/** @type {import('@pterror/interact-behavior/view').Part} */ part)}{#if tagOf(part) === 'button'}<button {...$drawn.attributesOf(part)}>{@render inside(part)}</button>{:else if tagOf(part) === 'input'}<input {...$drawn.attributesOf(part)} />{:else if tagOf(part) === 'textarea'}<textarea {...$drawn.attributesOf(part)}></textarea>{:else if tagOf(part) === 'span'}<span {...$drawn.attributesOf(part)}>{@render inside(part)}</span>{:else}<div {...$drawn.attributesOf(part)}>{@render inside(part)}</div>{/if}{/snippet}

{@render draw($drawn.view.root)}<div {...LIVE_ATTRIBUTES} use:run.live></div>
