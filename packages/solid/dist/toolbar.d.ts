/**
 * The toolbar of the WAI-ARIA APG (https://www.w3.org/WAI/ARIA/apg/patterns/toolbar/): a row of the app's buttons,
 * drawn by the host (by default as their labels), one stop in the tab order, the arrows moving among them. `items` is
 * the buttons' identities in order, and `pressed` the toggle buttons pressed; each is the app's when its prop is given,
 * and the component's own otherwise, starting from `defaultItems` or `defaultPressed`. `toggles` are the buttons that
 * are toggle buttons; a press on one flips it, told to the app, which settles it, and a press on any other is the
 * `press` event, its `item` the button. A disabled button (`disabledItems`) stays focusable and does nothing.
 * `vertical` runs the toolbar down the page, and `direction` (`ltr` when not given) is the writing direction. The
 * toolbar never changes the buttons.
 *
 * `disclosures` are disclosure buttons: each shows and hides the app's element whose id `controls` gives by its
 * identity's text, `expanded` (or `defaultExpanded`) those showing theirs, a press flipping one, told as a change the
 * app settles. A button that is a key of `submenus` is a menu button: a press, or Down or Up across the page, opens its
 * menu, the items `submenus` gives it (any of which may open a submenu of its own), with the menu button's
 * `itemKinds`, `itemGroups`, `groupLabels` and `checked` (or `defaultChecked`) as the menus have them (menu-parts.js),
 * an item activated the `action` event. The menus' items have labels and are disabled apart from the buttons
 * (`menuItemLabels`, `disabledMenuItems`): a menu item and a button are told apart whatever their identities. Drawn
 * in a shadow root, a disclosure button reaches an element of the id outside the root by ARIA's element reflection
 * (the DOM platform's).
 *
 * Solid draws it (Solid 1.8+): each part as the element the DOM renderer would draw, so a server renders what the
 * client hydrates.
 */
declare const Toolbar: (props: Readonly<{
    items?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
    defaultItems?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
    itemLabels?: Readonly<{
        [item: string]: string;
    }> | undefined;
    disabledItems?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
    toggles?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
    pressed?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
    defaultPressed?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
    disclosures?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
    expanded?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
    defaultExpanded?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
    controls?: Readonly<{
        [item: string]: string;
    }> | undefined;
    submenus?: Readonly<{
        [item: string]: readonly import("@pterror/interact-behavior/view").ItemId[];
    }> | undefined;
    itemKinds?: Readonly<{
        [item: string]: import("@pterror/interact-widgets/menu").MenuItemKind;
    }> | undefined;
    itemGroups?: Readonly<{
        [item: string]: string;
    }> | undefined;
    groupLabels?: Readonly<{
        [group: string]: string;
    }> | undefined;
    menuItemLabels?: Readonly<{
        [item: string]: string;
    }> | undefined;
    disabledMenuItems?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
    checked?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
    defaultChecked?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
    pause?: number | undefined;
    vertical?: boolean | undefined;
    direction?: 'ltr' | 'rtl' | undefined;
    label?: string | null | undefined;
    implementations?: Partial<import("@pterror/interact-widgets/toolbar").ToolbarImplementations<import("@pterror/interact-behavior/indexed-items").IndexedItems, import("@pterror/interact-widgets/indexed-menu").IndexedMenu, import("@pterror/interact-behavior/indexed-items").IndexedItems>> | undefined;
}> & Readonly<{
    id?: string | undefined;
    partIds?: Readonly<{
        [part: string]: string;
    }> | undefined;
    outside?: Readonly<{
        [name: string]: string;
    }> | undefined;
    hostImplementations?: Readonly<{
        [question: string]: import("@pterror/interact-behavior/host").Implementation<import("@pterror/interact-widgets/toolbar-component").Input>;
    }> | undefined;
    dragContext?: import("@pterror/interact-dom/drag-context").DragContext | undefined;
    bindings?: readonly Readonly<{
        scope: string;
        bindings: readonly import("@pterror/interact-widgets/listbox-bindings").ListboxBinding<import("@pterror/interact-widgets/toolbar").ToolbarCommand>[];
    }>[] | undefined;
    messages?: import("@pterror/interact-dom/messages").Messages | undefined;
    clock?: import("./ready.js").Clock | undefined;
}> & Readonly<{
    implementations?: Partial<import("@pterror/interact-widgets/toolbar").ToolbarImplementations<Readonly<{
        items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
        labels: readonly string[];
        texts: readonly string[];
        disabled: readonly boolean[];
        groups: readonly string[];
        ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
        unique: boolean;
        moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
    }>, Readonly<{
        menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
        opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
        kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
        disabled: Readonly<Record<string, boolean>>;
        groups: Readonly<Record<string, string>>;
        groupLabels: Readonly<Record<string, string>>;
    }>, Readonly<{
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
}> & Readonly<{}>) => import("./adapter.js").SolidElement;
/**
 * The toolbar of the WAI-ARIA APG (https://www.w3.org/WAI/ARIA/apg/patterns/toolbar/): a row of the app's buttons,
 * drawn by the host (by default as their labels), one stop in the tab order, the arrows moving among them. `items` is
 * the buttons' identities in order, and `pressed` the toggle buttons pressed; each is the app's when its prop is given,
 * and the component's own otherwise, starting from `defaultItems` or `defaultPressed`. `toggles` are the buttons that
 * are toggle buttons; a press on one flips it, told to the app, which settles it, and a press on any other is the
 * `press` event, its `item` the button. A disabled button (`disabledItems`) stays focusable and does nothing.
 * `vertical` runs the toolbar down the page, and `direction` (`ltr` when not given) is the writing direction. The
 * toolbar never changes the buttons.
 *
 * `disclosures` are disclosure buttons: each shows and hides the app's element whose id `controls` gives by its
 * identity's text, `expanded` (or `defaultExpanded`) those showing theirs, a press flipping one, told as a change the
 * app settles. A button that is a key of `submenus` is a menu button: a press, or Down or Up across the page, opens its
 * menu, the items `submenus` gives it (any of which may open a submenu of its own), with the menu button's
 * `itemKinds`, `itemGroups`, `groupLabels` and `checked` (or `defaultChecked`) as the menus have them (menu-parts.js),
 * an item activated the `action` event. The menus' items have labels and are disabled apart from the buttons
 * (`menuItemLabels`, `disabledMenuItems`): a menu item and a button are told apart whatever their identities. Drawn
 * in a shadow root, a disclosure button reaches an element of the id outside the root by ARIA's element reflection
 * (the DOM platform's).
 *
 * Headless (Solid 1.8+): the app draws each part of `view()` with its own markup, spreading `propsOf(part)` on it
 * (which follows that part as the view changes), and the live region after the parts, spreading `liveRegion`.
 */
declare const createToolbar: (props: import("./ready.js").ReadyProps<Readonly<{
    items?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
    defaultItems?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
    itemLabels?: Readonly<{
        [item: string]: string;
    }> | undefined;
    disabledItems?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
    toggles?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
    pressed?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
    defaultPressed?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
    disclosures?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
    expanded?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
    defaultExpanded?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
    controls?: Readonly<{
        [item: string]: string;
    }> | undefined;
    submenus?: Readonly<{
        [item: string]: readonly import("@pterror/interact-behavior/view").ItemId[];
    }> | undefined;
    itemKinds?: Readonly<{
        [item: string]: import("@pterror/interact-widgets/menu").MenuItemKind;
    }> | undefined;
    itemGroups?: Readonly<{
        [item: string]: string;
    }> | undefined;
    groupLabels?: Readonly<{
        [group: string]: string;
    }> | undefined;
    menuItemLabels?: Readonly<{
        [item: string]: string;
    }> | undefined;
    disabledMenuItems?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
    checked?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
    defaultChecked?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
    pause?: number | undefined;
    vertical?: boolean | undefined;
    direction?: 'ltr' | 'rtl' | undefined;
    label?: string | null | undefined;
    implementations?: Partial<import("@pterror/interact-widgets/toolbar").ToolbarImplementations<import("@pterror/interact-behavior/indexed-items").IndexedItems, import("@pterror/interact-widgets/indexed-menu").IndexedMenu, import("@pterror/interact-behavior/indexed-items").IndexedItems>> | undefined;
}>, import("@pterror/interact-widgets/toolbar").ToolbarImplementations<Readonly<{
    items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
    labels: readonly string[];
    texts: readonly string[];
    disabled: readonly boolean[];
    groups: readonly string[];
    ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
    unique: boolean;
    moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
}>, Readonly<{
    menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
    opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
    kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
    disabled: Readonly<Record<string, boolean>>;
    groups: Readonly<Record<string, string>>;
    groupLabels: Readonly<Record<string, string>>;
}>, Readonly<{
    items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
    labels: readonly string[];
    texts: readonly string[];
    disabled: readonly boolean[];
    groups: readonly string[];
    ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
    unique: boolean;
    moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
}>>, import("@pterror/interact-widgets/toolbar-component").Input, Readonly<{
    scope: string;
    bindings: readonly import("@pterror/interact-widgets/listbox-bindings").ListboxBinding<import("@pterror/interact-widgets/toolbar").ToolbarCommand>[];
}>>) => Readonly<{
    view: import("solid-js").Accessor<import("@pterror/interact-behavior/view").View>;
    propsOf: (part: import("@pterror/interact-behavior/view").Part) => import("./adapter.js").Props;
    liveRegion: import("./adapter.js").Props;
}>;
export { Toolbar, createToolbar };
