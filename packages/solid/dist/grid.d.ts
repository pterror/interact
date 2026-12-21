/**
 * The layout grid of the WAI-ARIA APG (https://www.w3.org/WAI/ARIA/apg/patterns/grid/, its layout grids): the app's
 * items in rows of `columns`, each drawn by the host (by default as its label) in a cell, only the rows near the view
 * drawn. `items` is the items' identities in order and `selected` the selection, as intervals (one item at most,
 * unless `multiple`); each is the app's when its prop is given (a change is told to the app, which settles it), and
 * the component's own otherwise, starting from `defaultItems` or `defaultSelected`. Enter on an item tells the app
 * (`action`, its `item` the item), as a press on it does while nothing is selected; while anything is, a press toggles
 * it, as Ctrl (Meta on a Mac) with a press or a long touch always does, and Shift with a press or an arrow selects
 * from the item last toggled. With `actions`, the name of a menu button, each item has an actions cell after its
 * own: Enter or a press on it opens the item's menu against the cell, the items `submenus` gives the item (any of
 * which may open a submenu of its own), with `itemKinds`, `itemGroups`, `groupLabels` and `checked` (or
 * `defaultChecked`) as the menus have them (menu-parts.js), an item activated the `menuAction` event (its `item` the
 * grid's item, its `action` the menu's). The menus' items have labels and are disabled apart from the grid's
 * (`menuItemLabels`, `disabledMenuItems`). A disabled item (`disabledItems`) stays focusable and can't be selected,
 * activated or have its menu opened. The grid never changes the items.
 *
 * Solid draws it (Solid 1.8+): each part as the element the DOM renderer would draw, so a server renders what the
 * client hydrates.
 */
declare const Grid: (props: Readonly<{
    items?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
    defaultItems?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
    itemLabels?: Readonly<{
        [item: string]: string;
    }> | undefined;
    disabledItems?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
    selected?: readonly import("@pterror/interact-behavior/range-selection").Interval[] | undefined;
    defaultSelected?: readonly import("@pterror/interact-behavior/range-selection").Interval[] | undefined;
    multiple?: boolean | undefined;
    active?: import("@pterror/interact-behavior/view").ItemId | null | undefined;
    label?: string | null | undefined;
    columns?: number | undefined;
    columnWidth?: number | undefined;
    rowHeight?: number | undefined;
    rows?: number | undefined;
    width?: number | undefined;
    overscan?: number | undefined;
    pause?: number | undefined;
    actions?: string | null | undefined;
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
    direction?: 'ltr' | 'rtl' | undefined;
    implementations?: Partial<import("@pterror/interact-widgets/grid").GridImplementations<import("@pterror/interact-behavior/indexed-items").IndexedItems, import("@pterror/interact-widgets/indexed-menu").IndexedMenu, import("@pterror/interact-behavior/indexed-items").IndexedItems>> | undefined;
}> & Readonly<{
    id?: string | undefined;
    partIds?: Readonly<{
        [part: string]: string;
    }> | undefined;
    outside?: Readonly<{
        [name: string]: string;
    }> | undefined;
    hostImplementations?: Readonly<{
        [question: string]: import("@pterror/interact-behavior/host").Implementation<import("@pterror/interact-widgets/grid-component").Input>;
    }> | undefined;
    dragContext?: import("@pterror/interact-dom/drag-context").DragContext | undefined;
    bindings?: readonly Readonly<{
        scope: string;
        bindings: readonly import("@pterror/interact-widgets/listbox-bindings").ListboxBinding<import("@pterror/interact-widgets/grid").GridCommand>[];
    }>[] | undefined;
    messages?: import("@pterror/interact-dom/messages").Messages | undefined;
    clock?: import("./ready.js").Clock | undefined;
}> & Readonly<{
    implementations?: Partial<Readonly<{
        neighbor: ((collection: Readonly<{
            items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
            labels: readonly string[];
            texts: readonly string[];
            disabled: readonly boolean[];
            groups: readonly string[];
            ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
            unique: boolean;
            moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
        }>, from: import("@pterror/interact-behavior/view").ItemId | null, by: import("@pterror/interact-widgets/grid").i32) => import("@pterror/interact-behavior/view").ItemId | null) | null;
        find: ((collection: Readonly<{
            items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
            labels: readonly string[];
            texts: readonly string[];
            disabled: readonly boolean[];
            groups: readonly string[];
            ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
            unique: boolean;
            moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
        }>, prefix: string, from: import("@pterror/interact-behavior/view").ItemId | null, next: boolean) => import("@pterror/interact-behavior/view").ItemId | null) | null;
        compare: ((collection: Readonly<{
            items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
            labels: readonly string[];
            texts: readonly string[];
            disabled: readonly boolean[];
            groups: readonly string[];
            ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
            unique: boolean;
            moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
        }>, a: import("@pterror/interact-behavior/view").ItemId, b: import("@pterror/interact-behavior/view").ItemId) => import("@pterror/interact-widgets/grid").i32 | null) | null;
        itemsAt: ((collection: Readonly<{
            items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
            labels: readonly string[];
            texts: readonly string[];
            disabled: readonly boolean[];
            groups: readonly string[];
            ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
            unique: boolean;
            moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
        }>, from: import("@pterror/interact-widgets/grid").i53, to: import("@pterror/interact-widgets/grid").i53) => readonly import("@pterror/interact-behavior/view").ItemId[]) | null;
        locate: ((collection: Readonly<{
            items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
            labels: readonly string[];
            texts: readonly string[];
            disabled: readonly boolean[];
            groups: readonly string[];
            ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
            unique: boolean;
            moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
        }>, item: import("@pterror/interact-behavior/view").ItemId) => import("@pterror/interact-widgets/grid").i53 | null) | null;
        disabled: (collection: Readonly<{
            items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
            labels: readonly string[];
            texts: readonly string[];
            disabled: readonly boolean[];
            groups: readonly string[];
            ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
            unique: boolean;
            moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
        }>, item: import("@pterror/interact-behavior/view").ItemId) => boolean;
        layout: Readonly<{
            ranksIn: (layout: Readonly<{
                height: number;
                columns: import("@pterror/interact-behavior/grid-rows").i53;
            }>, start: number, end: number, count: import("@pterror/interact-widgets/listbox-windowing").i53) => Readonly<{
                from: import("@pterror/interact-widgets/listbox-windowing").i53;
                to: import("@pterror/interact-widgets/listbox-windowing").i53;
            }>;
            place: (layout: Readonly<{
                height: number;
                columns: import("@pterror/interact-behavior/grid-rows").i53;
            }>, rank: import("@pterror/interact-widgets/listbox-windowing").i53) => Readonly<{
                x: number;
                y: number;
                width: number | null;
                height: number | null;
            }>;
            extent: (layout: Readonly<{
                height: number;
                columns: import("@pterror/interact-behavior/grid-rows").i53;
            }>, count: import("@pterror/interact-widgets/listbox-windowing").i53) => Readonly<{
                height: number;
            }>;
        }>;
        applySelection: (intervals: readonly import("@pterror/interact-behavior/range-selection").Interval[], op: import("@pterror/interact-behavior/range-selection").IntervalOp) => readonly import("@pterror/interact-behavior/range-selection").Interval[];
        menu: Readonly<{
            level: (collection: Readonly<{
                menus: Readonly<{
                    menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                    opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                    kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                    disabled: Readonly<Record<string, boolean>>;
                    groups: Readonly<Record<string, string>>;
                    groupLabels: Readonly<Record<string, string>>;
                }>;
                owner: import("@pterror/interact-behavior/view").ItemId | null;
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
                menus: Readonly<{
                    menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                    opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                    kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                    disabled: Readonly<Record<string, boolean>>;
                    groups: Readonly<Record<string, string>>;
                    groupLabels: Readonly<Record<string, string>>;
                }>;
                owner: import("@pterror/interact-behavior/view").ItemId | null;
            }>, item: import("@pterror/interact-behavior/view").ItemId) => import("@pterror/interact-widgets/menu").MenuItemKind;
            disabled: (collection: Readonly<{
                menus: Readonly<{
                    menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                    opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                    kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                    disabled: Readonly<Record<string, boolean>>;
                    groups: Readonly<Record<string, string>>;
                    groupLabels: Readonly<Record<string, string>>;
                }>;
                owner: import("@pterror/interact-behavior/view").ItemId | null;
            }>, item: import("@pterror/interact-behavior/view").ItemId) => boolean;
            submenu: (collection: Readonly<{
                menus: Readonly<{
                    menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                    opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                    kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                    disabled: Readonly<Record<string, boolean>>;
                    groups: Readonly<Record<string, string>>;
                    groupLabels: Readonly<Record<string, string>>;
                }>;
                owner: import("@pterror/interact-behavior/view").ItemId | null;
            }>, item: import("@pterror/interact-behavior/view").ItemId) => boolean;
            group: (collection: Readonly<{
                menus: Readonly<{
                    menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                    opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                    kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                    disabled: Readonly<Record<string, boolean>>;
                    groups: Readonly<Record<string, string>>;
                    groupLabels: Readonly<Record<string, string>>;
                }>;
                owner: import("@pterror/interact-behavior/view").ItemId | null;
            }>, item: import("@pterror/interact-behavior/view").ItemId) => string | null;
            groupLabel: (collection: Readonly<{
                menus: Readonly<{
                    menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                    opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                    kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                    disabled: Readonly<Record<string, boolean>>;
                    groups: Readonly<Record<string, string>>;
                    groupLabels: Readonly<Record<string, string>>;
                }>;
                owner: import("@pterror/interact-behavior/view").ItemId | null;
            }>, group: string) => string | null;
            applySelection: (items: readonly import("@pterror/interact-behavior/view").ItemId[], op: import("@pterror/interact-behavior/selection").SetOp) => readonly import("@pterror/interact-behavior/view").ItemId[];
        }>;
    }>> | undefined;
}> & Readonly<{
    item?: ((item: import("@pterror/interact-behavior/view").ItemId, collection: string) => import("./adapter.js").SolidElement) | undefined;
}> & Readonly<{}>) => import("./adapter.js").SolidElement;
/**
 * The layout grid of the WAI-ARIA APG (https://www.w3.org/WAI/ARIA/apg/patterns/grid/, its layout grids): the app's
 * items in rows of `columns`, each drawn by the host (by default as its label) in a cell, only the rows near the view
 * drawn. `items` is the items' identities in order and `selected` the selection, as intervals (one item at most,
 * unless `multiple`); each is the app's when its prop is given (a change is told to the app, which settles it), and
 * the component's own otherwise, starting from `defaultItems` or `defaultSelected`. Enter on an item tells the app
 * (`action`, its `item` the item), as a press on it does while nothing is selected; while anything is, a press toggles
 * it, as Ctrl (Meta on a Mac) with a press or a long touch always does, and Shift with a press or an arrow selects
 * from the item last toggled. With `actions`, the name of a menu button, each item has an actions cell after its
 * own: Enter or a press on it opens the item's menu against the cell, the items `submenus` gives the item (any of
 * which may open a submenu of its own), with `itemKinds`, `itemGroups`, `groupLabels` and `checked` (or
 * `defaultChecked`) as the menus have them (menu-parts.js), an item activated the `menuAction` event (its `item` the
 * grid's item, its `action` the menu's). The menus' items have labels and are disabled apart from the grid's
 * (`menuItemLabels`, `disabledMenuItems`). A disabled item (`disabledItems`) stays focusable and can't be selected,
 * activated or have its menu opened. The grid never changes the items.
 *
 * Headless (Solid 1.8+): the app draws each part of `view()` with its own markup, spreading `propsOf(part)` on it
 * (which follows that part as the view changes), and the live region after the parts, spreading `liveRegion`.
 */
declare const createGrid: (props: import("./ready.js").ReadyProps<Readonly<{
    items?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
    defaultItems?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
    itemLabels?: Readonly<{
        [item: string]: string;
    }> | undefined;
    disabledItems?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
    selected?: readonly import("@pterror/interact-behavior/range-selection").Interval[] | undefined;
    defaultSelected?: readonly import("@pterror/interact-behavior/range-selection").Interval[] | undefined;
    multiple?: boolean | undefined;
    active?: import("@pterror/interact-behavior/view").ItemId | null | undefined;
    label?: string | null | undefined;
    columns?: number | undefined;
    columnWidth?: number | undefined;
    rowHeight?: number | undefined;
    rows?: number | undefined;
    width?: number | undefined;
    overscan?: number | undefined;
    pause?: number | undefined;
    actions?: string | null | undefined;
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
    direction?: 'ltr' | 'rtl' | undefined;
    implementations?: Partial<import("@pterror/interact-widgets/grid").GridImplementations<import("@pterror/interact-behavior/indexed-items").IndexedItems, import("@pterror/interact-widgets/indexed-menu").IndexedMenu, import("@pterror/interact-behavior/indexed-items").IndexedItems>> | undefined;
}>, Readonly<{
    neighbor: ((collection: Readonly<{
        items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
        labels: readonly string[];
        texts: readonly string[];
        disabled: readonly boolean[];
        groups: readonly string[];
        ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
        unique: boolean;
        moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
    }>, from: import("@pterror/interact-behavior/view").ItemId | null, by: import("@pterror/interact-widgets/grid").i32) => import("@pterror/interact-behavior/view").ItemId | null) | null;
    find: ((collection: Readonly<{
        items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
        labels: readonly string[];
        texts: readonly string[];
        disabled: readonly boolean[];
        groups: readonly string[];
        ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
        unique: boolean;
        moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
    }>, prefix: string, from: import("@pterror/interact-behavior/view").ItemId | null, next: boolean) => import("@pterror/interact-behavior/view").ItemId | null) | null;
    compare: ((collection: Readonly<{
        items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
        labels: readonly string[];
        texts: readonly string[];
        disabled: readonly boolean[];
        groups: readonly string[];
        ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
        unique: boolean;
        moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
    }>, a: import("@pterror/interact-behavior/view").ItemId, b: import("@pterror/interact-behavior/view").ItemId) => import("@pterror/interact-widgets/grid").i32 | null) | null;
    itemsAt: ((collection: Readonly<{
        items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
        labels: readonly string[];
        texts: readonly string[];
        disabled: readonly boolean[];
        groups: readonly string[];
        ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
        unique: boolean;
        moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
    }>, from: import("@pterror/interact-widgets/grid").i53, to: import("@pterror/interact-widgets/grid").i53) => readonly import("@pterror/interact-behavior/view").ItemId[]) | null;
    locate: ((collection: Readonly<{
        items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
        labels: readonly string[];
        texts: readonly string[];
        disabled: readonly boolean[];
        groups: readonly string[];
        ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
        unique: boolean;
        moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
    }>, item: import("@pterror/interact-behavior/view").ItemId) => import("@pterror/interact-widgets/grid").i53 | null) | null;
    disabled: (collection: Readonly<{
        items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
        labels: readonly string[];
        texts: readonly string[];
        disabled: readonly boolean[];
        groups: readonly string[];
        ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
        unique: boolean;
        moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
    }>, item: import("@pterror/interact-behavior/view").ItemId) => boolean;
    layout: Readonly<{
        ranksIn: (layout: Readonly<{
            height: number;
            columns: import("@pterror/interact-behavior/grid-rows").i53;
        }>, start: number, end: number, count: import("@pterror/interact-widgets/listbox-windowing").i53) => Readonly<{
            from: import("@pterror/interact-widgets/listbox-windowing").i53;
            to: import("@pterror/interact-widgets/listbox-windowing").i53;
        }>;
        place: (layout: Readonly<{
            height: number;
            columns: import("@pterror/interact-behavior/grid-rows").i53;
        }>, rank: import("@pterror/interact-widgets/listbox-windowing").i53) => Readonly<{
            x: number;
            y: number;
            width: number | null;
            height: number | null;
        }>;
        extent: (layout: Readonly<{
            height: number;
            columns: import("@pterror/interact-behavior/grid-rows").i53;
        }>, count: import("@pterror/interact-widgets/listbox-windowing").i53) => Readonly<{
            height: number;
        }>;
    }>;
    applySelection: (intervals: readonly import("@pterror/interact-behavior/range-selection").Interval[], op: import("@pterror/interact-behavior/range-selection").IntervalOp) => readonly import("@pterror/interact-behavior/range-selection").Interval[];
    menu: Readonly<{
        level: (collection: Readonly<{
            menus: Readonly<{
                menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                disabled: Readonly<Record<string, boolean>>;
                groups: Readonly<Record<string, string>>;
                groupLabels: Readonly<Record<string, string>>;
            }>;
            owner: import("@pterror/interact-behavior/view").ItemId | null;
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
            menus: Readonly<{
                menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                disabled: Readonly<Record<string, boolean>>;
                groups: Readonly<Record<string, string>>;
                groupLabels: Readonly<Record<string, string>>;
            }>;
            owner: import("@pterror/interact-behavior/view").ItemId | null;
        }>, item: import("@pterror/interact-behavior/view").ItemId) => import("@pterror/interact-widgets/menu").MenuItemKind;
        disabled: (collection: Readonly<{
            menus: Readonly<{
                menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                disabled: Readonly<Record<string, boolean>>;
                groups: Readonly<Record<string, string>>;
                groupLabels: Readonly<Record<string, string>>;
            }>;
            owner: import("@pterror/interact-behavior/view").ItemId | null;
        }>, item: import("@pterror/interact-behavior/view").ItemId) => boolean;
        submenu: (collection: Readonly<{
            menus: Readonly<{
                menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                disabled: Readonly<Record<string, boolean>>;
                groups: Readonly<Record<string, string>>;
                groupLabels: Readonly<Record<string, string>>;
            }>;
            owner: import("@pterror/interact-behavior/view").ItemId | null;
        }>, item: import("@pterror/interact-behavior/view").ItemId) => boolean;
        group: (collection: Readonly<{
            menus: Readonly<{
                menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                disabled: Readonly<Record<string, boolean>>;
                groups: Readonly<Record<string, string>>;
                groupLabels: Readonly<Record<string, string>>;
            }>;
            owner: import("@pterror/interact-behavior/view").ItemId | null;
        }>, item: import("@pterror/interact-behavior/view").ItemId) => string | null;
        groupLabel: (collection: Readonly<{
            menus: Readonly<{
                menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                disabled: Readonly<Record<string, boolean>>;
                groups: Readonly<Record<string, string>>;
                groupLabels: Readonly<Record<string, string>>;
            }>;
            owner: import("@pterror/interact-behavior/view").ItemId | null;
        }>, group: string) => string | null;
        applySelection: (items: readonly import("@pterror/interact-behavior/view").ItemId[], op: import("@pterror/interact-behavior/selection").SetOp) => readonly import("@pterror/interact-behavior/view").ItemId[];
    }>;
}>, import("@pterror/interact-widgets/grid-component").Input, Readonly<{
    scope: string;
    bindings: readonly import("@pterror/interact-widgets/listbox-bindings").ListboxBinding<import("@pterror/interact-widgets/grid").GridCommand>[];
}>>) => Readonly<{
    view: import("solid-js").Accessor<import("@pterror/interact-behavior/view").View>;
    propsOf: (part: import("@pterror/interact-behavior/view").Part) => import("./adapter.js").Props;
    liveRegion: import("./adapter.js").Props;
}>;
export { Grid, createGrid };
