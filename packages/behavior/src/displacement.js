/**
 * Room made where a drag would land in an order: the items between the dragged item's place and where it would land
 * are drawn one place towards the place it leaves. This is meaning a view reads while a drag moves or drops; what one
 * place is (the distance from the dragged item's start to the next item's) is the layout's.
 */

/** @typedef {number} i53 */

/**
 * @param {i53} own - The item's rank
 * @param {i53} from - The dragged item's rank
 * @param {i53} target - The rank of the item the drag would land next to
 * @param {boolean} after - Whether it would land after it
 * @returns {i53} How many places the item is drawn from where it is: -1 back, 1 on, 0 where it is (as is the dragged
 *   item itself)
 */
function displacement(own, from, target, after) {
  const to = (after ? target + 1 : target) - (target > from ? 1 : 0)
  if (from < own && own <= to) {
    return -1
  }
  if (to <= own && own < from) {
    return 1
  }
  return 0
}

export { displacement }
