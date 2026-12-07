<script>
  /**
   * The listbox drawn with the app's own markup by Svelte 4, from the headless store: a list of list items
   */
  import { createFullListbox } from '../full-listbox.js'
  import Part from './test-headless-part.svelte'

  /** @type {import('../ready.js').PropsOf<typeof import('../full-listbox.js').ready>} */
  export let props

  const listbox = createFullListbox(props)

  $: listbox.setProps(props)
</script>

<Part drawn={$listbox} part={$listbox.view.root} /><div {...listbox.liveRegion} use:listbox.live></div>
