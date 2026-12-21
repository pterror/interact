/**
 * A non-modal popup: a button holding the app's `trigger` slot that shows and hides a non-modal dialog against it,
 * over the page, holding the app's children. `open` is its state: the app's when its prop is given, and the
 * component's own otherwise, starting from `defaultOpen` (closed when neither is given). A press on the button opens it
 * and gives the dialog focus; a press on it again, Escape (giving focus back to the button), a press outside it and
 * focus leaving it close it, each a change told to the app, which settles it. With `titled`, the app's `title` slot
 * names the dialog; `label` is its accessible name where it has no title. `disabled` takes the button out of the tab
 * sequence, and nothing opens it.
 *
 * Solid draws it (Solid 1.8+): each part as the element the DOM renderer would draw, so a server renders what the
 * client hydrates.
 * The app fills the view's slots (`default`, `trigger`, `title`): the default slot with its children, any other by the prop of its name.
 */
declare const Popup: (props: Readonly<{
    open?: boolean | undefined;
    defaultOpen?: boolean | undefined;
    titled?: boolean | undefined;
    label?: string | null | undefined;
    disabled?: boolean | undefined;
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
        [question: string]: import("@pterror/interact-behavior/host").Implementation<import("@pterror/interact-widgets/popup").PopupInput>;
    }> | undefined;
    dragContext?: import("@pterror/interact-dom/drag-context").DragContext | undefined;
    bindings?: readonly Readonly<{
        scope: string;
        bindings: readonly import("@pterror/interact-widgets/listbox-bindings").ListboxBinding<import("@pterror/interact-widgets/popup").PopupCommand>[];
    }>[] | undefined;
    messages?: import("@pterror/interact-dom/messages").Messages | undefined;
    clock?: import("./ready.js").Clock | undefined;
}> & Readonly<{
    implementations?: Partial<Readonly<Record<string, never>>> | undefined;
}> & Readonly<{
    item?: ((item: import("@pterror/interact-behavior/view").ItemId, collection: string) => import("./adapter.js").SolidElement) | undefined;
}> & Readonly<{
    children?: import("./adapter.js").SolidElement | undefined;
}> & Readonly<{
    title?: import("solid-js").JSX.Element;
    trigger?: import("solid-js").JSX.Element;
}>) => import("./adapter.js").SolidElement;
/**
 * A non-modal popup: a button holding the app's `trigger` slot that shows and hides a non-modal dialog against it,
 * over the page, holding the app's children. `open` is its state: the app's when its prop is given, and the
 * component's own otherwise, starting from `defaultOpen` (closed when neither is given). A press on the button opens it
 * and gives the dialog focus; a press on it again, Escape (giving focus back to the button), a press outside it and
 * focus leaving it close it, each a change told to the app, which settles it. With `titled`, the app's `title` slot
 * names the dialog; `label` is its accessible name where it has no title. `disabled` takes the button out of the tab
 * sequence, and nothing opens it.
 *
 * Headless (Solid 1.8+): the app draws each part of `view()` with its own markup, spreading `propsOf(part)` on it
 * (which follows that part as the view changes), and the live region after the parts, spreading `liveRegion`.
 */
declare const createPopup: (props: import("./ready.js").ReadyProps<Readonly<{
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
    view: import("solid-js").Accessor<import("@pterror/interact-behavior/view").View>;
    propsOf: (part: import("@pterror/interact-behavior/view").Part) => import("./adapter.js").Props;
    liveRegion: import("./adapter.js").Props;
}>;
export { Popup, createPopup };
