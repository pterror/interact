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
        params: (props: Readonly<{
            disabled?: boolean | undefined;
            label?: string | null | undefined;
            implementations?: Partial<import("@pterror/interact-widgets/button-parts").ButtonImplementations> | undefined;
        }>) => Readonly<{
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
        itemLabel?: ((props: Readonly<{
            disabled?: boolean | undefined;
            label?: string | null | undefined;
            implementations?: Partial<import("@pterror/interact-widgets/button-parts").ButtonImplementations> | undefined;
        }>, item: import("@pterror/interact-behavior/view").ItemId, collection: string) => string) | undefined;
        container?: ((props: Readonly<{
            disabled?: boolean | undefined;
            label?: string | null | undefined;
            implementations?: Partial<import("@pterror/interact-widgets/button-parts").ButtonImplementations> | undefined;
        }>) => import("@pterror/interact-behavior/view").ItemId | null) | undefined;
        shared?: ((told: import("@pterror/interact-dom/drag-context").SharedDragTold) => import("@pterror/interact-widgets/button").ButtonInput) | undefined;
    }> & Readonly<{
        messages: import("@pterror/interact-dom/messages").Messages;
        collection: string;
    }>;
    values: readonly Readonly<{
        prop: string;
        initial: (props: Readonly<{
            disabled?: boolean | undefined;
            label?: string | null | undefined;
            implementations?: Partial<import("@pterror/interact-widgets/button-parts").ButtonImplementations> | undefined;
        }>) => unknown;
        start: (props: Readonly<{
            disabled?: boolean | undefined;
            label?: string | null | undefined;
            implementations?: Partial<import("@pterror/interact-widgets/button-parts").ButtonImplementations> | undefined;
        }>, implementations: Readonly<Record<string, never>>, out: Readonly<{
            send: (input: import("@pterror/interact-widgets/button").ButtonInput) => void;
            changed: (prop: string, value: unknown, change: import("@pterror/interact-dom/component").Change) => void;
            side: (transfer: import("@pterror/interact-dom/component").i53, change: import("@pterror/interact-dom/component").Change) => void;
            later: () => void;
        }>) => Readonly<{
            effect: (effect: unknown) => boolean;
            settle: (props: Readonly<{
                disabled?: boolean | undefined;
                label?: string | null | undefined;
                implementations?: Partial<import("@pterror/interact-widgets/button-parts").ButtonImplementations> | undefined;
            }>) => void;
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
export type ButtonProps = PropsOf<typeof ready>;
export type ButtonElement = ElementOf<typeof ready>;
/**
 * The button of the WAI-ARIA APG (https://www.w3.org/WAI/ARIA/apg/patterns/button/): the app's content, which a press
 * (Enter, Space, or the pointer let go on it) tells the app as `press`. `button` is its one part, drawn as a `<button>`.
 *
 * As a custom element (`<interact-button>`): each prop is a property, and those an attribute can give an attribute too,
 * in kebab case. It draws in a shadow root of its own, or into itself with the `light` attribute; server HTML
 * (`buttonHTML`) is hydrated where it draws.
 * @returns {new () => ButtonElement} The element's class, made anew each call, for the app to define
 */
declare function buttonElement(): new () => ButtonElement;
/**
 * Defines the element in a registry (by default the page's), under a tag (by default `interact-button`), unless the
 * registry has that tag already
 * @param {CustomElementRegistry} [registry] - The registry
 * @param {string} [tag] - The tag
 * @returns {void}
 */
declare function defineButton(registry?: CustomElementRegistry, tag?: string): void;
/**
 * The element as a server renders it, from its props: its tag, its attributes (its `id`, `light`, and the props an
 * attribute gives), and its drawing, in a declarative shadow root unless it is in light DOM. The client gives the
 * element the same props, setting those no attribute gives as properties before the element is defined
 * @param {ButtonProps} props - Its props
 * @param {ServerOptions} [options] - How it is rendered
 * @returns {string} The HTML
 */
declare function buttonHTML(props: ButtonProps, options?: ServerOptions): string;
export { defineButton, buttonElement, buttonHTML };
