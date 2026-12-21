/**
 * The tabs of the WAI-ARIA APG (https://www.w3.org/WAI/ARIA/apg/patterns/tabs/), with automatic activation: a tablist
 * of the app's tabs, drawn by the host (by default as their identities), and one panel holding the app's children for
 * the tab selected. `items` is the tabs' identities in order, and `value` the tab selected (`null`: the first); each
 * is the app's when its prop is given, and the component's own otherwise, starting from `defaultItems` or
 * `defaultValue`. `vertical` runs the tablist down the page, and `direction` (`ltr` when not given) is the writing
 * direction. `manual` selects a tab only when it is activated (Enter, Space, a press), not as focus lands on it. A
 * tab selected is told to the app, which settles it. With `removable`, Delete asks the app to remove the tab active
 * (the `remove` event, its `item` the tab), as does a press on the tab's close control; the tabs never remove a tab
 * themselves. The close control holds an empty `close-icon` part for the app's styles to draw, or, with
 * `closeContent`, the host's drawing of the tab in the `closes` collection. With `reorderable`, Ctrl+Shift with Page
 * Down and Page Up moves the tab active a place along the tablist, and with End and Home to an end, and a tab dragged
 * lands where it is let go, the tabs it passes moving aside: a change to `items` the app settles. Reorderable tabs
 * given a `container` take part in the drag shared by the widgets given the same `dragContext` (the DOM's
 * `dragContext`): a tab dragged onto another of them moves there, as does one moved by the `moveNextGroup` and
 * `movePreviousGroup` commands (which the app binds), told to the app once, by the context.
 *
 * Solid draws it (Solid 1.8+): each part as the element the DOM renderer would draw, so a server renders what the
 * client hydrates.
 * The app fills the view's slots (`default`): the default slot with its children, any other by the prop of its name.
 */
declare const Tabs: (props: Readonly<{
    items?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
    defaultItems?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
    itemLabels?: Readonly<{
        [item: string]: string;
    }> | undefined;
    disabledItems?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
    value?: import("@pterror/interact-behavior/view").ItemId | null | undefined;
    defaultValue?: import("@pterror/interact-behavior/view").ItemId | null | undefined;
    vertical?: boolean | undefined;
    direction?: 'ltr' | 'rtl' | undefined;
    manual?: boolean | undefined;
    removable?: boolean | undefined;
    reorderable?: boolean | undefined;
    closeContent?: boolean | undefined;
    label?: string | null | undefined;
    container?: import("@pterror/interact-behavior/view").ItemId | null | undefined;
    implementations?: Partial<import("@pterror/interact-widgets/tabs").TabsImplementations<import("@pterror/interact-behavior/indexed-items").IndexedItems>> | undefined;
}> & Readonly<{
    id?: string | undefined;
    partIds?: Readonly<{
        [part: string]: string;
    }> | undefined;
    outside?: Readonly<{
        [name: string]: string;
    }> | undefined;
    hostImplementations?: Readonly<{
        [question: string]: import("@pterror/interact-behavior/host").Implementation<import("@pterror/interact-widgets/tabs-component").Input>;
    }> | undefined;
    dragContext?: import("@pterror/interact-dom/drag-context").DragContext | undefined;
    bindings?: readonly Readonly<{
        scope: string;
        bindings: readonly import("@pterror/interact-widgets/listbox-bindings").ListboxBinding<import("@pterror/interact-widgets/tabs").TabsCommand>[];
    }>[] | undefined;
    messages?: import("@pterror/interact-dom/messages").Messages | undefined;
    clock?: import("./ready.js").Clock | undefined;
}> & Readonly<{
    implementations?: Partial<import("@pterror/interact-widgets/tabs").TabsImplementations<Readonly<{
        items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
        labels: readonly string[];
        texts: readonly string[];
        disabled: readonly boolean[];
        groups: readonly string[];
        ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
        unique: boolean;
        moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
    }>>> | undefined;
}> & Readonly<{
    item?: ((item: import("@pterror/interact-behavior/view").ItemId, collection: string) => import("./adapter.js").SolidElement) | undefined;
}> & Readonly<{
    children?: import("./adapter.js").SolidElement | undefined;
}> & Readonly<{}>) => import("./adapter.js").SolidElement;
/**
 * The tabs of the WAI-ARIA APG (https://www.w3.org/WAI/ARIA/apg/patterns/tabs/), with automatic activation: a tablist
 * of the app's tabs, drawn by the host (by default as their identities), and one panel holding the app's children for
 * the tab selected. `items` is the tabs' identities in order, and `value` the tab selected (`null`: the first); each
 * is the app's when its prop is given, and the component's own otherwise, starting from `defaultItems` or
 * `defaultValue`. `vertical` runs the tablist down the page, and `direction` (`ltr` when not given) is the writing
 * direction. `manual` selects a tab only when it is activated (Enter, Space, a press), not as focus lands on it. A
 * tab selected is told to the app, which settles it. With `removable`, Delete asks the app to remove the tab active
 * (the `remove` event, its `item` the tab), as does a press on the tab's close control; the tabs never remove a tab
 * themselves. The close control holds an empty `close-icon` part for the app's styles to draw, or, with
 * `closeContent`, the host's drawing of the tab in the `closes` collection. With `reorderable`, Ctrl+Shift with Page
 * Down and Page Up moves the tab active a place along the tablist, and with End and Home to an end, and a tab dragged
 * lands where it is let go, the tabs it passes moving aside: a change to `items` the app settles. Reorderable tabs
 * given a `container` take part in the drag shared by the widgets given the same `dragContext` (the DOM's
 * `dragContext`): a tab dragged onto another of them moves there, as does one moved by the `moveNextGroup` and
 * `movePreviousGroup` commands (which the app binds), told to the app once, by the context.
 *
 * Headless (Solid 1.8+): the app draws each part of `view()` with its own markup, spreading `propsOf(part)` on it
 * (which follows that part as the view changes), and the live region after the parts, spreading `liveRegion`.
 */
declare const createTabs: (props: import("./ready.js").ReadyProps<Readonly<{
    items?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
    defaultItems?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
    itemLabels?: Readonly<{
        [item: string]: string;
    }> | undefined;
    disabledItems?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
    value?: import("@pterror/interact-behavior/view").ItemId | null | undefined;
    defaultValue?: import("@pterror/interact-behavior/view").ItemId | null | undefined;
    vertical?: boolean | undefined;
    direction?: 'ltr' | 'rtl' | undefined;
    manual?: boolean | undefined;
    removable?: boolean | undefined;
    reorderable?: boolean | undefined;
    closeContent?: boolean | undefined;
    label?: string | null | undefined;
    container?: import("@pterror/interact-behavior/view").ItemId | null | undefined;
    implementations?: Partial<import("@pterror/interact-widgets/tabs").TabsImplementations<import("@pterror/interact-behavior/indexed-items").IndexedItems>> | undefined;
}>, import("@pterror/interact-widgets/tabs").TabsImplementations<Readonly<{
    items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
    labels: readonly string[];
    texts: readonly string[];
    disabled: readonly boolean[];
    groups: readonly string[];
    ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
    unique: boolean;
    moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
}>>, import("@pterror/interact-widgets/tabs-component").Input, Readonly<{
    scope: string;
    bindings: readonly import("@pterror/interact-widgets/listbox-bindings").ListboxBinding<import("@pterror/interact-widgets/tabs").TabsCommand>[];
}>>) => Readonly<{
    view: import("solid-js").Accessor<import("@pterror/interact-behavior/view").View>;
    propsOf: (part: import("@pterror/interact-behavior/view").Part) => import("./adapter.js").Props;
    liveRegion: import("./adapter.js").Props;
}>;
export { Tabs, createTabs };
