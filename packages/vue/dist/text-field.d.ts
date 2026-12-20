/**
 * The text field (text-field.js) as a component: a field the platform edits. `value` is its text: the app's when its
 * prop is given, and the component's own otherwise, starting from `defaultValue` (empty when neither is given); each
 * edit is a change told to the app, which settles it. `multiline` makes it a textarea. `type`, `placeholder` and
 * `autocomplete` are HTML's; `readOnly`, `disabled`, `required` and `invalid` its states; `label` its
 * accessible name, where no visible label names it; `description` the name of the element outside that describes it.
 * Its text committed (Enter in a single-line field, focus leaving after an edit) is the `commit` event, its `value`
 * the text.
 *
 * Vue draws it: each part as the element the DOM renderer would draw, so a server renders what the client hydrates;
 * each item the host draws by the default slot, given `{ item, collection }`. A bound value is `v-model:<name>`.
 */
declare const TextField: import("vue").DefineSetupFnComponent<import("./ready.js").ReadyProps<Readonly<{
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
    description?: string | null | undefined;
    implementations?: Partial<import("@pterror/interact-widgets/button-parts").ButtonImplementations> | undefined;
}>, Readonly<Record<string, never>>, import("@pterror/interact-widgets/text-field").TextFieldInput, Readonly<{
    scope: string;
    bindings: readonly import("@pterror/interact-widgets/listbox-bindings").ListboxBinding<import("@pterror/interact-widgets/text-field").TextFieldCommand>[];
}>>>;
/**
 * The text field (text-field.js) as a component: a field the platform edits. `value` is its text: the app's when its
 * prop is given, and the component's own otherwise, starting from `defaultValue` (empty when neither is given); each
 * edit is a change told to the app, which settles it. `multiline` makes it a textarea. `type`, `placeholder` and
 * `autocomplete` are HTML's; `readOnly`, `disabled`, `required` and `invalid` its states; `label` its
 * accessible name, where no visible label names it; `description` the name of the element outside that describes it.
 * Its text committed (Enter in a single-line field, focus leaving after an edit) is the `commit` event, its `value`
 * the text.
 *
 * Headless: called in the app's setup with a getter giving its props, `onUpdate:<name>` hearing a
 * bound value's changes; the app draws each part of `view` with its own markup, binding `propsOf(part)` on it, and the
 * live region after the parts, binding `liveRegion`.
 */
declare const useTextField: (props: () => import("./ready.js").ReadyProps<Readonly<{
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
    description?: string | null | undefined;
    implementations?: Partial<import("@pterror/interact-widgets/button-parts").ButtonImplementations> | undefined;
}>, Readonly<Record<string, never>>, import("@pterror/interact-widgets/text-field").TextFieldInput, Readonly<{
    scope: string;
    bindings: readonly import("@pterror/interact-widgets/listbox-bindings").ListboxBinding<import("@pterror/interact-widgets/text-field").TextFieldCommand>[];
}>>) => Readonly<{
    view: Readonly<import("vue").ShallowRef<import("@pterror/interact-behavior/view").View>>;
    propsOf: (part: import("@pterror/interact-behavior/view").Part) => import("./ready.js").PartProps;
    liveRegion: import("./ready.js").PartProps;
}>;
export { TextField, useTextField };
