/**
 * Menu buttons of a widget's own whose menus are the menus' (menu.js), held in the widget's state and stepped by it,
 * as the toolbar's menu tools and the actions cells of the grid and the treegrid have them. One menu is shown at a
 * time: the menus' collection is the app's (`menus`) with the item whose menu button is pressed (`owner`), and the
 * menus' first menu is that item's submenu, drawn in a popup against the widget's own part for it (the owner part),
 * which stands for the menus' button.
 *
 * The menus' parts are drawn under a namespace of their own (`menus-`: their ids, and the collection their items are
 * drawn from), so a menu item and one of the widget's items are different parts whatever their identities, and a
 * reference from the platform says by its id alone whose part it is. The menus' effects leave the widget as they make
 * them, the questions they ask counted on from the widget's (and the widget's from theirs), so a reply goes to
 * whichever holds its route. An item activated is the menus' `action`, or, in a widget whose own items are activated
 * as `action` (a grid's), `menuAction`, told with the item whose menu it is in.
 */

import { menuCollection, menuOpen, menuStep, menuView } from './menu.js'

/** @import { MenuCommand, MenuEffect, MenuShownCommand, MenuImplementations, MenuInput, MenuParams, MenuState } from './menu.js' */
/** @import { Content, ItemId, Part, Ref } from '@pterror/interact-behavior/view' */
/** @import { Reply, Result } from './routes.js' */

/** @typedef {number} i53 */

/**
 * The menus as they see them: the app's menus `M`, and the item whose menu is the first (`null`: none yet)
 * @template M
 * @typedef {Readonly<{ menus: M, owner: ItemId | null }>} HeldMenus
 */

/**
 * Where a widget draws its menu buttons: the id of its part drawn per item that is one (the owner part); the part
 * focus goes to when the menus give it back to their button: `null` for the owner part itself, or the id of the
 * widget's root part, whose active descendant the owner part is; and whether an item activated is told as
 * `menuAction`, with its owner
 * @typedef {Readonly<{ owner: string, home: string | null, owned: boolean }>} HeldPlace
 */

/**
 * The fields a widget holding menus has: the menus' state, the last question id it counted, and focus
 * @template M, L
 * @typedef {Readonly<{ menu: MenuState<HeldMenus<M>, L>, last: i53, focus: Ref | null }>} HeldMenuParts
 */

/**
 * A move of the menu shown, which goes to the menus as the move it names (MENU_MOVES)
 * @typedef {'menuNext' | 'menuPrevious' | 'menuFirst' | 'menuLast' | 'menuPick' | 'menuActivate' | 'menuToggle'
 *   | 'menuInto' | 'menuOut' | 'menuClose' | 'menuType'} HeldMenuCommand
 */

/**
 * An item of an owner's menu activated, for the app: `item` the owner, `action` the menu's item
 * @typedef {Readonly<{ type: 'menuAction', item: ItemId, action: ItemId }>} MenuActionEffect
 */

/**
 * What leaves a widget from its menus
 * @typedef {MenuEffect | MenuActionEffect} HeldMenuEffect
 */

/** The namespace of the menus' parts' ids and collections: no widget holding them begins an id of its own with it */
const MENUS = 'menus-'
/** The menus' button, which the widget draws as the owner part */
const TRIGGER = 'trigger'
/** The collection the host draws the menus' items' content from */
const heldMenuItems = `${MENUS}${menuCollection}`

/**
 * The menus' move each of the widget's menu moves names
 * @type {Readonly<Record<HeldMenuCommand, MenuShownCommand>>}
 */
const MENU_MOVES = {
  menuActivate: 'activate',
  menuClose: 'close',
  menuFirst: 'first',
  menuInto: 'into',
  menuLast: 'last',
  menuNext: 'next',
  menuOut: 'out',
  menuPick: 'pick',
  menuPrevious: 'previous',
  menuToggle: 'toggle',
  menuType: 'type',
}

/**
 * @param {string} command - A widget's command
 * @returns {MenuCommand | null} The menus' move it names, if it is one of theirs
 */
function heldMenuMove(command) {
  /** @type {Readonly<Record<string, MenuShownCommand>>} */
  const moves = MENU_MOVES
  return Object.hasOwn(moves, command) ? (moves[command] ?? null) : null
}

/**
 * @template M, L
 * @param {HeldMenuParts<M, L>} state - The state
 * @returns {boolean} Whether a menu is shown
 */
function heldMenuOpen(state) {
  return menuOpen(state.menu)
}

/**
 * Whether an item has a menu button: its menu has items, as a `menu` holds at least one, so a button that would open
 * nothing isn't drawn
 * @template M, L
 * @param {MenuImplementations<HeldMenus<M>, L>} impl - The menus' implementations
 * @param {HeldMenuParts<M, L>} state - The state
 * @param {ItemId} owner - The item
 * @returns {boolean} Whether its menu has items
 */
function heldMenuOffered(impl, state, owner) {
  return impl.size(impl.level({ menus: state.menu.collection.menus, owner }, null)) > 0
}

/**
 * @template M, L
 * @param {HeldMenuParts<M, L>} state - The state
 * @returns {ItemId | null} The item whose menu is shown, if one is
 */
function heldMenuShown(state) {
  return menuOpen(state.menu) ? state.menu.collection.owner : null
}

/**
 * A part the platform names, as the menus name it: a part of theirs, by the namespace of their parts' ids, and the
 * owner part of the item whose menu is shown, or the widget's root where that is the owner part's home, as their
 * button
 * @template M, L
 * @param {HeldMenuParts<M, L>} state - The state
 * @param {HeldPlace} place - Where the widget draws its menu buttons
 * @param {string | null} id - The part's id
 * @param {ItemId | null} item - Its item
 * @returns {Ref | null} The part as the menus name it, if it is theirs
 */
function heldMenusRef(state, place, id, item) {
  if (id === null) {
    return null
  }
  if (id.startsWith(MENUS)) {
    return { item, part: id.slice(MENUS.length) }
  }
  const { owner } = state.menu.collection
  const button = (id === place.owner && item !== null && item === owner) || (id === place.home && item === null)
  return button && owner !== null ? { item: null, part: TRIGGER } : null
}

/**
 * A reference of the menus' as the widget draws it: their button is the owner part
 * @param {Ref} ref - A part of the menus'
 * @param {HeldPlace} place - Where the widget draws its menu buttons
 * @param {ItemId | null} owner - The item whose menu is shown
 * @returns {Ref} The part as the widget draws it
 */
function widgetRef(ref, place, owner) {
  return ref.part === `${MENUS}${TRIGGER}` ? { item: owner, part: place.owner } : ref
}

/**
 * One of the menus' effects leaving the widget: an item activated is told as the owner's where the place says
 * @template M, L
 * @template {HeldMenuParts<M, L>} S
 * @template E
 * @param {HeldPlace} place - Where the widget draws its menu buttons
 * @param {S} state - The state
 * @param {MenuEffect} effect - The effect
 * @param {readonly (E | HeldMenuEffect)[]} out - Effects so far
 * @returns {Result<S, E | HeldMenuEffect>} The state, and the effects after
 */
function heldEffect(place, state, effect, out) {
  if (place.owned && 'type' in effect && effect.type === 'action') {
    const { owner } = state.menu.collection
    return owner === null ? [state, out] : [state, [...out, { action: effect.item, item: owner, type: 'menuAction' }]]
  }
  return [state, [...out, effect]]
}

/**
 * Hands the menus an input. Their questions and the widget's share one count of ids; focus they give back to their
 * button goes to the owner part's home
 * @template M, L
 * @template {HeldMenuParts<M, L>} S
 * @template E
 * @param {MenuImplementations<HeldMenus<M>, L>} impl - The menus' implementations
 * @param {HeldPlace} place - Where the widget draws its menu buttons
 * @param {S} state - The state
 * @param {MenuInput<HeldMenus<M>>} input - The input
 * @param {readonly (E | HeldMenuEffect)[]} out - Effects so far
 * @returns {Result<S, E | HeldMenuEffect>} The state after
 */
function toHeldMenus(impl, place, state, input, out) {
  const [menu, made] = menuStep(impl, { ...state.menu, last: state.last }, input)
  const { owner } = menu.collection
  const closing = menuOpen(state.menu) && !menuOpen(menu)
  const home = closing && (menu.focus?.part ?? '') === TRIGGER
  /** @type {Ref | null} */
  const back = place.home === null ? { item: owner, part: place.owner } : { item: null, part: place.home }
  const next = { ...state, focus: home ? back : state.focus, last: menu.last, menu }
  /** @type {Result<S, E | HeldMenuEffect>} */
  const initial = [next, out]
  return made.reduce((handled, effect) => heldEffect(place, handled[0], effect, handled[1]), initial)
}

/**
 * Opens an item's menu, or closes it, as its own button would: by `move`, the menus' button the owner part
 * @template M, L
 * @template {HeldMenuParts<M, L>} S
 * @template E
 * @param {MenuImplementations<HeldMenus<M>, L>} impl - The menus' implementations
 * @param {HeldPlace} place - Where the widget draws its menu buttons
 * @param {S} state - The state
 * @param {ItemId} owner - The item
 * @param {MenuCommand} move - `press`, `openFirst` or `openLast`
 * @param {readonly (E | HeldMenuEffect)[]} out - Effects so far
 * @returns {Result<S, E | HeldMenuEffect>} The state after
 */
function openHeldMenu(impl, place, state, owner, move, out) {
  const own = state.menu.collection
  if (own.owner === owner) {
    return toHeldMenus(impl, place, state, { command: move, item: null, now: 0, text: '', type: 'command' }, out)
  }
  const [closed, made] = toHeldMenus(impl, place, state, { part: null, type: 'focused' }, out)
  const [moved, more] = toHeldMenus(impl, place, closed, { collection: { ...own, owner }, type: 'collection' }, made)
  return toHeldMenus(impl, place, moved, { command: move, item: null, now: 0, text: '', type: 'command' }, more)
}

/**
 * @template M
 * @param {HeldMenus<M>} collection - The menus, and the item whose menu is the first
 * @param {readonly ItemId[]} checked - The items checked
 * @param {'ltr' | 'rtl'} direction - The writing direction
 * @param {number} pause - How long typed text is kept for typeahead (ms)
 * @returns {MenuParams<HeldMenus<M>>} The menus' parameters: a menu button's, named by the owner part
 */
function heldMenuParams(collection, checked, direction, pause) {
  return { bar: false, checked, collection, direction, label: null, namespace: MENUS, pause }
}

/**
 * The menus' first menu as the widget draws it: named by the owner part, and against it
 * @param {Part} held - A menu
 * @param {Ref} own - The owner part
 * @returns {Part} It, the first named by the owner part and placed against it
 */
function ownedMenuPart(held, own) {
  const { popup } = held
  if (held.item !== null || popup === null) {
    return held
  }
  return { ...held, aria: { ...held.aria, labelledby: own }, popup: { ...popup, anchor: own } }
}

/**
 * The menus shown as the widget draws them, with where they take focus and what they reveal
 * @typedef {Readonly<{ popups: readonly Content[], focus: Ref | null, reveal: Ref | null }>} HeldMenuView
 */

/**
 * @template M, L
 * @param {MenuImplementations<HeldMenus<M>, L>} impl - The menus' implementations
 * @param {HeldMenuParts<M, L>} state - The state
 * @param {HeldPlace} place - Where the widget draws its menu buttons
 * @param {MenuParams<HeldMenus<M>>} params - The menus' parameters
 * @returns {HeldMenuView} The menus shown, each against what opens it, the first against the owner part; focus in
 *   them while they have it, and what they reveal
 */
function heldMenuView(impl, state, place, params) {
  const { owner } = state.menu.collection
  if (owner === null) {
    return { focus: null, popups: [], reveal: null }
  }
  const view = menuView(impl, state.menu, params)
  /** @type {Ref} */
  const own = { item: owner, part: place.owner }
  /** @type {readonly Content[]} */
  const popups = view.root.content.flatMap((one) =>
    'part' in one && one.part.id !== `${MENUS}${TRIGGER}` ? [{ part: ownedMenuPart(one.part, own) }] : [],
  )
  const open = menuOpen(state.menu)
  return {
    focus: open && view.focus !== null ? widgetRef(view.focus, place, owner) : null,
    popups,
    reveal: open && view.reveal !== null ? widgetRef(view.reveal, place, owner) : null,
  }
}

/**
 * @param {Reply<unknown>} reply - A reply
 * @returns {i53} The question it replies to
 */
function repliedTo(reply) {
  if ('answer' in reply) {
    return reply.answer
  }
  return 'failed' in reply ? reply.failed : reply.ended
}

/**
 * Whether a reply is to a question of the menus'. Their routes say so; that the reply then has the shape of their
 * answers is the protocol's (an answer answers the question of its id)
 * @template M, L, V
 * @param {HeldMenuParts<M, L>} state - The state
 * @param {Reply<V>} reply - A reply
 * @returns {reply is Reply<V> & Reply<ItemId | null>} Whether it replies to a question of the menus'
 */
function heldMenuReply(state, reply) {
  const id = repliedTo(reply)
  return state.menu.routes.some((one) => one.id === id)
}

export {
  MENUS,
  heldMenuItems,
  heldMenuMove,
  heldMenuOffered,
  heldMenuOpen,
  heldMenuParams,
  heldMenuReply,
  heldMenuShown,
  heldMenuView,
  heldMenusRef,
  openHeldMenu,
  toHeldMenus,
}
