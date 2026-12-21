/**
 * The menu button of the WAI-ARIA APG (https://www.w3.org/WAI/ARIA/apg/patterns/menu-button/): a button holding the
 * app's content that opens a menu of the app's items against it, drawn by the host (by default as their labels), with
 * submenus, checkbox and radio items, separators and groups (menu-parts.js has the props). Opening it gives the menu's
 * first item focus (its last, by Up); an item activated tells its action (the `action` event, its `item` the item) or
 * toggles it, told to the app, which settles it, and the menu closes, focus back on the button; Escape closes a menu,
 * and focus leaving or a press outside closes them all. The menus never change the items.
 *
 * Solid draws it (Solid 1.8+): each part as the element the DOM renderer would draw, so a server renders what the
 * client hydrates.
 * The app fills the view's slots (`default`): the default slot with its children, any other by the prop of its name.
 */
declare const MenuButton: (props: Readonly<{
    items?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
    defaultItems?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
    submenus?: Readonly<{
        [item: string]: readonly import("@pterror/interact-behavior/view").ItemId[];
    }> | undefined;
    itemLabels?: Readonly<{
        [item: string]: string;
    }> | undefined;
    disabledItems?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
    itemKinds?: Readonly<{
        [item: string]: import("@pterror/interact-widgets/menu").MenuItemKind;
    }> | undefined;
    itemGroups?: Readonly<{
        [item: string]: string;
    }> | undefined;
    groupLabels?: Readonly<{
        [group: string]: string;
    }> | undefined;
    checked?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
    defaultChecked?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
    label?: string | null | undefined;
    direction?: 'ltr' | 'rtl' | undefined;
    pause?: number | undefined;
    implementations?: Partial<import("@pterror/interact-widgets/menu").MenuImplementations<import("@pterror/interact-widgets/indexed-menu").IndexedMenu, import("@pterror/interact-behavior/indexed-items").IndexedItems>> | undefined;
}> & Readonly<{
    id?: string | undefined;
    partIds?: Readonly<{
        [part: string]: string;
    }> | undefined;
    outside?: Readonly<{
        [name: string]: string;
    }> | undefined;
    hostImplementations?: Readonly<{
        [question: string]: import("@pterror/interact-behavior/host").Implementation<import("@pterror/interact-widgets/menu-parts").Input>;
    }> | undefined;
    dragContext?: import("@pterror/interact-dom/drag-context").DragContext | undefined;
    bindings?: readonly Readonly<{
        scope: string;
        bindings: readonly import("@pterror/interact-widgets/listbox-bindings").ListboxBinding<import("@pterror/interact-widgets/menu").MenuCommand>[];
    }>[] | undefined;
    messages?: import("@pterror/interact-dom/messages").Messages | undefined;
    clock?: import("./ready.js").Clock | undefined;
}> & Readonly<{
    implementations?: Partial<Readonly<{
        level: (collection: Readonly<{
            menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
            opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
            kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
            disabled: Readonly<Record<string, boolean>>;
            groups: Readonly<Record<string, string>>;
            groupLabels: Readonly<Record<string, string>>;
        }>, parent: import("@pterror/interact-behavior/view").ItemId | null) => Readonly<{
            items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
            labels: readonly string[];
            texts: readonly string[];
            disabled: readonly boolean[];
            groups: readonly string[];
            ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
            unique: boolean;
            moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
        }>;
        size: (level: Readonly<{
            items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
            labels: readonly string[];
            texts: readonly string[];
            disabled: readonly boolean[];
            groups: readonly string[];
            ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
            unique: boolean;
            moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
        }>) => import("@pterror/interact-widgets/menu").i53;
        itemsAt: (level: Readonly<{
            items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
            labels: readonly string[];
            texts: readonly string[];
            disabled: readonly boolean[];
            groups: readonly string[];
            ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
            unique: boolean;
            moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
        }>, from: import("@pterror/interact-widgets/menu").i53, to: import("@pterror/interact-widgets/menu").i53) => readonly import("@pterror/interact-behavior/view").ItemId[];
        neighbor: ((level: Readonly<{
            items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
            labels: readonly string[];
            texts: readonly string[];
            disabled: readonly boolean[];
            groups: readonly string[];
            ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
            unique: boolean;
            moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
        }>, from: import("@pterror/interact-behavior/view").ItemId | null, by: import("@pterror/interact-widgets/menu").i32) => import("@pterror/interact-behavior/view").ItemId | null) | null;
        find: ((level: Readonly<{
            items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
            labels: readonly string[];
            texts: readonly string[];
            disabled: readonly boolean[];
            groups: readonly string[];
            ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
            unique: boolean;
            moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
        }>, prefix: string, from: import("@pterror/interact-behavior/view").ItemId | null, next: boolean) => import("@pterror/interact-behavior/view").ItemId | null) | null;
        kind: (collection: Readonly<{
            menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
            opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
            kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
            disabled: Readonly<Record<string, boolean>>;
            groups: Readonly<Record<string, string>>;
            groupLabels: Readonly<Record<string, string>>;
        }>, item: import("@pterror/interact-behavior/view").ItemId) => import("@pterror/interact-widgets/menu").MenuItemKind;
        disabled: (collection: Readonly<{
            menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
            opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
            kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
            disabled: Readonly<Record<string, boolean>>;
            groups: Readonly<Record<string, string>>;
            groupLabels: Readonly<Record<string, string>>;
        }>, item: import("@pterror/interact-behavior/view").ItemId) => boolean;
        submenu: (collection: Readonly<{
            menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
            opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
            kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
            disabled: Readonly<Record<string, boolean>>;
            groups: Readonly<Record<string, string>>;
            groupLabels: Readonly<Record<string, string>>;
        }>, item: import("@pterror/interact-behavior/view").ItemId) => boolean;
        group: (collection: Readonly<{
            menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
            opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
            kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
            disabled: Readonly<Record<string, boolean>>;
            groups: Readonly<Record<string, string>>;
            groupLabels: Readonly<Record<string, string>>;
        }>, item: import("@pterror/interact-behavior/view").ItemId) => string | null;
        groupLabel: (collection: Readonly<{
            menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
            opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
            kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
            disabled: Readonly<Record<string, boolean>>;
            groups: Readonly<Record<string, string>>;
            groupLabels: Readonly<Record<string, string>>;
        }>, group: string) => string | null;
        applySelection: (items: readonly import("@pterror/interact-behavior/view").ItemId[], op: import("@pterror/interact-behavior/selection").SetOp) => readonly import("@pterror/interact-behavior/view").ItemId[];
    }>> | undefined;
}> & Readonly<{
    item?: ((item: import("@pterror/interact-behavior/view").ItemId, collection: string) => import("./adapter.js").SolidElement) | undefined;
}> & Readonly<{
    children?: import("./adapter.js").SolidElement | undefined;
}> & Readonly<{}>) => import("./adapter.js").SolidElement;
/**
 * The menu button of the WAI-ARIA APG (https://www.w3.org/WAI/ARIA/apg/patterns/menu-button/): a button holding the
 * app's content that opens a menu of the app's items against it, drawn by the host (by default as their labels), with
 * submenus, checkbox and radio items, separators and groups (menu-parts.js has the props). Opening it gives the menu's
 * first item focus (its last, by Up); an item activated tells its action (the `action` event, its `item` the item) or
 * toggles it, told to the app, which settles it, and the menu closes, focus back on the button; Escape closes a menu,
 * and focus leaving or a press outside closes them all. The menus never change the items.
 *
 * Headless (Solid 1.8+): the app draws each part of `view()` with its own markup, spreading `propsOf(part)` on it
 * (which follows that part as the view changes), and the live region after the parts, spreading `liveRegion`.
 */
declare const createMenuButton: (props: import("./ready.js").ReadyProps<Readonly<{
    items?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
    defaultItems?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
    submenus?: Readonly<{
        [item: string]: readonly import("@pterror/interact-behavior/view").ItemId[];
    }> | undefined;
    itemLabels?: Readonly<{
        [item: string]: string;
    }> | undefined;
    disabledItems?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
    itemKinds?: Readonly<{
        [item: string]: import("@pterror/interact-widgets/menu").MenuItemKind;
    }> | undefined;
    itemGroups?: Readonly<{
        [item: string]: string;
    }> | undefined;
    groupLabels?: Readonly<{
        [group: string]: string;
    }> | undefined;
    checked?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
    defaultChecked?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
    label?: string | null | undefined;
    direction?: 'ltr' | 'rtl' | undefined;
    pause?: number | undefined;
    implementations?: Partial<import("@pterror/interact-widgets/menu").MenuImplementations<import("@pterror/interact-widgets/indexed-menu").IndexedMenu, import("@pterror/interact-behavior/indexed-items").IndexedItems>> | undefined;
}>, Readonly<{
    level: (collection: Readonly<{
        menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
        opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
        kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
        disabled: Readonly<Record<string, boolean>>;
        groups: Readonly<Record<string, string>>;
        groupLabels: Readonly<Record<string, string>>;
    }>, parent: import("@pterror/interact-behavior/view").ItemId | null) => Readonly<{
        items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
        labels: readonly string[];
        texts: readonly string[];
        disabled: readonly boolean[];
        groups: readonly string[];
        ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
        unique: boolean;
        moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
    }>;
    size: (level: Readonly<{
        items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
        labels: readonly string[];
        texts: readonly string[];
        disabled: readonly boolean[];
        groups: readonly string[];
        ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
        unique: boolean;
        moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
    }>) => import("@pterror/interact-widgets/menu").i53;
    itemsAt: (level: Readonly<{
        items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
        labels: readonly string[];
        texts: readonly string[];
        disabled: readonly boolean[];
        groups: readonly string[];
        ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
        unique: boolean;
        moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
    }>, from: import("@pterror/interact-widgets/menu").i53, to: import("@pterror/interact-widgets/menu").i53) => readonly import("@pterror/interact-behavior/view").ItemId[];
    neighbor: ((level: Readonly<{
        items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
        labels: readonly string[];
        texts: readonly string[];
        disabled: readonly boolean[];
        groups: readonly string[];
        ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
        unique: boolean;
        moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
    }>, from: import("@pterror/interact-behavior/view").ItemId | null, by: import("@pterror/interact-widgets/menu").i32) => import("@pterror/interact-behavior/view").ItemId | null) | null;
    find: ((level: Readonly<{
        items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
        labels: readonly string[];
        texts: readonly string[];
        disabled: readonly boolean[];
        groups: readonly string[];
        ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
        unique: boolean;
        moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
    }>, prefix: string, from: import("@pterror/interact-behavior/view").ItemId | null, next: boolean) => import("@pterror/interact-behavior/view").ItemId | null) | null;
    kind: (collection: Readonly<{
        menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
        opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
        kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
        disabled: Readonly<Record<string, boolean>>;
        groups: Readonly<Record<string, string>>;
        groupLabels: Readonly<Record<string, string>>;
    }>, item: import("@pterror/interact-behavior/view").ItemId) => import("@pterror/interact-widgets/menu").MenuItemKind;
    disabled: (collection: Readonly<{
        menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
        opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
        kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
        disabled: Readonly<Record<string, boolean>>;
        groups: Readonly<Record<string, string>>;
        groupLabels: Readonly<Record<string, string>>;
    }>, item: import("@pterror/interact-behavior/view").ItemId) => boolean;
    submenu: (collection: Readonly<{
        menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
        opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
        kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
        disabled: Readonly<Record<string, boolean>>;
        groups: Readonly<Record<string, string>>;
        groupLabels: Readonly<Record<string, string>>;
    }>, item: import("@pterror/interact-behavior/view").ItemId) => boolean;
    group: (collection: Readonly<{
        menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
        opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
        kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
        disabled: Readonly<Record<string, boolean>>;
        groups: Readonly<Record<string, string>>;
        groupLabels: Readonly<Record<string, string>>;
    }>, item: import("@pterror/interact-behavior/view").ItemId) => string | null;
    groupLabel: (collection: Readonly<{
        menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
        opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
        kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
        disabled: Readonly<Record<string, boolean>>;
        groups: Readonly<Record<string, string>>;
        groupLabels: Readonly<Record<string, string>>;
    }>, group: string) => string | null;
    applySelection: (items: readonly import("@pterror/interact-behavior/view").ItemId[], op: import("@pterror/interact-behavior/selection").SetOp) => readonly import("@pterror/interact-behavior/view").ItemId[];
}>, import("@pterror/interact-widgets/menu-parts").Input, Readonly<{
    scope: string;
    bindings: readonly import("@pterror/interact-widgets/listbox-bindings").ListboxBinding<import("@pterror/interact-widgets/menu").MenuCommand>[];
}>>) => Readonly<{
    view: import("solid-js").Accessor<import("@pterror/interact-behavior/view").View>;
    propsOf: (part: import("@pterror/interact-behavior/view").Part) => import("./adapter.js").Props;
    liveRegion: import("./adapter.js").Props;
}>;
export { MenuButton, createMenuButton };
