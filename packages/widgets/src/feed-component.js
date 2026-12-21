/**
 * The feed of the WAI-ARIA APG (https://www.w3.org/WAI/ARIA/apg/patterns/feed/): the app's items as articles in a
 * scrolling feed, each drawn by the host (by default as its label) with any controls it holds, read `pageSize` at a time
 * as the last read comes near the view and only those near the view drawn, each as tall as it is measured. `items` is
 * the articles' identities in order and `itemLabels` each one's accessible name; with `titled`, the host draws each
 * article's title (its drawing of the item in the `titles` collection, by default the label), which names the article
 * instead. What is in view stays in place as articles above it are measured. Articles read from the host instead
 * (`implementations: { pages: null }` and a `pages` host implementation) come a page at a time. Page Down and Page Up
 * move focus to the next article and the one before, Ctrl with End and Home out of the feed. The feed never changes
 * the items.
 */

import { arrayFeedImplementations } from './array-feed.js'
import { feed } from './feed.js'
import { optionLabel } from './options.js'

/** @import { ArrayPages } from '@pterror/interact-behavior/array-pages' */
/** @import { MeasuredRows } from '@pterror/interact-behavior/measured-rows' */
/** @import { ItemId } from '@pterror/interact-behavior/view' */
/** @import { Feed, FeedArticle, FeedImplementations, FeedInput, FeedParams } from './feed.js' */

/** @typedef {number} i53 */

/**
 * The feed's props as a component. `items` are the articles, in order (`defaultItems` where the component keeps them
 * itself), `itemLabels` each one's accessible name by its identity's text (none: the host's drawing names it);
 * `titled` whether the host draws each article's title, which then names it (the `titles` collection, by default
 * drawn as the label, the article's own drawing then empty by default); `pageSize` how many a page read holds; `active` the article active at first; `label` the feed's accessible name, if
 * it has no visible label; `rowHeight` an article's height until it is measured and `rows` how many are in view until
 * the renderer measures the feed, and `width` its width until then (in the renderer's units: CSS pixels in the DOM);
 * `overscan` how many screens of articles are drawn beyond the view each way; `implementations` the implementations to
 * swap for the ready ones (`null` lets a question leave the widget, for `hostImplementations` to answer)
 * @typedef {Readonly<{
 *   items?: readonly ItemId[] | undefined,
 *   defaultItems?: readonly ItemId[] | undefined,
 *   itemLabels?: Readonly<{ [item: string]: string }> | undefined,
 *   titled?: boolean | undefined,
 *   pageSize?: number | undefined,
 *   active?: ItemId | null | undefined,
 *   label?: string | null | undefined,
 *   rowHeight?: number | undefined,
 *   rows?: number | undefined,
 *   width?: number | undefined,
 *   overscan?: number | undefined,
 *   implementations?: Partial<FeedImplementations<ArrayPages<FeedArticle>, MeasuredRows>> | undefined,
 * }>} FeedProps
 */

/** An article's height until it is measured, in CSS pixels */
const ROW_HEIGHT = 120
/** How many articles are in view until the renderer measures the feed */
const ROWS = 4
/** How many articles a page read holds */
const PAGE_SIZE = 10

/** @typedef {FeedImplementations<ArrayPages<FeedArticle>, MeasuredRows>} Implementations */
/** @typedef {FeedInput<ArrayPages<FeedArticle>, MeasuredRows>} Input */

/**
 * @param {FeedProps} props - The props
 * @returns {readonly ItemId[]} The articles as the app gives them, or as the component starts with them
 */
function itemsOf(props) {
  return props.items ?? props.defaultItems ?? []
}

/**
 * @param {readonly ItemId[]} items - The articles
 * @param {FeedProps} props - The props: the labels and the page size
 * @returns {ArrayPages<FeedArticle>} The articles, in pages
 */
function pagesOf(items, props) {
  const labels = props.itemLabels ?? {}
  return {
    items: items.map((item) => ({ item, label: Object.hasOwn(labels, String(item)) ? optionLabel(props, item) : '' })),
    size: props.pageSize ?? PAGE_SIZE,
  }
}

/**
 * @param {FeedProps} props - The props
 * @returns {FeedParams<ArrayPages<FeedArticle>, MeasuredRows>} The feed's parameters
 */
function paramsOf(props) {
  const height = props.rowHeight ?? ROW_HEIGHT
  return {
    active: props.active ?? null,
    collection: pagesOf(itemsOf(props), props),
    end: (props.rows ?? ROWS) * height,
    label: props.label ?? null,
    layout: { estimate: height, measured: [] },
    overscan: props.overscan ?? 1,
    start: 0,
    titled: props.titled ?? false,
    width: props.width ?? 0,
  }
}

/**
 * @param {FeedProps} props - The props
 * @param {ItemId} item - An article
 * @param {string} collection - What of it is drawn: its title, or the article
 * @returns {string} The text it is drawn as when the host draws none: the label, in its title where it has one
 */
function articleText(props, item, collection) {
  return collection === 'titles' || props.titled !== true ? optionLabel(props, item) : ''
}

/**
 * @param {FeedParams<ArrayPages<FeedArticle>, MeasuredRows>} params - New parameters
 * @returns {Input} The feed told them
 */
function paramsInput(params) {
  return { params, type: 'params' }
}

/**
 * @param {unknown} _effect - An effect the feed made
 * @returns {_effect is Readonly<{ id: i53, op: never }>} Whether it is a change to the articles: the feed makes none
 */
function isItemsChange(_effect) {
  return false
}

/**
 * @param {Implementations} _implementations - The implementations the feed is wired with
 * @param {readonly ItemId[]} value - The articles
 * @returns {readonly ItemId[]} The same articles: the feed makes no change to them
 */
function applyItems(_implementations, value) {
  return value
}

/**
 * @param {readonly ItemId[]} value - The articles, as the app has them
 * @param {FeedProps} props - The props: the labels and the page size
 * @returns {Input} The feed told them
 */
function itemsInput(value, props) {
  return { collection: pagesOf(value, props), type: 'collection' }
}

/**
 * @param {FeedProps} props - The props
 * @returns {unknown} What of the props the articles depend on beside their identities
 */
function itemsDepend(props) {
  return [props.itemLabels ?? null, props.pageSize ?? null]
}

/**
 * Never called: the component settles only changes the feed tells, and it tells none
 * @param {i53} _id - A change to the articles
 * @param {boolean} _confirmed - Whether the app took it
 * @returns {Input} An input the feed takes no notice of
 */
function itemsSettled(_id, _confirmed) {
  return { now: 0, type: 'time' }
}

/**
 * @param {FeedProps} props - The props
 * @returns {readonly ItemId[] | undefined} The articles as the app gives them, if it does
 */
function itemsRead(props) {
  return props.items
}

/**
 * @param {Implementations} implementations - The implementations
 * @returns {Feed<ArrayPages<FeedArticle>, MeasuredRows>} The feed wired with them
 */
function wired(implementations) {
  return feed(implementations)
}

/** The feed as a ready component */
const feedComponent = {
  collection: 'items',
  implementations: arrayFeedImplementations,
  itemLabel: articleText,
  messages: {},
  params: paramsOf,
  paramsChanged: paramsInput,
  slots: [],
  values: {
    items: {
      apply: applyItems,
      change: 'items',
      depends: itemsDepend,
      initial: itemsOf,
      input: itemsInput,
      isChange: isItemsChange,
      read: itemsRead,
      settled: itemsSettled,
    },
  },
  widget: wired,
}

export { feedComponent }
