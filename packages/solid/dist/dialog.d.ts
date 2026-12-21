/**
 * The modal dialog of the WAI-ARIA APG (https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/), holding the app's
 * children over the page while it is open, everything else inert. `open` is its state: the app's when its prop is
 * given, and the component's own otherwise, starting from `defaultOpen` (closed when neither is given). The app opens
 * it; Escape and a press outside close it, a change told to the app, which settles it. With `titled`, the app's
 * `title` slot names it, and with `described` its `description` slot describes it; `label` is its accessible name
 * where it has no title. `alert` makes it an alert dialog (role `alertdialog`), whose description is its message.
 *
 * Solid draws it (Solid 1.8+): each part as the element the DOM renderer would draw, so a server renders what the
 * client hydrates.
 * The app fills the view's slots (`default`, `title`, `description`): the default slot with its children, any other by the prop of its name.
 */
declare const Dialog: (props: Readonly<{
    open?: boolean | undefined;
    defaultOpen?: boolean | undefined;
    alert?: boolean | undefined;
    titled?: boolean | undefined;
    described?: boolean | undefined;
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
        [question: string]: import("@pterror/interact-behavior/host").Implementation<import("@pterror/interact-widgets/dialog").DialogInput>;
    }> | undefined;
    dragContext?: import("@pterror/interact-dom/drag-context").DragContext | undefined;
    bindings?: readonly Readonly<{
        scope: string;
        bindings: readonly import("@pterror/interact-widgets/listbox-bindings").ListboxBinding<import("@pterror/interact-widgets/dialog").DialogCommand>[];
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
    description?: import("solid-js").JSX.Element;
    title?: import("solid-js").JSX.Element;
}>) => import("./adapter.js").SolidElement;
/**
 * The modal dialog of the WAI-ARIA APG (https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/), holding the app's
 * children over the page while it is open, everything else inert. `open` is its state: the app's when its prop is
 * given, and the component's own otherwise, starting from `defaultOpen` (closed when neither is given). The app opens
 * it; Escape and a press outside close it, a change told to the app, which settles it. With `titled`, the app's
 * `title` slot names it, and with `described` its `description` slot describes it; `label` is its accessible name
 * where it has no title. `alert` makes it an alert dialog (role `alertdialog`), whose description is its message.
 *
 * Headless (Solid 1.8+): the app draws each part of `view()` with its own markup, spreading `propsOf(part)` on it
 * (which follows that part as the view changes), and the live region after the parts, spreading `liveRegion`.
 */
declare const createDialog: (props: import("./ready.js").ReadyProps<Readonly<{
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
    view: import("solid-js").Accessor<import("@pterror/interact-behavior/view").View>;
    propsOf: (part: import("@pterror/interact-behavior/view").Part) => import("./adapter.js").Props;
    liveRegion: import("./adapter.js").Props;
}>;
export { Dialog, createDialog };
