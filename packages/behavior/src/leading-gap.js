/**
 * A Gap for a row or column of items, by the dragged item's leading edge: it takes slot n as soon as its leading edge,
 * in the direction it travels, enters the item that holds slot n. Travelling on, the leading edge is its end, and it
 * enters an item when it passes that item's start as laid out with the dragged item before it; travelling back it is
 * its start, entering an item when it passes that item's end as laid out with the dragged item after it. The direction
 * turns only once the pointer comes back further than `turn` from the furthest point it reached; until then the slot
 * is the one that furthest point gave, so smaller moves back change nothing.
 *
 * Items are taken where they are laid out, so items drawn elsewhere (moved aside, following the pointer) don't move the
 * gaps. The dragged item is taken to be where it was drawn at the drag's first question (part-way through settling, if
 * it was), moved as far as the pointer since; so when the items move under it (a scroll, items added or taken out) it
 * keeps to the pointer.
 *
 * It remembers the drag between questions: each answer comes with the memory to ask the next question of the same drag
 * with.
 */

/** @typedef {number} i53 */

/**
 * An item's identity. Opaque: compared with `===`, never read into
 * @typedef {string | number} ItemId
 */

/**
 * A point, in the renderer's units
 * @typedef {Readonly<{ x: number, y: number }>} Point
 */

/**
 * The fields of a Gap question: `drag` tells drags apart, `item` is the dragged item, `from` where it was pressed
 * @typedef {Readonly<{ drag: i53, item: ItemId, from: Point, point: Point }>} GapAsk
 */

/**
 * Where an item is laid out along the row: its start and size, in the point's units
 * @typedef {Readonly<{ item: ItemId, start: number, size: number }>} Extent
 */

/**
 * The items in order; which way they run, across (`x`) or down (`y`); how far back the pointer comes before the
 * direction turns; and how far the dragged item is drawn from where it is laid out now, read at a drag's first
 * question
 * @typedef {Readonly<{ items: readonly Extent[], axis: 'x' | 'y', turn: number, shift: number }>} Row
 */

/**
 * A direction of travel along the row: -1 back, 1 on, 0 not yet either
 * @typedef {-1 | 0 | 1} Direction
 */

/**
 * A drag as far as the questions so far tell: where the dragged item was laid out and how far it was drawn from there
 * at the first question; the direction of travel; and the furthest offset from the press reached that way since it last
 * turned
 * @typedef {Readonly<{ drag: i53, start: number, grabbed: number, direction: Direction, furthest: number }>} LeadingMemory
 */

/**
 * Next to `target`, after it or before it
 * @typedef {Readonly<{ target: ItemId, after: boolean }>} ListLanding
 */

/**
 * @typedef {Readonly<{ landing: ListLanding | null, memory: LeadingMemory | null }>} LeadingAnswer
 */

/**
 * This Gap: a drag of a `row` lands by its leading edge, remembering the drag from the last answer
 * @typedef {(row: Row, memory: LeadingMemory | null, ask: GapAsk) => LeadingAnswer} Gap
 */

/**
 * The direction of travel once the pointer is `offset` from the press
 * @param {LeadingMemory} memory - The drag before
 * @param {number} offset - How far from the press, along the row
 * @param {number} turn - How far back before it turns
 * @returns {LeadingMemory} The drag now
 */
function travelled(memory, offset, turn) {
  if (memory.direction === 0) {
    return offset === 0 ? memory : { ...memory, direction: offset > 0 ? 1 : -1, furthest: offset }
  }
  if ((offset - memory.furthest) * memory.direction > 0) {
    return { ...memory, furthest: offset }
  }
  if ((memory.furthest - offset) * memory.direction > turn) {
    return { ...memory, direction: memory.direction > 0 ? -1 : 1, furthest: offset }
  }
  return memory
}

/**
 * The slot the dragged item holds, as an index among the other items
 * @param {readonly Extent[]} items - The items, in order
 * @param {i53} from - The dragged item's index
 * @param {number} offset - How far the dragged item is drawn from where it is laid out
 * @param {Direction} direction - Which way it travels
 * @returns {i53} The slot
 */
function slotAt(items, from, offset, direction) {
  const own = items[from]
  if (own === undefined || direction === 0) {
    return from
  }
  const next = items[from + 1]
  const previous = items[from - 1]
  // How far an item moves when the dragged item goes from before it to after it: its size and the gap after it.
  const place =
    next !== undefined
      ? next.start - own.start
      : previous !== undefined
        ? own.start + own.size - (previous.start + previous.size)
        : own.size
  const at = own.start + offset
  const others = items.filter((one) => one.item !== own.item)
  const stopped = others.findIndex((each, index) => {
    const start = index < from ? each.start : each.start - place
    return direction === 1 ? at + own.size <= start + place : at < start + each.size
  })
  return stopped === -1 ? others.length : stopped
}

/**
 * @param {Row} row - The items, and how to read them
 * @param {LeadingMemory | null} memory - What the last answer remembered (`null`: nothing)
 * @param {GapAsk} ask - The question
 * @returns {LeadingAnswer} Where the drag lands, and the memory for the next question. The landing is next to the
 *   dragged item itself while it holds its own slot, and `null` when it isn't among the items
 */
function leadingGap(row, memory, ask) {
  const from = row.items.findIndex((one) => one.item === ask.item)
  const own = row.items[from]
  if (own === undefined) {
    return { landing: null, memory }
  }
  /** @type {LeadingMemory} */
  const began =
    memory === null || memory.drag !== ask.drag
      ? { direction: 0, drag: ask.drag, furthest: 0, grabbed: row.shift, start: own.start }
      : memory
  const moved = row.axis === 'x' ? ask.point.x - ask.from.x : ask.point.y - ask.from.y
  const now = travelled(began, began.start + moved - own.start, row.turn)
  const slot = slotAt(row.items, from, now.grabbed + now.furthest, now.direction)
  const target = row.items[slot]
  if (slot === from || target === undefined) {
    return { landing: { after: false, target: ask.item }, memory: now }
  }
  return { landing: { after: slot > from, target: target.item }, memory: now }
}

export { leadingGap }
