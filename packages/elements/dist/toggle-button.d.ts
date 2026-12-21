import type { ElementOf, PropsOf, ServerOptions } from './ready.js';
/** @import { ElementOf, PropsOf, ServerOptions } from './ready.js' */
declare const ready: Readonly<{
    description: Readonly<{
        widget: (implementations: Readonly<Record<string, never>>) => Readonly<{
            init: (params: import("@pterror/interact-widgets/button").ButtonParams) => import("@pterror/interact-widgets/routes").Result<import("@pterror/interact-widgets/button").ButtonState, import("@pterror/interact-widgets/button").ButtonEffect>;
            step: (state: import("@pterror/interact-widgets/button").ButtonState, input: import("@pterror/interact-widgets/button").ButtonInput) => import("@pterror/interact-widgets/routes").Result<import("@pterror/interact-widgets/button").ButtonState, import("@pterror/interact-widgets/button").ButtonEffect>;
            view: (state: import("@pterror/interact-widgets/button").ButtonState, params: import("@pterror/interact-widgets/button").ButtonParams) => import("@pterror/interact-behavior/view").View;
            checked: (state: import("@pterror/interact-widgets/button").ButtonState) => import("@pterror/interact-widgets/button").Checked;
        }>;
        implementations: Readonly<Record<string, never>>;
        params: (props: import("@pterror/interact-widgets/toggle-button-component").ToggleButtonProps) => Readonly<{
            checked: import("@pterror/interact-widgets/button").Checked;
            disabled: boolean;
            label: string | null;
            triState: boolean;
        }>;
        paramsChanged?: ((params: Readonly<{
            checked: import("@pterror/interact-widgets/button").Checked;
            disabled: boolean;
            label: string | null;
            triState: boolean;
        }>) => import("@pterror/interact-widgets/button").ButtonInput) | undefined;
        slots?: readonly string[] | undefined;
        itemLabel?: ((props: import("@pterror/interact-widgets/toggle-button-component").ToggleButtonProps, item: import("@pterror/interact-behavior/view").ItemId, collection: string) => string) | undefined;
        container?: ((props: import("@pterror/interact-widgets/toggle-button-component").ToggleButtonProps) => import("@pterror/interact-behavior/view").ItemId | null) | undefined;
        shared?: ((told: import("@pterror/interact-dom/drag-context").SharedDragTold) => import("@pterror/interact-widgets/button").ButtonInput) | undefined;
    }> & Readonly<{
        messages: import("@pterror/interact-dom/messages").Messages;
        collection: string;
    }>;
    values: readonly Readonly<{
        prop: string;
        initial: (props: import("@pterror/interact-widgets/toggle-button-component").ToggleButtonProps) => unknown;
        start: (props: import("@pterror/interact-widgets/toggle-button-component").ToggleButtonProps, implementations: Readonly<Record<string, never>>, out: Readonly<{
            send: (input: import("@pterror/interact-widgets/button").ButtonInput) => void;
            changed: (prop: string, value: unknown, change: import("@pterror/interact-dom/component").Change) => void;
            side: (transfer: import("@pterror/interact-dom/component").i53, change: import("@pterror/interact-dom/component").Change) => void;
            later: () => void;
        }>) => Readonly<{
            effect: (effect: unknown) => boolean;
            settle: (props: import("@pterror/interact-widgets/toggle-button-component").ToggleButtonProps) => void;
        }>;
    }>[];
    bindings: Readonly<{
        scope: string;
        bindings: readonly import("@pterror/interact-widgets/listbox-bindings").ListboxBinding<import("@pterror/interact-widgets/button").ButtonCommand>[];
    }>;
    first: (widget: Readonly<{
        init: (params: import("@pterror/interact-widgets/button").ButtonParams) => import("@pterror/interact-widgets/routes").Result<import("@pterror/interact-widgets/button").ButtonState, import("@pterror/interact-widgets/button").ButtonEffect>;
        step: (state: import("@pterror/interact-widgets/button").ButtonState, input: import("@pterror/interact-widgets/button").ButtonInput) => import("@pterror/interact-widgets/routes").Result<import("@pterror/interact-widgets/button").ButtonState, import("@pterror/interact-widgets/button").ButtonEffect>;
        view: (state: import("@pterror/interact-widgets/button").ButtonState, params: import("@pterror/interact-widgets/button").ButtonParams) => import("@pterror/interact-behavior/view").View;
        checked: (state: import("@pterror/interact-widgets/button").ButtonState) => import("@pterror/interact-widgets/button").Checked;
    }>, params: Readonly<{
        checked: import("@pterror/interact-widgets/button").Checked;
        disabled: boolean;
        label: string | null;
        triState: boolean;
    }>) => Readonly<{
        root: import("@pterror/interact-behavior/view").Part;
        focus: import("@pterror/interact-behavior/view").Ref | null;
        reveal: import("@pterror/interact-behavior/view").Ref | null;
    }>;
    run: (widget: Readonly<{
        init: (params: import("@pterror/interact-widgets/button").ButtonParams) => import("@pterror/interact-widgets/routes").Result<import("@pterror/interact-widgets/button").ButtonState, import("@pterror/interact-widgets/button").ButtonEffect>;
        step: (state: import("@pterror/interact-widgets/button").ButtonState, input: import("@pterror/interact-widgets/button").ButtonInput) => import("@pterror/interact-widgets/routes").Result<import("@pterror/interact-widgets/button").ButtonState, import("@pterror/interact-widgets/button").ButtonEffect>;
        view: (state: import("@pterror/interact-widgets/button").ButtonState, params: import("@pterror/interact-widgets/button").ButtonParams) => import("@pterror/interact-behavior/view").View;
        checked: (state: import("@pterror/interact-widgets/button").ButtonState) => import("@pterror/interact-widgets/button").Checked;
    }>, params: Readonly<{
        checked: import("@pterror/interact-widgets/button").Checked;
        disabled: boolean;
        label: string | null;
        triState: boolean;
    }>, host: Readonly<{
        view: (view: import("@pterror/interact-behavior/view").View) => void;
        effect: (effect: unknown) => void;
        implementations: Readonly<{
            [question: string]: import("@pterror/interact-behavior/host").Implementation<import("@pterror/interact-widgets/button").ButtonInput>;
        }>;
        tables: readonly Readonly<{
            scope: string;
            bindings: readonly import("@pterror/interact-widgets/listbox-bindings").ListboxBinding<import("@pterror/interact-widgets/button").ButtonCommand>[];
        }>[] | undefined;
        now: () => number;
        schedule: (at: number, run: () => void) => () => void;
        mac: boolean;
    }>) => Readonly<{
        input: (input: import("@pterror/interact-dom/input").DomInput) => boolean;
        send: (input: import("@pterror/interact-widgets/button").ButtonInput) => void;
        params: (params: Readonly<{
            checked: import("@pterror/interact-widgets/button").Checked;
            disabled: boolean;
            label: string | null;
            triState: boolean;
        }>) => void;
        stop: () => void;
    }>;
}>;
export type ToggleButtonProps = PropsOf<typeof ready>;
export type ToggleButtonElement = ElementOf<typeof ready>;
/**
 * The toggle button of the WAI-ARIA APG (https://www.w3.org/WAI/ARIA/apg/patterns/button/): a button that is pressed
 * or not, as `aria-pressed` says. `pressed` is its state: the app's when its prop is given, and the component's own
 * otherwise, starting from `defaultPressed` (not pressed when neither is given). A press (Enter, Space, or the
 * pointer let go on it) flips it, a change told to the app, which settles it. `button` is its one part, drawn as a
 * `<button>` holding the app's content.
 *
 * As a custom element (`<interact-toggle-button>`): each prop is a property, and those an attribute can give an
 * attribute too, in kebab case. `pressed` hold the value now, and a change to one is a cancelable `pressedchange` event
 * (`detail.value` the value after it), which the property takes unless the event is canceled. It draws in a shadow root
 * of its own, or into itself with the `light` attribute; server HTML (`toggleButtonHTML`) is hydrated where it draws.
 * @returns {new () => ToggleButtonElement} The element's class, made anew each call, for the app to define
 */
declare function toggleButtonElement(): new () => ToggleButtonElement;
/**
 * Defines the element in a registry (by default the page's), under a tag (by default `interact-toggle-button`), unless the
 * registry has that tag already
 * @param {CustomElementRegistry} [registry] - The registry
 * @param {string} [tag] - The tag
 * @returns {void}
 */
declare function defineToggleButton(registry?: CustomElementRegistry, tag?: string): void;
/**
 * The element as a server renders it, from its props: its tag, its attributes (its `id`, `light`, and the props an
 * attribute gives), and its drawing, in a declarative shadow root unless it is in light DOM. The client gives the
 * element the same props, setting those no attribute gives as properties before the element is defined
 * @param {ToggleButtonProps} props - Its props
 * @param {ServerOptions} [options] - How it is rendered
 * @returns {string} The HTML
 */
declare function toggleButtonHTML(props: ToggleButtonProps, options?: ServerOptions): string;
export { defineToggleButton, toggleButtonElement, toggleButtonHTML };
