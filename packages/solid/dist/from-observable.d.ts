/**
 * An Observable as a Solid accessor, owned by the Solid owner it is made in: it stops listening when that owner is
 * disposed.
 */
import type { Accessor } from 'solid-js';
import type { Adapter } from './adapter.js';
/**
 * `fromObservable` for a version of Solid
 * @param {Adapter} solid - The version's adapter
 * @returns {<T>(observable: Readonly<{ get: () => T, watch: (listener: () => void) => () => void }>) => Accessor<T>} A
 *   Observable as an accessor
 */
declare function fromObservableWith(solid: Adapter): <T>(observable: Readonly<{
    get: () => T;
    watch: (listener: () => void) => () => void;
}>) => Accessor<T>;
export { fromObservableWith };
