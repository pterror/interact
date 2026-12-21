import type { ElementOf, PropsOf, ServerOptions } from './ready.js';
/** @import { ElementOf, PropsOf, ServerOptions } from './ready.js' */
declare const ready: Readonly<{
    description: Readonly<{
        widget: (implementations: Readonly<Record<string, never>>) => Readonly<{
            init: (params: import("@pterror/interact-widgets/dialog").DialogParams) => import("@pterror/interact-widgets/routes").Result<import("@pterror/interact-widgets/dialog").DialogState, import("@pterror/interact-widgets/dialog").DialogEffect>;
            step: (state: import("@pterror/interact-widgets/dialog").DialogState, input: import("@pterror/interact-widgets/dialog").DialogInput) => import("@pterror/interact-widgets/routes").Result<import("@pterror/interact-widgets/dialog").DialogState, import("@pterror/interact-widgets/dialog").DialogEffect>;
            view: (state: import("@pterror/interact-widgets/dialog").DialogState, params: import("@pterror/interact-widgets/dialog").DialogParams) => import("@pterror/interact-behavior/view").View;
            isOpen: (state: import("@pterror/interact-widgets/dialog").DialogState) => boolean;
        }>;
        implementations: Readonly<Record<string, never>>;
        params: (props: Readonly<{
            open?: boolean | undefined;
            defaultOpen?: boolean | undefined;
            alert?: boolean | undefined;
            titled?: boolean | undefined;
            described?: boolean | undefined;
            label?: string | null | undefined;
            implementations?: Partial<import("@pterror/interact-widgets/button-parts").ButtonImplementations> | undefined;
        }>) => Readonly<{
            open: boolean;
            alert: boolean;
            titled: boolean;
            described: boolean;
            label: string | null;
        }>;
        paramsChanged?: ((params: Readonly<{
            open: boolean;
            alert: boolean;
            titled: boolean;
            described: boolean;
            label: string | null;
        }>) => import("@pterror/interact-widgets/dialog").DialogInput) | undefined;
        slots?: readonly string[] | undefined;
        itemLabel?: ((props: Readonly<{
            open?: boolean | undefined;
            defaultOpen?: boolean | undefined;
            alert?: boolean | undefined;
            titled?: boolean | undefined;
            described?: boolean | undefined;
            label?: string | null | undefined;
            implementations?: Partial<import("@pterror/interact-widgets/button-parts").ButtonImplementations> | undefined;
        }>, item: import("@pterror/interact-behavior/view").ItemId, collection: string) => string) | undefined;
        container?: ((props: Readonly<{
            open?: boolean | undefined;
            defaultOpen?: boolean | undefined;
            alert?: boolean | undefined;
            titled?: boolean | undefined;
            described?: boolean | undefined;
            label?: string | null | undefined;
            implementations?: Partial<import("@pterror/interact-widgets/button-parts").ButtonImplementations> | undefined;
        }>) => import("@pterror/interact-behavior/view").ItemId | null) | undefined;
        shared?: ((told: import("@pterror/interact-dom/drag-context").SharedDragTold) => import("@pterror/interact-widgets/dialog").DialogInput) | undefined;
    }> & Readonly<{
        messages: import("@pterror/interact-dom/messages").Messages;
        collection: string;
    }>;
    values: readonly Readonly<{
        prop: string;
        initial: (props: Readonly<{
            open?: boolean | undefined;
            defaultOpen?: boolean | undefined;
            alert?: boolean | undefined;
            titled?: boolean | undefined;
            described?: boolean | undefined;
            label?: string | null | undefined;
            implementations?: Partial<import("@pterror/interact-widgets/button-parts").ButtonImplementations> | undefined;
        }>) => unknown;
        start: (props: Readonly<{
            open?: boolean | undefined;
            defaultOpen?: boolean | undefined;
            alert?: boolean | undefined;
            titled?: boolean | undefined;
            described?: boolean | undefined;
            label?: string | null | undefined;
            implementations?: Partial<import("@pterror/interact-widgets/button-parts").ButtonImplementations> | undefined;
        }>, implementations: Readonly<Record<string, never>>, out: Readonly<{
            send: (input: import("@pterror/interact-widgets/dialog").DialogInput) => void;
            changed: (prop: string, value: unknown, change: import("@pterror/interact-dom/component").Change) => void;
            side: (transfer: import("@pterror/interact-dom/component").i53, change: import("@pterror/interact-dom/component").Change) => void;
            later: () => void;
        }>) => Readonly<{
            effect: (effect: unknown) => boolean;
            settle: (props: Readonly<{
                open?: boolean | undefined;
                defaultOpen?: boolean | undefined;
                alert?: boolean | undefined;
                titled?: boolean | undefined;
                described?: boolean | undefined;
                label?: string | null | undefined;
                implementations?: Partial<import("@pterror/interact-widgets/button-parts").ButtonImplementations> | undefined;
            }>) => void;
        }>;
    }>[];
    bindings: Readonly<{
        scope: string;
        bindings: readonly import("@pterror/interact-widgets/listbox-bindings").ListboxBinding<import("@pterror/interact-widgets/dialog").DialogCommand>[];
    }>;
    first: (widget: Readonly<{
        init: (params: import("@pterror/interact-widgets/dialog").DialogParams) => import("@pterror/interact-widgets/routes").Result<import("@pterror/interact-widgets/dialog").DialogState, import("@pterror/interact-widgets/dialog").DialogEffect>;
        step: (state: import("@pterror/interact-widgets/dialog").DialogState, input: import("@pterror/interact-widgets/dialog").DialogInput) => import("@pterror/interact-widgets/routes").Result<import("@pterror/interact-widgets/dialog").DialogState, import("@pterror/interact-widgets/dialog").DialogEffect>;
        view: (state: import("@pterror/interact-widgets/dialog").DialogState, params: import("@pterror/interact-widgets/dialog").DialogParams) => import("@pterror/interact-behavior/view").View;
        isOpen: (state: import("@pterror/interact-widgets/dialog").DialogState) => boolean;
    }>, params: Readonly<{
        open: boolean;
        alert: boolean;
        titled: boolean;
        described: boolean;
        label: string | null;
    }>) => Readonly<{
        root: import("@pterror/interact-behavior/view").Part;
        focus: import("@pterror/interact-behavior/view").Ref | null;
        reveal: import("@pterror/interact-behavior/view").Ref | null;
    }>;
    run: (widget: Readonly<{
        init: (params: import("@pterror/interact-widgets/dialog").DialogParams) => import("@pterror/interact-widgets/routes").Result<import("@pterror/interact-widgets/dialog").DialogState, import("@pterror/interact-widgets/dialog").DialogEffect>;
        step: (state: import("@pterror/interact-widgets/dialog").DialogState, input: import("@pterror/interact-widgets/dialog").DialogInput) => import("@pterror/interact-widgets/routes").Result<import("@pterror/interact-widgets/dialog").DialogState, import("@pterror/interact-widgets/dialog").DialogEffect>;
        view: (state: import("@pterror/interact-widgets/dialog").DialogState, params: import("@pterror/interact-widgets/dialog").DialogParams) => import("@pterror/interact-behavior/view").View;
        isOpen: (state: import("@pterror/interact-widgets/dialog").DialogState) => boolean;
    }>, params: Readonly<{
        open: boolean;
        alert: boolean;
        titled: boolean;
        described: boolean;
        label: string | null;
    }>, host: Readonly<{
        view: (view: import("@pterror/interact-behavior/view").View) => void;
        effect: (effect: unknown) => void;
        implementations: Readonly<{
            [question: string]: import("@pterror/interact-behavior/host").Implementation<import("@pterror/interact-widgets/dialog").DialogInput>;
        }>;
        tables: readonly Readonly<{
            scope: string;
            bindings: readonly import("@pterror/interact-widgets/listbox-bindings").ListboxBinding<import("@pterror/interact-widgets/dialog").DialogCommand>[];
        }>[] | undefined;
        now: () => number;
        schedule: (at: number, run: () => void) => () => void;
        mac: boolean;
    }>) => Readonly<{
        input: (input: import("@pterror/interact-dom/input").DomInput) => boolean;
        send: (input: import("@pterror/interact-widgets/dialog").DialogInput) => void;
        params: (params: Readonly<{
            open: boolean;
            alert: boolean;
            titled: boolean;
            described: boolean;
            label: string | null;
        }>) => void;
        stop: () => void;
    }>;
}>;
export type DialogProps = PropsOf<typeof ready>;
export type DialogElement = ElementOf<typeof ready>;
/**
 * The modal dialog of the WAI-ARIA APG (https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/), holding the app's
 * children over the page while it is open, everything else inert. `open` is its state: the app's when its prop is
 * given, and the component's own otherwise, starting from `defaultOpen` (closed when neither is given). The app opens
 * it; Escape and a press outside close it, a change told to the app, which settles it. With `titled`, the app's
 * `title` slot names it, and with `described` its `description` slot describes it; `label` is its accessible name
 * where it has no title. `alert` makes it an alert dialog (role `alertdialog`), whose description is its message.
 *
 * As a custom element (`<interact-dialog>`): each prop is a property, and those an attribute can give an attribute too,
 * in kebab case. `open` hold the value now, and a change to one is a cancelable `openchange` event (`detail.value` the
 * value after it), which the property takes unless the event is canceled. It draws in a shadow root of its own, or into
 * itself with the `light` attribute; server HTML (`dialogHTML`) is hydrated where it draws.
 * @returns {new () => DialogElement} The element's class, made anew each call, for the app to define
 */
declare function dialogElement(): new () => DialogElement;
/**
 * Defines the element in a registry (by default the page's), under a tag (by default `interact-dialog`), unless the
 * registry has that tag already
 * @param {CustomElementRegistry} [registry] - The registry
 * @param {string} [tag] - The tag
 * @returns {void}
 */
declare function defineDialog(registry?: CustomElementRegistry, tag?: string): void;
/**
 * The element as a server renders it, from its props: its tag, its attributes (its `id`, `light`, and the props an
 * attribute gives), and its drawing, in a declarative shadow root unless it is in light DOM. The client gives the
 * element the same props, setting those no attribute gives as properties before the element is defined
 * @param {DialogProps} props - Its props
 * @param {ServerOptions} [options] - How it is rendered
 * @returns {string} The HTML
 */
declare function dialogHTML(props: DialogProps, options?: ServerOptions): string;
export { defineDialog, dialogElement, dialogHTML };
