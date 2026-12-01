/**
 * A layout of slots evenly around a circle, as a Place: rank 0 at the top (or at `start`) and on clockwise, so each
 * direction keeps its slot (a marking menu, a radial dock). Each slot is a square centred on its point of the circle,
 * in the coordinates of the square box that just holds every slot (`extent` wide), with the circle at its centre.
 */
export type RadialOptions = Readonly<{
    slots?: number;
    radius?: number;
    size?: number;
    start?: number;
}>;
/**
 * The slots' places
 * @param {RadialOptions} [options] - How many slots the circle holds (default 8); the circle's radius, to each slot's
 *   centre, in px (default 100); each slot's width and height, in px (default 64); and the angle of slot 0, in radians
 *   clockwise from the top (default 0)
 * @returns {Readonly<{ place: (rank: number) => Readonly<{ x: number, y: number, width: number, height: number }>,
 *   watch: (listener: () => void) => () => void, extent: number, slots: number,
 *   slotAt: (dx: number, dy: number) => number }>} The Place (it never changes); the width and height of the box that
 *   holds the slots; how many slots there are; and the slot a direction points at, from the centre (`dy` down)
 */
declare function radial({ radius, size, slots, start }?: RadialOptions): Readonly<{
    place: (rank: number) => Readonly<{
        x: number;
        y: number;
        width: number;
        height: number;
    }>;
    watch: (listener: () => void) => () => void;
    extent: number;
    slots: number;
    slotAt: (dx: number, dy: number) => number;
}>;
export { radial };
