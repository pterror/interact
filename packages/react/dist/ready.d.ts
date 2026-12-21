/**
 * What every generated React component and hook runs on: a ready widget run from the component's props, its view
 * drawn by React. In generic mode React draws each part as the element the DOM renderer would, with the attributes
 * `attributesOf` gives it, so a server renders what the client hydrates; in headless mode the app draws the parts with
 * its own markup, given each part's props. Either way, once React has committed a view, the DOM package's platform
 * finds each part's element by its id and carries out what the view asks of the page (focus, reveal, popups,
 * announcements), and listens for input on the root part's element.
 *
 * A bound value follows React's convention: `selected` and `onSelectedChange` (the app's), or `defaultSelected` (the
 * component's own). A change told to the app is settled by the props of the next commit, unless the app holds it:
 * `onSelectedChange(value, change)` with `change.wait(promise)` keeps it pending, shown, until the promise settles.
 */
import type { Implementation } from '@pterror/interact-behavior/host';
import type { ItemId, Part, View } from '@pterror/interact-behavior/view';
import type { Ready } from '@pterror/interact-dom/component';
import type { DragContext } from '@pterror/interact-dom/drag-context';
import type { Messages } from '@pterror/interact-dom/messages';
import type { ReactElement, ReactNode } from 'react';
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
    item?: ((item: ItemId, collection: string) => ReactNode) | undefined;
}>;
export type SlotProps<S extends string> = ('default' extends S ? Readonly<{
    children?: ReactNode | undefined;
}> : unknown) & Readonly<{
    [K in Exclude<S, 'default'>]?: ReactNode | undefined;
}>;
export type PartProps = {
    [prop: string]: unknown;
};
export type Headless = Readonly<{
    view: View;
    propsOf: (part: Part) => PartProps;
    liveRegion: PartProps;
}>;
/**
 * Makes a ready widget's generic component: React draws the view as the DOM renderer would
 * @template P, M, A, W, I, T
 * @template {string} [S=never]
 * @param {Ready<P, M, A, W, I, T>} ready - The ready widget
 * @param {string} displayName - The component's name, for React's tools
 * @param {readonly S[]} [_slots] - The slots its view has, which type its slot props
 * @returns {(props: ReadyProps<P, M, I, T> & ItemProps & SlotProps<S>) => ReactElement}
 *   The component
 */
declare function readyComponent<P, M, A, W, I, T, S extends string = never>(ready: Ready<P, M, A, W, I, T>, displayName: string, _slots?: readonly S[]): (props: ReadyProps<P, M, I, T> & ItemProps & SlotProps<S>) => ReactElement;
/**
 * Makes a ready widget's headless hook: the app draws each part with its own markup, spreading the props the hook gives
 * for it (its role always among them, whatever element the app draws it as), and the live region after the parts
 * @template P, M, A, W, I, T
 * @param {Ready<P, M, A, W, I, T>} ready - The ready widget
 * @returns {(props: ReadyProps<P, M, I, T>) => Headless} The hook
 */
declare function readyHook<P, M, A, W, I, T>(ready: Ready<P, M, A, W, I, T>): (props: ReadyProps<P, M, I, T>) => Headless;
export { readyComponent, readyHook };
