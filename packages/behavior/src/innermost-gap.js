/**
 * A Gap over nested containers (a canvas inside a canvas, items holding items): the container innermost under the
 * pointer answers, by its own Gap.
 */

/** @typedef {number} i32 */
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
 * The fields of a Gap question
 * @typedef {Readonly<{ drag: i53, item: ItemId, from: Point, point: Point }>} GapAsk
 */

/**
 * Where a container is, in the same units as the point, and how deep it is nested (0: not inside another)
 * @typedef {Readonly<{ item: ItemId, x: number, y: number, width: number, height: number, depth: i32 }>}
 *   ContainerRect
 */

/**
 * A local Gap implementation for one container of a collection `C`
 * @template C, L
 * @typedef {(collection: C, container: ItemId, ask: GapAsk) => L | null} ContainerGap
 */

/**
 * A local Gap implementation over a collection `C` whose containers are `containers`
 * @template C, L
 * @typedef {(collection: C, containers: readonly ContainerRect[], ask: GapAsk) => L | null} NestedGap
 */

/**
 * @template C, L
 * @param {ContainerGap<C, L>} gapIn - Each container's Gap
 * @returns {NestedGap<C, L>} The Gap of the deepest container under the pointer (of two as deep, the one later in
 *   `containers`, drawn over the other); `null` away from every container. The dragged item, when it is a container
 *   itself, is passed over
 */
function innermostGap(gapIn) {
  return (collection, containers, ask) => {
    const { point } = ask
    const hit = containers.filter(
      (one) =>
        one.item !== ask.item &&
        point.x >= one.x &&
        point.x < one.x + one.width &&
        point.y >= one.y &&
        point.y < one.y + one.height,
    )
    const deepest = hit.reduce((most, one) => Math.max(most, one.depth), -1)
    const under = hit.findLast((one) => one.depth === deepest)
    return under === undefined ? null : gapIn(collection, under.item, ask)
  }
}

export { innermostGap }
