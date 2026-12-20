/**
 * The modal dialog of the WAI-ARIA APG (https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/), holding the app's
 * children over the page while it is open, everything else inert. `open` is its state: the app's when its prop is
 * given, and the component's own otherwise, starting from `defaultOpen` (closed when neither is given). The app opens
 * it; Escape and a press outside close it, a change told to the app, which settles it. `label` is its accessible
 * name, where its content has no heading the app names it by.
 *
 * React draws it: each part as the element the DOM renderer would draw, so a server renders what the client hydrates.
 * The app fills the view's slots (`default`): the default slot with its children, any other by the prop of its name.
 */
declare const Dialog: (props: Readonly<{
    open?: boolean | undefined;
    defaultOpen?: boolean | undefined;
    label?: string | null | undefined;
    implementations?: Partial<import("@pterror/interact-widgets/button-parts").ButtonImplementations> | undefined;
}> & Readonly<{
    id?: string | undefined;
    outside?: Readonly<{
        [name: string]: string;
    }> | undefined;
    hostImplementations?: Readonly<{
        [question: string]: import("@pterror/interact-behavior/host").Implementation<import("@pterror/interact-widgets/dialog").DialogInput>;
    }> | undefined;
    bindings?: readonly Readonly<{
        scope: string;
        bindings: readonly import("@pterror/interact-widgets/listbox-bindings").ListboxBinding<import("@pterror/interact-widgets/dialog").DialogCommand>[];
    }>[] | undefined;
    messages?: import("@pterror/interact-dom/messages").Messages | undefined;
    clock?: import("./ready.js").Clock | undefined;
}> & Readonly<{
    implementations?: Partial<Readonly<Record<string, never>>> | undefined;
}> & Readonly<{
    item?: ((item: import("@pterror/interact-behavior/view").ItemId, collection: string) => import("react").ReactNode) | undefined;
}> & Readonly<{
    children?: import("react").ReactNode | undefined;
}> & Readonly<{}>) => import("react").ReactElement;
/**
 * The modal dialog of the WAI-ARIA APG (https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/), holding the app's
 * children over the page while it is open, everything else inert. `open` is its state: the app's when its prop is
 * given, and the component's own otherwise, starting from `defaultOpen` (closed when neither is given). The app opens
 * it; Escape and a press outside close it, a change told to the app, which settles it. `label` is its accessible
 * name, where its content has no heading the app names it by.
 *
 * Headless: the app draws each part of `view` with its own markup, spreading `propsOf(part)` on it, and the live region
 * after the parts, spreading `liveRegion`.
 */
declare const useDialog: (props: import("./ready.js").ReadyProps<Readonly<{
    open?: boolean | undefined;
    defaultOpen?: boolean | undefined;
    label?: string | null | undefined;
    implementations?: Partial<import("@pterror/interact-widgets/button-parts").ButtonImplementations> | undefined;
}>, Readonly<Record<string, never>>, import("@pterror/interact-widgets/dialog").DialogInput, Readonly<{
    scope: string;
    bindings: readonly import("@pterror/interact-widgets/listbox-bindings").ListboxBinding<import("@pterror/interact-widgets/dialog").DialogCommand>[];
}>>) => Readonly<{
    view: import("@pterror/interact-behavior/view").View;
    propsOf: (part: import("@pterror/interact-behavior/view").Part) => import("./ready.js").PartProps;
    liveRegion: import("./ready.js").PartProps;
}>;
export { Dialog, useDialog };
