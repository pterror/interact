<script>
  /**
   * One part of a ready widget drawn by Svelte 3 and 4, and what is in it: the element the DOM renderer would draw it
   * as, with its attributes, holding its child parts, its text, each item the host draws in the `item` slot, and each
   * slot of the view in the `app` slot (given the slot's name as `fill`)
   */
  import { childrenOf } from '@pterror/interact-dom/attributes'

  import { ITEM_ATTRIBUTES, childKey, tagOf } from '../ready.js'

  /** @type {import('../ready.js').Drawn} */
  export let drawn
  /** @type {import('@pterror/interact-behavior/view').Part} */
  export let part
</script>

<svelte:element this={tagOf(part)} {...drawn.attributesOf(part)}>{#each childrenOf(part) as child, at (childKey(child, at))}{#if 'part' in child}<svelte:self {drawn} part={child.part}><svelte:fragment slot="item" let:item let:collection let:label><slot name="item" {item} {collection} {label} /></svelte:fragment><svelte:fragment slot="app" let:fill><slot name="app" {fill} /></svelte:fragment></svelte:self>{:else if 'text' in child}{child.text}{:else if 'lineEnd' in child}<br />{:else if 'slot' in child}<span {...ITEM_ATTRIBUTES}><slot name="app" fill={child.slot} /></span>{:else}<span {...ITEM_ATTRIBUTES}><slot name="item" item={child.item} collection={child.collection} label={drawn.label(child.item, child.collection)} /></span>{/if}{/each}</svelte:element>
