/**
 * The feed ready to use over articles in memory, read in pages of a size (behavior's array-pages.js), laid out in rows
 * as tall as each article is measured (behavior's measured-rows.js): the articles read are indexed (behavior's
 * indexed-items.js), so drawing a range or finding an article costs the same however many there are.
 */

import { arrayPages } from '@pterror/interact-behavior/array-pages'
import { indexedItemsAt } from '@pterror/interact-behavior/indexed-items-at'
import { indexedLocate } from '@pterror/interact-behavior/indexed-locate'
import { measuredRows } from '@pterror/interact-behavior/measured-rows'

import { feed } from './feed.js'

/** @import { ArrayPages } from '@pterror/interact-behavior/array-pages' */
/** @import { MeasuredRows } from '@pterror/interact-behavior/measured-rows' */
/** @import { FeedArticle, FeedImplementations } from './feed.js' */

/**
 * The implementations the feed is wired with here
 * @type {FeedImplementations<ArrayPages<FeedArticle>, MeasuredRows>}
 */
const arrayFeedImplementations = {
  itemsAt: indexedItemsAt,
  layout: measuredRows,
  locate: indexedLocate,
  pages: arrayPages,
}

const arrayFeed = feed(arrayFeedImplementations)

export { arrayFeed, arrayFeedImplementations }
