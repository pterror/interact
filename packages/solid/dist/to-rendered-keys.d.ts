/**
 * A Solid signal or memo of keys as RenderedKeys, for a list whose keys Solid holds.
 */
import type { Accessor } from 'solid-js';
import type { Adapter } from './adapter.js';
export type RenderedKeys<K> = Readonly<{
    keys: () => readonly K[];
    watch: (listener: () => void) => () => void;
}>;
/**
 * Keys now, and hearing them change
 * @template K
 * @typedef {Readonly<{ keys: () => readonly K[], watch: (listener: () => void) => () => void }>} RenderedKeys
 */
/**
 * `toRenderedKeys` for a version of Solid
 * @param {Adapter} solid - The version's adapter
 * @returns {<K>(accessor: Accessor<readonly K[]>) => RenderedKeys<K>} Keys in a signal or memo as RenderedKeys
 */
declare function toRenderedKeysWith(solid: Adapter): <K>(accessor: Accessor<readonly K[]>) => RenderedKeys<K>;
export { toRenderedKeysWith };
