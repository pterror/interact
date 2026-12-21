import type { ElementOf, PropsOf, ServerOptions } from './ready.js';
/** @import { ElementOf, PropsOf, ServerOptions } from './ready.js' */
declare const ready: Readonly<{
    description: Readonly<{
        widget: (implementations: Readonly<Record<string, never>>) => Readonly<{
            init: (params: import("@pterror/interact-widgets/popup").PopupParams) => import("@pterror/interact-widgets/routes").Result<import("@pterror/interact-widgets/popup").PopupState, import("@pterror/interact-widgets/popup").PopupEffect>;
            step: (state: import("@pterror/interact-widgets/popup").PopupState, input: import("@pterror/interact-widgets/popup").PopupInput) => import("@pterror/interact-widgets/routes").Result<import("@pterror/interact-widgets/popup").PopupState, import("@pterror/interact-widgets/popup").PopupEffect>;
            view: (state: import("@pterror/interact-widgets/popup").PopupState, params: import("@pterror/interact-widgets/popup").PopupParams) => import("@pterror/interact-behavior/view").View;
            isOpen: (state: import("@pterror/interact-widgets/popup").PopupState) => boolean;
        }>;
        implementations: Readonly<Record<string, never>>;
        params: (props: Readonly<{
            open?: boolean | undefined;
            defaultOpen?: boolean | undefined;
            titled?: boolean | undefined;
            label?: string | null | undefined;
            disabled?: boolean | undefined;
            implementations?: Partial<import("@pterror/interact-widgets/button-parts").ButtonImplementations> | undefined;
        }>) => Readonly<{
            open: boolean;
            titled: boolean;
            label: string | null;
            disabled: boolean;
        }>;
        paramsChanged?: ((params: Readonly<{
            open: boolean;
            titled: boolean;
            label: string | null;
            disabled: boolean;
        }>) => import("@pterror/interact-widgets/popup").PopupInput) | undefined;
        slots?: readonly string[] | undefined;
        itemLabel?: ((props: Readonly<{
            open?: boolean | undefined;
            defaultOpen?: boolean | undefined;
            titled?: boolean | undefined;
            label?: string | null | undefined;
            disabled?: boolean | undefined;
            implementations?: Partial<import("@pterror/interact-widgets/button-parts").ButtonImplementations> | undefined;
        }>, item: import("@pterror/interact-behavior/view").ItemId, collection: string) => string) | undefined;
        container?: ((props: Readonly<{
            open?: boolean | undefined;
            defaultOpen?: boolean | undefined;
            titled?: boolean | undefined;
            label?: string | null | undefined;
            disabled?: boolean | undefined;
            implementations?: Partial<import("@pterror/interact-widgets/button-parts").ButtonImplementations> | undefined;
        }>) => import("@pterror/interact-behavior/view").ItemId | null) | undefined;
        shared?: ((told: import("@pterror/interact-dom/drag-context").SharedDragTold) => import("@pterror/interact-widgets/popup").PopupInput) | undefined;
    }> & Readonly<{
        messages: import("@pterror/interact-dom/messages").Messages;
        collection: string;
    }>;
    values: readonly Readonly<{
        prop: string;
        initial: (props: Readonly<{
            open?: boolean | undefined;
            defaultOpen?: boolean | undefined;
            titled?: boolean | undefined;
            label?: string | null | undefined;
            disabled?: boolean | undefined;
            implementations?: Partial<import("@pterror/interact-widgets/button-parts").ButtonImplementations> | undefined;
        }>) => unknown;
        start: (props: Readonly<{
            open?: boolean | undefined;
            defaultOpen?: boolean | undefined;
            titled?: boolean | undefined;
            label?: string | null | undefined;
            disabled?: boolean | undefined;
            implementations?: Partial<import("@pterror/interact-widgets/button-parts").ButtonImplementations> | undefined;
        }>, implementations: Readonly<Record<string, never>>, out: Readonly<{
            send: (input: import("@pterror/interact-widgets/popup").PopupInput) => void;
            changed: (prop: string, value: unknown, change: import("@pterror/interact-dom/component").Change) => void;
            side: (transfer: import("@pterror/interact-dom/component").i53, change: import("@pterror/interact-dom/component").Change) => void;
            later: () => void;
        }>) => Readonly<{
            effect: (effect: unknown) => boolean;
            settle: (props: Readonly<{
                open?: boolean | undefined;
                defaultOpen?: boolean | undefined;
                titled?: boolean | undefined;
                label?: string | null | undefined;
                disabled?: boolean | undefined;
                implementations?: Partial<import("@pterror/interact-widgets/button-parts").ButtonImplementations> | undefined;
            }>) => void;
        }>;
    }>[];
    bindings: Readonly<{
        scope: string;
        bindings: readonly import("@pterror/interact-widgets/listbox-bindings").ListboxBinding<import("@pterror/interact-widgets/popup").PopupCommand>[];
    }>;
    first: (widget: Readonly<{
        init: (params: import("@pterror/interact-widgets/popup").PopupParams) => import("@pterror/interact-widgets/routes").Result<import("@pterror/interact-widgets/popup").PopupState, import("@pterror/interact-widgets/popup").PopupEffect>;
        step: (state: import("@pterror/interact-widgets/popup").PopupState, input: import("@pterror/interact-widgets/popup").PopupInput) => import("@pterror/interact-widgets/routes").Result<import("@pterror/interact-widgets/popup").PopupState, import("@pterror/interact-widgets/popup").PopupEffect>;
        view: (state: import("@pterror/interact-widgets/popup").PopupState, params: import("@pterror/interact-widgets/popup").PopupParams) => import("@pterror/interact-behavior/view").View;
        isOpen: (state: import("@pterror/interact-widgets/popup").PopupState) => boolean;
    }>, params: Readonly<{
        open: boolean;
        titled: boolean;
        label: string | null;
        disabled: boolean;
    }>) => Readonly<{
        root: import("@pterror/interact-behavior/view").Part;
        focus: import("@pterror/interact-behavior/view").Ref | null;
        reveal: import("@pterror/interact-behavior/view").Ref | null;
    }>;
    run: (widget: Readonly<{
        init: (params: import("@pterror/interact-widgets/popup").PopupParams) => import("@pterror/interact-widgets/routes").Result<import("@pterror/interact-widgets/popup").PopupState, import("@pterror/interact-widgets/popup").PopupEffect>;
        step: (state: import("@pterror/interact-widgets/popup").PopupState, input: import("@pterror/interact-widgets/popup").PopupInput) => import("@pterror/interact-widgets/routes").Result<import("@pterror/interact-widgets/popup").PopupState, import("@pterror/interact-widgets/popup").PopupEffect>;
        view: (state: import("@pterror/interact-widgets/popup").PopupState, params: import("@pterror/interact-widgets/popup").PopupParams) => import("@pterror/interact-behavior/view").View;
        isOpen: (state: import("@pterror/interact-widgets/popup").PopupState) => boolean;
    }>, params: Readonly<{
        open: boolean;
        titled: boolean;
        label: string | null;
        disabled: boolean;
    }>, host: Readonly<{
        view: (view: import("@pterror/interact-behavior/view").View) => void;
        effect: (effect: unknown) => void;
        implementations: Readonly<{
            [question: string]: import("@pterror/interact-behavior/host").Implementation<import("@pterror/interact-widgets/popup").PopupInput>;
        }>;
        tables: readonly Readonly<{
            scope: string;
            bindings: readonly import("@pterror/interact-widgets/listbox-bindings").ListboxBinding<import("@pterror/interact-widgets/popup").PopupCommand>[];
        }>[] | undefined;
        now: () => number;
        schedule: (at: number, run: () => void) => () => void;
        mac: boolean;
    }>) => Readonly<{
        input: (input: import("@pterror/interact-dom/input").DomInput) => boolean;
        send: (input: import("@pterror/interact-widgets/popup").PopupInput) => void;
        params: (params: Readonly<{
            open: boolean;
            titled: boolean;
            label: string | null;
            disabled: boolean;
        }>) => void;
        stop: () => void;
    }>;
}>;
export type PopupProps = PropsOf<typeof ready>;
export type PopupElement = ElementOf<typeof ready>;
/**
 * A non-modal popup: a button holding the app's `trigger` slot that shows and hides a non-modal dialog against it,
 * over the page, holding the app's children. `open` is its state: the app's when its prop is given, and the
 * component's own otherwise, starting from `defaultOpen` (closed when neither is given). A press on the button opens it
 * and gives the dialog focus; a press on it again, Escape (giving focus back to the button), a press outside it and
 * focus leaving it close it, each a change told to the app, which settles it. With `titled`, the app's `title` slot
 * names the dialog; `label` is its accessible name where it has no title. `disabled` takes the button out of the tab
 * sequence, and nothing opens it.
 *
 * As a custom element (`<interact-popup>`): each prop is a property, and those an attribute can give an attribute too,
 * in kebab case. `open` hold the value now, and a change to one is a cancelable `openchange` event (`detail.value` the
 * value after it), which the property takes unless the event is canceled. It draws in a shadow root of its own, or into
 * itself with the `light` attribute; server HTML (`popupHTML`) is hydrated where it draws.
 * @returns {new () => PopupElement} The element's class, made anew each call, for the app to define
 */
declare function popupElement(): new () => PopupElement;
/**
 * Defines the element in a registry (by default the page's), under a tag (by default `interact-popup`), unless the
 * registry has that tag already
 * @param {CustomElementRegistry} [registry] - The registry
 * @param {string} [tag] - The tag
 * @returns {void}
 */
declare function definePopup(registry?: CustomElementRegistry, tag?: string): void;
/**
 * The element as a server renders it, from its props: its tag, its attributes (its `id`, `light`, and the props an
 * attribute gives), and its drawing, in a declarative shadow root unless it is in light DOM. The client gives the
 * element the same props, setting those no attribute gives as properties before the element is defined
 * @param {PopupProps} props - Its props
 * @param {ServerOptions} [options] - How it is rendered
 * @returns {string} The HTML
 */
declare function popupHTML(props: PopupProps, options?: ServerOptions): string;
export { definePopup, popupElement, popupHTML };
