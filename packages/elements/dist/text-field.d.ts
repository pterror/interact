import type { ElementOf, PropsOf, ServerOptions } from './ready.js';
/** @import { ElementOf, PropsOf, ServerOptions } from './ready.js' */
declare const ready: Readonly<{
    description: Readonly<{
        widget: (implementations: Readonly<Record<string, never>>) => Readonly<{
            init: (params: import("@pterror/interact-widgets/text-field").TextFieldParams) => import("@pterror/interact-widgets/routes").Result<import("@pterror/interact-widgets/text-field").TextFieldState, import("@pterror/interact-widgets/text-field").TextFieldEffect>;
            step: (state: import("@pterror/interact-widgets/text-field").TextFieldState, input: import("@pterror/interact-widgets/text-field").TextFieldInput) => import("@pterror/interact-widgets/routes").Result<import("@pterror/interact-widgets/text-field").TextFieldState, import("@pterror/interact-widgets/text-field").TextFieldEffect>;
            view: (state: import("@pterror/interact-widgets/text-field").TextFieldState, params: import("@pterror/interact-widgets/text-field").TextFieldParams) => import("@pterror/interact-behavior/view").View;
            value: (state: import("@pterror/interact-widgets/text-field").TextFieldState) => string;
        }>;
        implementations: Readonly<Record<string, never>>;
        params: (props: Readonly<{
            value?: string | undefined;
            defaultValue?: string | undefined;
            multiline?: boolean | undefined;
            type?: import("@pterror/interact-widgets/text-field").TextFieldParams['type'] | undefined;
            placeholder?: string | null | undefined;
            autocomplete?: string | null | undefined;
            readOnly?: boolean | undefined;
            disabled?: boolean | undefined;
            required?: boolean | undefined;
            invalid?: boolean | undefined;
            label?: string | null | undefined;
            implementations?: Partial<import("@pterror/interact-widgets/button-parts").ButtonImplementations> | undefined;
        }>) => Readonly<{
            value: string;
            multiline: boolean;
            type: 'text' | 'search' | 'password' | 'email' | 'url' | 'tel';
            placeholder: string | null;
            autocomplete: string | null;
            readOnly: boolean;
            disabled: boolean;
            required: boolean;
            invalid: boolean;
            label: string | null;
        }>;
        paramsChanged?: ((params: Readonly<{
            value: string;
            multiline: boolean;
            type: 'text' | 'search' | 'password' | 'email' | 'url' | 'tel';
            placeholder: string | null;
            autocomplete: string | null;
            readOnly: boolean;
            disabled: boolean;
            required: boolean;
            invalid: boolean;
            label: string | null;
        }>) => import("@pterror/interact-widgets/text-field").TextFieldInput) | undefined;
        slots?: readonly string[] | undefined;
        itemLabel?: ((props: Readonly<{
            value?: string | undefined;
            defaultValue?: string | undefined;
            multiline?: boolean | undefined;
            type?: import("@pterror/interact-widgets/text-field").TextFieldParams['type'] | undefined;
            placeholder?: string | null | undefined;
            autocomplete?: string | null | undefined;
            readOnly?: boolean | undefined;
            disabled?: boolean | undefined;
            required?: boolean | undefined;
            invalid?: boolean | undefined;
            label?: string | null | undefined;
            implementations?: Partial<import("@pterror/interact-widgets/button-parts").ButtonImplementations> | undefined;
        }>, item: import("@pterror/interact-behavior/view").ItemId, collection: string) => string) | undefined;
        container?: ((props: Readonly<{
            value?: string | undefined;
            defaultValue?: string | undefined;
            multiline?: boolean | undefined;
            type?: import("@pterror/interact-widgets/text-field").TextFieldParams['type'] | undefined;
            placeholder?: string | null | undefined;
            autocomplete?: string | null | undefined;
            readOnly?: boolean | undefined;
            disabled?: boolean | undefined;
            required?: boolean | undefined;
            invalid?: boolean | undefined;
            label?: string | null | undefined;
            implementations?: Partial<import("@pterror/interact-widgets/button-parts").ButtonImplementations> | undefined;
        }>) => import("@pterror/interact-behavior/view").ItemId | null) | undefined;
        shared?: ((told: import("@pterror/interact-dom/drag-context").SharedDragTold) => import("@pterror/interact-widgets/text-field").TextFieldInput) | undefined;
    }> & Readonly<{
        messages: import("@pterror/interact-dom/messages").Messages;
        collection: string;
    }>;
    values: readonly Readonly<{
        prop: string;
        initial: (props: Readonly<{
            value?: string | undefined;
            defaultValue?: string | undefined;
            multiline?: boolean | undefined;
            type?: import("@pterror/interact-widgets/text-field").TextFieldParams['type'] | undefined;
            placeholder?: string | null | undefined;
            autocomplete?: string | null | undefined;
            readOnly?: boolean | undefined;
            disabled?: boolean | undefined;
            required?: boolean | undefined;
            invalid?: boolean | undefined;
            label?: string | null | undefined;
            implementations?: Partial<import("@pterror/interact-widgets/button-parts").ButtonImplementations> | undefined;
        }>) => unknown;
        start: (props: Readonly<{
            value?: string | undefined;
            defaultValue?: string | undefined;
            multiline?: boolean | undefined;
            type?: import("@pterror/interact-widgets/text-field").TextFieldParams['type'] | undefined;
            placeholder?: string | null | undefined;
            autocomplete?: string | null | undefined;
            readOnly?: boolean | undefined;
            disabled?: boolean | undefined;
            required?: boolean | undefined;
            invalid?: boolean | undefined;
            label?: string | null | undefined;
            implementations?: Partial<import("@pterror/interact-widgets/button-parts").ButtonImplementations> | undefined;
        }>, implementations: Readonly<Record<string, never>>, out: Readonly<{
            send: (input: import("@pterror/interact-widgets/text-field").TextFieldInput) => void;
            changed: (prop: string, value: unknown, change: import("@pterror/interact-dom/component").Change) => void;
            side: (transfer: import("@pterror/interact-dom/component").i53, change: import("@pterror/interact-dom/component").Change) => void;
            later: () => void;
        }>) => Readonly<{
            effect: (effect: unknown) => boolean;
            settle: (props: Readonly<{
                value?: string | undefined;
                defaultValue?: string | undefined;
                multiline?: boolean | undefined;
                type?: import("@pterror/interact-widgets/text-field").TextFieldParams['type'] | undefined;
                placeholder?: string | null | undefined;
                autocomplete?: string | null | undefined;
                readOnly?: boolean | undefined;
                disabled?: boolean | undefined;
                required?: boolean | undefined;
                invalid?: boolean | undefined;
                label?: string | null | undefined;
                implementations?: Partial<import("@pterror/interact-widgets/button-parts").ButtonImplementations> | undefined;
            }>) => void;
        }>;
    }>[];
    bindings: Readonly<{
        scope: string;
        bindings: readonly import("@pterror/interact-widgets/listbox-bindings").ListboxBinding<import("@pterror/interact-widgets/text-field").TextFieldCommand>[];
    }>;
    first: (widget: Readonly<{
        init: (params: import("@pterror/interact-widgets/text-field").TextFieldParams) => import("@pterror/interact-widgets/routes").Result<import("@pterror/interact-widgets/text-field").TextFieldState, import("@pterror/interact-widgets/text-field").TextFieldEffect>;
        step: (state: import("@pterror/interact-widgets/text-field").TextFieldState, input: import("@pterror/interact-widgets/text-field").TextFieldInput) => import("@pterror/interact-widgets/routes").Result<import("@pterror/interact-widgets/text-field").TextFieldState, import("@pterror/interact-widgets/text-field").TextFieldEffect>;
        view: (state: import("@pterror/interact-widgets/text-field").TextFieldState, params: import("@pterror/interact-widgets/text-field").TextFieldParams) => import("@pterror/interact-behavior/view").View;
        value: (state: import("@pterror/interact-widgets/text-field").TextFieldState) => string;
    }>, params: Readonly<{
        value: string;
        multiline: boolean;
        type: 'text' | 'search' | 'password' | 'email' | 'url' | 'tel';
        placeholder: string | null;
        autocomplete: string | null;
        readOnly: boolean;
        disabled: boolean;
        required: boolean;
        invalid: boolean;
        label: string | null;
    }>) => Readonly<{
        root: import("@pterror/interact-behavior/view").Part;
        focus: import("@pterror/interact-behavior/view").Ref | null;
        reveal: import("@pterror/interact-behavior/view").Ref | null;
    }>;
    run: (widget: Readonly<{
        init: (params: import("@pterror/interact-widgets/text-field").TextFieldParams) => import("@pterror/interact-widgets/routes").Result<import("@pterror/interact-widgets/text-field").TextFieldState, import("@pterror/interact-widgets/text-field").TextFieldEffect>;
        step: (state: import("@pterror/interact-widgets/text-field").TextFieldState, input: import("@pterror/interact-widgets/text-field").TextFieldInput) => import("@pterror/interact-widgets/routes").Result<import("@pterror/interact-widgets/text-field").TextFieldState, import("@pterror/interact-widgets/text-field").TextFieldEffect>;
        view: (state: import("@pterror/interact-widgets/text-field").TextFieldState, params: import("@pterror/interact-widgets/text-field").TextFieldParams) => import("@pterror/interact-behavior/view").View;
        value: (state: import("@pterror/interact-widgets/text-field").TextFieldState) => string;
    }>, params: Readonly<{
        value: string;
        multiline: boolean;
        type: 'text' | 'search' | 'password' | 'email' | 'url' | 'tel';
        placeholder: string | null;
        autocomplete: string | null;
        readOnly: boolean;
        disabled: boolean;
        required: boolean;
        invalid: boolean;
        label: string | null;
    }>, host: Readonly<{
        view: (view: import("@pterror/interact-behavior/view").View) => void;
        effect: (effect: unknown) => void;
        implementations: Readonly<{
            [question: string]: import("@pterror/interact-behavior/host").Implementation<import("@pterror/interact-widgets/text-field").TextFieldInput>;
        }>;
        tables: readonly Readonly<{
            scope: string;
            bindings: readonly import("@pterror/interact-widgets/listbox-bindings").ListboxBinding<import("@pterror/interact-widgets/text-field").TextFieldCommand>[];
        }>[] | undefined;
        now: () => number;
        schedule: (at: number, run: () => void) => () => void;
        mac: boolean;
    }>) => Readonly<{
        input: (input: import("@pterror/interact-dom/input").DomInput) => boolean;
        send: (input: import("@pterror/interact-widgets/text-field").TextFieldInput) => void;
        params: (params: Readonly<{
            value: string;
            multiline: boolean;
            type: 'text' | 'search' | 'password' | 'email' | 'url' | 'tel';
            placeholder: string | null;
            autocomplete: string | null;
            readOnly: boolean;
            disabled: boolean;
            required: boolean;
            invalid: boolean;
            label: string | null;
        }>) => void;
        stop: () => void;
    }>;
}>;
export type TextFieldProps = PropsOf<typeof ready>;
export type TextFieldElement = ElementOf<typeof ready>;
/**
 * The text field (text-field.js) as a component: a field the platform edits. `value` is its text: the app's when its
 * prop is given, and the component's own otherwise, starting from `defaultValue` (empty when neither is given); each
 * edit is a change told to the app, which settles it. `multiline` makes it a textarea. `type`, `placeholder` and
 * `autocomplete` are HTML's; `readOnly`, `disabled`, `required` and `invalid` its states; `label` its
 * accessible name, where no visible label names it (a host names the elements outside that label and describe it
 * `label` and `description`).
 * Its text committed (Enter in a single-line field, focus leaving after an edit) is the `commit` event, its `value`
 * the text.
 *
 * As a custom element (`<interact-text-field>`): each prop is a property, and those an attribute can give an attribute
 * too, in kebab case. `value` hold the value now, and a change to one is a cancelable `valuechange` event
 * (`detail.value` the value after it), which the property takes unless the event is canceled. It draws in a shadow root
 * of its own, or into itself with the `light` attribute; server HTML (`textFieldHTML`) is hydrated where it draws.
 * @returns {new () => TextFieldElement} The element's class, made anew each call, for the app to define
 */
declare function textFieldElement(): new () => TextFieldElement;
/**
 * Defines the element in a registry (by default the page's), under a tag (by default `interact-text-field`), unless the
 * registry has that tag already
 * @param {CustomElementRegistry} [registry] - The registry
 * @param {string} [tag] - The tag
 * @returns {void}
 */
declare function defineTextField(registry?: CustomElementRegistry, tag?: string): void;
/**
 * The element as a server renders it, from its props: its tag, its attributes (its `id`, `light`, and the props an
 * attribute gives), and its drawing, in a declarative shadow root unless it is in light DOM. The client gives the
 * element the same props, setting those no attribute gives as properties before the element is defined
 * @param {TextFieldProps} props - Its props
 * @param {ServerOptions} [options] - How it is rendered
 * @returns {string} The HTML
 */
declare function textFieldHTML(props: TextFieldProps, options?: ServerOptions): string;
export { defineTextField, textFieldElement, textFieldHTML };
