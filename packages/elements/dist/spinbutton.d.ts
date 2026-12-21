import type { ElementOf, PropsOf, ServerOptions } from './ready.js';
/** @import { ElementOf, PropsOf, ServerOptions } from './ready.js' */
declare const ready: Readonly<{
    description: Readonly<{
        widget: (implementations: Readonly<{
            parse: (text: string) => number | null;
            format: (value: number) => string;
            valueText: ((value: number) => string) | null;
        }>) => Readonly<{
            init: (params: import("@pterror/interact-widgets/spinbutton").SpinbuttonParams) => import("@pterror/interact-widgets/routes").Result<import("@pterror/interact-widgets/spinbutton").SpinbuttonState, import("@pterror/interact-widgets/spinbutton").SpinbuttonEffect>;
            step: (state: import("@pterror/interact-widgets/spinbutton").SpinbuttonState, input: import("@pterror/interact-widgets/spinbutton").SpinbuttonInput) => import("@pterror/interact-widgets/routes").Result<import("@pterror/interact-widgets/spinbutton").SpinbuttonState, import("@pterror/interact-widgets/spinbutton").SpinbuttonEffect>;
            view: (state: import("@pterror/interact-widgets/spinbutton").SpinbuttonState, params: import("@pterror/interact-widgets/spinbutton").SpinbuttonParams) => import("@pterror/interact-behavior/view").View;
            value: (state: import("@pterror/interact-widgets/spinbutton").SpinbuttonState) => number | null;
            text: (state: import("@pterror/interact-widgets/spinbutton").SpinbuttonState) => string;
        }>;
        implementations: Readonly<{
            parse: (text: string) => number | null;
            format: (value: number) => string;
            valueText: ((value: number) => string) | null;
        }>;
        params: (props: Readonly<{
            value?: number | null | undefined;
            defaultValue?: number | null | undefined;
            min?: number | null | undefined;
            max?: number | null | undefined;
            step?: number | undefined;
            page?: number | undefined;
            disabled?: boolean | undefined;
            readOnly?: boolean | undefined;
            required?: boolean | undefined;
            invalid?: boolean | undefined;
            buttons?: boolean | undefined;
            increaseLabel?: string | undefined;
            decreaseLabel?: string | undefined;
            label?: string | null | undefined;
            placeholder?: string | null | undefined;
            implementations?: Partial<import("@pterror/interact-widgets/spinbutton").SpinbuttonImplementations> | undefined;
        }>) => Readonly<{
            value: number | null;
            min: number | null;
            max: number | null;
            step: number;
            page: import("@pterror/interact-widgets/spinbutton").i32;
            disabled: boolean;
            readOnly: boolean;
            required: boolean;
            invalid: boolean;
            buttons: boolean;
            increaseLabel: string;
            decreaseLabel: string;
            label: string | null;
            placeholder: string | null;
        }>;
        paramsChanged?: ((params: Readonly<{
            value: number | null;
            min: number | null;
            max: number | null;
            step: number;
            page: import("@pterror/interact-widgets/spinbutton").i32;
            disabled: boolean;
            readOnly: boolean;
            required: boolean;
            invalid: boolean;
            buttons: boolean;
            increaseLabel: string;
            decreaseLabel: string;
            label: string | null;
            placeholder: string | null;
        }>) => import("@pterror/interact-widgets/spinbutton").SpinbuttonInput) | undefined;
        slots?: readonly string[] | undefined;
        itemLabel?: ((props: Readonly<{
            value?: number | null | undefined;
            defaultValue?: number | null | undefined;
            min?: number | null | undefined;
            max?: number | null | undefined;
            step?: number | undefined;
            page?: number | undefined;
            disabled?: boolean | undefined;
            readOnly?: boolean | undefined;
            required?: boolean | undefined;
            invalid?: boolean | undefined;
            buttons?: boolean | undefined;
            increaseLabel?: string | undefined;
            decreaseLabel?: string | undefined;
            label?: string | null | undefined;
            placeholder?: string | null | undefined;
            implementations?: Partial<import("@pterror/interact-widgets/spinbutton").SpinbuttonImplementations> | undefined;
        }>, item: import("@pterror/interact-behavior/view").ItemId, collection: string) => string) | undefined;
        container?: ((props: Readonly<{
            value?: number | null | undefined;
            defaultValue?: number | null | undefined;
            min?: number | null | undefined;
            max?: number | null | undefined;
            step?: number | undefined;
            page?: number | undefined;
            disabled?: boolean | undefined;
            readOnly?: boolean | undefined;
            required?: boolean | undefined;
            invalid?: boolean | undefined;
            buttons?: boolean | undefined;
            increaseLabel?: string | undefined;
            decreaseLabel?: string | undefined;
            label?: string | null | undefined;
            placeholder?: string | null | undefined;
            implementations?: Partial<import("@pterror/interact-widgets/spinbutton").SpinbuttonImplementations> | undefined;
        }>) => import("@pterror/interact-behavior/view").ItemId | null) | undefined;
        shared?: ((told: import("@pterror/interact-dom/drag-context").SharedDragTold) => import("@pterror/interact-widgets/spinbutton").SpinbuttonInput) | undefined;
    }> & Readonly<{
        messages: import("@pterror/interact-dom/messages").Messages;
        collection: string;
    }>;
    values: readonly Readonly<{
        prop: string;
        initial: (props: Readonly<{
            value?: number | null | undefined;
            defaultValue?: number | null | undefined;
            min?: number | null | undefined;
            max?: number | null | undefined;
            step?: number | undefined;
            page?: number | undefined;
            disabled?: boolean | undefined;
            readOnly?: boolean | undefined;
            required?: boolean | undefined;
            invalid?: boolean | undefined;
            buttons?: boolean | undefined;
            increaseLabel?: string | undefined;
            decreaseLabel?: string | undefined;
            label?: string | null | undefined;
            placeholder?: string | null | undefined;
            implementations?: Partial<import("@pterror/interact-widgets/spinbutton").SpinbuttonImplementations> | undefined;
        }>) => unknown;
        start: (props: Readonly<{
            value?: number | null | undefined;
            defaultValue?: number | null | undefined;
            min?: number | null | undefined;
            max?: number | null | undefined;
            step?: number | undefined;
            page?: number | undefined;
            disabled?: boolean | undefined;
            readOnly?: boolean | undefined;
            required?: boolean | undefined;
            invalid?: boolean | undefined;
            buttons?: boolean | undefined;
            increaseLabel?: string | undefined;
            decreaseLabel?: string | undefined;
            label?: string | null | undefined;
            placeholder?: string | null | undefined;
            implementations?: Partial<import("@pterror/interact-widgets/spinbutton").SpinbuttonImplementations> | undefined;
        }>, implementations: Readonly<{
            parse: (text: string) => number | null;
            format: (value: number) => string;
            valueText: ((value: number) => string) | null;
        }>, out: Readonly<{
            send: (input: import("@pterror/interact-widgets/spinbutton").SpinbuttonInput) => void;
            changed: (prop: string, value: unknown, change: import("@pterror/interact-dom/component").Change) => void;
            side: (transfer: import("@pterror/interact-dom/component").i53, change: import("@pterror/interact-dom/component").Change) => void;
            later: () => void;
        }>) => Readonly<{
            effect: (effect: unknown) => boolean;
            settle: (props: Readonly<{
                value?: number | null | undefined;
                defaultValue?: number | null | undefined;
                min?: number | null | undefined;
                max?: number | null | undefined;
                step?: number | undefined;
                page?: number | undefined;
                disabled?: boolean | undefined;
                readOnly?: boolean | undefined;
                required?: boolean | undefined;
                invalid?: boolean | undefined;
                buttons?: boolean | undefined;
                increaseLabel?: string | undefined;
                decreaseLabel?: string | undefined;
                label?: string | null | undefined;
                placeholder?: string | null | undefined;
                implementations?: Partial<import("@pterror/interact-widgets/spinbutton").SpinbuttonImplementations> | undefined;
            }>) => void;
        }>;
    }>[];
    bindings: Readonly<{
        scope: string;
        bindings: readonly import("@pterror/interact-widgets/listbox-bindings").ListboxBinding<import("@pterror/interact-widgets/spinbutton").SpinbuttonCommand>[];
    }>;
    first: (widget: Readonly<{
        init: (params: import("@pterror/interact-widgets/spinbutton").SpinbuttonParams) => import("@pterror/interact-widgets/routes").Result<import("@pterror/interact-widgets/spinbutton").SpinbuttonState, import("@pterror/interact-widgets/spinbutton").SpinbuttonEffect>;
        step: (state: import("@pterror/interact-widgets/spinbutton").SpinbuttonState, input: import("@pterror/interact-widgets/spinbutton").SpinbuttonInput) => import("@pterror/interact-widgets/routes").Result<import("@pterror/interact-widgets/spinbutton").SpinbuttonState, import("@pterror/interact-widgets/spinbutton").SpinbuttonEffect>;
        view: (state: import("@pterror/interact-widgets/spinbutton").SpinbuttonState, params: import("@pterror/interact-widgets/spinbutton").SpinbuttonParams) => import("@pterror/interact-behavior/view").View;
        value: (state: import("@pterror/interact-widgets/spinbutton").SpinbuttonState) => number | null;
        text: (state: import("@pterror/interact-widgets/spinbutton").SpinbuttonState) => string;
    }>, params: Readonly<{
        value: number | null;
        min: number | null;
        max: number | null;
        step: number;
        page: import("@pterror/interact-widgets/spinbutton").i32;
        disabled: boolean;
        readOnly: boolean;
        required: boolean;
        invalid: boolean;
        buttons: boolean;
        increaseLabel: string;
        decreaseLabel: string;
        label: string | null;
        placeholder: string | null;
    }>) => Readonly<{
        root: import("@pterror/interact-behavior/view").Part;
        focus: import("@pterror/interact-behavior/view").Ref | null;
        reveal: import("@pterror/interact-behavior/view").Ref | null;
    }>;
    run: (widget: Readonly<{
        init: (params: import("@pterror/interact-widgets/spinbutton").SpinbuttonParams) => import("@pterror/interact-widgets/routes").Result<import("@pterror/interact-widgets/spinbutton").SpinbuttonState, import("@pterror/interact-widgets/spinbutton").SpinbuttonEffect>;
        step: (state: import("@pterror/interact-widgets/spinbutton").SpinbuttonState, input: import("@pterror/interact-widgets/spinbutton").SpinbuttonInput) => import("@pterror/interact-widgets/routes").Result<import("@pterror/interact-widgets/spinbutton").SpinbuttonState, import("@pterror/interact-widgets/spinbutton").SpinbuttonEffect>;
        view: (state: import("@pterror/interact-widgets/spinbutton").SpinbuttonState, params: import("@pterror/interact-widgets/spinbutton").SpinbuttonParams) => import("@pterror/interact-behavior/view").View;
        value: (state: import("@pterror/interact-widgets/spinbutton").SpinbuttonState) => number | null;
        text: (state: import("@pterror/interact-widgets/spinbutton").SpinbuttonState) => string;
    }>, params: Readonly<{
        value: number | null;
        min: number | null;
        max: number | null;
        step: number;
        page: import("@pterror/interact-widgets/spinbutton").i32;
        disabled: boolean;
        readOnly: boolean;
        required: boolean;
        invalid: boolean;
        buttons: boolean;
        increaseLabel: string;
        decreaseLabel: string;
        label: string | null;
        placeholder: string | null;
    }>, host: Readonly<{
        view: (view: import("@pterror/interact-behavior/view").View) => void;
        effect: (effect: unknown) => void;
        implementations: Readonly<{
            [question: string]: import("@pterror/interact-behavior/host").Implementation<import("@pterror/interact-widgets/spinbutton").SpinbuttonInput>;
        }>;
        tables: readonly Readonly<{
            scope: string;
            bindings: readonly import("@pterror/interact-widgets/listbox-bindings").ListboxBinding<import("@pterror/interact-widgets/spinbutton").SpinbuttonCommand>[];
        }>[] | undefined;
        now: () => number;
        schedule: (at: number, run: () => void) => () => void;
        mac: boolean;
    }>) => Readonly<{
        input: (input: import("@pterror/interact-dom/input").DomInput) => boolean;
        send: (input: import("@pterror/interact-widgets/spinbutton").SpinbuttonInput) => void;
        params: (params: Readonly<{
            value: number | null;
            min: number | null;
            max: number | null;
            step: number;
            page: import("@pterror/interact-widgets/spinbutton").i32;
            disabled: boolean;
            readOnly: boolean;
            required: boolean;
            invalid: boolean;
            buttons: boolean;
            increaseLabel: string;
            decreaseLabel: string;
            label: string | null;
            placeholder: string | null;
        }>) => void;
        stop: () => void;
    }>;
}>;
export type SpinbuttonProps = PropsOf<typeof ready>;
export type SpinbuttonElement = ElementOf<typeof ready>;
/**
 * The spinbutton (spinbutton.js) as a component. `value` is its number (`null`: none): the app's when its prop is
 * given, and the component's own otherwise, starting from `defaultValue` (no number when neither is given); each change
 * is told to the app, which settles it. `min` and `max` bound it where given, `step` (1) and `page` (10 steps) move it;
 * `buttons` shows the increase and decrease buttons (the `increase` and `decrease` slots hold their content, and
 * `increaseLabel` and `decreaseLabel` name them: "Increase" and "Decrease"). `disabled`, `readOnly`, `required` and
 * `invalid` are its states, `label` its accessible name where no visible label names it (a host names the elements
 * outside that label and describe it `label` and `description`), `placeholder` the field's. Its text is read and written as plain decimal
 * numbers unless `implementations` gives `parse` and `format` (a locale's, through `Intl.NumberFormat`), and
 * `valueText` the text read for a number.
 *
 * As a custom element (`<interact-spinbutton>`): each prop is a property, and those an attribute can give an attribute
 * too, in kebab case. `value` hold the value now, and a change to one is a cancelable `valuechange` event
 * (`detail.value` the value after it), which the property takes unless the event is canceled. It draws in a shadow root
 * of its own, or into itself with the `light` attribute; server HTML (`spinbuttonHTML`) is hydrated where it draws.
 * @returns {new () => SpinbuttonElement} The element's class, made anew each call, for the app to define
 */
declare function spinbuttonElement(): new () => SpinbuttonElement;
/**
 * Defines the element in a registry (by default the page's), under a tag (by default `interact-spinbutton`), unless the
 * registry has that tag already
 * @param {CustomElementRegistry} [registry] - The registry
 * @param {string} [tag] - The tag
 * @returns {void}
 */
declare function defineSpinbutton(registry?: CustomElementRegistry, tag?: string): void;
/**
 * The element as a server renders it, from its props: its tag, its attributes (its `id`, `light`, and the props an
 * attribute gives), and its drawing, in a declarative shadow root unless it is in light DOM. The client gives the
 * element the same props, setting those no attribute gives as properties before the element is defined
 * @param {SpinbuttonProps} props - Its props
 * @param {ServerOptions} [options] - How it is rendered
 * @returns {string} The HTML
 */
declare function spinbuttonHTML(props: SpinbuttonProps, options?: ServerOptions): string;
export { defineSpinbutton, spinbuttonElement, spinbuttonHTML };
