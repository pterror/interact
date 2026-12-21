import { describe, expect, test } from 'bun:test'

import { bindings, defaultTiming } from '@pterror/interact-bindings/bindings'

import { checkPure } from '../../behavior/test/test-purity.js'
import { below, pick } from '../../behavior/test/test-random.js'
import { arrayFeed, arrayFeedImplementations } from '../src/array-feed.js'
import { feedSyntax, feedTables } from '../src/feed-bindings.js'
import { feed } from '../src/feed.js'
import { runWithBindings } from '../src/run-with-bindings.js'

/** @import { Implementation } from '@pterror/interact-behavior/host' */
/** @import { ArrayPages, Page } from '@pterror/interact-behavior/array-pages' */
/** @import { MeasuredRows } from '@pterror/interact-behavior/measured-rows' */
/** @import { ItemId, Part, View } from '@pterror/interact-behavior/view' */
/** @import { FeedArticle, FeedInput, FeedParams } from '../src/feed.js' */
/** @import { RendererInput } from '../src/run-with-bindings.js' */

/** The feed with its pages read by the host */
const hostFeed = feed({ ...arrayFeedImplementations, pages: null })

/**
 * @param {number} count - How many articles
 * @returns {readonly FeedArticle[]} Articles `a0`, `a1`…, each named
 */
function articles(count) {
  return Array.from({ length: count }, (_, at) => ({ item: `a${String(at)}`, label: `Post ${String(at)}` }))
}

/**
 * @param {Partial<FeedParams<ArrayPages<FeedArticle>, MeasuredRows>>} given - What differs from the defaults
 * @returns {FeedParams<ArrayPages<FeedArticle>, MeasuredRows>} The parameters: 25 articles in pages of 5, each taken
 *   as 100 px until measured, 300 px in view
 */
function paramsOf(given = {}) {
  return {
    active: null,
    collection: { items: articles(25), size: 5 },
    end: 300,
    label: 'News',
    layout: { estimate: 100, measured: [] },
    overscan: 0,
    start: 0,
    titled: false,
    width: 400,
    ...given,
  }
}

/**
 * @param {View} view - A view
 * @returns {readonly Part[]} The articles drawn, in order
 */
function articlesIn(view) {
  return view.root.content.flatMap((one) => ('part' in one && one.part.role === 'article' ? [one.part] : []))
}

/**
 * A feed run with its bindings, focus on its first article
 * @param {FeedParams<ArrayPages<FeedArticle>, MeasuredRows>} params - The parameters
 * @param {Readonly<{ [question: string]: Implementation<FeedInput<ArrayPages<FeedArticle>, MeasuredRows>> }>} host -
 *   The host's implementations
 * @param {typeof arrayFeed} widget - The feed, wired
 * @returns {Readonly<{
 *   view: () => View,
 *   effects: unknown[],
 *   key: (pressed: string, mods?: Readonly<{ ctrl?: boolean }>) => void,
 *   send: (input: FeedInput<ArrayPages<FeedArticle>, MeasuredRows>) => void,
 *   input: (input: RendererInput) => boolean,
 *   focused: () => string,
 *   drawn: () => readonly ItemId[],
 * }>} The run
 */
function started(params, host = {}, widget = arrayFeed) {
  /** @type {View[]} */
  const views = []
  /** @type {unknown[]} */
  const effects = []
  const [bound] = bindings.init({ ...defaultTiming, syntax: { ...feedSyntax, mac: false }, tables: feedTables })
  const run = runWithBindings({
    bindings,
    bound,
    effect: (effect) => {
      effects.push(effect)
    },
    implementations: host,
    now: () => 0,
    params,
    schedule: () => () => {},
    view: (view) => {
      views.push(view)
    },
    widget,
  })
  /** @type {() => View} */
  const view = () => {
    const last = views.at(-1)
    if (last === undefined) {
      throw new Error('No view drawn')
    }
    return last
  }
  const first = articlesIn(view())[0]?.item ?? null
  run.input({ part: { item: first, part: 'article' }, type: 'focused' })
  return {
    drawn: () => articlesIn(view()).flatMap((one) => (one.item === null ? [] : [one.item])),
    effects,
    focused: () => {
      const { focus } = view()
      return focus === null ? '' : `${String(focus.item)} ${focus.part}`
    },
    input: run.input,
    key: (pressed, mods = {}) => {
      const ctrl = mods.ctrl ?? false
      for (const type of /** @type {const} */ (['keyDown', 'keyUp'])) {
        run.input({
          alt: false,
          code: pressed,
          ctrl,
          key: pressed,
          meta: false,
          now: 0,
          repeat: false,
          shift: false,
          type,
        })
      }
    },
    send: run.send,
    view,
  }
}

describe('the feed', () => {
  test('is a feed of articles, each with its place and the count once every page is read, the first in the tab order', () => {
    const params = paramsOf({ collection: { items: articles(3), size: 5 } })
    const [state] = arrayFeed.init(params)
    const view = arrayFeed.view(state, params)
    expect(view.root.role).toBe('feed')
    expect(view.root.aria).toEqual({ busy: false, label: 'News' })
    expect(
      articlesIn(view).map((one) => [
        one.item,
        one.aria['posinset'],
        one.aria['setsize'],
        one.aria['label'],
        one.tabindex,
      ]),
    ).toEqual([
      ['a0', 1, 3, 'Post 0', 0],
      ['a1', 2, 3, 'Post 1', -1],
      ['a2', 3, 3, 'Post 2', -1],
    ])
    expect(articlesIn(view)[0]?.content).toEqual([{ collection: 'items', item: 'a0' }])
  })

  test('an article the host draws a title in is named by its title, not its label', () => {
    const params = paramsOf({ collection: { items: articles(2), size: 5 }, titled: true })
    const [state] = arrayFeed.init(params)
    const [first] = articlesIn(arrayFeed.view(state, params))
    expect([first?.aria['label'], first?.aria['labelledby']]).toEqual([null, { item: 'a0', part: 'title' }])
    expect(first?.content.map((one) => ('part' in one ? [one.part.id, one.part.item, one.part.content] : one))).toEqual(
      [['title', 'a0', [{ collection: 'titles', item: 'a0' }]], { collection: 'items', item: 'a0' }],
    )
  })

  test('articles above the view measured taller or shorter scroll the feed as far, so what is in view stays', () => {
    const it = started(paramsOf())
    it.input({ byPerson: true, item: null, part: 'feed', type: 'scrolled', x: 0, y: 250 })
    it.input({ height: 160, item: 'a0', part: 'article', type: 'measured', width: 400 })
    it.input({ height: 80, item: 'a1', part: 'article', type: 'measured', width: 400 })
    // a2 is first in view, from 200 px; a2 itself measured moves nothing above it
    it.input({ height: 130, item: 'a2', part: 'article', type: 'measured', width: 400 })
    expect(it.effects).toEqual([
      { part: { item: null, part: 'feed' }, type: 'scrollBy', x: 0, y: 60 },
      { part: { item: null, part: 'feed' }, type: 'scrollBy', x: 0, y: -20 },
    ])
    expect(articlesIn(it.view()).find((one) => one.item === 'a2')?.geometry?.rect?.y).toBe(240)
  })

  test('articles the app adds above the view scroll the feed as far as they reach', () => {
    const it = started(paramsOf({ collection: { items: articles(5), size: 5 } }))
    it.input({ byPerson: true, item: null, part: 'feed', type: 'scrolled', x: 0, y: 150 })
    it.send({ collection: { items: [{ item: 'new', label: 'New' }, ...articles(5)], size: 5 }, type: 'collection' })
    expect(it.effects).toEqual([{ part: { item: null, part: 'feed' }, type: 'scrollBy', x: 0, y: 100 }])
  })

  test('reads a page at a time, the count unknown until the last, as the last article read comes into view', () => {
    const it = started(paramsOf())
    expect(it.drawn()).toEqual(['a0', 'a1', 'a2'])
    expect(articlesIn(it.view())[0]?.aria['setsize']).toBe(-1)
    it.input({ byPerson: true, item: null, part: 'feed', type: 'scrolled', x: 0, y: 2000 })
    expect(it.drawn().slice(1)).toEqual(['a20', 'a21', 'a22'])
    expect(articlesIn(it.view()).at(-1)?.aria['setsize']).toBe(25)
  })

  test('Page Down and Page Up move focus to the next article and the one before, the tab stop with it', () => {
    const it = started(paramsOf())
    expect(it.focused()).toBe('a0 article')
    it.key('PageDown')
    it.key('PageDown')
    expect(it.focused()).toBe('a2 article')
    expect(articlesIn(it.view()).find((one) => one.tabindex === 0)?.item).toBe('a2')
    it.key('PageUp')
    expect(it.focused()).toBe('a1 article')
    it.key('PageUp')
    it.key('PageUp')
    expect(it.focused()).toBe('a0 article')
  })

  test('focus coming to an article, or a control in it, makes it the one Page Down moves from', () => {
    const it = started(paramsOf())
    it.input({ part: { item: 'a3', part: 'article' }, type: 'focused' })
    it.key('PageDown')
    expect(it.focused()).toBe('a4 article')
  })

  test('Page Down from the last article read waits for the next page, and moves once it comes', () => {
    /** @type {((value: readonly Page<FeedArticle>[]) => void)[]} */
    const waiting = []
    const it = started(
      paramsOf(),
      {
        pages: (question, reply) => {
          const from = typeof question['from'] === 'number' ? question['from'] : 0
          waiting.push((value) => {
            reply({ answer: question.id, more: false, value })
          })
          // The first page comes at once, so the feed has articles to focus
          if (from === 0) {
            waiting.shift()?.([{ cursor: 0, items: articles(2), next: 2 }])
          }
          return undefined
        },
      },
      hostFeed,
    )
    expect(it.drawn()).toEqual(['a0', 'a1'])
    expect(it.view().root.aria['busy']).toBe(true)
    it.key('PageDown')
    it.key('PageDown')
    expect(it.focused()).toBe('a1 article')
    waiting.shift()?.([{ cursor: 2, items: articles(4).slice(2), next: null }])
    expect(it.focused()).toBe('a2 article')
    expect(it.view().root.aria['busy']).toBe(false)
  })

  test('Ctrl with End and Home move focus out of the feed, after it and before it', () => {
    const it = started(paramsOf())
    it.key('End', { ctrl: true })
    it.key('Home', { ctrl: true })
    expect(it.effects).toEqual([
      { forward: true, type: 'focusBeside' },
      { forward: false, type: 'focusBeside' },
    ])
  })

  test('articles are laid out as tall as they are measured, so more or fewer are in view', () => {
    const it = started(paramsOf())
    it.input({ height: 150, item: 'a0', part: 'article', type: 'measured', width: 400 })
    expect(articlesIn(it.view()).map((one) => one.geometry?.rect?.y)).toEqual([0, 150, 250])
    for (const item of it.drawn()) {
      it.input({ height: 300, item, part: 'article', type: 'measured', width: 400 })
    }
    expect(it.drawn()).toEqual(['a0'])
  })

  test('a failed read shows on the feed, and retrying asks again', () => {
    let fail = true
    const it = started(
      paramsOf({ collection: { items: articles(3), size: 5 } }),
      {
        pages: (question, reply) => {
          reply(
            fail
              ? { error: 'offline', failed: question.id }
              : { answer: question.id, more: false, value: [{ cursor: null, items: articles(3), next: null }] },
          )
          return undefined
        },
      },
      hostFeed,
    )
    expect(it.view().root.states['failed']).toBe(true)
    fail = false
    it.send({ command: 'retry', item: null, now: 0, text: '', type: 'command' })
    expect([it.view().root.states['failed'], it.drawn()]).toEqual([false, ['a0', 'a1', 'a2']])
  })

  test('its steps are pure', () => {
    const params = paramsOf()
    const commands = /** @type {const} */ (['next', 'previous', 'after', 'before', 'retry'])
    checkPure(
      arrayFeed,
      () => arrayFeed.init(params),
      /** @type {(draw: () => number) => FeedInput<ArrayPages<FeedArticle>, MeasuredRows>} */
      (draw) =>
        below(draw, 3) === 0
          ? {
              height: 50 + below(draw, 300),
              item: pick(draw, ['a0', 'a1', 'a3', 'gone']),
              part: 'article',
              type: /** @type {const} */ ('measured'),
              width: 400,
            }
          : {
              command: pick(draw, commands),
              item: null,
              now: 0,
              text: '',
              type: /** @type {const} */ ('command'),
            },
      (state) => ({
        active: arrayFeed.active(state),
        articles: arrayFeed.articles(state),
        view: arrayFeed.view(state, params),
      }),
      { inputs: 40, runs: 30 },
    )
  })
})
