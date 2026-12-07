<!--
  The listbox drawn with the app's own markup, from the headless store: a list of list items. `props` gives the
  listbox's props now.
-->
<script>
  import { untrack } from 'svelte'

  import { createFullListbox } from './full-listbox.js'

  /** @type {{ props: () => import('./ready.js').PropsOf<typeof import('./full-listbox.js').ready> }} */
  let { props } = $props()

  const listbox = createFullListbox(props())

  $effect(() => {
    const now = props()
    untrack(() => {
      listbox.setProps(now)
    })
  })
</script>

{#snippet draw(/** @type {import('@pterror/interact-behavior/view').Part} */ part)}<svelte:element this={part.role === 'listbox' ? 'ul' : 'li'} {...$listbox.attributesOf(part)}>{#each part.content as content, at ('part' in content ? `${content.part.id} ${String(content.part.item)}` : `content ${String(at)}`)}{#if 'part' in content}{@render draw(content.part)}{:else if 'text' in content}{content.text}{:else}{String(content.item)}{/if}{/each}</svelte:element>{/snippet}

{@render draw($listbox.view.root)}<div {...listbox.liveRegion} use:listbox.live></div>
