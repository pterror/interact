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
 * Solid draws it (Solid 1.8+): each part as the element the DOM renderer would draw, so a server renders what the
 * client hydrates.
 */
declare const TextField: (props: Readonly<{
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
}> & Readonly<{
    id?: string | undefined;
    partIds?: Readonly<{
        [part: string]: string;
    }> | undefined;
    outside?: Readonly<{
        [name: string]: string;
    }> | undefined;
    hostImplementations?: Readonly<{
        [question: string]: import("@pterror/interact-behavior/host").Implementation<import("@pterror/interact-widgets/text-field").TextFieldInput>;
    }> | undefined;
    dragContext?: import("@pterror/interact-dom/drag-context").DragContext | undefined;
    bindings?: readonly Readonly<{
        scope: string;
        bindings: readonly import("@pterror/interact-widgets/listbox-bindings").ListboxBinding<import("@pterror/interact-widgets/text-field").TextFieldCommand>[];
    }>[] | undefined;
    messages?: import("@pterror/interact-dom/messages").Messages | undefined;
    clock?: import("./ready.js").Clock | undefined;
}> & Readonly<{
    implementations?: Partial<Readonly<Record<string, never>>> | undefined;
}> & Readonly<{
    item?: ((item: import("@pterror/interact-behavior/view").ItemId, collection: string) => import("./adapter.js").SolidElement) | undefined;
}> & Readonly<{}>) => import("./adapter.js").SolidElement;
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
 * Headless (Solid 1.8+): the app draws each part of `view()` with its own markup, spreading `propsOf(part)` on it
 * (which follows that part as the view changes), and the live region after the parts, spreading `liveRegion`.
 */
declare const createTextField: (props: import("./ready.js").ReadyProps<Readonly<{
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
}>, Readonly<Record<string, never>>, import("@pterror/interact-widgets/text-field").TextFieldInput, Readonly<{
    scope: string;
    bindings: readonly import("@pterror/interact-widgets/listbox-bindings").ListboxBinding<import("@pterror/interact-widgets/text-field").TextFieldCommand>[];
}>>) => Readonly<{
    view: import("solid-js").Accessor<import("@pterror/interact-behavior/view").View>;
    propsOf: (part: import("@pterror/interact-behavior/view").Part) => import("./adapter.js").Props;
    liveRegion: import("./adapter.js").Props;
}>;
export { TextField, createTextField };
