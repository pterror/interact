<script>
  /**
   * One part of a ready widget drawn by Svelte 3 and 4, and what is in it: the element the DOM renderer would draw it
   * as, with its attributes, holding its child parts, its text, and each item the host draws in the `item` slot
   */
  import { childrenOf } from '@pterror/interact-dom/attributes'

  import { ITEM_ATTRIBUTES, childKey, tagOf } from '../ready.js'

  /** @type {import('../ready.js').Drawn} */
  export let drawn
  /** @type {import('@pterror/interact-behavior/view').Part} */
  export let part
</script>

<svelte:element this={tagOf(part)} {...drawn.attributesOf(part)}>{#each childrenOf(part) as child, at (childKey(child, at))}{#if 'part' in child}<svelte:self {drawn} part={child.part}><svelte:fragment slot="item" let:item let:collection><slot name="item" {item} {collection} /></svelte:fragment></svelte:self>{:else if 'text' in child}{child.text}{:else}<span {...ITEM_ATTRIBUTES}><slot name="item" item={child.item} collection={child.collection} /></span>{/if}{/each}</svelte:element>
