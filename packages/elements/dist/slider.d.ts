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
        params: (props: import("@pterror/interact-widgets/slider-component").SliderProps) => Readonly<{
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
        itemLabel?: ((props: import("@pterror/interact-widgets/slider-component").SliderProps, item: import("@pterror/interact-behavior/view").ItemId, collection: string) => string) | undefined;
        container?: ((props: import("@pterror/interact-widgets/slider-component").SliderProps) => import("@pterror/interact-behavior/view").ItemId | null) | undefined;
        shared?: ((told: import("@pterror/interact-dom/drag-context").SharedDragTold) => import("@pterror/interact-widgets/slider").SliderInput) | undefined;
    }> & Readonly<{
        messages: import("@pterror/interact-dom/messages").Messages;
        collection: string;
    }>;
    values: readonly Readonly<{
        prop: string;
        initial: (props: import("@pterror/interact-widgets/slider-component").SliderProps) => unknown;
        start: (props: import("@pterror/interact-widgets/slider-component").SliderProps, implementations: Readonly<{
            valueText: ((value: number, thumb: import("@pterror/interact-widgets/slider").i53) => string) | null;
        }>, out: Readonly<{
            send: (input: import("@pterror/interact-widgets/slider").SliderInput) => void;
            changed: (prop: string, value: unknown, change: import("@pterror/interact-dom/component").Change) => void;
            side: (transfer: import("@pterror/interact-dom/component").i53, change: import("@pterror/interact-dom/component").Change) => void;
            later: () => void;
        }>) => Readonly<{
            effect: (effect: unknown) => boolean;
            settle: (props: import("@pterror/interact-widgets/slider-component").SliderProps) => void;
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
export type SliderProps = PropsOf<typeof ready>;
export type SliderElement = ElementOf<typeof ready>;
/**
 * The slider of the WAI-ARIA APG (https://www.w3.org/WAI/ARIA/apg/patterns/slider/): one thumb on a scale from `min`
 * to `max`, on its steps. `value` is the thumb's number: the app's when its prop is given, and the component's own
 * otherwise, starting from `defaultValue` (the minimum when neither is given). A change is told to the app, which
 * settles it; `valueCommit` is told once a person has done moving the thumb. The track is the root part, `thumb`
 * the thumb and `range` the part of the track from the minimum to it, both placed along the track as percentages.
 *
 * As a custom element (`<interact-slider>`): each prop is a property, and those an attribute can give an attribute too,
 * in kebab case. `value` hold the value now, and a change to one is a cancelable `valuechange` event (`detail.value`
 * the value after it), which the property takes unless the event is canceled. It draws in a shadow root of its own, or
 * into itself with the `light` attribute; server HTML (`sliderHTML`) is hydrated where it draws.
 * @returns {new () => SliderElement} The element's class, made anew each call, for the app to define
 */
declare function sliderElement(): new () => SliderElement;
/**
 * Defines the element in a registry (by default the page's), under a tag (by default `interact-slider`), unless the
 * registry has that tag already
 * @param {CustomElementRegistry} [registry] - The registry
 * @param {string} [tag] - The tag
 * @returns {void}
 */
declare function defineSlider(registry?: CustomElementRegistry, tag?: string): void;
/**
 * The element as a server renders it, from its props: its tag, its attributes (its `id`, `light`, and the props an
 * attribute gives), and its drawing, in a declarative shadow root unless it is in light DOM. The client gives the
 * element the same props, setting those no attribute gives as properties before the element is defined
 * @param {SliderProps} props - Its props
 * @param {ServerOptions} [options] - How it is rendered
 * @returns {string} The HTML
 */
declare function sliderHTML(props: SliderProps, options?: ServerOptions): string;
export { defineSlider, sliderElement, sliderHTML };
