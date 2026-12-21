/**
 * A drag shared between ready widgets, as dnd-kit's `DndContext` and react-beautiful-dnd's `DragDropContext` share
 * one between sortable containers: the host makes one context and gives it to each widget taking part (its
 * `dragContext`), each known by the identity of the container it is (its `container`). The widgets stay apart; the
 * context holds the one drag session (behavior's shared-drag.js) and tells each widget taking part whenever it
 * changes, so the widget the item is over draws its items moved aside and the one it came from draws it gone, from
 * the same record. While a drag is under way, the pointer is told to every widget, with what of it is under it, so
 * each says where in it the item would land: the widget it started in has the pointer captured, so the others hear
 * nothing of it from the page, and what is under a captured pointer there is the item dragged itself, drawn following
 * it, which the context looks past.
 *
 * An item moved from one container to another, by a drop or by a key, is told to the app once as a whole (`onMove`),
 * then as its two sides: each widget's side of it (the item gone from one, come into the other) is a change to its own
 * `items`, told and held as any change to them is, until its next `items` (or its own, where the app gives none) says
 * whether it was taken. An app keeping both containers' items in one store takes the move; one keeping each
 * container's items apart takes the sides. Where the app holds the move until a promise settles (`change.wait`), both
 * sides are held with it. A key moving an item to the next container or the one before takes the containers in the
 * page's order.
 *
 * The context runs the session it is given (behavior's `sharedDrag`, `dragContext(sharedDrag, { onMove })`), as a
 * component runs the widget it is given: the renderer imports no module of behavior's but the view and the host.
 */

/** @import { ItemId } from '@pterror/interact-behavior/view' */
/** @import { Change } from './component.js' */
/** @import { Hit } from './platform.js' */

/**
 * How big an item is drawn, in CSS pixels
 * @typedef {Readonly<{ width: number, height: number }>} Size
 */

/**
 * The drag under way, as the session says it: the item, the container it began in, its label and whether it is
 * disabled, how big it is drawn (`null`: not measured), and where it would land (`null`: over no container)
 * @typedef {Readonly<{
 *   item: ItemId,
 *   from: ItemId,
 *   label: string,
 *   disabled: boolean,
 *   size: Size | null,
 *   over: Readonly<{ container: ItemId, target: ItemId | null, after: boolean }> | null,
 * }>} Session
 */

/**
 * What a container says to the session (behavior's shared-drag.js says what each means)
 * @typedef {Readonly<{
 *   type: 'start',
 *   container: ItemId,
 *   item: ItemId,
 *   label: string,
 *   disabled: boolean,
 *   size: Size | null,
 * }>
 *   | Readonly<{ type: 'over', container: ItemId, target: ItemId | null, after: boolean }>
 *   | Readonly<{ type: 'out' | 'drop' | 'end', container: ItemId }>
 *   | Readonly<{
 *     type: 'send',
 *     container: ItemId,
 *     way: number,
 *     item: ItemId,
 *     label: string,
 *     disabled: boolean,
 *   }>
 *   | Readonly<{ type: 'containers', order: readonly ItemId[] }>} SharedDragInput
 */

/**
 * An item moved from one container to another, as the session makes it
 * @typedef {Readonly<{
 *   type: 'transfer',
 *   id: number,
 *   item: ItemId,
 *   label: string,
 *   disabled: boolean,
 *   from: ItemId,
 *   to: ItemId,
 *   target: ItemId | null,
 *   after: boolean,
 *   focus: boolean,
 * }>} Transfer
 */

/**
 * What the context tells each widget taking part: the session whenever it changes, the pointer while a drag is under
 * way with what of the widget is under it, and an item moved out of it or into it
 * @typedef {Readonly<{ type: 'session', session: Session | null }>
 *   | Readonly<{ type: 'dragPointer' } & Hit>
 *   | Readonly<{ type: 'transferred', transfer: Transfer }>} SharedDragTold
 */

/**
 * The session a context runs, over its state `S`: behavior's `sharedDrag`
 * @template S
 * @typedef {Readonly<{
 *   init: (params: Readonly<{ last: number }>) => readonly [S, readonly Transfer[]],
 *   step: (state: S, input: SharedDragInput) => readonly [S, readonly Transfer[]],
 *   session: (state: S) => Session | null,
 * }>} SharedDrag
 */

/**
 * An item moved from one container to another: next to `target` there (`null`: at its end), after it or before it
 * @typedef {Readonly<{ item: ItemId, from: ItemId, to: ItemId, target: ItemId | null, after: boolean }>} Move
 */

/**
 * A widget taking part: the container it is, if it is one now; telling it the context's input; what of it is under a
 * point in the viewport, looking past what `past` says (another widget's item dragged over it) and its own item
 * dragged (`dragged`); and the element it is drawn in, by which it is placed in the page's order and told apart from other widgets
 * @typedef {Readonly<{
 *   container: () => ItemId | null,
 *   send: (input: SharedDragTold) => void,
 *   hit: (x: number, y: number, past: (element: Element) => boolean, dragged: ItemId | null) => Hit,
 *   element: () => Element | null,
 * }>} Participant
 */

/**
 * The context, as a component takes it: a widget joins (until the function it gives back is called), says what it
 * sees, and hands over its side of a move told to the app (by the move's id) as its change to its `items`
 * @typedef {Readonly<{
 *   join: (participant: Participant) => () => void,
 *   say: (message: SharedDragInput) => void,
 *   side: (transfer: number, change: Change) => void,
 * }>} DragContext
 */

/**
 * @param {Element} one - An element
 * @param {Element} other - Another
 * @returns {boolean} Whether `one` holds `other`, across shadow roots
 */
function holdsComposed(one, other) {
  /** @type {Node | null} */
  let at = other
  while (at !== null) {
    if (at === one) {
      return true
    }
    /** @type {Node | null} */
    const root = at.parentNode === null ? at.getRootNode() : null
    at = root instanceof ShadowRoot ? root.host : at.parentNode
  }
  return false
}

/**
 * Makes a drag context
 * @template S
 * @param {SharedDrag<S>} sharedDrag - The session it runs: behavior's `sharedDrag`
 * @param {Readonly<{ onMove?: ((move: Move, change: Change) => void) | undefined }>} [options] - Who is told of each
 *   item moved from one container to another
 * @returns {DragContext} The context
 */
function dragContext(sharedDrag, options = {}) {
  let [state] = sharedDrag.init({ last: 0 })
  /** @type {Set<Participant>} */
  const participants = new Set()
  /**
   * What the app held each move on, by its id, and how many of its sides told to widgets are still to come; a move it
   * didn't hold isn't kept
   * @type {Map<number, Readonly<{ until: PromiseLike<unknown>, sides: number }>>}
   */
  const held = new Map()
  /** @type {SharedDragInput[]} */
  const said = []
  let draining = false
  /** @type {Document | null} */
  let listening = null

  /**
   * @param {ItemId} container - A container
   * @returns {Participant | null} The widget that is it
   */
  const find = (container) => [...participants].find((one) => one.container() === container) ?? null

  /**
   * The pointer moved while a drag is under way: each widget is told what of it is under it, the one it started in
   * looking past the item dragged, which is drawn following the pointer
   * @param {Event} event - The move
   * @returns {void}
   */
  const moved = (event) => {
    const session = sharedDrag.session(state)
    if (!(event instanceof PointerEvent) || session === null) {
      return
    }
    const roots = [...participants].flatMap((one) => {
      const element = one.element()
      return element === null ? [] : [element]
    })
    for (const one of participants) {
      const own = one.element()
      const dragged = one.container() === session.from ? session.item : null
      /**
       * @param {Element} element - An element under the pointer
       * @returns {boolean} Whether it is another widget's, so looked past
       */
      const past = (element) => roots.some((root) => root !== own && holdsComposed(root, element))
      one.send({ type: 'dragPointer', ...one.hit(event.clientX, event.clientY, past, dragged) })
    }
  }

  /**
   * Hears the pointer from the page while a drag is under way, and no longer once none is
   * @returns {void}
   */
  const listen = () => {
    const session = sharedDrag.session(state)
    const from = session === null ? null : find(session.from)
    const document = from?.element()?.ownerDocument ?? null
    if (document === listening) {
      return
    }
    listening?.removeEventListener('pointermove', moved)
    document?.addEventListener('pointermove', moved)
    listening = document
  }

  /**
   * @returns {SharedDragInput} The containers taking part, in the page's order
   */
  const containers = () => {
    const order = [...participants]
      .flatMap((one) => {
        const element = one.element()
        const container = one.container()
        return element === null || container === null ? [] : [{ container, element }]
      })
      .toSorted(
        (/** @type {Readonly<{ element: Element }>} */ one, /** @type {Readonly<{ element: Element }>} */ other) =>
          one.element.compareDocumentPosition(other.element) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1,
      )
    return {
      order: order.map((/** @type {Readonly<{ container: ItemId }>} */ one) => one.container),
      type: 'containers',
    }
  }

  /**
   * A move: told to the app, then to the widgets on its two sides, whose changes to their `items` it holds as the app
   * held it
   * @param {Transfer} transfer - The move
   * @returns {void}
   */
  const transferred = (transfer) => {
    /** @type {{ until: PromiseLike<unknown> | null }} */
    const asked = { until: null }
    let open = true
    const { after, from, item, target, to } = transfer
    options.onMove?.(
      { after, from, item, target, to },
      {
        wait: (promise) => {
          if (open && asked.until === null) {
            asked.until = promise
          }
        },
      },
    )
    open = false
    const sides = [from, to].flatMap((container) => {
      const one = find(container)
      return one === null ? [] : [one]
    })
    // Kept for the sides told, so a side no widget takes leaves nothing kept
    if (asked.until !== null && sides.length > 0) {
      held.set(transfer.id, { sides: sides.length, until: asked.until })
    }
    for (const one of sides) {
      one.send({ transfer, type: 'transferred' })
    }
  }

  /**
   * @param {SharedDragInput} message - What a widget said
   * @returns {void}
   */
  const take = (message) => {
    const before = sharedDrag.session(state)
    if (message.type === 'send') {
      ;[state] = sharedDrag.step(state, containers())
    }
    const [next, transfers] = sharedDrag.step(state, message)
    state = next
    const session = sharedDrag.session(state)
    if (session !== before) {
      for (const one of participants) {
        one.send({ session, type: 'session' })
      }
      listen()
    }
    for (const transfer of transfers) {
      transferred(transfer)
    }
  }

  return {
    join: (participant) => {
      participants.add(participant)
      participant.send({ session: sharedDrag.session(state), type: 'session' })
      return () => {
        participants.delete(participant)
        const session = sharedDrag.session(state)
        const container = participant.container()
        if (session !== null && container !== null && session.from === container) {
          take({ container, type: 'end' })
        }
      }
    },
    say: (message) => {
      said.push(message)
      if (draining) {
        return
      }
      draining = true
      try {
        for (let next = said.shift(); next !== undefined; next = said.shift()) {
          take(next)
        }
      } finally {
        draining = false
      }
    },
    side: (transfer, change) => {
      const kept = held.get(transfer)
      if (kept === undefined) {
        return
      }
      change.wait(kept.until)
      if (kept.sides > 1) {
        held.set(transfer, { ...kept, sides: kept.sides - 1 })
      } else {
        held.delete(transfer)
      }
    },
  }
}

export { dragContext }
