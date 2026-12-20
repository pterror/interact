/**
 * The modal dialog of the WAI-ARIA APG (https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/), holding the app's
 * children over the page while it is open, everything else inert. `open` is its state: the app's when its prop is
 * given, and the component's own otherwise, starting from `defaultOpen` (closed when neither is given). The app opens
 * it; Escape and a press outside close it, a change told to the app, which settles it. With `titled`, the app's
 * `title` slot names it, and with `described` its `description` slot describes it; `label` is its accessible name
 * where it has no title. `alert` makes it an alert dialog (role `alertdialog`), whose description is its message.
 *
 * Vue draws it: each part as the element the DOM renderer would draw, so a server renders what the client hydrates;
 * each item the host draws by the `item` slot, given `{ item, collection }`, and each slot of the view by
 * the slot of its name, given no scope. A bound value is `v-model:<name>`.
 */
declare const Dialog: import("vue").DefineSetupFnComponent<import("./ready.js").ReadyProps<Readonly<{
    open?: boolean | undefined;
    defaultOpen?: boolean | undefined;
    alert?: boolean | undefined;
    titled?: boolean | undefined;
    described?: boolean | undefined;
    label?: string | null | undefined;
    implementations?: Partial<import("@pterror/interact-widgets/button-parts").ButtonImplementations> | undefined;
}>, Readonly<Record<string, never>>, import("@pterror/interact-widgets/dialog").DialogInput, Readonly<{
    scope: string;
    bindings: readonly import("@pterror/interact-widgets/listbox-bindings").ListboxBinding<import("@pterror/interact-widgets/dialog").DialogCommand>[];
}>>>;
/**
 * The modal dialog of the WAI-ARIA APG (https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/), holding the app's
 * children over the page while it is open, everything else inert. `open` is its state: the app's when its prop is
 * given, and the component's own otherwise, starting from `defaultOpen` (closed when neither is given). The app opens
 * it; Escape and a press outside close it, a change told to the app, which settles it. With `titled`, the app's
 * `title` slot names it, and with `described` its `description` slot describes it; `label` is its accessible name
 * where it has no title. `alert` makes it an alert dialog (role `alertdialog`), whose description is its message.
 *
 * Headless: called in the app's setup with a getter giving its props, `onUpdate:<name>` hearing a
 * bound value's changes; the app draws each part of `view` with its own markup, binding `propsOf(part)` on it, and the
 * live region after the parts, binding `liveRegion`.
 */
declare const useDialog: (props: () => import("./ready.js").ReadyProps<Readonly<{
    open?: boolean | undefined;
    defaultOpen?: boolean | undefined;
    alert?: boolean | undefined;
    titled?: boolean | undefined;
    described?: boolean | undefined;
    label?: string | null | undefined;
    implementations?: Partial<import("@pterror/interact-widgets/button-parts").ButtonImplementations> | undefined;
}>, Readonly<Record<string, never>>, import("@pterror/interact-widgets/dialog").DialogInput, Readonly<{
    scope: string;
    bindings: readonly import("@pterror/interact-widgets/listbox-bindings").ListboxBinding<import("@pterror/interact-widgets/dialog").DialogCommand>[];
}>>) => Readonly<{
    view: Readonly<import("vue").ShallowRef<import("@pterror/interact-behavior/view").View>>;
    propsOf: (part: import("@pterror/interact-behavior/view").Part) => import("./ready.js").PartProps;
    liveRegion: import("./ready.js").PartProps;
}>;
export { Dialog, useDialog };
