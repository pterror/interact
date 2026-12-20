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
 * Vue draws it: each part as the element the DOM renderer would draw, so a server renders what the client hydrates;
 * each item the host draws by the `item` slot, given `{ item, collection }`, and each slot of the view by
 * the slot of its name, given no scope. A bound value is `v-model:<name>`.
 */
declare const Spinbutton: import("vue").DefineSetupFnComponent<import("./ready.js").ReadyProps<Readonly<{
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
}>>>;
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
 * Headless: called in the app's setup with a getter giving its props, `onUpdate:<name>` hearing a
 * bound value's changes; the app draws each part of `view` with its own markup, binding `propsOf(part)` on it, and the
 * live region after the parts, binding `liveRegion`.
 */
declare const useSpinbutton: (props: () => import("./ready.js").ReadyProps<Readonly<{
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
    view: Readonly<import("vue").ShallowRef<import("@pterror/interact-behavior/view").View>>;
    propsOf: (part: import("@pterror/interact-behavior/view").Part) => import("./ready.js").PartProps;
    liveRegion: import("./ready.js").PartProps;
}>;
export { Spinbutton, useSpinbutton };
