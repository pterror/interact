/**
 * What every generated Vue component and composable runs on: a ready widget run from the component's props, its view
 * drawn by Vue. In generic mode Vue draws each part as the element the DOM renderer would, with the attributes
 * `attributesOf` gives it, so a server renders what the client hydrates; in headless mode the app draws the parts with
 * its own markup, given each part's props. Either way, once Vue has drawn a view, the DOM package's platform finds each
 * part's element by its id and carries out what the view asks of the page (focus, reveal, popups, announcements), and
 * listens for input on the root part's element.
 *
 * A bound value follows `v-model`: `v-model:selected` is the prop `selected` and the event `update:selected` (the
 * app's), or `defaultSelected` (the component's own). A change told to the app is settled once Vue has updated the
 * component after it: by the props it then has, or, if the app passed none, at the next tick, which refuses it;
 * unless the app holds it: the event's listener is given the change beside the value, and `change.wait(promise)`
 * keeps it pending, shown, until the promise settles.
 *
 * Every part's id starts with the component's `id`, by default one from Vue's `useId`, which Vue has from 3.5: before
 * it, the app gives the `id`.
 */
import type { Implementation } from '@pterror/interact-behavior/host';
import type { ItemId, Part, View } from '@pterror/interact-behavior/view';
import type { Ready } from '@pterror/interact-dom/component';
import type { DragContext } from '@pterror/interact-dom/drag-context';
import type { Messages } from '@pterror/interact-dom/messages';
import type { ComponentObjectPropsOptions, DefineSetupFnComponent, ShallowRef, SlotsType, VNode } from 'vue';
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
export type ItemSlots = SlotsType<{
    item?: (scope: Readonly<{
        item: ItemId;
        collection: string;
    }>) => VNode[];
}>;
export type PartProps = {
    [prop: string]: unknown;
};
export type Headless = Readonly<{
    view: Readonly<ShallowRef<View>>;
    propsOf: (part: Part) => PartProps;
    liveRegion: PartProps;
}>;
/**
 * A generic component's slots: the `item` slot draws an item, given the item and its collection, in a widget with a
 * collection; each slot of the view is the component's slot by its name (`default` among them), given no scope. An
 * item has a slot of its own so that a widget with both (tabs: the tabs, and the panel's content) keeps them apart
 * @typedef {SlotsType<{ item?: (scope: Readonly<{ item: ItemId, collection: string }>) => VNode[] }>} ItemSlots
 */
/**
 * A part's props for Vue: its attributes
 * @typedef {{ [prop: string]: unknown }} PartProps
 */
/**
 * What the headless composable gives the app: the view, each part's props (bound with `v-bind` on the element the app
 * draws it as), and the live region's (bound on an element the app draws after the parts)
 * @typedef {Readonly<{
 *   view: Readonly<ShallowRef<View>>,
 *   propsOf: (part: Part) => PartProps,
 *   liveRegion: PartProps,
 * }>} Headless
 */
/**
 * The props every ready component declares beside its widget's
 * @satisfies {ComponentObjectPropsOptions<HostProps<unknown, unknown>>}
 */
declare const hostProps: {
    bindings: null;
    clock: null;
    dragContext: null;
    hostImplementations: null;
    id: null;
    messages: null;
    outside: null;
    partIds: null;
};
/**
 * Makes a ready widget's generic component: Vue draws the view as the DOM renderer would, each item by the `item`
 * slot (given the item and its collection), by default its label
 * @template P, M, A, W, I, T
 * @param {Ready<P, M, A, W, I, T>} ready - The ready widget
 * @param {string} name - The component's name, for Vue's tools
 * @param {ComponentObjectPropsOptions<ReadyProps<P, M, I, T>>} props - The props it declares
 * @returns {DefineSetupFnComponent<ReadyProps<P, M, I, T>>} The component
 */
declare function readyComponent<P, M, A, W, I, T>(ready: Ready<P, M, A, W, I, T>, name: string, props: ComponentObjectPropsOptions<ReadyProps<P, M, I, T>>): DefineSetupFnComponent<ReadyProps<P, M, I, T>>;
/**
 * Makes a ready widget's headless composable, called in the app's setup with a getter giving its props (so Vue tracks
 * them), its bound values and events by `v-model`'s convention (`onUpdate:selected`): the app draws each part with its
 * own markup, binding the props the composable gives for it (its role always among them, whatever element the app
 * draws it as), and the live region after the parts
 * @template P, M, A, W, I, T
 * @param {Ready<P, M, A, W, I, T>} ready - The ready widget
 * @returns {(props: () => ReadyProps<P, M, I, T>) => Headless} The composable
 */
declare function readyComposable<P, M, A, W, I, T>(ready: Ready<P, M, A, W, I, T>): (props: () => ReadyProps<P, M, I, T>) => Headless;
export { hostProps, readyComponent, readyComposable };
