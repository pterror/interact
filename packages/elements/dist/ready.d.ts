/**
 * What every generated custom element runs on: a ready widget run from the element's properties, its view drawn by the
 * DOM renderer, and what a server renders for it.
 *
 * Where it draws: an instance draws in a shadow root of its own (styled by `::part(<part> <state>…)`, and `:state()` on
 * the element for the states of the parts drawn once), unless it has the `light` attribute when it starts, when it
 * draws into itself as its children (styled by `data-part` and `data-<state>`). One that already has a shadow root
 * when it starts (a declarative one, from server HTML) draws in it. A drawing already where it draws when it starts is
 * taken for server HTML and hydrated: adopted as it is, and listened to. In light DOM that is children that end with
 * the live region; any other children are the app's content for the view's slots.
 *
 * The app fills a slot of the view with the element's own children: in a shadow root each is a `<slot>` (the default
 * slot unnamed), which the children with that `slot` attribute fill; in light DOM the children are moved into the
 * slot's place when it starts, each by its `slot` attribute (those without one into the default slot).
 *
 * Its parts' ids start with its own `id`; in a shadow root, where ids are the root's own, an element without one uses
 * its tag, and in light DOM one is made for it (so light DOM is hydrated only with an `id` the server used too). Its
 * `partIds` property gives parts drawn once the ids it chooses in place of those, by part id (`{ trigger: 'fruit' }`).
 *
 * Each of its widget's props is a property, and those whose kind an attribute can give (text, a number, a flag) an
 * attribute too, in kebab case. A bound value is a property holding the value now: a change to it is a cancelable
 * `<prop>change` event (`selectedchange`) whose `detail.value` is the value after it; unless it is canceled, the
 * property takes that value. A handler can hold the change instead (`detail.change.wait(until)`): the widget shows it,
 * and the property takes the value once `until` fulfills, or the widget goes back from it if `until` rejects. Once the event is handled, the property's value settles the change, as in a framework's
 * controlled convention: the value confirms the changes it reflects and refuses the rest (a canceled event refuses
 * its change, and a value the app sets in the handler stands). The widget's other effects for the app are events of
 * their type, the effect as `detail`. An item the host draws is drawn by the `item` property, by default as its
 * identity's text.
 *
 * It starts when it is connected, from the properties it has then (those set before the element was defined too), and
 * stops when it is disconnected (not when it is only moved), leaving what it drew. Properties set while it runs reach
 * the widget together, once the current task's microtasks run. `partIds`, `outside`, `hostImplementations`, `bindings`,
 * `messages` and `clock` are read when it starts.
 */
import type { Implementation } from '@pterror/interact-behavior/host';
import type { ItemId } from '@pterror/interact-behavior/view';
import type { Ready } from '@pterror/interact-dom/component';
import type { DragContext } from '@pterror/interact-dom/drag-context';
import type { Messages } from '@pterror/interact-dom/messages';
export type AttributeKind = 'string' | 'number' | 'boolean';
export type Clock = Readonly<{
    now: () => number;
    schedule: (at: number, run: () => void) => () => void;
}>;
export type DrawItem = (item: ItemId, collection: string) => string | Node;
export type ElementSpec<P> = Readonly<{
    tag: string;
    props: readonly (keyof P & string)[];
    attributes: Readonly<{
        [prop: string]: AttributeKind;
    }>;
    empty: NoInfer<P>;
}>;
export type ServerOptions = Readonly<{
    id?: string | undefined;
    light?: boolean | undefined;
    tag?: string | undefined;
    partIds?: Readonly<{
        [part: string]: string;
    }> | undefined;
    outside?: Readonly<{
        [name: string]: string;
    }> | undefined;
    item?: ((item: ItemId, collection: string) => string) | undefined;
    slot?: ((slot: string) => string) | undefined;
}>;
export type ReadyElementBase<P, I, T> = HTMLElement & {
    partIds: Readonly<{
        [part: string]: string;
    }> | undefined;
    outside: Readonly<{
        [name: string]: string;
    }> | undefined;
    hostImplementations: Readonly<{
        [question: string]: Implementation<I>;
    }> | undefined;
    dragContext: DragContext | undefined;
    bindings: readonly T[] | undefined;
    messages: Messages | undefined;
    clock: Clock | undefined;
    item: DrawItem | undefined;
    [READ]: <K extends keyof P>(prop: K) => P[K];
    [WRITE]: <K extends keyof P & string>(prop: K, value: P[K]) => void;
};
export type PropsOf<R> = R extends Ready<infer P, infer _M, infer _A, infer _W, infer _I, infer _T> ? P : never;
export type ElementOf<R> = R extends Ready<infer P, infer _M, infer _A, infer _W, infer I, infer T> ? ReadyElementBase<P, I, T> & {
    -readonly [K in keyof P]: P[K];
} : never;
export type Held = Readonly<{
    item: ItemId;
    collection: string;
}>;
/** @import { Implementation } from '@pterror/interact-behavior/host' */
/** @import { ItemId, Part, View } from '@pterror/interact-behavior/view' */
/** @import { Ready } from '@pterror/interact-dom/component' */
/** @import { DragContext } from '@pterror/interact-dom/drag-context' */
/** @import { Messages } from '@pterror/interact-dom/messages' */
/**
 * What a prop holds, as an attribute gives it
 * @typedef {'string' | 'number' | 'boolean'} AttributeKind
 */
/**
 * The platform's clock and scheduler: by default `performance.now()` and `setTimeout`
 * @typedef {Readonly<{ now: () => number, schedule: (at: number, run: () => void) => () => void }>} Clock
 */
/**
 * How an element draws an item the host draws: as text, or as a node it puts in the item's place
 * @typedef {(item: ItemId, collection: string) => string | Node} DrawItem
 */
/**
 * A ready widget's element: its tag by default, its widget's props (each a property), the kinds of those an attribute
 * gives, and its props when none is given (for the type, `{}`)
 * @template P
 * @typedef {Readonly<{
 *   tag: string,
 *   props: readonly (keyof P & string)[],
 *   attributes: Readonly<{ [prop: string]: AttributeKind }>,
 *   empty: NoInfer<P>,
 * }>} ElementSpec
 */
/**
 * How a server renders an element: its `id` (needed in light DOM), whether it draws in light DOM, its tag (by default
 * the element's), the ids of its parts drawn once in place of those its `id` starts, the ids of the elements outside it its view refers to, the HTML an item is drawn as (by default
 * its identity's text), and the HTML of the app's content for each slot (by default none): in light DOM in the slot's
 * place, in a shadow root as the element's children after it (a named slot's in a `<span slot>` of its name)
 * @typedef {Readonly<{
 *   id?: string | undefined,
 *   light?: boolean | undefined,
 *   tag?: string | undefined,
 *   partIds?: Readonly<{ [part: string]: string }> | undefined,
 *   outside?: Readonly<{ [name: string]: string }> | undefined,
 *   item?: ((item: ItemId, collection: string) => string) | undefined,
 *   slot?: ((slot: string) => string) | undefined,
 * }>} ServerOptions
 */
/**
 * What every ready element has beside its widget's props: the properties every element takes, and the generated
 * accessors' way to its props
 * @template P, I, T
 * @typedef {HTMLElement & {
 *   partIds: Readonly<{ [part: string]: string }> | undefined,
 *   outside: Readonly<{ [name: string]: string }> | undefined,
 *   hostImplementations: Readonly<{ [question: string]: Implementation<I> }> | undefined,
 *   dragContext: DragContext | undefined,
 *   bindings: readonly T[] | undefined,
 *   messages: Messages | undefined,
 *   clock: Clock | undefined,
 *   item: DrawItem | undefined,
 *   [READ]: <K extends keyof P>(prop: K) => P[K],
 *   [WRITE]: <K extends keyof P & string>(prop: K, value: P[K]) => void,
 * }} ReadyElementBase
 */
/**
 * The props of a ready widget
 * @template R
 * @typedef {R extends Ready<infer P, infer _M, infer _A, infer _W, infer _I, infer _T> ? P : never} PropsOf
 */
/**
 * A ready widget's element: each of its props a property
 * @template R
 * @typedef {R extends Ready<infer P, infer _M, infer _A, infer _W, infer I, infer T>
 *   ? ReadyElementBase<P, I, T> & { -readonly [K in keyof P]: P[K] }
 *   : never} ElementOf
 */
/**
 * An item drawn into its holder: the item, and its collection
 * @typedef {Readonly<{ item: ItemId, collection: string }>} Held
 */
/** Reads a prop, for the accessors the generated element declares */
declare const READ: unique symbol;
/** Writes a prop, for the accessors the generated element declares */
declare const WRITE: unique symbol;
/**
 * The event a change to a bound value is: `<prop>change`, lower case, as the DOM names its own
 * @param {string} prop - The bound value's prop
 * @returns {string} The event's type
 */
declare function changeEvent(prop: string): string;
/**
 * Makes a ready widget's element: the class a generated element extends (in a call, so that importing a module defines
 * no class over `HTMLElement`, which a server doesn't have), and its server HTML
 * @template M, A, W, I, T
 * @template {Readonly<{ implementations?: Partial<M> | undefined }>} P
 * @param {Ready<P, M, A, W, I, T>} ready - The ready widget
 * @param {ElementSpec<P>} spec - Its element
 * @returns {Readonly<{
 *   base: () => new () => ReadyElementBase<P, I, T>,
 *   html: (props: P, options?: ServerOptions) => string,
 * }>} The class, made anew each call, and the element as a server renders it: its tag, attributes, and drawing (in a
 *   declarative shadow root unless it is in light DOM)
 */
declare function readyElement<M, A, W, I, T, P extends Readonly<{
    implementations?: Partial<M> | undefined;
}>>(ready: Ready<P, M, A, W, I, T>, spec: ElementSpec<P>): Readonly<{
    base: () => new () => ReadyElementBase<P, I, T>;
    html: (props: P, options?: ServerOptions) => string;
}>;
export { READ, WRITE, changeEvent, readyElement };
