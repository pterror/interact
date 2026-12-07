<script>
  /**
   * One part of the listbox drawn with the app's own markup by Svelte 4
   */

  /** @type {import('../ready.js').Drawn} */
  export let drawn
  /** @type {import('@pterror/interact-behavior/view').Part} */
  export let part
</script>

<svelte:element this={part.role === 'listbox' ? 'ul' : 'li'} {...drawn.attributesOf(part)}>{#each part.content as content, at ('part' in content ? `${content.part.id} ${String(content.part.item)}` : `content ${String(at)}`)}{#if 'part' in content}<svelte:self {drawn} part={content.part} />{:else if 'text' in content}{content.text}{:else}{String(content.item)}{/if}{/each}</svelte:element>
