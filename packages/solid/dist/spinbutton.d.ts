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
 * Solid draws it (Solid 1.8+): each part as the element the DOM renderer would draw, so a server renders what the
 * client hydrates.
 * The app fills the view's slots (`increase`, `decrease`): the default slot with its children, any other by the prop of its name.
 */
declare const Spinbutton: (props: Readonly<{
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
}> & Readonly<{
    id?: string | undefined;
    partIds?: Readonly<{
        [part: string]: string;
    }> | undefined;
    outside?: Readonly<{
        [name: string]: string;
    }> | undefined;
    hostImplementations?: Readonly<{
        [question: string]: import("@pterror/interact-behavior/host").Implementation<import("@pterror/interact-widgets/spinbutton").SpinbuttonInput>;
    }> | undefined;
    dragContext?: import("@pterror/interact-dom/drag-context").DragContext | undefined;
    bindings?: readonly Readonly<{
        scope: string;
        bindings: readonly import("@pterror/interact-widgets/listbox-bindings").ListboxBinding<import("@pterror/interact-widgets/spinbutton").SpinbuttonCommand>[];
    }>[] | undefined;
    messages?: import("@pterror/interact-dom/messages").Messages | undefined;
    clock?: import("./ready.js").Clock | undefined;
}> & Readonly<{
    implementations?: Partial<Readonly<{
        parse: (text: string) => number | null;
        format: (value: number) => string;
        valueText: ((value: number) => string) | null;
    }>> | undefined;
}> & Readonly<{
    item?: ((item: import("@pterror/interact-behavior/view").ItemId, collection: string) => import("./adapter.js").SolidElement) | undefined;
}> & Readonly<{
    decrease?: import("solid-js").JSX.Element;
    increase?: import("solid-js").JSX.Element;
}>) => import("./adapter.js").SolidElement;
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
 * Headless (Solid 1.8+): the app draws each part of `view()` with its own markup, spreading `propsOf(part)` on it
 * (which follows that part as the view changes), and the live region after the parts, spreading `liveRegion`.
 */
declare const createSpinbutton: (props: import("./ready.js").ReadyProps<Readonly<{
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
}>, Readonly<{
    parse: (text: string) => number | null;
    format: (value: number) => string;
    valueText: ((value: number) => string) | null;
}>, import("@pterror/interact-widgets/spinbutton").SpinbuttonInput, Readonly<{
    scope: string;
    bindings: readonly import("@pterror/interact-widgets/listbox-bindings").ListboxBinding<import("@pterror/interact-widgets/spinbutton").SpinbuttonCommand>[];
}>>) => Readonly<{
    view: import("solid-js").Accessor<import("@pterror/interact-behavior/view").View>;
    propsOf: (part: import("@pterror/interact-behavior/view").Part) => import("./adapter.js").Props;
    liveRegion: import("./adapter.js").Props;
}>;
export { Spinbutton, createSpinbutton };
