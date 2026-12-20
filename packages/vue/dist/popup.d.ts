/**
 * A non-modal popup: a button holding the app's `trigger` slot that shows and hides a non-modal dialog against it,
 * over the page, holding the app's children. `open` is its state: the app's when its prop is given, and the
 * component's own otherwise, starting from `defaultOpen` (closed when neither is given). A press on the button opens it
 * and gives the dialog focus; a press on it again, Escape (giving focus back to the button), a press outside it and
 * focus leaving it close it, each a change told to the app, which settles it. With `titled`, the app's `title` slot
 * names the dialog; `label` is its accessible name where it has no title. `disabled` takes the button out of the tab
 * sequence, and nothing opens it.
 *
 * Vue draws it: each part as the element the DOM renderer would draw, so a server renders what the client hydrates;
 * each item the host draws by the `item` slot, given `{ item, collection }`, and each slot of the view by
 * the slot of its name, given no scope. A bound value is `v-model:<name>`.
 */
declare const Popup: import("vue").DefineSetupFnComponent<import("./ready.js").ReadyProps<Readonly<{
    open?: boolean | undefined;
    defaultOpen?: boolean | undefined;
    titled?: boolean | undefined;
    label?: string | null | undefined;
    disabled?: boolean | undefined;
    implementations?: Partial<import("@pterror/interact-widgets/button-parts").ButtonImplementations> | undefined;
}>, Readonly<Record<string, never>>, import("@pterror/interact-widgets/popup").PopupInput, Readonly<{
    scope: string;
    bindings: readonly import("@pterror/interact-widgets/listbox-bindings").ListboxBinding<import("@pterror/interact-widgets/popup").PopupCommand>[];
}>>>;
/**
 * A non-modal popup: a button holding the app's `trigger` slot that shows and hides a non-modal dialog against it,
 * over the page, holding the app's children. `open` is its state: the app's when its prop is given, and the
 * component's own otherwise, starting from `defaultOpen` (closed when neither is given). A press on the button opens it
 * and gives the dialog focus; a press on it again, Escape (giving focus back to the button), a press outside it and
 * focus leaving it close it, each a change told to the app, which settles it. With `titled`, the app's `title` slot
 * names the dialog; `label` is its accessible name where it has no title. `disabled` takes the button out of the tab
 * sequence, and nothing opens it.
 *
 * Headless: called in the app's setup with a getter giving its props, `onUpdate:<name>` hearing a
 * bound value's changes; the app draws each part of `view` with its own markup, binding `propsOf(part)` on it, and the
 * live region after the parts, binding `liveRegion`.
 */
declare const usePopup: (props: () => import("./ready.js").ReadyProps<Readonly<{
    open?: boolean | undefined;
    defaultOpen?: boolean | undefined;
    titled?: boolean | undefined;
    label?: string | null | undefined;
    disabled?: boolean | undefined;
    implementations?: Partial<import("@pterror/interact-widgets/button-parts").ButtonImplementations> | undefined;
}>, Readonly<Record<string, never>>, import("@pterror/interact-widgets/popup").PopupInput, Readonly<{
    scope: string;
    bindings: readonly import("@pterror/interact-widgets/listbox-bindings").ListboxBinding<import("@pterror/interact-widgets/popup").PopupCommand>[];
}>>) => Readonly<{
    view: Readonly<import("vue").ShallowRef<import("@pterror/interact-behavior/view").View>>;
    propsOf: (part: import("@pterror/interact-behavior/view").Part) => import("./ready.js").PartProps;
    liveRegion: import("./ready.js").PartProps;
}>;
export { Popup, usePopup };
