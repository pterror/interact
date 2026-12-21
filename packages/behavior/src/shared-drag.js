/**
 * One drag across several containers, the multiple-containers model of dnd-kit's `DndContext` and
 * react-beautiful-dnd's `DragDropContext`: the session that every container taking part sees, which the host holds
 * and tells each of them whenever it changes, so the container the item is over draws its items moved aside and the
 * one it came from draws it gone from its place, from one record. The containers stay apart; each says what it sees,
 * in its own terms:
 *
 * - the container whose item's drag has begun says so (`start`), with what another container needs to draw the item
 *   (its label, whether it is disabled, how big it is drawn);
 * - a container the pointer is over says where in it the item would land (`over`), and one it has left says so
 *   (`out`);
 * - the container the drag began in lets it go (`drop`), or calls it off (`end`). A drop over another container is a
 *   transfer: one move, from one container to the other, which the app settles. A drop over the container it began
 *   in, or over none, is that container's own (a reorder) or nothing;
 * - `send` moves an item with no drag to the end of the next container or the one before, as a key moving a tab into
 *   the next group does (VS Code's "Move Editor into Next Group"), in the order the host last gave the containers in
 *   (`containers`: the page's, for the DOM's). There is none past either end.
 *
 * A container is named by the identity the app gives it, opaque as an item's.
 */

/** @typedef {number} i32 */
/** @typedef {number} i53 */

/**
 * An item's or a container's identity. Opaque: compared with `===`, never read into
 * @typedef {string | number} ItemId
 */

/**
 * How big the item is drawn, in the renderer's units
 * @typedef {Readonly<{ width: number, height: number }>} Size
 */

/**
 * Where the item would land: in which container, next to which of its items (`null`: it has none), and after it
 * @typedef {Readonly<{ container: ItemId, target: ItemId | null, after: boolean }>} Over
 */

/**
 * The drag under way: the item, the container it began in, its label and whether it is disabled, how big it is drawn
 * (`null`: not measured), and where it would land (`null`: over no container)
 * @typedef {Readonly<{
 *   item: ItemId,
 *   from: ItemId,
 *   label: string,
 *   disabled: boolean,
 *   size: Size | null,
 *   over: Over | null,
 * }>} Session
 */

/**
 * What the containers say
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
 *     way: i32,
 *     item: ItemId,
 *     label: string,
 *     disabled: boolean,
 *   }>
 *   | Readonly<{ type: 'containers', order: readonly ItemId[] }>} SharedDragInput
 */

/**
 * An item moved from one container to another, next to `target` there (`null`: at its end) or after it, by a drop or
 * a key (`focus`: focus goes with it), with its label and whether it is disabled; `id` tells transfers apart
 * @typedef {Readonly<{
 *   type: 'transfer',
 *   id: i53,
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
 * What of a container is under a point: the part and item (`null`: none, the point being outside it), the point from
 * the container's start edges, and the box of the item's outermost part, from there too (`null`: no item), in the
 * renderer's units
 * @typedef {Readonly<{
 *   part: string | null,
 *   item: ItemId | null,
 *   x: number,
 *   y: number,
 *   box: Readonly<{ x: number, y: number, width: number, height: number }> | null,
 * }>} Hit
 */

/**
 * What the host tells each container taking part: the session whenever it changes; while a drag is under way, the
 * pointer, with what of the container is under it (in the one it began in, past the item dragged, which is drawn
 * following the pointer); and an item moved out of it or into it
 * @typedef {Readonly<{ type: 'session', session: Session | null }>
 *   | Readonly<{
 *     type: 'dragPointer',
 *     part: string | null,
 *     item: ItemId | null,
 *     x: number,
 *     y: number,
 *     box: Readonly<{ x: number, y: number, width: number, height: number }> | null,
 *   }>
 *   | Readonly<{ type: 'transferred', transfer: Transfer }>} SharedDragTold
 */

/**
 * The drag under way, if any, the containers in order, and the id of the last transfer
 * @typedef {Readonly<{ session: Session | null, order: readonly ItemId[], last: i53 }>} SharedDragState
 */

/** @typedef {readonly [SharedDragState, readonly Transfer[]]} SharedDragResult */

/**
 * @param {Readonly<{ last: i53 }>} params - The id of the last transfer made before (0 for none): ids go on from it
 * @returns {SharedDragResult} No drag under way
 */
function init(params) {
  return [{ last: params.last, order: [], session: null }, []]
}

/**
 * @param {SharedDragState} state - The state
 * @param {SharedDragInput} input - What a container says
 * @returns {SharedDragResult} The state after, and the transfer a drop or a send makes
 */
function step(state, input) {
  const now = state.session
  switch (input.type) {
    case 'start': {
      const { container, disabled, item, label, size } = input
      return [{ ...state, session: { disabled, from: container, item, label, over: null, size } }, []]
    }
    case 'over': {
      if (now === null) {
        return [state, []]
      }
      const { after, container, target } = input
      return [{ ...state, session: { ...now, over: { after, container, target } } }, []]
    }
    case 'out': {
      const over = now === null ? null : now.over
      if (now === null || over === null || over.container !== input.container) {
        return [state, []]
      }
      return [{ ...state, session: { ...now, over: null } }, []]
    }
    case 'drop': {
      if (now === null || now.from !== input.container) {
        return [state, []]
      }
      const { over } = now
      if (over === null || over.container === now.from) {
        return [{ ...state, session: null }, []]
      }
      const id = state.last + 1
      return [
        { ...state, last: id, session: null },
        [
          {
            after: over.after,
            disabled: now.disabled,
            focus: false,
            from: now.from,
            id,
            item: now.item,
            label: now.label,
            target: over.target,
            to: over.container,
            type: 'transfer',
          },
        ],
      ]
    }
    case 'end': {
      return now === null || now.from !== input.container ? [state, []] : [{ ...state, session: null }, []]
    }
    case 'containers': {
      return [{ ...state, order: input.order }, []]
    }
    case 'send': {
      const at = state.order.indexOf(input.container)
      const to = at === -1 ? null : (state.order[at + (input.way < 0 ? -1 : 1)] ?? null)
      if (to === null) {
        return [state, []]
      }
      const id = state.last + 1
      const { container, disabled, item, label } = input
      return [
        { ...state, last: id },
        [{ after: true, disabled, focus: true, from: container, id, item, label, target: null, to, type: 'transfer' }],
      ]
    }
    default: {
      return [state, []]
    }
  }
}

/**
 * @param {SharedDragState} state - The state
 * @returns {Session | null} The drag under way, if any
 */
function session(state) {
  return state.session
}

const sharedDrag = { init, session, step }

export { sharedDrag }
