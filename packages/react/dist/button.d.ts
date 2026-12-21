/**
 * The button of the WAI-ARIA APG (https://www.w3.org/WAI/ARIA/apg/patterns/button/): the app's content, which a press
 * (Enter, Space, or the pointer let go on it) tells the app as `press`. `button` is its one part, drawn as a `<button>`.
 *
 * React draws it: each part as the element the DOM renderer would draw, so a server renders what the client hydrates.
 * The app fills the view's slots (`default`): the default slot with its children, any other by the prop of its name.
 */
declare const Button: (props: Readonly<{
    disabled?: boolean | undefined;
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
        [question: string]: import("@pterror/interact-behavior/host").Implementation<import("@pterror/interact-widgets/button").ButtonInput>;
    }> | undefined;
    dragContext?: import("@pterror/interact-dom/drag-context").DragContext | undefined;
    bindings?: readonly Readonly<{
        scope: string;
        bindings: readonly import("@pterror/interact-widgets/listbox-bindings").ListboxBinding<import("@pterror/interact-widgets/button").ButtonCommand>[];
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
 * The button of the WAI-ARIA APG (https://www.w3.org/WAI/ARIA/apg/patterns/button/): the app's content, which a press
 * (Enter, Space, or the pointer let go on it) tells the app as `press`. `button` is its one part, drawn as a `<button>`.
 *
 * Headless: the app draws each part of `view` with its own markup, spreading `propsOf(part)` on it, and the live region
 * after the parts, spreading `liveRegion`.
 */
declare const useButton: (props: import("./ready.js").ReadyProps<Readonly<{
    disabled?: boolean | undefined;
    label?: string | null | undefined;
    implementations?: Partial<import("@pterror/interact-widgets/button-parts").ButtonImplementations> | undefined;
}>, Readonly<Record<string, never>>, import("@pterror/interact-widgets/button").ButtonInput, Readonly<{
    scope: string;
    bindings: readonly import("@pterror/interact-widgets/listbox-bindings").ListboxBinding<import("@pterror/interact-widgets/button").ButtonCommand>[];
}>>) => Readonly<{
    view: import("@pterror/interact-behavior/view").View;
    propsOf: (part: import("@pterror/interact-behavior/view").Part) => import("./ready.js").PartProps;
    liveRegion: import("./ready.js").PartProps;
}>;
export { Button, useButton };
