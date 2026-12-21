/**
 * What every generated Solid component and primitive runs on, for either major version (given its adapter): a ready
 * widget run from the component's props, its view a signal. In generic mode Solid draws each part as the element the
 * DOM renderer would, with the attributes `attributesOf` gives it, once per part by identity, so a server renders what
 * the client hydrates and a step changes only what it changed; in headless mode the app draws the parts with its own
 * markup, given each part's props, which follow that part as the view changes. Either way, once Solid has drawn a
 * view, the DOM package's platform finds each part's element by its id and carries out what the view asks of the page
 * (focus, reveal, popups, announcements), and listens for input on the root part's element.
 *
 * A bound value follows Solid's convention: `selected` and `onSelectedChange` (the app's), or `defaultSelected` (the
 * component's own). A change told to the app is settled against the props once Solid has applied what the app did
 * about it: when the props next change, or, if the app changes nothing, a microtask after Solid's next update;
 * unless the app holds it: `onSelectedChange(value, change)` with `change.wait(promise)` keeps it pending, shown,
 * until the promise settles.
 */
import { childrenOf } from '@pterror/interact-dom/attributes';
import type { Implementation } from '@pterror/interact-behavior/host';
import type { ItemId, Part, View } from '@pterror/interact-behavior/view';
import type { Ready } from '@pterror/interact-dom/component';
import type { DragContext } from '@pterror/interact-dom/drag-context';
import type { Messages } from '@pterror/interact-dom/messages';
import type { Accessor } from 'solid-js';
import type { Adapter, Props, SolidElement } from './adapter.js';
export type Clock = Readonly<{
    now: () => number;
    schedule: (at: number, run: () => void) => () => void;
}>;
export type HostProps<I, T> = Readonly<{
    id?: string | undefined;
    partIds?: Readonly<{
        [part: string]: string;
    }> | undefined;
    outside?: Readonly<{
        [name: string]: string;
    }> | undefined;
    hostImplementations?: Readonly<{
        [question: string]: Implementation<I>;
    }> | undefined;
    dragContext?: DragContext | undefined;
    bindings?: readonly T[] | undefined;
    messages?: Messages | undefined;
    clock?: Clock | undefined;
}>;
export type ReadyProps<P, M, I, T> = P & HostProps<I, T> & Readonly<{
    implementations?: Partial<M> | undefined;
}>;
export type ItemProps = Readonly<{
    item?: ((item: ItemId, collection: string) => SolidElement) | undefined;
}>;
export type SlotProps<S extends string> = ('default' extends S ? Readonly<{
    children?: SolidElement | undefined;
}> : unknown) & Readonly<{
    [K in Exclude<S, 'default'>]?: SolidElement | undefined;
}>;
export type Headless = Readonly<{
    view: Accessor<View>;
    propsOf: (part: Part) => Props;
    liveRegion: Props;
}>;
export type Flat = Readonly<{
    part: Part;
    entries: readonly string[];
    content: ReadonlyMap<string, ReturnType<typeof childrenOf>[number]>;
}>;
/**
 * Makes a ready widget's generic component: Solid draws the view as the DOM renderer would, each part once by identity
 * @template P, M, A, W, I, T
 * @template {string} [S=never]
 * @param {Adapter} solid - The version's adapter
 * @param {Ready<P, M, A, W, I, T>} ready - The ready widget
 * @param {readonly S[]} [_slots] - The slots its view has, which type its slot props
 * @returns {(props: ReadyProps<P, M, I, T> & ItemProps & SlotProps<S>) => SolidElement} The component
 */
declare function readyComponent<P, M, A, W, I, T, S extends string = never>(solid: Adapter, ready: Ready<P, M, A, W, I, T>, _slots?: readonly S[]): (props: ReadyProps<P, M, I, T> & ItemProps & SlotProps<S>) => SolidElement;
/**
 * Makes a ready widget's headless primitive: the app draws each part with its own markup, spreading the props the
 * primitive gives for it (its role always among them, whatever element the app draws it as), and the live region after
 * the parts
 * @template P, M, A, W, I, T
 * @param {Adapter} solid - The version's adapter
 * @param {Ready<P, M, A, W, I, T>} ready - The ready widget
 * @returns {(props: ReadyProps<P, M, I, T>) => Headless} The primitive
 */
declare function readyPrimitive<P, M, A, W, I, T>(solid: Adapter, ready: Ready<P, M, A, W, I, T>): (props: ReadyProps<P, M, I, T>) => Headless;
export { readyComponent, readyPrimitive };
