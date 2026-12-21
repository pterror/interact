/**
 * The feed of the WAI-ARIA APG (https://www.w3.org/WAI/ARIA/apg/patterns/feed/): a scrolling run of `article`s, each
 * holding the host's drawing of one of the app's items with its own controls, read a page at a time after a cursor
 * (behavior's cursor-pages.js) as the last article read comes near the view, and only those near the view drawn
 * (the full listbox's windowing, over a layout whose rows are as tall as each article is measured). Each article
 * carries its place (`aria-posinset`) and how many there are (`aria-setsize`, -1 while pages are left to read), and
 * the feed is busy while a page is read.
 *
 * An article is named by its title, a part inside it holding the host's drawing of the item in the `titles` collection
 * (`aria-labelledby`), where the app draws titles (`titled`), else by the label it was read with. What is in view
 * stays in place when articles above it change height or are added or taken away: the first article in view stays
 * where it was on the screen, the feed scrolled by as far as it moved (a `scrollBy` effect).
 *
 * Focus is the platform's, not an active descendant: an article is focusable (a roving tabindex: the one active is in
 * the page's tab order), and the controls the host draws inside it take focus themselves. Focus coming into an article,
 * or to a control in it, makes that article active; the feed's moves take focus from the article active to the next
 * or the one before, and out of the feed to what is before it or after it.
 *
 * This file is the wiring, as tree.js is: every implementation is a parameter, one given answers its questions in
 * place and one `null` lets them out under an id unique among the questions the widget has out. Commands are the
 * feed's moves (`FeedCommand`); which input makes which is the bindings' (feed-bindings.js).
 */

import { cursorPages } from '@pterror/interact-behavior/cursor-pages'
import { indexOptions } from '@pterror/interact-behavior/indexed-items'
import { rovingFocus, rovingStop, rovingTabindex } from '@pterror/interact-behavior/roving-tabindex'
import { part } from '@pterror/interact-behavior/view'
import { visibleRanks } from '@pterror/interact-behavior/visible-ranks'
import { windowing } from '@pterror/interact-behavior/windowing'

import { ranksEffect, ranksReply, toRanks, toWindowing, windowingReply } from './listbox-windowing.js'
import { route, taken } from './routes.js'

/**
 * @import { Cursor, CursorPagesEffect, CursorPagesInput, CursorPagesState, Page } from '@pterror/interact-behavior/cursor-pages'
 */
/** @import { IndexedItems } from '@pterror/interact-behavior/indexed-items' */
/** @import { VisibleRanksState } from '@pterror/interact-behavior/visible-ranks' */
/** @import { ItemId, Part, Ref, View } from '@pterror/interact-behavior/view' */
/** @import { ItemsAtValue, LocateValue, Placed, WindowingState } from '@pterror/interact-behavior/windowing' */
/** @import { CommandInput } from './listbox-commands.js' */
/** @import { Layout, Ranks, WindowingOut } from './listbox-windowing.js' */
/** @import { Reply, Result, Route } from './routes.js' */
/** @import { PointerInput } from './run-with-bindings.js' */

/** @typedef {number} i32 */
/** @typedef {number} i53 */

/**
 * An article read: its item, and its accessible name (`''`: none, the host's drawing naming it)
 * @typedef {Readonly<{ item: ItemId, label: string }>} FeedArticle
 */

/**
 * The implementations a feed over the app's data `C`, laid out by data `L`, is wired with; `null` lets that question
 * leave the widget, for the host to answer. `pages` reads the articles a page at a time, from a cursor (`null`: the
 * first page), at most `count` pages at once. `itemsAt` and `locate` answer over the articles read, indexed. `layout`
 * places the articles, and its `measure` is its data with an article measured at a rank to a height
 * @template C, L
 * @typedef {Readonly<{
 *   pages: ((collection: C, from: Cursor | null, count: i53) => readonly Page<FeedArticle>[]) | null,
 *   itemsAt: ((shown: IndexedItems, from: i53, to: i53) => readonly ItemId[]) | null,
 *   locate: ((shown: IndexedItems, item: ItemId) => i53 | null) | null,
 *   layout: Layout<L> & Readonly<{ measure: (layout: L, item: ItemId, rank: i53, height: number) => L }>,
 * }>} FeedImplementations
 */

/**
 * What a feed starts from. `collection` is the app's data its pages are read from in place; `active` the article
 * active at first; `layout` the layout's data; `start`, `end` and `width` the pixels in view along the feed and its
 * width, until the renderer measures them; `overscan` how many screens to draw beyond the view each way. `label` is the
 * feed's accessible name, if it has no visible one; `titled` whether the host draws each article's title (its drawing
 * of the item in the `titles` collection), which then names the article
 * @template C, L
 * @typedef {Readonly<{
 *   collection: C,
 *   active: ItemId | null,
 *   layout: L,
 *   start: number,
 *   end: number,
 *   width: number,
 *   overscan: i53,
 *   label: string | null,
 *   titled: boolean,
 * }>} FeedParams
 */

/**
 * The feed's moves, which bindings give it. `next` and `previous` move focus to the article after the one active or
 * before it (`next` from the last article read, with pages left to read, moves once the next page comes); `after` and
 * `before` move focus out of the feed, to what can take it after the feed or before it; `retry` asks again what failed
 * @typedef {'next' | 'previous' | 'after' | 'before' | 'retry'} FeedCommand
 */

/**
 * What an answer to a question the feed let out holds, by the question: a `pages` question's pages, an `itemsAt`'s
 * items, a `locate`'s rank, a `ranksIn`'s ranks
 * @typedef {readonly Page<FeedArticle>[] | ItemsAtValue | LocateValue | Ranks} AnswerValue
 */

/**
 * The feed's input: a command; pointer input (which the feed leaves to its bindings); the renderer's facts (a part
 * measured: the feed's view, or an article); the time; the app's data when it changes; new parameters; `stop`, which
 * gives up every question out; text input, which the feed has none of; and replies
 * @template C, L
 * @typedef {CommandInput<FeedCommand>
 *   | PointerInput
 *   | Readonly<{ type: 'focused', part: Ref | null }>
 *   | Readonly<{ type: 'scrolled', part: string, item: ItemId | null, x: number, y: number, byPerson: boolean }>
 *   | Readonly<{ type: 'measured', part: string, item: ItemId | null, width: number, height: number }>
 *   | Readonly<{ type: 'time', now: number }>
 *   | Readonly<{ type: 'collection', collection: C }>
 *   | Readonly<{ type: 'params', params: FeedParams<C, L> }>
 *   | Readonly<{ type: 'stop' }>
 *   | Readonly<{ type: 'edited' | 'composing' | 'textSelected' }>
 *   | Reply<AnswerValue>} FeedInput
 */

/**
 * The articles from the page at `from` (`null`: the first), at most `count` pages
 * @typedef {Readonly<{ question: 'pages', id: i53, from: Cursor | null, count: i53 }>} PagesQuestion
 */

/**
 * Focus to move out of the widget, to the first element after it that takes focus in the page's tab order (`forward`)
 * or the last before it: a renderer's operation
 * @typedef {Readonly<{ type: 'focusBeside', forward: boolean }>} FocusBesideEffect
 */

/**
 * A part to scroll by `x` and `y` (in the renderer's units) once the view after it is drawn, not as a person scrolls:
 * a renderer's operation. A shift rather than a place, so a person's scrolling under way is kept
 * @typedef {Readonly<{ type: 'scrollBy', part: Ref, x: number, y: number }>} ScrollByEffect
 */

/**
 * What leaves the feed: the questions it lets out and their cancels (ids are the feed's), focus moved out of it, and
 * the feed scrolled to keep what is in view in place
 * @typedef {WindowingOut | PagesQuestion | Readonly<{ cancel: i53 }> | FocusBesideEffect | ScrollByEffect} FeedEffect
 */

/**
 * What the parts that follow others were last told: the items windowing tracks, and the ranks in view it draws around
 * @typedef {Readonly<{ tracked: readonly ItemId[], ranks: Ranks }>} Told
 */

/**
 * Each part's state: visible ranks and windowing, and the reading of the pages; then the app's data, the articles read
 * and indexed, how many, the layout's data and the pixels in view, the article active,
 * whether a `next` waits for the next page, focus, the questions let out, and what the following parts were last told
 * @template C, L
 * @typedef {Readonly<{
 *   ranks: VisibleRanksState,
 *   windowing: WindowingState,
 *   pages: CursorPagesState<FeedArticle>,
 *   collection: C,
 *   articles: readonly FeedArticle[],
 *   shown: IndexedItems,
 *   runs: readonly never[],
 *   count: i53,
 *   layout: L,
 *   start: number,
 *   end: number,
 *   width: number,
 *   active: ItemId | null,
 *   owed: boolean,
 *   focus: Ref | null,
 *   routes: readonly Route[],
 *   last: i53,
 *   told: Told,
 * }>} FeedState
 */

/** The id of the root part, which is the feed */
const ROOT = 'feed'
/** The id of the articles, one drawn per item */
const ARTICLE = 'article'
/** The collection the host draws articles' content from */
const ITEMS = 'items'
/** The part that asks the pages' questions, in the routes */
const PAGES = 'pages'
/** The id of an article's title, one drawn per item where the host draws titles */
const TITLE = 'title'
/** The collection the host draws articles' titles from */
const TITLES = 'titles'

/**
 * The first article in view, and where its place starts
 * @typedef {Readonly<{ item: ItemId, y: number }>} Anchor
 */

/**
 * @template C, L
 * @param {FeedState<C, L>} state - The state
 * @param {ItemId | null} item - An item
 * @returns {i53} Its rank among the articles read (-1: none)
 */
function rankOf(state, item) {
  return item === null ? -1 : state.articles.findIndex((one) => one.item === item)
}

/**
 * @param {readonly FeedArticle[]} one - Articles
 * @param {readonly FeedArticle[]} other - Articles
 * @returns {boolean} Whether they are the same items with the same names, in the same order
 */
function sameArticles(one, other) {
  return (
    one.length === other.length &&
    one.every((article, at) => {
      const was = other[at] ?? null
      return was !== null && was.item === article.item && was.label === article.label
    })
  )
}

/**
 * The articles read may have changed: they are indexed again, windowing asks again, a `next` waiting for them moves,
 * and an article active no longer read gives way to the first
 * @template C, L
 * @param {FeedImplementations<C, L>} impl - The implementations
 * @param {FeedState<C, L>} state - The state, with the articles now
 * @param {readonly FeedEffect[]} out - Effects so far
 * @returns {Result<FeedState<C, L>, FeedEffect>} The state after
 */
function articlesChanged(impl, state, out) {
  const shown = indexOptions(state.articles.map((one) => ({ disabled: false, id: one.item, label: one.label })))
  const count = state.articles.length
  const laid = { ...state, count, shown }
  const [counted, made] = toRanks(impl, laid, { count, type: 'count' }, out)
  const [windowed, asked] = toWindowing(impl, counted, { type: 'changed' }, made)
  const at = rankOf(windowed, windowed.active)
  const kept = at === -1 ? { ...windowed, active: (windowed.articles[0] ?? null)?.item ?? null } : windowed
  if (!kept.owed) {
    return [kept, asked]
  }
  const next = kept.articles[rankOf(kept, kept.active) + 1] ?? null
  return next === null ? [kept, asked] : [{ ...kept, active: next.item, owed: false }, asked]
}

/**
 * Hands the pages' reading an input: its questions are answered in place or let out, and what it holds becomes the
 * articles
 * @template C, L
 * @param {FeedImplementations<C, L>} impl - The implementations
 * @param {FeedState<C, L>} state - The state
 * @param {CursorPagesInput<FeedArticle>} input - The input
 * @param {readonly FeedEffect[]} out - Effects so far
 * @returns {Result<FeedState<C, L>, FeedEffect>} The state after
 */
function toPages(impl, state, input, out) {
  const [pages, effects] = cursorPages.step(state.pages, input)
  const articles = cursorPages.items(pages)
  const kept = { ...state, pages }
  const [shown, made] =
    sameArticles(articles, state.articles) && cursorPages.ended(pages) === cursorPages.ended(state.pages)
      ? [kept, out]
      : articlesChanged(impl, { ...kept, articles }, out)
  /** @type {Result<FeedState<C, L>, FeedEffect>} */
  const initial = [shown, made]
  return effects.reduce((handled, effect) => pagesEffect(impl, handled[0], effect, handled[1]), initial)
}

/**
 * The pages' reading's effect: a question is answered in place or let out, a cancel reaches the host for one let out
 * @template C, L
 * @param {FeedImplementations<C, L>} impl - The implementations
 * @param {FeedState<C, L>} state - The state
 * @param {CursorPagesEffect} effect - The effect
 * @param {readonly FeedEffect[]} out - Effects so far
 * @returns {Result<FeedState<C, L>, FeedEffect>} The state after
 */
function pagesEffect(impl, state, effect, out) {
  if ('cancel' in effect) {
    const found = state.routes.find((one) => one.module === PAGES && one.inner === effect.cancel) ?? null
    return found === null
      ? [state, out]
      : [{ ...state, routes: state.routes.filter((one) => one.id !== found.id) }, [...out, { cancel: found.id }]]
  }
  const local = impl.pages
  if (local !== null) {
    const value = local(state.collection, effect.from, effect.count)
    return toPages(impl, state, { answer: effect.id, more: false, value }, out)
  }
  const [routed, id] = route(state, PAGES, effect.id)
  return [routed, [...out, { count: effect.count, from: effect.from, id, question: 'pages' }]]
}

/**
 * @template C, L
 * @param {FeedState<C, L>} state - The state
 * @returns {boolean} Whether the reading takes a `more` now: nothing out, its end not read, nothing failed
 */
function reads(state) {
  const { pages } = state
  return !cursorPages.reading(pages) && !cursorPages.ended(pages) && cursorPages.failed(pages) === null
}

/**
 * @template C, L
 * @param {FeedImplementations<C, L>} _impl - The implementations
 * @param {FeedState<C, L>} state - The state, told the command's time
 * @param {CommandInput<FeedCommand>} input - The command
 * @returns {Result<FeedState<C, L>, FeedEffect>} The state after
 */
function commanded(_impl, state, input) {
  const at = rankOf(state, state.active)
  switch (input.command) {
    case 'next': {
      const next = state.articles[at + 1] ?? null
      if (next !== null) {
        return [{ ...state, active: next.item }, []]
      }
      return [{ ...state, owed: at !== -1 && !cursorPages.ended(state.pages) }, []]
    }
    case 'previous': {
      const previous = at > 0 ? (state.articles[at - 1] ?? null) : null
      return previous === null
        ? [{ ...state, owed: false }, []]
        : [{ ...state, active: previous.item, owed: false }, []]
    }
    case 'after':
    case 'before': {
      return [{ ...state, owed: false }, [{ forward: input.command === 'after', type: 'focusBeside' }]]
    }
    case 'retry': {
      return retried(_impl, state)
    }
    default: {
      return [state, []]
    }
  }
}

/**
 * The reading asks again what failed, and windowing asks everything again
 * @template C, L
 * @param {FeedImplementations<C, L>} impl - The implementations
 * @param {FeedState<C, L>} state - The state
 * @returns {Result<FeedState<C, L>, FeedEffect>} The state after
 */
function retried(impl, state) {
  const [ranked, made] = toRanks(impl, state, { type: 'retry' }, [])
  const [windowed, asked] = toWindowing(impl, ranked, { type: 'retry' }, made)
  return toPages(impl, windowed, { type: 'retry' }, asked)
}

/**
 * Every part gives up its questions out
 * @template C, L
 * @param {FeedImplementations<C, L>} impl - The implementations
 * @param {FeedState<C, L>} state - The state
 * @returns {Result<FeedState<C, L>, FeedEffect>} The state after
 */
function stopAll(impl, state) {
  const [windowed, made] = toWindowing(impl, { ...state, owed: false }, { type: 'stop' }, [])
  return toPages(impl, windowed, { type: 'stop' }, made)
}

/**
 * Hands a reply to the part whose question it answers, by its route; a reply to a question not out is dropped
 * @template C, L
 * @param {FeedImplementations<C, L>} impl - The implementations
 * @param {FeedState<C, L>} state - The state
 * @param {Reply<AnswerValue>} input - The reply
 * @returns {Result<FeedState<C, L>, FeedEffect>} The state after
 */
function replied(impl, state, input) {
  const routed = taken(state, input)
  if (routed === null) {
    return [state, []]
  }
  const { found, reply } = routed
  if (ranksReply(found, reply)) {
    return toRanks(impl, routed.state, reply, [])
  }
  if (windowingReply(found, reply)) {
    return toWindowing(impl, routed.state, reply, [])
  }
  if (pagesReply(found, reply)) {
    return toPages(impl, routed.state, reply, [])
  }
  return [state, []]
}

/**
 * Whether a reply is to a question the pages' reading asked (as navigationReply in listbox-navigation.js)
 * @template V
 * @param {Route} found - The route of the question it replies to
 * @param {Reply<V>} _reply - The reply
 * @returns {_reply is Reply<V> & CursorPagesInput<FeedArticle>} Whether the reading asked it
 */
function pagesReply(found, _reply) {
  return found.module === PAGES
}

/**
 * An article measured: the layout holds its height, and the ranks in view are asked again
 * @template C, L
 * @param {FeedImplementations<C, L>} impl - The implementations
 * @param {FeedState<C, L>} state - The state
 * @param {ItemId} item - The article
 * @param {number} height - Its height
 * @returns {Result<FeedState<C, L>, FeedEffect>} The state after
 */
function measuredArticle(impl, state, item, height) {
  const at = rankOf(state, item)
  if (at === -1) {
    return [state, []]
  }
  const layout = impl.layout.measure(state.layout, item, at, height)
  return toRanks(impl, { ...state, layout }, { type: 'relaid' }, [])
}

/**
 * @template C, L
 * @param {FeedImplementations<C, L>} impl - The implementations
 * @param {FeedState<C, L>} state - The state
 * @param {FeedInput<C, L>} input - An input
 * @returns {Result<FeedState<C, L>, FeedEffect>} The state after, before the parts that follow others are told
 */
function stepped(impl, state, input) {
  if ('answer' in input || 'failed' in input || 'ended' in input) {
    return replied(impl, state, input)
  }
  switch (input.type) {
    case 'command': {
      return commanded(impl, state, input)
    }
    case 'focused': {
      const focused = { ...state, focus: input.part }
      const item = input.part === null || input.part.part !== ARTICLE ? null : input.part.item
      return item === null || rankOf(state, item) === -1
        ? [focused, []]
        : [{ ...focused, active: item, owed: false }, []]
    }
    case 'scrolled': {
      if (input.part !== ROOT || input.item !== null) {
        return [state, []]
      }
      const view = { ...state, end: input.y + state.end - state.start, start: input.y }
      return toRanks(impl, view, { end: view.end, start: view.start, type: 'visible' }, [])
    }
    case 'measured': {
      if (input.part === ARTICLE && input.item !== null) {
        return measuredArticle(impl, state, input.item, input.height)
      }
      if (input.part !== ROOT || input.item !== null) {
        return [state, []]
      }
      const view = { ...state, end: state.start + input.height, width: input.width }
      return toRanks(impl, view, { end: view.end, start: view.start, type: 'visible' }, [])
    }
    case 'collection': {
      return toPages(impl, { ...state, collection: input.collection }, { type: 'changed' }, [])
    }
    case 'stop': {
      return stopAll(impl, state)
    }
    case 'params':
    case 'time':
    case 'pointer':
    case 'edited':
    case 'composing':
    case 'textSelected': {
      return [state, []]
    }
    default: {
      return [state, []]
    }
  }
}

/**
 * Tells the parts that follow others what changed in what they follow, until nothing more changes: windowing tracks
 * the article active and draws around the ranks in view, and the next pages are read once the last article read is
 * drawn, the view reaches past it, or a `next` waits for them
 * @template C, L
 * @param {FeedImplementations<C, L>} impl - The implementations
 * @param {FeedState<C, L>} state - The state
 * @param {readonly FeedEffect[]} out - Effects so far
 * @returns {Result<FeedState<C, L>, FeedEffect>} The state after
 */
function follow(impl, state, out) {
  const { told } = state
  /** @type {readonly ItemId[]} */
  const tracked = state.active === null ? [] : [state.active]
  if (tracked.length !== told.tracked.length || (tracked[0] ?? null) !== (told.tracked[0] ?? null)) {
    const [next, made] = toWindowing(
      impl,
      { ...state, told: { ...told, tracked } },
      { items: tracked, type: 'track' },
      out,
    )
    return follow(impl, next, made)
  }
  const ranks = visibleRanks.ranks(state.ranks)
  if (ranks.from !== told.ranks.from || ranks.to !== told.ranks.to) {
    const [next, made] = toWindowing(impl, { ...state, told: { ...told, ranks } }, { ...ranks, type: 'inView' }, out)
    return follow(impl, next, made)
  }
  const lastAt = state.count - 1
  const wants =
    state.owed || ranks.to >= state.count || windowing.drawn(state.windowing).some((placed) => placed.rank === lastAt)
  if (!wants || !reads(state)) {
    return [state, out]
  }
  const [next, made] = toPages(impl, state, { type: 'more' }, out)
  return follow(impl, next, made)
}

/**
 * @template C, L
 * @param {FeedImplementations<C, L>} impl - The implementations
 * @param {FeedState<C, L>} state - The state
 * @returns {Anchor | null} The first article in view and where its place starts, if one is
 */
function anchorOf(impl, state) {
  const { from } = visibleRanks.ranks(state.ranks)
  const article = state.articles[from] ?? null
  return article === null ? null : { item: article.item, y: impl.layout.place(state.layout, from).y }
}

/**
 * Keeps the article that was first in view where it was on the screen: where its place moved, the view moves as far
 * @template C, L
 * @param {FeedImplementations<C, L>} impl - The implementations
 * @param {FeedState<C, L>} state - The state after an input
 * @param {Anchor | null} anchor - The first article in view before it
 * @param {readonly FeedEffect[]} out - Effects so far
 * @returns {Result<FeedState<C, L>, FeedEffect>} The state after
 */
function anchored(impl, state, anchor, out) {
  const rank = anchor === null ? -1 : rankOf(state, anchor.item)
  if (anchor === null || rank === -1) {
    return [state, out]
  }
  const by = impl.layout.place(state.layout, rank).y - anchor.y
  if (by === 0) {
    return [state, out]
  }
  const view = { ...state, end: state.end + by, start: state.start + by }
  /** @type {ScrollByEffect} */
  const scroll = { part: { item: null, part: ROOT }, type: 'scrollBy', x: 0, y: by }
  return toRanks(impl, view, { end: view.end, start: view.start, type: 'visible' }, [...out, scroll])
}

/**
 * @template C, L
 * @param {FeedImplementations<C, L>} impl - The implementations
 * @param {FeedState<C, L>} state - The state
 * @param {FeedInput<C, L>} input - An input
 * @returns {Result<FeedState<C, L>, FeedEffect>} The state after, and what leaves the feed
 */
function step(impl, state, input) {
  const anchor = anchorOf(impl, state)
  const [next, out] = stepped(impl, state, input)
  const [held, made] = anchored(impl, next, anchor, out)
  return follow(impl, held, made)
}

/**
 * @template C, L
 * @param {FeedImplementations<C, L>} impl - The implementations
 * @param {FeedParams<C, L>} params - What it starts from
 * @returns {Result<FeedState<C, L>, FeedEffect>} The first state, reading the first pages
 */
function init(impl, params) {
  const [ranks, asked] = visibleRanks.init({ count: 0, end: params.end, start: params.start })
  /** @type {FeedState<C, L>} */
  const state = {
    active: params.active,
    articles: [],
    collection: params.collection,
    count: 0,
    end: params.end,
    focus: null,
    last: 0,
    layout: params.layout,
    owed: false,
    pages: cursorPages.init({ last: 0 })[0],
    ranks,
    routes: [],
    runs: [],
    shown: indexOptions([]),
    start: params.start,
    told: { ranks: { from: 0, to: 0 }, tracked: [] },
    width: params.width,
    windowing: windowing.init({ overscan: params.overscan })[0],
  }
  /** @type {Result<FeedState<C, L>, FeedEffect>} */
  const initial = [state, []]
  const [ranked, out] = asked.reduce((handled, effect) => ranksEffect(impl, handled[0], effect, handled[1]), initial)
  return follow(impl, ranked, out)
}

/**
 * @template C, L
 * @param {FeedState<C, L>} state - The state
 * @returns {string | null} Why the latest question of any part failed, until it is asked again; `null` if none did
 */
function failed(state) {
  return visibleRanks.failed(state.ranks) ?? windowing.failed(state.windowing) ?? cursorPages.failed(state.pages)
}

/**
 * @template C, L
 * @param {FeedState<C, L>} state - The state
 * @returns {ItemId | null} The article in the page's tab order: the one active, else the first read
 */
function stopOf(state) {
  return rovingStop(
    state.articles.map((one) => one.item),
    state.active,
    null,
  )
}

/**
 * @template C, L
 * @param {FeedImplementations<C, L>} impl - The implementations
 * @param {FeedState<C, L>} state - The state
 * @param {Placed} placed - A drawn article and its rank
 * @param {ItemId | null} stop - The article in the page's tab order
 * @param {boolean} titled - Whether the host draws its title
 * @returns {Part} Its part
 */
function articleOf(impl, state, placed, stop, titled) {
  const { item, rank } = placed
  const label = (state.articles[rank] ?? null)?.label ?? ''
  /** @type {Part} */
  const title = { ...part(TITLE, 'title', item), content: [{ collection: TITLES, item }] }
  return {
    ...part(ARTICLE, 'article', item),
    aria: {
      label: titled || label === '' ? null : label,
      labelledby: titled ? { item, part: TITLE } : null,
      posinset: rank + 1,
      setsize: cursorPages.ended(state.pages) ? state.count : -1,
    },
    content: [...(titled ? [{ part: title }] : []), { collection: ITEMS, item }],
    geometry: { rect: impl.layout.place(state.layout, rank), span: null, translate: null },
    role: 'article',
    states: { active: item === state.active },
    tabindex: rovingTabindex(stop, item),
  }
}

/**
 * The view: the feed, busy while a page is read, holding a part as tall as every article read together and the
 * articles drawn, each where the layout places it; focus on an article moves with the article active. The feed
 * itself takes focus only when it is pressed: a browser that puts a scrolling box in the tab order (Firefox) leaves it
 * out
 * @template C, L
 * @param {FeedImplementations<C, L>} impl - The implementations
 * @param {FeedState<C, L>} state - The state
 * @param {FeedParams<C, L>} params - What it started from: its label, and whether the host draws titles
 * @returns {View} The view
 */
function viewOf(impl, state, params) {
  const stop = stopOf(state)
  /** @type {Part} */
  const sizer = {
    ...part('sizer', 'sizer', null),
    geometry: {
      rect: { height: impl.layout.extent(state.layout, state.count).height, width: 0, x: 0, y: 0 },
      span: null,
      translate: null,
    },
    role: 'none',
  }
  /** @type {Part} */
  const root = {
    ...part(ROOT, 'feed', null),
    aria: {
      busy: cursorPages.reading(state.pages) || windowing.asking(state.windowing),
      label: params.label,
    },
    content: [
      { part: sizer },
      ...windowing.drawn(state.windowing).map((one) => ({ part: articleOf(impl, state, one, stop, params.titled) })),
    ],
    role: 'feed',
    states: { failed: failed(state) !== null, loading: cursorPages.reading(state.pages) },
    tabindex: -1,
  }
  /** @type {Ref | null} */
  const revealed = state.active === null ? null : { item: state.active, part: ARTICLE }
  return { focus: rovingFocus(stop, ARTICLE, state.focus), reveal: revealed, root }
}

/**
 * A feed wired with implementations
 * @template C, L
 * @typedef {Readonly<{
 *   init: (params: FeedParams<C, L>) => Result<FeedState<C, L>, FeedEffect>,
 *   step: (state: FeedState<C, L>, input: FeedInput<C, L>) => Result<FeedState<C, L>, FeedEffect>,
 *   view: (state: FeedState<C, L>, params: FeedParams<C, L>) => View,
 *   active: (state: FeedState<C, L>) => ItemId | null,
 *   articles: (state: FeedState<C, L>) => readonly ItemId[],
 *   drawn: (state: FeedState<C, L>) => readonly Placed[],
 *   ended: (state: FeedState<C, L>) => boolean,
 *   failed: (state: FeedState<C, L>) => string | null,
 * }>} Feed
 */

/**
 * The feed, wired with its implementations
 * @template C, L
 * @param {FeedImplementations<C, L>} implementations - How each question is answered in place (`null`: it leaves the
 *   widget), the layout and its measuring
 * @returns {Feed<C, L>} The widget
 */
function feed(implementations) {
  return {
    active: (state) => state.active,
    articles: (state) => state.articles.map((one) => one.item),
    drawn: (state) => windowing.drawn(state.windowing),
    ended: (state) => cursorPages.ended(state.pages),
    failed,
    init: (params) => init(implementations, params),
    step: (state, input) => step(implementations, state, input),
    view: (state, params) => viewOf(implementations, state, params),
  }
}

export { feed }
