import type { ElementOf, PropsOf, ServerOptions } from './ready.js';
/** @import { ElementOf, PropsOf, ServerOptions } from './ready.js' */
declare const ready: Readonly<{
    description: Readonly<{
        widget: (implementations: Readonly<{
            valueText: ((value: number, thumb: import("@pterror/interact-widgets/slider").i53) => string) | null;
        }>) => Readonly<{
            init: (params: import("@pterror/interact-widgets/slider").SliderParams) => import("@pterror/interact-widgets/routes").Result<import("@pterror/interact-widgets/slider").SliderState, import("@pterror/interact-widgets/slider").SliderEffect>;
            step: (state: import("@pterror/interact-widgets/slider").SliderState, input: import("@pterror/interact-widgets/slider").SliderInput) => import("@pterror/interact-widgets/routes").Result<import("@pterror/interact-widgets/slider").SliderState, import("@pterror/interact-widgets/slider").SliderEffect>;
            view: (state: import("@pterror/interact-widgets/slider").SliderState, params: import("@pterror/interact-widgets/slider").SliderParams) => import("@pterror/interact-behavior/view").View;
            values: (state: import("@pterror/interact-widgets/slider").SliderState) => readonly number[];
            dragging: (state: import("@pterror/interact-widgets/slider").SliderState) => import("@pterror/interact-widgets/slider").i53;
        }>;
        implementations: Readonly<{
            valueText: ((value: number, thumb: import("@pterror/interact-widgets/slider").i53) => string) | null;
        }>;
        params: (props: import("@pterror/interact-widgets/multi-thumb-slider-component").MultiThumbSliderProps) => Readonly<{
            values: readonly number[];
            min: number;
            max: number;
            step: number;
            page: import("@pterror/interact-widgets/slider").i32;
            orientation: import("@pterror/interact-widgets/slider").Orientation;
            direction: import("@pterror/interact-widgets/slider").Direction;
            disabled: boolean;
            label: string | null;
            thumbLabels: readonly string[];
        }>;
        paramsChanged?: ((params: Readonly<{
            values: readonly number[];
            min: number;
            max: number;
            step: number;
            page: import("@pterror/interact-widgets/slider").i32;
            orientation: import("@pterror/interact-widgets/slider").Orientation;
            direction: import("@pterror/interact-widgets/slider").Direction;
            disabled: boolean;
            label: string | null;
            thumbLabels: readonly string[];
        }>) => import("@pterror/interact-widgets/slider").SliderInput) | undefined;
        slots?: readonly string[] | undefined;
        itemLabel?: ((props: import("@pterror/interact-widgets/multi-thumb-slider-component").MultiThumbSliderProps, item: import("@pterror/interact-behavior/view").ItemId, collection: string) => string) | undefined;
        container?: ((props: import("@pterror/interact-widgets/multi-thumb-slider-component").MultiThumbSliderProps) => import("@pterror/interact-behavior/view").ItemId | null) | undefined;
        shared?: ((told: import("@pterror/interact-dom/drag-context").SharedDragTold) => import("@pterror/interact-widgets/slider").SliderInput) | undefined;
    }> & Readonly<{
        messages: import("@pterror/interact-dom/messages").Messages;
        collection: string;
    }>;
    values: readonly Readonly<{
        prop: string;
        initial: (props: import("@pterror/interact-widgets/multi-thumb-slider-component").MultiThumbSliderProps) => unknown;
        start: (props: import("@pterror/interact-widgets/multi-thumb-slider-component").MultiThumbSliderProps, implementations: Readonly<{
            valueText: ((value: number, thumb: import("@pterror/interact-widgets/slider").i53) => string) | null;
        }>, out: Readonly<{
            send: (input: import("@pterror/interact-widgets/slider").SliderInput) => void;
            changed: (prop: string, value: unknown, change: import("@pterror/interact-dom/component").Change) => void;
            side: (transfer: import("@pterror/interact-dom/component").i53, change: import("@pterror/interact-dom/component").Change) => void;
            later: () => void;
        }>) => Readonly<{
            effect: (effect: unknown) => boolean;
            settle: (props: import("@pterror/interact-widgets/multi-thumb-slider-component").MultiThumbSliderProps) => void;
        }>;
    }>[];
    bindings: Readonly<{
        scope: string;
        bindings: readonly import("@pterror/interact-widgets/listbox-bindings").ListboxBinding<import("@pterror/interact-widgets/slider").SliderCommand>[];
    }>;
    first: (widget: Readonly<{
        init: (params: import("@pterror/interact-widgets/slider").SliderParams) => import("@pterror/interact-widgets/routes").Result<import("@pterror/interact-widgets/slider").SliderState, import("@pterror/interact-widgets/slider").SliderEffect>;
        step: (state: import("@pterror/interact-widgets/slider").SliderState, input: import("@pterror/interact-widgets/slider").SliderInput) => import("@pterror/interact-widgets/routes").Result<import("@pterror/interact-widgets/slider").SliderState, import("@pterror/interact-widgets/slider").SliderEffect>;
        view: (state: import("@pterror/interact-widgets/slider").SliderState, params: import("@pterror/interact-widgets/slider").SliderParams) => import("@pterror/interact-behavior/view").View;
        values: (state: import("@pterror/interact-widgets/slider").SliderState) => readonly number[];
        dragging: (state: import("@pterror/interact-widgets/slider").SliderState) => import("@pterror/interact-widgets/slider").i53;
    }>, params: Readonly<{
        values: readonly number[];
        min: number;
        max: number;
        step: number;
        page: import("@pterror/interact-widgets/slider").i32;
        orientation: import("@pterror/interact-widgets/slider").Orientation;
        direction: import("@pterror/interact-widgets/slider").Direction;
        disabled: boolean;
        label: string | null;
        thumbLabels: readonly string[];
    }>) => Readonly<{
        root: import("@pterror/interact-behavior/view").Part;
        focus: import("@pterror/interact-behavior/view").Ref | null;
        reveal: import("@pterror/interact-behavior/view").Ref | null;
    }>;
    run: (widget: Readonly<{
        init: (params: import("@pterror/interact-widgets/slider").SliderParams) => import("@pterror/interact-widgets/routes").Result<import("@pterror/interact-widgets/slider").SliderState, import("@pterror/interact-widgets/slider").SliderEffect>;
        step: (state: import("@pterror/interact-widgets/slider").SliderState, input: import("@pterror/interact-widgets/slider").SliderInput) => import("@pterror/interact-widgets/routes").Result<import("@pterror/interact-widgets/slider").SliderState, import("@pterror/interact-widgets/slider").SliderEffect>;
        view: (state: import("@pterror/interact-widgets/slider").SliderState, params: import("@pterror/interact-widgets/slider").SliderParams) => import("@pterror/interact-behavior/view").View;
        values: (state: import("@pterror/interact-widgets/slider").SliderState) => readonly number[];
        dragging: (state: import("@pterror/interact-widgets/slider").SliderState) => import("@pterror/interact-widgets/slider").i53;
    }>, params: Readonly<{
        values: readonly number[];
        min: number;
        max: number;
        step: number;
        page: import("@pterror/interact-widgets/slider").i32;
        orientation: import("@pterror/interact-widgets/slider").Orientation;
        direction: import("@pterror/interact-widgets/slider").Direction;
        disabled: boolean;
        label: string | null;
        thumbLabels: readonly string[];
    }>, host: Readonly<{
        view: (view: import("@pterror/interact-behavior/view").View) => void;
        effect: (effect: unknown) => void;
        implementations: Readonly<{
            [question: string]: import("@pterror/interact-behavior/host").Implementation<import("@pterror/interact-widgets/slider").SliderInput>;
        }>;
        tables: readonly Readonly<{
            scope: string;
            bindings: readonly import("@pterror/interact-widgets/listbox-bindings").ListboxBinding<import("@pterror/interact-widgets/slider").SliderCommand>[];
        }>[] | undefined;
        now: () => number;
        schedule: (at: number, run: () => void) => () => void;
        mac: boolean;
    }>) => Readonly<{
        input: (input: import("@pterror/interact-dom/input").DomInput) => boolean;
        send: (input: import("@pterror/interact-widgets/slider").SliderInput) => void;
        params: (params: Readonly<{
            values: readonly number[];
            min: number;
            max: number;
            step: number;
            page: import("@pterror/interact-widgets/slider").i32;
            orientation: import("@pterror/interact-widgets/slider").Orientation;
            direction: import("@pterror/interact-widgets/slider").Direction;
            disabled: boolean;
            label: string | null;
            thumbLabels: readonly string[];
        }>) => void;
        stop: () => void;
    }>;
}>;
export type MultiThumbSliderProps = PropsOf<typeof ready>;
export type MultiThumbSliderElement = ElementOf<typeof ready>;
/**
 * The multi-thumb slider of the WAI-ARIA APG (https://www.w3.org/WAI/ARIA/apg/patterns/slider-multithumb/): a thumb
 * per number on a scale from `min` to `max`, on its steps, none passing another (two thumbs make a range). `value` is
 * the thumbs' numbers, in order: the app's when its prop is given, and the component's own otherwise, starting from
 * `defaultValue`. A change is told to the app, which settles it; `valueCommit` is told once a person has done moving a
 * thumb. `label` names the group of thumbs, and `thumbLabels` each thumb ("Minimum price", "Maximum price"). The track
 * is the root part, each `thumb` a thumb and `range` the part of the track between the first and the last.
 *
 * As a custom element (`<interact-multi-thumb-slider>`): each prop is a property, and those an attribute can give an
 * attribute too, in kebab case. `value` hold the value now, and a change to one is a cancelable `valuechange` event
 * (`detail.value` the value after it), which the property takes unless the event is canceled. It draws in a shadow root
 * of its own, or into itself with the `light` attribute; server HTML (`multiThumbSliderHTML`) is hydrated where it
 * draws.
 * @returns {new () => MultiThumbSliderElement} The element's class, made anew each call, for the app to define
 */
declare function multiThumbSliderElement(): new () => MultiThumbSliderElement;
/**
 * Defines the element in a registry (by default the page's), under a tag (by default `interact-multi-thumb-slider`), unless the
 * registry has that tag already
 * @param {CustomElementRegistry} [registry] - The registry
 * @param {string} [tag] - The tag
 * @returns {void}
 */
declare function defineMultiThumbSlider(registry?: CustomElementRegistry, tag?: string): void;
/**
 * The element as a server renders it, from its props: its tag, its attributes (its `id`, `light`, and the props an
 * attribute gives), and its drawing, in a declarative shadow root unless it is in light DOM. The client gives the
 * element the same props, setting those no attribute gives as properties before the element is defined
 * @param {MultiThumbSliderProps} props - Its props
 * @param {ServerOptions} [options] - How it is rendered
 * @returns {string} The HTML
 */
declare function multiThumbSliderHTML(props: MultiThumbSliderProps, options?: ServerOptions): string;
export { defineMultiThumbSlider, multiThumbSliderElement, multiThumbSliderHTML };
