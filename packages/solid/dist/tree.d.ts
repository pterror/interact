/**
 * The tree view of the WAI-ARIA APG (https://www.w3.org/WAI/ARIA/apg/patterns/treeview/): nodes in branches, drawn by
 * the host (by default as their labels), only those near the view drawn. `items` is the top level's nodes in order and
 * `itemChildren` each branch's children, by its identity's text (a node with an entry is a branch, though it is
 * empty); a branch's children read from the host instead (`implementations: { children: null }` and a `children`
 * host implementation) come a page at a time as they come into view. `expanded` is the branches open and `selected`
 * the nodes selected (one at most, unless `multiple`); each is the app's when its prop is given (a change is told to
 * the app, which settles it), and the component's own otherwise, starting from `defaultExpanded` or
 * `defaultSelected`. Enter on a node that isn't a branch tells the app (`action`, its `item` the node); on a branch it
 * opens or closes it, or, with `branchAction` `activate`, tells the app too. A disabled
 * node (`disabledItems`) stays focusable and can't be selected or activated. The tree never changes the nodes.
 *
 * With `columns`, it is the APG's treegrid (https://www.w3.org/WAI/ARIA/apg/patterns/treegrid/): each node a row of
 * cells, one per column, each drawn by the host from the collection the column names (by default the first column as
 * the node's label, the others empty). Right and Left go into and along a row's cells, and open and close a branch
 * from its row; Home and End go to the row's first and last cells; Enter on a cell tells the app its node and column
 * (`action`, with `column`). With `actions`, the name of a menu button, each row has an actions cell after its columns:
 * Enter or a press on it asks the app to open the node's actions (`actions`, its `item` the node), which the app opens
 * anchored to that cell, and `actionsOpen` names the node whose actions are open.
 *
 * Solid draws it (Solid 1.8+): each part as the element the DOM renderer would draw, so a server renders what the
 * client hydrates.
 */
declare const Tree: (props: Readonly<{
    items?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
    defaultItems?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
    itemChildren?: Readonly<{
        [item: string]: readonly import("@pterror/interact-behavior/view").ItemId[];
    }> | undefined;
    itemLabels?: Readonly<{
        [item: string]: string;
    }> | undefined;
    disabledItems?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
    expanded?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
    defaultExpanded?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
    selected?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
    defaultSelected?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
    multiple?: boolean | undefined;
    active?: import("@pterror/interact-behavior/view").ItemId | null | undefined;
    label?: string | null | undefined;
    rowHeight?: number | undefined;
    rows?: number | undefined;
    width?: number | undefined;
    overscan?: number | undefined;
    pause?: number | undefined;
    columns?: readonly string[] | undefined;
    columnHeaders?: readonly string[] | undefined;
    actions?: string | null | undefined;
    actionsOpen?: import("@pterror/interact-behavior/view").ItemId | null | undefined;
    branchAction?: 'toggle' | 'activate' | undefined;
    implementations?: Partial<import("@pterror/interact-widgets/tree").TreeImplementations<import("@pterror/interact-behavior/nested-children").NestedItems, Readonly<{
        height: number;
    }>>> | undefined;
}> & Readonly<{
    id?: string | undefined;
    partIds?: Readonly<{
        [part: string]: string;
    }> | undefined;
    outside?: Readonly<{
        [name: string]: string;
    }> | undefined;
    hostImplementations?: Readonly<{
        [question: string]: import("@pterror/interact-behavior/host").Implementation<import("@pterror/interact-widgets/tree-component").Input>;
    }> | undefined;
    bindings?: readonly Readonly<{
        scope: string;
        bindings: readonly import("@pterror/interact-widgets/listbox-bindings").ListboxBinding<import("@pterror/interact-widgets/tree").TreeCommand>[];
    }>[] | undefined;
    messages?: import("@pterror/interact-dom/messages").Messages | undefined;
    clock?: import("./ready.js").Clock | undefined;
}> & Readonly<{
    implementations?: Partial<Readonly<{
        children: import("@pterror/interact-behavior/nested-children").Pages<Readonly<{
            collection: Readonly<{
                roots: readonly import("@pterror/interact-behavior/nested-children").ItemId[];
                children: Readonly<Record<string, readonly import("@pterror/interact-behavior/nested-children").ItemId[]>>;
                labels: Readonly<Record<string, string>>;
                disabled: Readonly<Record<string, boolean>>;
            }>;
            branch: import("@pterror/interact-behavior/nested-children").ItemId | null;
        }>, Readonly<{
            item: import("@pterror/interact-behavior/tree-cache").ItemId;
            label: string;
            branch: boolean;
            disabled: boolean;
        }>> | null;
        contains: import("@pterror/interact-behavior/tree-cache").Contains<import("@pterror/interact-behavior/tree-cache").TreeCacheState> | null;
        neighbor: ((shown: import("@pterror/interact-behavior/indexed-items").IndexedItems, from: import("@pterror/interact-behavior/view").ItemId | null, by: import("@pterror/interact-widgets/tree").i32) => import("@pterror/interact-behavior/view").ItemId | null) | null;
        find: ((shown: import("@pterror/interact-behavior/indexed-items").IndexedItems, prefix: string, from: import("@pterror/interact-behavior/view").ItemId | null, next: boolean) => import("@pterror/interact-behavior/view").ItemId | null) | null;
        itemsAt: ((shown: import("@pterror/interact-behavior/indexed-items").IndexedItems, from: import("@pterror/interact-widgets/tree").i53, to: import("@pterror/interact-widgets/tree").i53) => readonly import("@pterror/interact-behavior/view").ItemId[]) | null;
        locate: ((shown: import("@pterror/interact-behavior/indexed-items").IndexedItems, item: import("@pterror/interact-behavior/view").ItemId) => import("@pterror/interact-widgets/tree").i53 | null) | null;
        layout: Readonly<{
            ranksIn: (layout: Readonly<{
                height: number;
            }>, start: number, end: number, count: import("@pterror/interact-widgets/listbox-windowing").i53) => Readonly<{
                from: import("@pterror/interact-widgets/listbox-windowing").i53;
                to: import("@pterror/interact-widgets/listbox-windowing").i53;
            }>;
            place: (layout: Readonly<{
                height: number;
            }>, rank: import("@pterror/interact-widgets/listbox-windowing").i53) => Readonly<{
                x: number;
                y: number;
                width: number | null;
                height: number | null;
            }>;
            extent: (layout: Readonly<{
                height: number;
            }>, count: import("@pterror/interact-widgets/listbox-windowing").i53) => Readonly<{
                height: number;
            }>;
        }>;
        applySelection: (items: readonly import("@pterror/interact-behavior/view").ItemId[], op: import("@pterror/interact-behavior/selection").SetOp) => readonly import("@pterror/interact-behavior/view").ItemId[];
        applyExpansion: (items: readonly import("@pterror/interact-behavior/view").ItemId[], op: import("@pterror/interact-behavior/selection").SetOp) => readonly import("@pterror/interact-behavior/view").ItemId[];
    }>> | undefined;
}> & Readonly<{
    item?: ((item: import("@pterror/interact-behavior/view").ItemId, collection: string) => import("./adapter.js").SolidElement) | undefined;
}> & Readonly<{}>) => import("./adapter.js").SolidElement;
/**
 * The tree view of the WAI-ARIA APG (https://www.w3.org/WAI/ARIA/apg/patterns/treeview/): nodes in branches, drawn by
 * the host (by default as their labels), only those near the view drawn. `items` is the top level's nodes in order and
 * `itemChildren` each branch's children, by its identity's text (a node with an entry is a branch, though it is
 * empty); a branch's children read from the host instead (`implementations: { children: null }` and a `children`
 * host implementation) come a page at a time as they come into view. `expanded` is the branches open and `selected`
 * the nodes selected (one at most, unless `multiple`); each is the app's when its prop is given (a change is told to
 * the app, which settles it), and the component's own otherwise, starting from `defaultExpanded` or
 * `defaultSelected`. Enter on a node that isn't a branch tells the app (`action`, its `item` the node); on a branch it
 * opens or closes it, or, with `branchAction` `activate`, tells the app too. A disabled
 * node (`disabledItems`) stays focusable and can't be selected or activated. The tree never changes the nodes.
 *
 * With `columns`, it is the APG's treegrid (https://www.w3.org/WAI/ARIA/apg/patterns/treegrid/): each node a row of
 * cells, one per column, each drawn by the host from the collection the column names (by default the first column as
 * the node's label, the others empty). Right and Left go into and along a row's cells, and open and close a branch
 * from its row; Home and End go to the row's first and last cells; Enter on a cell tells the app its node and column
 * (`action`, with `column`). With `actions`, the name of a menu button, each row has an actions cell after its columns:
 * Enter or a press on it asks the app to open the node's actions (`actions`, its `item` the node), which the app opens
 * anchored to that cell, and `actionsOpen` names the node whose actions are open.
 *
 * Headless (Solid 1.8+): the app draws each part of `view()` with its own markup, spreading `propsOf(part)` on it
 * (which follows that part as the view changes), and the live region after the parts, spreading `liveRegion`.
 */
declare const createTree: (props: import("./ready.js").ReadyProps<Readonly<{
    items?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
    defaultItems?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
    itemChildren?: Readonly<{
        [item: string]: readonly import("@pterror/interact-behavior/view").ItemId[];
    }> | undefined;
    itemLabels?: Readonly<{
        [item: string]: string;
    }> | undefined;
    disabledItems?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
    expanded?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
    defaultExpanded?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
    selected?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
    defaultSelected?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
    multiple?: boolean | undefined;
    active?: import("@pterror/interact-behavior/view").ItemId | null | undefined;
    label?: string | null | undefined;
    rowHeight?: number | undefined;
    rows?: number | undefined;
    width?: number | undefined;
    overscan?: number | undefined;
    pause?: number | undefined;
    columns?: readonly string[] | undefined;
    columnHeaders?: readonly string[] | undefined;
    actions?: string | null | undefined;
    actionsOpen?: import("@pterror/interact-behavior/view").ItemId | null | undefined;
    branchAction?: 'toggle' | 'activate' | undefined;
    implementations?: Partial<import("@pterror/interact-widgets/tree").TreeImplementations<import("@pterror/interact-behavior/nested-children").NestedItems, Readonly<{
        height: number;
    }>>> | undefined;
}>, Readonly<{
    children: import("@pterror/interact-behavior/nested-children").Pages<Readonly<{
        collection: Readonly<{
            roots: readonly import("@pterror/interact-behavior/nested-children").ItemId[];
            children: Readonly<Record<string, readonly import("@pterror/interact-behavior/nested-children").ItemId[]>>;
            labels: Readonly<Record<string, string>>;
            disabled: Readonly<Record<string, boolean>>;
        }>;
        branch: import("@pterror/interact-behavior/nested-children").ItemId | null;
    }>, Readonly<{
        item: import("@pterror/interact-behavior/tree-cache").ItemId;
        label: string;
        branch: boolean;
        disabled: boolean;
    }>> | null;
    contains: import("@pterror/interact-behavior/tree-cache").Contains<import("@pterror/interact-behavior/tree-cache").TreeCacheState> | null;
    neighbor: ((shown: import("@pterror/interact-behavior/indexed-items").IndexedItems, from: import("@pterror/interact-behavior/view").ItemId | null, by: import("@pterror/interact-widgets/tree").i32) => import("@pterror/interact-behavior/view").ItemId | null) | null;
    find: ((shown: import("@pterror/interact-behavior/indexed-items").IndexedItems, prefix: string, from: import("@pterror/interact-behavior/view").ItemId | null, next: boolean) => import("@pterror/interact-behavior/view").ItemId | null) | null;
    itemsAt: ((shown: import("@pterror/interact-behavior/indexed-items").IndexedItems, from: import("@pterror/interact-widgets/tree").i53, to: import("@pterror/interact-widgets/tree").i53) => readonly import("@pterror/interact-behavior/view").ItemId[]) | null;
    locate: ((shown: import("@pterror/interact-behavior/indexed-items").IndexedItems, item: import("@pterror/interact-behavior/view").ItemId) => import("@pterror/interact-widgets/tree").i53 | null) | null;
    layout: Readonly<{
        ranksIn: (layout: Readonly<{
            height: number;
        }>, start: number, end: number, count: import("@pterror/interact-widgets/listbox-windowing").i53) => Readonly<{
            from: import("@pterror/interact-widgets/listbox-windowing").i53;
            to: import("@pterror/interact-widgets/listbox-windowing").i53;
        }>;
        place: (layout: Readonly<{
            height: number;
        }>, rank: import("@pterror/interact-widgets/listbox-windowing").i53) => Readonly<{
            x: number;
            y: number;
            width: number | null;
            height: number | null;
        }>;
        extent: (layout: Readonly<{
            height: number;
        }>, count: import("@pterror/interact-widgets/listbox-windowing").i53) => Readonly<{
            height: number;
        }>;
    }>;
    applySelection: (items: readonly import("@pterror/interact-behavior/view").ItemId[], op: import("@pterror/interact-behavior/selection").SetOp) => readonly import("@pterror/interact-behavior/view").ItemId[];
    applyExpansion: (items: readonly import("@pterror/interact-behavior/view").ItemId[], op: import("@pterror/interact-behavior/selection").SetOp) => readonly import("@pterror/interact-behavior/view").ItemId[];
}>, import("@pterror/interact-widgets/tree-component").Input, Readonly<{
    scope: string;
    bindings: readonly import("@pterror/interact-widgets/listbox-bindings").ListboxBinding<import("@pterror/interact-widgets/tree").TreeCommand>[];
}>>) => Readonly<{
    view: import("solid-js").Accessor<import("@pterror/interact-behavior/view").View>;
    propsOf: (part: import("@pterror/interact-behavior/view").Part) => import("./adapter.js").Props;
    liveRegion: import("./adapter.js").Props;
}>;
export { Tree, createTree };
