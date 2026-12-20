<script>
  /**
   * A ready widget drawn by Svelte 3 and 4 (generic mode): each part as the element the DOM renderer would draw, with
   * its attributes, then the live region. `props` is the component's props, `write` writes a bound value's bindable
   * prop, the `item` slot draws an item the host draws (given `item` and `collection`), and the `app` slot fills
   * each slot of the view (given its name as `fill`). Ids start with the `id` prop, or with the least prefix no running
   * component holds, the same on a server and in the hydration of what it drew.
   */
  import { onDestroy } from 'svelte'

  import { LIVE_ATTRIBUTES, readyRun } from '../ready.js'
  import Part from './ready-part.svelte'

  /** @type {import('@pterror/interact-dom/component').Ready<Record<string, unknown>, object, unknown, unknown, unknown, unknown>} */
  export let ready
  /** @type {Record<string, unknown>} */
  export let props
  /** @type {(prop: string, value: unknown) => void} */
  export let write

  const run = readyRun(ready, { headless: false, prefix: undefined, props: () => props, write: (prop, value) => write(prop, value) })
  const drawn = run.drawn

  $: run.update(props)
  onDestroy(run.destroy)
</script>

<Part drawn={$drawn} part={$drawn.view.root}><svelte:fragment slot="item" let:item let:collection let:label><slot name="item" {item} {collection} {label} /></svelte:fragment><svelte:fragment slot="app" let:fill><slot name="app" {fill} /></svelte:fragment></Part><div {...LIVE_ATTRIBUTES} use:run.live></div>
