import type { ElementOf, PropsOf, ServerOptions } from './ready.js';
/** @import { ElementOf, PropsOf, ServerOptions } from './ready.js' */
declare const ready: Readonly<{
    description: Readonly<{
        widget: (implementations: Readonly<{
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
        }>) => Readonly<{
            init: (params: Readonly<{
                collection: Readonly<{
                    roots: readonly import("@pterror/interact-behavior/nested-children").ItemId[];
                    children: Readonly<Record<string, readonly import("@pterror/interact-behavior/nested-children").ItemId[]>>;
                    labels: Readonly<Record<string, string>>;
                    disabled: Readonly<Record<string, boolean>>;
                }>;
                selected: readonly import("@pterror/interact-behavior/view").ItemId[];
                expanded: readonly import("@pterror/interact-behavior/view").ItemId[];
                active: import("@pterror/interact-behavior/view").ItemId | null;
                multiple: boolean;
                layout: Readonly<{
                    height: number;
                }>;
                start: number;
                end: number;
                width: number;
                overscan: import("@pterror/interact-widgets/tree").i53;
                pause: number;
                label: string | null;
                columns: readonly string[];
                columnHeaders: readonly string[];
                actions: string | null;
                menus: Readonly<{
                    menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                    opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                    kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                    disabled: Readonly<Record<string, boolean>>;
                    groups: Readonly<Record<string, string>>;
                    groupLabels: Readonly<Record<string, string>>;
                }>;
                checked: readonly import("@pterror/interact-behavior/view").ItemId[];
                direction: 'ltr' | 'rtl';
                branchAction: 'toggle' | 'activate';
            }>) => import("@pterror/interact-widgets/routes").Result<Readonly<{
                navigation: Readonly<{
                    active: import("@pterror/interact-behavior/navigation").ItemId | null;
                    asked: import("@pterror/interact-behavior/navigation").i53;
                    last: import("@pterror/interact-behavior/navigation").i53;
                    queue: readonly import("@pterror/interact-behavior/navigation").Queued[];
                    failed: string | null;
                }>;
                typeahead: Readonly<{
                    pause: number;
                    prefix: string;
                    until: number;
                    asked: import("@pterror/interact-behavior/typeahead").i53;
                    last: import("@pterror/interact-behavior/typeahead").i53;
                    found: import("@pterror/interact-behavior/typeahead").ItemId | null;
                    failed: string | null;
                }>;
                ranks: Readonly<{
                    start: number;
                    end: number;
                    count: import("@pterror/interact-behavior/visible-ranks").i53;
                    ranks: import("@pterror/interact-behavior/visible-ranks").Ranks;
                    asked: import("@pterror/interact-behavior/visible-ranks").i53;
                    last: import("@pterror/interact-behavior/visible-ranks").i53;
                    failed: string | null;
                }>;
                windowing: Readonly<{
                    overscan: import("@pterror/interact-behavior/windowing").i53;
                    wanted: import("@pterror/interact-behavior/windowing").Ranks;
                    asked: import("@pterror/interact-behavior/windowing").i53;
                    held: readonly import("@pterror/interact-behavior/windowing").Placed[];
                    parts: readonly import("@pterror/interact-behavior/windowing").ItemsAtValue[];
                    tracked: readonly import("@pterror/interact-behavior/windowing").Tracked[];
                    drawn: readonly import("@pterror/interact-behavior/windowing").Placed[];
                    last: import("@pterror/interact-behavior/windowing").i53;
                    failed: string | null;
                }>;
                selection: Readonly<{
                    multiple: boolean;
                    selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                    mixed: boolean;
                }>;
                chosen: Readonly<{
                    changes: readonly Readonly<{
                        id: import("@pterror/interact-behavior/optimistic").i53;
                        op: Readonly<{
                            type: 'add' | 'remove' | 'replace';
                            items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                        }>;
                    }>[];
                    last: import("@pterror/interact-behavior/optimistic").i53;
                }>;
                selected: readonly import("@pterror/interact-behavior/view").ItemId[];
                expansion: Readonly<{
                    multiple: boolean;
                    selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                    mixed: boolean;
                }>;
                opened: Readonly<{
                    changes: readonly Readonly<{
                        id: import("@pterror/interact-behavior/optimistic").i53;
                        op: Readonly<{
                            type: 'add' | 'remove' | 'replace';
                            items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                        }>;
                    }>[];
                    last: import("@pterror/interact-behavior/optimistic").i53;
                }>;
                expanded: readonly import("@pterror/interact-behavior/view").ItemId[];
                collapse: Readonly<{
                    asked: import("@pterror/interact-behavior/collapse").i53;
                    closing: import("@pterror/interact-behavior/collapse").Closing | null;
                    queue: readonly import("@pterror/interact-behavior/collapse").Closing[];
                    last: import("@pterror/interact-behavior/collapse").i53;
                    failed: string | null;
                }>;
                cache: Readonly<{
                    roots: readonly import("@pterror/interact-behavior/tree-cache").ItemId[];
                    branches: Readonly<Record<string, readonly import("@pterror/interact-behavior/tree-cache").Read[]>>;
                    nodes: Readonly<Record<string, readonly import("@pterror/interact-behavior/tree-cache").Held[]>>;
                    size: import("@pterror/interact-behavior/tree-cache").i53;
                }>;
                top: Readonly<{
                    pages: readonly Readonly<{
                        cursor: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                        items: readonly Readonly<{
                            item: import("@pterror/interact-behavior/tree-cache").ItemId;
                            label: string;
                            branch: boolean;
                            disabled: boolean;
                        }>[];
                        next: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                    }>[];
                    read: boolean;
                    end: boolean;
                    asked: import("@pterror/interact-behavior/cursor-pages").i53;
                    at: import("@pterror/interact-behavior/cursor-pages").i53;
                    count: import("@pterror/interact-behavior/cursor-pages").i53;
                    parts: readonly Readonly<{
                        cursor: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                        items: readonly Readonly<{
                            item: import("@pterror/interact-behavior/tree-cache").ItemId;
                            label: string;
                            branch: boolean;
                            disabled: boolean;
                        }>[];
                        next: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                    }>[];
                    last: import("@pterror/interact-behavior/cursor-pages").i53;
                    failed: string | null;
                    again: Readonly<{
                        at: import("@pterror/interact-behavior/cursor-pages").i53;
                        count: import("@pterror/interact-behavior/cursor-pages").i53;
                    }> | null;
                }>;
                branches: Readonly<Record<string, readonly Readonly<{
                    branch: import("@pterror/interact-behavior/view").ItemId;
                    pages: import("@pterror/interact-behavior/cursor-pages").CursorPagesState<import("@pterror/interact-behavior/tree-cache").TreeNode>;
                }>[]>>;
                held: readonly import("@pterror/interact-behavior/view").ItemId[];
                reading: readonly Readonly<{
                    id: import("@pterror/interact-widgets/tree").i53;
                    branch: import("@pterror/interact-behavior/view").ItemId | null;
                    inner: import("@pterror/interact-widgets/tree").i53;
                }>[];
                collection: Readonly<{
                    roots: readonly import("@pterror/interact-behavior/nested-children").ItemId[];
                    children: Readonly<Record<string, readonly import("@pterror/interact-behavior/nested-children").ItemId[]>>;
                    labels: Readonly<Record<string, string>>;
                    disabled: Readonly<Record<string, boolean>>;
                }>;
                rows: readonly Readonly<{
                    item: import("@pterror/interact-behavior/view").ItemId;
                    label: string;
                    disabled: boolean;
                    branch: boolean;
                    open: boolean;
                    level: import("@pterror/interact-widgets/tree").i32;
                    posinset: import("@pterror/interact-widgets/tree").i53;
                    setsize: import("@pterror/interact-widgets/tree").i53;
                    parent: import("@pterror/interact-behavior/view").ItemId | null;
                    tail: boolean;
                    bare: boolean;
                }>[];
                shown: Readonly<{
                    items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                    labels: readonly string[];
                    texts: readonly string[];
                    disabled: readonly boolean[];
                    groups: readonly string[];
                    ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                    unique: boolean;
                    moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
                }>;
                runs: readonly Readonly<{
                    group: string;
                    start: import("@pterror/interact-widgets/listbox-groups").i53;
                }>[];
                count: import("@pterror/interact-widgets/tree").i53;
                layout: Readonly<{
                    height: number;
                }>;
                start: number;
                end: number;
                width: number;
                multiple: boolean;
                anchor: import("@pterror/interact-behavior/view").ItemId | null;
                waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/tree").TreeCommand>[];
                focus: import("@pterror/interact-behavior/view").Ref | null;
                now: number;
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/tree").i53;
                told: Readonly<{
                    tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                    ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
                }>;
                columns: readonly string[];
                actions: string | null;
                branchAction: 'toggle' | 'activate';
                cell: import("@pterror/interact-widgets/tree").i32;
                pressed: import("@pterror/interact-widgets/tree").i32;
                menu: Readonly<{
                    navigation: Readonly<{
                        active: import("@pterror/interact-behavior/navigation").ItemId | null;
                        asked: import("@pterror/interact-behavior/navigation").i53;
                        last: import("@pterror/interact-behavior/navigation").i53;
                        queue: readonly import("@pterror/interact-behavior/navigation").Queued[];
                        failed: string | null;
                    }>;
                    selection: Readonly<{
                        multiple: boolean;
                        selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                        members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                        mixed: boolean;
                    }>;
                    chosen: Readonly<{
                        changes: readonly Readonly<{
                            id: import("@pterror/interact-behavior/optimistic").i53;
                            op: Readonly<{
                                type: 'add' | 'remove' | 'replace';
                                items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                            }>;
                        }>[];
                        last: import("@pterror/interact-behavior/optimistic").i53;
                    }>;
                    shown: Readonly<{
                        items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                        labels: readonly string[];
                        texts: readonly string[];
                        disabled: readonly boolean[];
                        groups: readonly string[];
                        ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                        unique: boolean;
                        moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
                    }>;
                    count: import("@pterror/interact-widgets/menu").i53;
                    selected: readonly import("@pterror/interact-behavior/view").ItemId[];
                    waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/menu").MenuCommand>[];
                    focus: import("@pterror/interact-behavior/view").Ref | null;
                    routes: readonly Readonly<{
                        id: import("@pterror/interact-widgets/routes").i53;
                        module: string;
                        inner: import("@pterror/interact-widgets/routes").i53;
                    }>[];
                    last: import("@pterror/interact-widgets/menu").i53;
                    typeahead: Readonly<{
                        pause: number;
                        prefix: string;
                        until: number;
                        asked: import("@pterror/interact-behavior/typeahead").i53;
                        last: import("@pterror/interact-behavior/typeahead").i53;
                        found: import("@pterror/interact-behavior/typeahead").ItemId | null;
                        failed: string | null;
                    }>;
                    now: number;
                    collection: Readonly<{
                        menus: Readonly<{
                            menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                            opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                            kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                            disabled: Readonly<Record<string, boolean>>;
                            groups: Readonly<Record<string, string>>;
                            groupLabels: Readonly<Record<string, string>>;
                        }>;
                        owner: import("@pterror/interact-behavior/view").ItemId | null;
                    }>;
                    path: readonly import("@pterror/interact-behavior/view").ItemId[];
                    open: boolean;
                    bar: boolean;
                    reopen: import("@pterror/interact-widgets/menu").i32;
                    down: Readonly<{
                        part: string;
                        item: import("@pterror/interact-behavior/view").ItemId | null;
                        open: boolean;
                    }> | null;
                }>;
            }>, import("@pterror/interact-widgets/tree").TreeEffect>;
            step: (state: Readonly<{
                navigation: Readonly<{
                    active: import("@pterror/interact-behavior/navigation").ItemId | null;
                    asked: import("@pterror/interact-behavior/navigation").i53;
                    last: import("@pterror/interact-behavior/navigation").i53;
                    queue: readonly import("@pterror/interact-behavior/navigation").Queued[];
                    failed: string | null;
                }>;
                typeahead: Readonly<{
                    pause: number;
                    prefix: string;
                    until: number;
                    asked: import("@pterror/interact-behavior/typeahead").i53;
                    last: import("@pterror/interact-behavior/typeahead").i53;
                    found: import("@pterror/interact-behavior/typeahead").ItemId | null;
                    failed: string | null;
                }>;
                ranks: Readonly<{
                    start: number;
                    end: number;
                    count: import("@pterror/interact-behavior/visible-ranks").i53;
                    ranks: import("@pterror/interact-behavior/visible-ranks").Ranks;
                    asked: import("@pterror/interact-behavior/visible-ranks").i53;
                    last: import("@pterror/interact-behavior/visible-ranks").i53;
                    failed: string | null;
                }>;
                windowing: Readonly<{
                    overscan: import("@pterror/interact-behavior/windowing").i53;
                    wanted: import("@pterror/interact-behavior/windowing").Ranks;
                    asked: import("@pterror/interact-behavior/windowing").i53;
                    held: readonly import("@pterror/interact-behavior/windowing").Placed[];
                    parts: readonly import("@pterror/interact-behavior/windowing").ItemsAtValue[];
                    tracked: readonly import("@pterror/interact-behavior/windowing").Tracked[];
                    drawn: readonly import("@pterror/interact-behavior/windowing").Placed[];
                    last: import("@pterror/interact-behavior/windowing").i53;
                    failed: string | null;
                }>;
                selection: Readonly<{
                    multiple: boolean;
                    selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                    mixed: boolean;
                }>;
                chosen: Readonly<{
                    changes: readonly Readonly<{
                        id: import("@pterror/interact-behavior/optimistic").i53;
                        op: Readonly<{
                            type: 'add' | 'remove' | 'replace';
                            items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                        }>;
                    }>[];
                    last: import("@pterror/interact-behavior/optimistic").i53;
                }>;
                selected: readonly import("@pterror/interact-behavior/view").ItemId[];
                expansion: Readonly<{
                    multiple: boolean;
                    selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                    mixed: boolean;
                }>;
                opened: Readonly<{
                    changes: readonly Readonly<{
                        id: import("@pterror/interact-behavior/optimistic").i53;
                        op: Readonly<{
                            type: 'add' | 'remove' | 'replace';
                            items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                        }>;
                    }>[];
                    last: import("@pterror/interact-behavior/optimistic").i53;
                }>;
                expanded: readonly import("@pterror/interact-behavior/view").ItemId[];
                collapse: Readonly<{
                    asked: import("@pterror/interact-behavior/collapse").i53;
                    closing: import("@pterror/interact-behavior/collapse").Closing | null;
                    queue: readonly import("@pterror/interact-behavior/collapse").Closing[];
                    last: import("@pterror/interact-behavior/collapse").i53;
                    failed: string | null;
                }>;
                cache: Readonly<{
                    roots: readonly import("@pterror/interact-behavior/tree-cache").ItemId[];
                    branches: Readonly<Record<string, readonly import("@pterror/interact-behavior/tree-cache").Read[]>>;
                    nodes: Readonly<Record<string, readonly import("@pterror/interact-behavior/tree-cache").Held[]>>;
                    size: import("@pterror/interact-behavior/tree-cache").i53;
                }>;
                top: Readonly<{
                    pages: readonly Readonly<{
                        cursor: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                        items: readonly Readonly<{
                            item: import("@pterror/interact-behavior/tree-cache").ItemId;
                            label: string;
                            branch: boolean;
                            disabled: boolean;
                        }>[];
                        next: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                    }>[];
                    read: boolean;
                    end: boolean;
                    asked: import("@pterror/interact-behavior/cursor-pages").i53;
                    at: import("@pterror/interact-behavior/cursor-pages").i53;
                    count: import("@pterror/interact-behavior/cursor-pages").i53;
                    parts: readonly Readonly<{
                        cursor: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                        items: readonly Readonly<{
                            item: import("@pterror/interact-behavior/tree-cache").ItemId;
                            label: string;
                            branch: boolean;
                            disabled: boolean;
                        }>[];
                        next: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                    }>[];
                    last: import("@pterror/interact-behavior/cursor-pages").i53;
                    failed: string | null;
                    again: Readonly<{
                        at: import("@pterror/interact-behavior/cursor-pages").i53;
                        count: import("@pterror/interact-behavior/cursor-pages").i53;
                    }> | null;
                }>;
                branches: Readonly<Record<string, readonly Readonly<{
                    branch: import("@pterror/interact-behavior/view").ItemId;
                    pages: import("@pterror/interact-behavior/cursor-pages").CursorPagesState<import("@pterror/interact-behavior/tree-cache").TreeNode>;
                }>[]>>;
                held: readonly import("@pterror/interact-behavior/view").ItemId[];
                reading: readonly Readonly<{
                    id: import("@pterror/interact-widgets/tree").i53;
                    branch: import("@pterror/interact-behavior/view").ItemId | null;
                    inner: import("@pterror/interact-widgets/tree").i53;
                }>[];
                collection: Readonly<{
                    roots: readonly import("@pterror/interact-behavior/nested-children").ItemId[];
                    children: Readonly<Record<string, readonly import("@pterror/interact-behavior/nested-children").ItemId[]>>;
                    labels: Readonly<Record<string, string>>;
                    disabled: Readonly<Record<string, boolean>>;
                }>;
                rows: readonly Readonly<{
                    item: import("@pterror/interact-behavior/view").ItemId;
                    label: string;
                    disabled: boolean;
                    branch: boolean;
                    open: boolean;
                    level: import("@pterror/interact-widgets/tree").i32;
                    posinset: import("@pterror/interact-widgets/tree").i53;
                    setsize: import("@pterror/interact-widgets/tree").i53;
                    parent: import("@pterror/interact-behavior/view").ItemId | null;
                    tail: boolean;
                    bare: boolean;
                }>[];
                shown: Readonly<{
                    items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                    labels: readonly string[];
                    texts: readonly string[];
                    disabled: readonly boolean[];
                    groups: readonly string[];
                    ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                    unique: boolean;
                    moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
                }>;
                runs: readonly Readonly<{
                    group: string;
                    start: import("@pterror/interact-widgets/listbox-groups").i53;
                }>[];
                count: import("@pterror/interact-widgets/tree").i53;
                layout: Readonly<{
                    height: number;
                }>;
                start: number;
                end: number;
                width: number;
                multiple: boolean;
                anchor: import("@pterror/interact-behavior/view").ItemId | null;
                waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/tree").TreeCommand>[];
                focus: import("@pterror/interact-behavior/view").Ref | null;
                now: number;
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/tree").i53;
                told: Readonly<{
                    tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                    ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
                }>;
                columns: readonly string[];
                actions: string | null;
                branchAction: 'toggle' | 'activate';
                cell: import("@pterror/interact-widgets/tree").i32;
                pressed: import("@pterror/interact-widgets/tree").i32;
                menu: Readonly<{
                    navigation: Readonly<{
                        active: import("@pterror/interact-behavior/navigation").ItemId | null;
                        asked: import("@pterror/interact-behavior/navigation").i53;
                        last: import("@pterror/interact-behavior/navigation").i53;
                        queue: readonly import("@pterror/interact-behavior/navigation").Queued[];
                        failed: string | null;
                    }>;
                    selection: Readonly<{
                        multiple: boolean;
                        selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                        members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                        mixed: boolean;
                    }>;
                    chosen: Readonly<{
                        changes: readonly Readonly<{
                            id: import("@pterror/interact-behavior/optimistic").i53;
                            op: Readonly<{
                                type: 'add' | 'remove' | 'replace';
                                items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                            }>;
                        }>[];
                        last: import("@pterror/interact-behavior/optimistic").i53;
                    }>;
                    shown: Readonly<{
                        items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                        labels: readonly string[];
                        texts: readonly string[];
                        disabled: readonly boolean[];
                        groups: readonly string[];
                        ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                        unique: boolean;
                        moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
                    }>;
                    count: import("@pterror/interact-widgets/menu").i53;
                    selected: readonly import("@pterror/interact-behavior/view").ItemId[];
                    waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/menu").MenuCommand>[];
                    focus: import("@pterror/interact-behavior/view").Ref | null;
                    routes: readonly Readonly<{
                        id: import("@pterror/interact-widgets/routes").i53;
                        module: string;
                        inner: import("@pterror/interact-widgets/routes").i53;
                    }>[];
                    last: import("@pterror/interact-widgets/menu").i53;
                    typeahead: Readonly<{
                        pause: number;
                        prefix: string;
                        until: number;
                        asked: import("@pterror/interact-behavior/typeahead").i53;
                        last: import("@pterror/interact-behavior/typeahead").i53;
                        found: import("@pterror/interact-behavior/typeahead").ItemId | null;
                        failed: string | null;
                    }>;
                    now: number;
                    collection: Readonly<{
                        menus: Readonly<{
                            menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                            opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                            kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                            disabled: Readonly<Record<string, boolean>>;
                            groups: Readonly<Record<string, string>>;
                            groupLabels: Readonly<Record<string, string>>;
                        }>;
                        owner: import("@pterror/interact-behavior/view").ItemId | null;
                    }>;
                    path: readonly import("@pterror/interact-behavior/view").ItemId[];
                    open: boolean;
                    bar: boolean;
                    reopen: import("@pterror/interact-widgets/menu").i32;
                    down: Readonly<{
                        part: string;
                        item: import("@pterror/interact-behavior/view").ItemId | null;
                        open: boolean;
                    }> | null;
                }>;
            }>, input: import("@pterror/interact-widgets/tree").TreeInput<Readonly<{
                roots: readonly import("@pterror/interact-behavior/nested-children").ItemId[];
                children: Readonly<Record<string, readonly import("@pterror/interact-behavior/nested-children").ItemId[]>>;
                labels: Readonly<Record<string, string>>;
                disabled: Readonly<Record<string, boolean>>;
            }>, Readonly<{
                height: number;
            }>, Readonly<{
                menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                disabled: Readonly<Record<string, boolean>>;
                groups: Readonly<Record<string, string>>;
                groupLabels: Readonly<Record<string, string>>;
            }>>) => import("@pterror/interact-widgets/routes").Result<Readonly<{
                navigation: Readonly<{
                    active: import("@pterror/interact-behavior/navigation").ItemId | null;
                    asked: import("@pterror/interact-behavior/navigation").i53;
                    last: import("@pterror/interact-behavior/navigation").i53;
                    queue: readonly import("@pterror/interact-behavior/navigation").Queued[];
                    failed: string | null;
                }>;
                typeahead: Readonly<{
                    pause: number;
                    prefix: string;
                    until: number;
                    asked: import("@pterror/interact-behavior/typeahead").i53;
                    last: import("@pterror/interact-behavior/typeahead").i53;
                    found: import("@pterror/interact-behavior/typeahead").ItemId | null;
                    failed: string | null;
                }>;
                ranks: Readonly<{
                    start: number;
                    end: number;
                    count: import("@pterror/interact-behavior/visible-ranks").i53;
                    ranks: import("@pterror/interact-behavior/visible-ranks").Ranks;
                    asked: import("@pterror/interact-behavior/visible-ranks").i53;
                    last: import("@pterror/interact-behavior/visible-ranks").i53;
                    failed: string | null;
                }>;
                windowing: Readonly<{
                    overscan: import("@pterror/interact-behavior/windowing").i53;
                    wanted: import("@pterror/interact-behavior/windowing").Ranks;
                    asked: import("@pterror/interact-behavior/windowing").i53;
                    held: readonly import("@pterror/interact-behavior/windowing").Placed[];
                    parts: readonly import("@pterror/interact-behavior/windowing").ItemsAtValue[];
                    tracked: readonly import("@pterror/interact-behavior/windowing").Tracked[];
                    drawn: readonly import("@pterror/interact-behavior/windowing").Placed[];
                    last: import("@pterror/interact-behavior/windowing").i53;
                    failed: string | null;
                }>;
                selection: Readonly<{
                    multiple: boolean;
                    selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                    mixed: boolean;
                }>;
                chosen: Readonly<{
                    changes: readonly Readonly<{
                        id: import("@pterror/interact-behavior/optimistic").i53;
                        op: Readonly<{
                            type: 'add' | 'remove' | 'replace';
                            items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                        }>;
                    }>[];
                    last: import("@pterror/interact-behavior/optimistic").i53;
                }>;
                selected: readonly import("@pterror/interact-behavior/view").ItemId[];
                expansion: Readonly<{
                    multiple: boolean;
                    selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                    mixed: boolean;
                }>;
                opened: Readonly<{
                    changes: readonly Readonly<{
                        id: import("@pterror/interact-behavior/optimistic").i53;
                        op: Readonly<{
                            type: 'add' | 'remove' | 'replace';
                            items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                        }>;
                    }>[];
                    last: import("@pterror/interact-behavior/optimistic").i53;
                }>;
                expanded: readonly import("@pterror/interact-behavior/view").ItemId[];
                collapse: Readonly<{
                    asked: import("@pterror/interact-behavior/collapse").i53;
                    closing: import("@pterror/interact-behavior/collapse").Closing | null;
                    queue: readonly import("@pterror/interact-behavior/collapse").Closing[];
                    last: import("@pterror/interact-behavior/collapse").i53;
                    failed: string | null;
                }>;
                cache: Readonly<{
                    roots: readonly import("@pterror/interact-behavior/tree-cache").ItemId[];
                    branches: Readonly<Record<string, readonly import("@pterror/interact-behavior/tree-cache").Read[]>>;
                    nodes: Readonly<Record<string, readonly import("@pterror/interact-behavior/tree-cache").Held[]>>;
                    size: import("@pterror/interact-behavior/tree-cache").i53;
                }>;
                top: Readonly<{
                    pages: readonly Readonly<{
                        cursor: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                        items: readonly Readonly<{
                            item: import("@pterror/interact-behavior/tree-cache").ItemId;
                            label: string;
                            branch: boolean;
                            disabled: boolean;
                        }>[];
                        next: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                    }>[];
                    read: boolean;
                    end: boolean;
                    asked: import("@pterror/interact-behavior/cursor-pages").i53;
                    at: import("@pterror/interact-behavior/cursor-pages").i53;
                    count: import("@pterror/interact-behavior/cursor-pages").i53;
                    parts: readonly Readonly<{
                        cursor: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                        items: readonly Readonly<{
                            item: import("@pterror/interact-behavior/tree-cache").ItemId;
                            label: string;
                            branch: boolean;
                            disabled: boolean;
                        }>[];
                        next: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                    }>[];
                    last: import("@pterror/interact-behavior/cursor-pages").i53;
                    failed: string | null;
                    again: Readonly<{
                        at: import("@pterror/interact-behavior/cursor-pages").i53;
                        count: import("@pterror/interact-behavior/cursor-pages").i53;
                    }> | null;
                }>;
                branches: Readonly<Record<string, readonly Readonly<{
                    branch: import("@pterror/interact-behavior/view").ItemId;
                    pages: import("@pterror/interact-behavior/cursor-pages").CursorPagesState<import("@pterror/interact-behavior/tree-cache").TreeNode>;
                }>[]>>;
                held: readonly import("@pterror/interact-behavior/view").ItemId[];
                reading: readonly Readonly<{
                    id: import("@pterror/interact-widgets/tree").i53;
                    branch: import("@pterror/interact-behavior/view").ItemId | null;
                    inner: import("@pterror/interact-widgets/tree").i53;
                }>[];
                collection: Readonly<{
                    roots: readonly import("@pterror/interact-behavior/nested-children").ItemId[];
                    children: Readonly<Record<string, readonly import("@pterror/interact-behavior/nested-children").ItemId[]>>;
                    labels: Readonly<Record<string, string>>;
                    disabled: Readonly<Record<string, boolean>>;
                }>;
                rows: readonly Readonly<{
                    item: import("@pterror/interact-behavior/view").ItemId;
                    label: string;
                    disabled: boolean;
                    branch: boolean;
                    open: boolean;
                    level: import("@pterror/interact-widgets/tree").i32;
                    posinset: import("@pterror/interact-widgets/tree").i53;
                    setsize: import("@pterror/interact-widgets/tree").i53;
                    parent: import("@pterror/interact-behavior/view").ItemId | null;
                    tail: boolean;
                    bare: boolean;
                }>[];
                shown: Readonly<{
                    items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                    labels: readonly string[];
                    texts: readonly string[];
                    disabled: readonly boolean[];
                    groups: readonly string[];
                    ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                    unique: boolean;
                    moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
                }>;
                runs: readonly Readonly<{
                    group: string;
                    start: import("@pterror/interact-widgets/listbox-groups").i53;
                }>[];
                count: import("@pterror/interact-widgets/tree").i53;
                layout: Readonly<{
                    height: number;
                }>;
                start: number;
                end: number;
                width: number;
                multiple: boolean;
                anchor: import("@pterror/interact-behavior/view").ItemId | null;
                waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/tree").TreeCommand>[];
                focus: import("@pterror/interact-behavior/view").Ref | null;
                now: number;
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/tree").i53;
                told: Readonly<{
                    tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                    ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
                }>;
                columns: readonly string[];
                actions: string | null;
                branchAction: 'toggle' | 'activate';
                cell: import("@pterror/interact-widgets/tree").i32;
                pressed: import("@pterror/interact-widgets/tree").i32;
                menu: Readonly<{
                    navigation: Readonly<{
                        active: import("@pterror/interact-behavior/navigation").ItemId | null;
                        asked: import("@pterror/interact-behavior/navigation").i53;
                        last: import("@pterror/interact-behavior/navigation").i53;
                        queue: readonly import("@pterror/interact-behavior/navigation").Queued[];
                        failed: string | null;
                    }>;
                    selection: Readonly<{
                        multiple: boolean;
                        selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                        members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                        mixed: boolean;
                    }>;
                    chosen: Readonly<{
                        changes: readonly Readonly<{
                            id: import("@pterror/interact-behavior/optimistic").i53;
                            op: Readonly<{
                                type: 'add' | 'remove' | 'replace';
                                items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                            }>;
                        }>[];
                        last: import("@pterror/interact-behavior/optimistic").i53;
                    }>;
                    shown: Readonly<{
                        items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                        labels: readonly string[];
                        texts: readonly string[];
                        disabled: readonly boolean[];
                        groups: readonly string[];
                        ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                        unique: boolean;
                        moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
                    }>;
                    count: import("@pterror/interact-widgets/menu").i53;
                    selected: readonly import("@pterror/interact-behavior/view").ItemId[];
                    waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/menu").MenuCommand>[];
                    focus: import("@pterror/interact-behavior/view").Ref | null;
                    routes: readonly Readonly<{
                        id: import("@pterror/interact-widgets/routes").i53;
                        module: string;
                        inner: import("@pterror/interact-widgets/routes").i53;
                    }>[];
                    last: import("@pterror/interact-widgets/menu").i53;
                    typeahead: Readonly<{
                        pause: number;
                        prefix: string;
                        until: number;
                        asked: import("@pterror/interact-behavior/typeahead").i53;
                        last: import("@pterror/interact-behavior/typeahead").i53;
                        found: import("@pterror/interact-behavior/typeahead").ItemId | null;
                        failed: string | null;
                    }>;
                    now: number;
                    collection: Readonly<{
                        menus: Readonly<{
                            menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                            opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                            kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                            disabled: Readonly<Record<string, boolean>>;
                            groups: Readonly<Record<string, string>>;
                            groupLabels: Readonly<Record<string, string>>;
                        }>;
                        owner: import("@pterror/interact-behavior/view").ItemId | null;
                    }>;
                    path: readonly import("@pterror/interact-behavior/view").ItemId[];
                    open: boolean;
                    bar: boolean;
                    reopen: import("@pterror/interact-widgets/menu").i32;
                    down: Readonly<{
                        part: string;
                        item: import("@pterror/interact-behavior/view").ItemId | null;
                        open: boolean;
                    }> | null;
                }>;
            }>, import("@pterror/interact-widgets/tree").TreeEffect>;
            view: (state: Readonly<{
                navigation: Readonly<{
                    active: import("@pterror/interact-behavior/navigation").ItemId | null;
                    asked: import("@pterror/interact-behavior/navigation").i53;
                    last: import("@pterror/interact-behavior/navigation").i53;
                    queue: readonly import("@pterror/interact-behavior/navigation").Queued[];
                    failed: string | null;
                }>;
                typeahead: Readonly<{
                    pause: number;
                    prefix: string;
                    until: number;
                    asked: import("@pterror/interact-behavior/typeahead").i53;
                    last: import("@pterror/interact-behavior/typeahead").i53;
                    found: import("@pterror/interact-behavior/typeahead").ItemId | null;
                    failed: string | null;
                }>;
                ranks: Readonly<{
                    start: number;
                    end: number;
                    count: import("@pterror/interact-behavior/visible-ranks").i53;
                    ranks: import("@pterror/interact-behavior/visible-ranks").Ranks;
                    asked: import("@pterror/interact-behavior/visible-ranks").i53;
                    last: import("@pterror/interact-behavior/visible-ranks").i53;
                    failed: string | null;
                }>;
                windowing: Readonly<{
                    overscan: import("@pterror/interact-behavior/windowing").i53;
                    wanted: import("@pterror/interact-behavior/windowing").Ranks;
                    asked: import("@pterror/interact-behavior/windowing").i53;
                    held: readonly import("@pterror/interact-behavior/windowing").Placed[];
                    parts: readonly import("@pterror/interact-behavior/windowing").ItemsAtValue[];
                    tracked: readonly import("@pterror/interact-behavior/windowing").Tracked[];
                    drawn: readonly import("@pterror/interact-behavior/windowing").Placed[];
                    last: import("@pterror/interact-behavior/windowing").i53;
                    failed: string | null;
                }>;
                selection: Readonly<{
                    multiple: boolean;
                    selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                    mixed: boolean;
                }>;
                chosen: Readonly<{
                    changes: readonly Readonly<{
                        id: import("@pterror/interact-behavior/optimistic").i53;
                        op: Readonly<{
                            type: 'add' | 'remove' | 'replace';
                            items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                        }>;
                    }>[];
                    last: import("@pterror/interact-behavior/optimistic").i53;
                }>;
                selected: readonly import("@pterror/interact-behavior/view").ItemId[];
                expansion: Readonly<{
                    multiple: boolean;
                    selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                    mixed: boolean;
                }>;
                opened: Readonly<{
                    changes: readonly Readonly<{
                        id: import("@pterror/interact-behavior/optimistic").i53;
                        op: Readonly<{
                            type: 'add' | 'remove' | 'replace';
                            items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                        }>;
                    }>[];
                    last: import("@pterror/interact-behavior/optimistic").i53;
                }>;
                expanded: readonly import("@pterror/interact-behavior/view").ItemId[];
                collapse: Readonly<{
                    asked: import("@pterror/interact-behavior/collapse").i53;
                    closing: import("@pterror/interact-behavior/collapse").Closing | null;
                    queue: readonly import("@pterror/interact-behavior/collapse").Closing[];
                    last: import("@pterror/interact-behavior/collapse").i53;
                    failed: string | null;
                }>;
                cache: Readonly<{
                    roots: readonly import("@pterror/interact-behavior/tree-cache").ItemId[];
                    branches: Readonly<Record<string, readonly import("@pterror/interact-behavior/tree-cache").Read[]>>;
                    nodes: Readonly<Record<string, readonly import("@pterror/interact-behavior/tree-cache").Held[]>>;
                    size: import("@pterror/interact-behavior/tree-cache").i53;
                }>;
                top: Readonly<{
                    pages: readonly Readonly<{
                        cursor: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                        items: readonly Readonly<{
                            item: import("@pterror/interact-behavior/tree-cache").ItemId;
                            label: string;
                            branch: boolean;
                            disabled: boolean;
                        }>[];
                        next: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                    }>[];
                    read: boolean;
                    end: boolean;
                    asked: import("@pterror/interact-behavior/cursor-pages").i53;
                    at: import("@pterror/interact-behavior/cursor-pages").i53;
                    count: import("@pterror/interact-behavior/cursor-pages").i53;
                    parts: readonly Readonly<{
                        cursor: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                        items: readonly Readonly<{
                            item: import("@pterror/interact-behavior/tree-cache").ItemId;
                            label: string;
                            branch: boolean;
                            disabled: boolean;
                        }>[];
                        next: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                    }>[];
                    last: import("@pterror/interact-behavior/cursor-pages").i53;
                    failed: string | null;
                    again: Readonly<{
                        at: import("@pterror/interact-behavior/cursor-pages").i53;
                        count: import("@pterror/interact-behavior/cursor-pages").i53;
                    }> | null;
                }>;
                branches: Readonly<Record<string, readonly Readonly<{
                    branch: import("@pterror/interact-behavior/view").ItemId;
                    pages: import("@pterror/interact-behavior/cursor-pages").CursorPagesState<import("@pterror/interact-behavior/tree-cache").TreeNode>;
                }>[]>>;
                held: readonly import("@pterror/interact-behavior/view").ItemId[];
                reading: readonly Readonly<{
                    id: import("@pterror/interact-widgets/tree").i53;
                    branch: import("@pterror/interact-behavior/view").ItemId | null;
                    inner: import("@pterror/interact-widgets/tree").i53;
                }>[];
                collection: Readonly<{
                    roots: readonly import("@pterror/interact-behavior/nested-children").ItemId[];
                    children: Readonly<Record<string, readonly import("@pterror/interact-behavior/nested-children").ItemId[]>>;
                    labels: Readonly<Record<string, string>>;
                    disabled: Readonly<Record<string, boolean>>;
                }>;
                rows: readonly Readonly<{
                    item: import("@pterror/interact-behavior/view").ItemId;
                    label: string;
                    disabled: boolean;
                    branch: boolean;
                    open: boolean;
                    level: import("@pterror/interact-widgets/tree").i32;
                    posinset: import("@pterror/interact-widgets/tree").i53;
                    setsize: import("@pterror/interact-widgets/tree").i53;
                    parent: import("@pterror/interact-behavior/view").ItemId | null;
                    tail: boolean;
                    bare: boolean;
                }>[];
                shown: Readonly<{
                    items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                    labels: readonly string[];
                    texts: readonly string[];
                    disabled: readonly boolean[];
                    groups: readonly string[];
                    ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                    unique: boolean;
                    moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
                }>;
                runs: readonly Readonly<{
                    group: string;
                    start: import("@pterror/interact-widgets/listbox-groups").i53;
                }>[];
                count: import("@pterror/interact-widgets/tree").i53;
                layout: Readonly<{
                    height: number;
                }>;
                start: number;
                end: number;
                width: number;
                multiple: boolean;
                anchor: import("@pterror/interact-behavior/view").ItemId | null;
                waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/tree").TreeCommand>[];
                focus: import("@pterror/interact-behavior/view").Ref | null;
                now: number;
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/tree").i53;
                told: Readonly<{
                    tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                    ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
                }>;
                columns: readonly string[];
                actions: string | null;
                branchAction: 'toggle' | 'activate';
                cell: import("@pterror/interact-widgets/tree").i32;
                pressed: import("@pterror/interact-widgets/tree").i32;
                menu: Readonly<{
                    navigation: Readonly<{
                        active: import("@pterror/interact-behavior/navigation").ItemId | null;
                        asked: import("@pterror/interact-behavior/navigation").i53;
                        last: import("@pterror/interact-behavior/navigation").i53;
                        queue: readonly import("@pterror/interact-behavior/navigation").Queued[];
                        failed: string | null;
                    }>;
                    selection: Readonly<{
                        multiple: boolean;
                        selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                        members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                        mixed: boolean;
                    }>;
                    chosen: Readonly<{
                        changes: readonly Readonly<{
                            id: import("@pterror/interact-behavior/optimistic").i53;
                            op: Readonly<{
                                type: 'add' | 'remove' | 'replace';
                                items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                            }>;
                        }>[];
                        last: import("@pterror/interact-behavior/optimistic").i53;
                    }>;
                    shown: Readonly<{
                        items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                        labels: readonly string[];
                        texts: readonly string[];
                        disabled: readonly boolean[];
                        groups: readonly string[];
                        ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                        unique: boolean;
                        moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
                    }>;
                    count: import("@pterror/interact-widgets/menu").i53;
                    selected: readonly import("@pterror/interact-behavior/view").ItemId[];
                    waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/menu").MenuCommand>[];
                    focus: import("@pterror/interact-behavior/view").Ref | null;
                    routes: readonly Readonly<{
                        id: import("@pterror/interact-widgets/routes").i53;
                        module: string;
                        inner: import("@pterror/interact-widgets/routes").i53;
                    }>[];
                    last: import("@pterror/interact-widgets/menu").i53;
                    typeahead: Readonly<{
                        pause: number;
                        prefix: string;
                        until: number;
                        asked: import("@pterror/interact-behavior/typeahead").i53;
                        last: import("@pterror/interact-behavior/typeahead").i53;
                        found: import("@pterror/interact-behavior/typeahead").ItemId | null;
                        failed: string | null;
                    }>;
                    now: number;
                    collection: Readonly<{
                        menus: Readonly<{
                            menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                            opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                            kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                            disabled: Readonly<Record<string, boolean>>;
                            groups: Readonly<Record<string, string>>;
                            groupLabels: Readonly<Record<string, string>>;
                        }>;
                        owner: import("@pterror/interact-behavior/view").ItemId | null;
                    }>;
                    path: readonly import("@pterror/interact-behavior/view").ItemId[];
                    open: boolean;
                    bar: boolean;
                    reopen: import("@pterror/interact-widgets/menu").i32;
                    down: Readonly<{
                        part: string;
                        item: import("@pterror/interact-behavior/view").ItemId | null;
                        open: boolean;
                    }> | null;
                }>;
            }>, params: Readonly<{
                collection: Readonly<{
                    roots: readonly import("@pterror/interact-behavior/nested-children").ItemId[];
                    children: Readonly<Record<string, readonly import("@pterror/interact-behavior/nested-children").ItemId[]>>;
                    labels: Readonly<Record<string, string>>;
                    disabled: Readonly<Record<string, boolean>>;
                }>;
                selected: readonly import("@pterror/interact-behavior/view").ItemId[];
                expanded: readonly import("@pterror/interact-behavior/view").ItemId[];
                active: import("@pterror/interact-behavior/view").ItemId | null;
                multiple: boolean;
                layout: Readonly<{
                    height: number;
                }>;
                start: number;
                end: number;
                width: number;
                overscan: import("@pterror/interact-widgets/tree").i53;
                pause: number;
                label: string | null;
                columns: readonly string[];
                columnHeaders: readonly string[];
                actions: string | null;
                menus: Readonly<{
                    menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                    opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                    kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                    disabled: Readonly<Record<string, boolean>>;
                    groups: Readonly<Record<string, string>>;
                    groupLabels: Readonly<Record<string, string>>;
                }>;
                checked: readonly import("@pterror/interact-behavior/view").ItemId[];
                direction: 'ltr' | 'rtl';
                branchAction: 'toggle' | 'activate';
            }>) => Readonly<{
                root: import("@pterror/interact-behavior/view").Part;
                focus: import("@pterror/interact-behavior/view").Ref | null;
                reveal: import("@pterror/interact-behavior/view").Ref | null;
            }>;
            active: (state: Readonly<{
                navigation: Readonly<{
                    active: import("@pterror/interact-behavior/navigation").ItemId | null;
                    asked: import("@pterror/interact-behavior/navigation").i53;
                    last: import("@pterror/interact-behavior/navigation").i53;
                    queue: readonly import("@pterror/interact-behavior/navigation").Queued[];
                    failed: string | null;
                }>;
                typeahead: Readonly<{
                    pause: number;
                    prefix: string;
                    until: number;
                    asked: import("@pterror/interact-behavior/typeahead").i53;
                    last: import("@pterror/interact-behavior/typeahead").i53;
                    found: import("@pterror/interact-behavior/typeahead").ItemId | null;
                    failed: string | null;
                }>;
                ranks: Readonly<{
                    start: number;
                    end: number;
                    count: import("@pterror/interact-behavior/visible-ranks").i53;
                    ranks: import("@pterror/interact-behavior/visible-ranks").Ranks;
                    asked: import("@pterror/interact-behavior/visible-ranks").i53;
                    last: import("@pterror/interact-behavior/visible-ranks").i53;
                    failed: string | null;
                }>;
                windowing: Readonly<{
                    overscan: import("@pterror/interact-behavior/windowing").i53;
                    wanted: import("@pterror/interact-behavior/windowing").Ranks;
                    asked: import("@pterror/interact-behavior/windowing").i53;
                    held: readonly import("@pterror/interact-behavior/windowing").Placed[];
                    parts: readonly import("@pterror/interact-behavior/windowing").ItemsAtValue[];
                    tracked: readonly import("@pterror/interact-behavior/windowing").Tracked[];
                    drawn: readonly import("@pterror/interact-behavior/windowing").Placed[];
                    last: import("@pterror/interact-behavior/windowing").i53;
                    failed: string | null;
                }>;
                selection: Readonly<{
                    multiple: boolean;
                    selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                    mixed: boolean;
                }>;
                chosen: Readonly<{
                    changes: readonly Readonly<{
                        id: import("@pterror/interact-behavior/optimistic").i53;
                        op: Readonly<{
                            type: 'add' | 'remove' | 'replace';
                            items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                        }>;
                    }>[];
                    last: import("@pterror/interact-behavior/optimistic").i53;
                }>;
                selected: readonly import("@pterror/interact-behavior/view").ItemId[];
                expansion: Readonly<{
                    multiple: boolean;
                    selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                    mixed: boolean;
                }>;
                opened: Readonly<{
                    changes: readonly Readonly<{
                        id: import("@pterror/interact-behavior/optimistic").i53;
                        op: Readonly<{
                            type: 'add' | 'remove' | 'replace';
                            items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                        }>;
                    }>[];
                    last: import("@pterror/interact-behavior/optimistic").i53;
                }>;
                expanded: readonly import("@pterror/interact-behavior/view").ItemId[];
                collapse: Readonly<{
                    asked: import("@pterror/interact-behavior/collapse").i53;
                    closing: import("@pterror/interact-behavior/collapse").Closing | null;
                    queue: readonly import("@pterror/interact-behavior/collapse").Closing[];
                    last: import("@pterror/interact-behavior/collapse").i53;
                    failed: string | null;
                }>;
                cache: Readonly<{
                    roots: readonly import("@pterror/interact-behavior/tree-cache").ItemId[];
                    branches: Readonly<Record<string, readonly import("@pterror/interact-behavior/tree-cache").Read[]>>;
                    nodes: Readonly<Record<string, readonly import("@pterror/interact-behavior/tree-cache").Held[]>>;
                    size: import("@pterror/interact-behavior/tree-cache").i53;
                }>;
                top: Readonly<{
                    pages: readonly Readonly<{
                        cursor: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                        items: readonly Readonly<{
                            item: import("@pterror/interact-behavior/tree-cache").ItemId;
                            label: string;
                            branch: boolean;
                            disabled: boolean;
                        }>[];
                        next: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                    }>[];
                    read: boolean;
                    end: boolean;
                    asked: import("@pterror/interact-behavior/cursor-pages").i53;
                    at: import("@pterror/interact-behavior/cursor-pages").i53;
                    count: import("@pterror/interact-behavior/cursor-pages").i53;
                    parts: readonly Readonly<{
                        cursor: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                        items: readonly Readonly<{
                            item: import("@pterror/interact-behavior/tree-cache").ItemId;
                            label: string;
                            branch: boolean;
                            disabled: boolean;
                        }>[];
                        next: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                    }>[];
                    last: import("@pterror/interact-behavior/cursor-pages").i53;
                    failed: string | null;
                    again: Readonly<{
                        at: import("@pterror/interact-behavior/cursor-pages").i53;
                        count: import("@pterror/interact-behavior/cursor-pages").i53;
                    }> | null;
                }>;
                branches: Readonly<Record<string, readonly Readonly<{
                    branch: import("@pterror/interact-behavior/view").ItemId;
                    pages: import("@pterror/interact-behavior/cursor-pages").CursorPagesState<import("@pterror/interact-behavior/tree-cache").TreeNode>;
                }>[]>>;
                held: readonly import("@pterror/interact-behavior/view").ItemId[];
                reading: readonly Readonly<{
                    id: import("@pterror/interact-widgets/tree").i53;
                    branch: import("@pterror/interact-behavior/view").ItemId | null;
                    inner: import("@pterror/interact-widgets/tree").i53;
                }>[];
                collection: Readonly<{
                    roots: readonly import("@pterror/interact-behavior/nested-children").ItemId[];
                    children: Readonly<Record<string, readonly import("@pterror/interact-behavior/nested-children").ItemId[]>>;
                    labels: Readonly<Record<string, string>>;
                    disabled: Readonly<Record<string, boolean>>;
                }>;
                rows: readonly Readonly<{
                    item: import("@pterror/interact-behavior/view").ItemId;
                    label: string;
                    disabled: boolean;
                    branch: boolean;
                    open: boolean;
                    level: import("@pterror/interact-widgets/tree").i32;
                    posinset: import("@pterror/interact-widgets/tree").i53;
                    setsize: import("@pterror/interact-widgets/tree").i53;
                    parent: import("@pterror/interact-behavior/view").ItemId | null;
                    tail: boolean;
                    bare: boolean;
                }>[];
                shown: Readonly<{
                    items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                    labels: readonly string[];
                    texts: readonly string[];
                    disabled: readonly boolean[];
                    groups: readonly string[];
                    ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                    unique: boolean;
                    moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
                }>;
                runs: readonly Readonly<{
                    group: string;
                    start: import("@pterror/interact-widgets/listbox-groups").i53;
                }>[];
                count: import("@pterror/interact-widgets/tree").i53;
                layout: Readonly<{
                    height: number;
                }>;
                start: number;
                end: number;
                width: number;
                multiple: boolean;
                anchor: import("@pterror/interact-behavior/view").ItemId | null;
                waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/tree").TreeCommand>[];
                focus: import("@pterror/interact-behavior/view").Ref | null;
                now: number;
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/tree").i53;
                told: Readonly<{
                    tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                    ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
                }>;
                columns: readonly string[];
                actions: string | null;
                branchAction: 'toggle' | 'activate';
                cell: import("@pterror/interact-widgets/tree").i32;
                pressed: import("@pterror/interact-widgets/tree").i32;
                menu: Readonly<{
                    navigation: Readonly<{
                        active: import("@pterror/interact-behavior/navigation").ItemId | null;
                        asked: import("@pterror/interact-behavior/navigation").i53;
                        last: import("@pterror/interact-behavior/navigation").i53;
                        queue: readonly import("@pterror/interact-behavior/navigation").Queued[];
                        failed: string | null;
                    }>;
                    selection: Readonly<{
                        multiple: boolean;
                        selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                        members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                        mixed: boolean;
                    }>;
                    chosen: Readonly<{
                        changes: readonly Readonly<{
                            id: import("@pterror/interact-behavior/optimistic").i53;
                            op: Readonly<{
                                type: 'add' | 'remove' | 'replace';
                                items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                            }>;
                        }>[];
                        last: import("@pterror/interact-behavior/optimistic").i53;
                    }>;
                    shown: Readonly<{
                        items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                        labels: readonly string[];
                        texts: readonly string[];
                        disabled: readonly boolean[];
                        groups: readonly string[];
                        ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                        unique: boolean;
                        moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
                    }>;
                    count: import("@pterror/interact-widgets/menu").i53;
                    selected: readonly import("@pterror/interact-behavior/view").ItemId[];
                    waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/menu").MenuCommand>[];
                    focus: import("@pterror/interact-behavior/view").Ref | null;
                    routes: readonly Readonly<{
                        id: import("@pterror/interact-widgets/routes").i53;
                        module: string;
                        inner: import("@pterror/interact-widgets/routes").i53;
                    }>[];
                    last: import("@pterror/interact-widgets/menu").i53;
                    typeahead: Readonly<{
                        pause: number;
                        prefix: string;
                        until: number;
                        asked: import("@pterror/interact-behavior/typeahead").i53;
                        last: import("@pterror/interact-behavior/typeahead").i53;
                        found: import("@pterror/interact-behavior/typeahead").ItemId | null;
                        failed: string | null;
                    }>;
                    now: number;
                    collection: Readonly<{
                        menus: Readonly<{
                            menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                            opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                            kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                            disabled: Readonly<Record<string, boolean>>;
                            groups: Readonly<Record<string, string>>;
                            groupLabels: Readonly<Record<string, string>>;
                        }>;
                        owner: import("@pterror/interact-behavior/view").ItemId | null;
                    }>;
                    path: readonly import("@pterror/interact-behavior/view").ItemId[];
                    open: boolean;
                    bar: boolean;
                    reopen: import("@pterror/interact-widgets/menu").i32;
                    down: Readonly<{
                        part: string;
                        item: import("@pterror/interact-behavior/view").ItemId | null;
                        open: boolean;
                    }> | null;
                }>;
            }>) => import("@pterror/interact-behavior/view").ItemId | null;
            drawn: (state: Readonly<{
                navigation: Readonly<{
                    active: import("@pterror/interact-behavior/navigation").ItemId | null;
                    asked: import("@pterror/interact-behavior/navigation").i53;
                    last: import("@pterror/interact-behavior/navigation").i53;
                    queue: readonly import("@pterror/interact-behavior/navigation").Queued[];
                    failed: string | null;
                }>;
                typeahead: Readonly<{
                    pause: number;
                    prefix: string;
                    until: number;
                    asked: import("@pterror/interact-behavior/typeahead").i53;
                    last: import("@pterror/interact-behavior/typeahead").i53;
                    found: import("@pterror/interact-behavior/typeahead").ItemId | null;
                    failed: string | null;
                }>;
                ranks: Readonly<{
                    start: number;
                    end: number;
                    count: import("@pterror/interact-behavior/visible-ranks").i53;
                    ranks: import("@pterror/interact-behavior/visible-ranks").Ranks;
                    asked: import("@pterror/interact-behavior/visible-ranks").i53;
                    last: import("@pterror/interact-behavior/visible-ranks").i53;
                    failed: string | null;
                }>;
                windowing: Readonly<{
                    overscan: import("@pterror/interact-behavior/windowing").i53;
                    wanted: import("@pterror/interact-behavior/windowing").Ranks;
                    asked: import("@pterror/interact-behavior/windowing").i53;
                    held: readonly import("@pterror/interact-behavior/windowing").Placed[];
                    parts: readonly import("@pterror/interact-behavior/windowing").ItemsAtValue[];
                    tracked: readonly import("@pterror/interact-behavior/windowing").Tracked[];
                    drawn: readonly import("@pterror/interact-behavior/windowing").Placed[];
                    last: import("@pterror/interact-behavior/windowing").i53;
                    failed: string | null;
                }>;
                selection: Readonly<{
                    multiple: boolean;
                    selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                    mixed: boolean;
                }>;
                chosen: Readonly<{
                    changes: readonly Readonly<{
                        id: import("@pterror/interact-behavior/optimistic").i53;
                        op: Readonly<{
                            type: 'add' | 'remove' | 'replace';
                            items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                        }>;
                    }>[];
                    last: import("@pterror/interact-behavior/optimistic").i53;
                }>;
                selected: readonly import("@pterror/interact-behavior/view").ItemId[];
                expansion: Readonly<{
                    multiple: boolean;
                    selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                    mixed: boolean;
                }>;
                opened: Readonly<{
                    changes: readonly Readonly<{
                        id: import("@pterror/interact-behavior/optimistic").i53;
                        op: Readonly<{
                            type: 'add' | 'remove' | 'replace';
                            items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                        }>;
                    }>[];
                    last: import("@pterror/interact-behavior/optimistic").i53;
                }>;
                expanded: readonly import("@pterror/interact-behavior/view").ItemId[];
                collapse: Readonly<{
                    asked: import("@pterror/interact-behavior/collapse").i53;
                    closing: import("@pterror/interact-behavior/collapse").Closing | null;
                    queue: readonly import("@pterror/interact-behavior/collapse").Closing[];
                    last: import("@pterror/interact-behavior/collapse").i53;
                    failed: string | null;
                }>;
                cache: Readonly<{
                    roots: readonly import("@pterror/interact-behavior/tree-cache").ItemId[];
                    branches: Readonly<Record<string, readonly import("@pterror/interact-behavior/tree-cache").Read[]>>;
                    nodes: Readonly<Record<string, readonly import("@pterror/interact-behavior/tree-cache").Held[]>>;
                    size: import("@pterror/interact-behavior/tree-cache").i53;
                }>;
                top: Readonly<{
                    pages: readonly Readonly<{
                        cursor: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                        items: readonly Readonly<{
                            item: import("@pterror/interact-behavior/tree-cache").ItemId;
                            label: string;
                            branch: boolean;
                            disabled: boolean;
                        }>[];
                        next: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                    }>[];
                    read: boolean;
                    end: boolean;
                    asked: import("@pterror/interact-behavior/cursor-pages").i53;
                    at: import("@pterror/interact-behavior/cursor-pages").i53;
                    count: import("@pterror/interact-behavior/cursor-pages").i53;
                    parts: readonly Readonly<{
                        cursor: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                        items: readonly Readonly<{
                            item: import("@pterror/interact-behavior/tree-cache").ItemId;
                            label: string;
                            branch: boolean;
                            disabled: boolean;
                        }>[];
                        next: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                    }>[];
                    last: import("@pterror/interact-behavior/cursor-pages").i53;
                    failed: string | null;
                    again: Readonly<{
                        at: import("@pterror/interact-behavior/cursor-pages").i53;
                        count: import("@pterror/interact-behavior/cursor-pages").i53;
                    }> | null;
                }>;
                branches: Readonly<Record<string, readonly Readonly<{
                    branch: import("@pterror/interact-behavior/view").ItemId;
                    pages: import("@pterror/interact-behavior/cursor-pages").CursorPagesState<import("@pterror/interact-behavior/tree-cache").TreeNode>;
                }>[]>>;
                held: readonly import("@pterror/interact-behavior/view").ItemId[];
                reading: readonly Readonly<{
                    id: import("@pterror/interact-widgets/tree").i53;
                    branch: import("@pterror/interact-behavior/view").ItemId | null;
                    inner: import("@pterror/interact-widgets/tree").i53;
                }>[];
                collection: Readonly<{
                    roots: readonly import("@pterror/interact-behavior/nested-children").ItemId[];
                    children: Readonly<Record<string, readonly import("@pterror/interact-behavior/nested-children").ItemId[]>>;
                    labels: Readonly<Record<string, string>>;
                    disabled: Readonly<Record<string, boolean>>;
                }>;
                rows: readonly Readonly<{
                    item: import("@pterror/interact-behavior/view").ItemId;
                    label: string;
                    disabled: boolean;
                    branch: boolean;
                    open: boolean;
                    level: import("@pterror/interact-widgets/tree").i32;
                    posinset: import("@pterror/interact-widgets/tree").i53;
                    setsize: import("@pterror/interact-widgets/tree").i53;
                    parent: import("@pterror/interact-behavior/view").ItemId | null;
                    tail: boolean;
                    bare: boolean;
                }>[];
                shown: Readonly<{
                    items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                    labels: readonly string[];
                    texts: readonly string[];
                    disabled: readonly boolean[];
                    groups: readonly string[];
                    ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                    unique: boolean;
                    moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
                }>;
                runs: readonly Readonly<{
                    group: string;
                    start: import("@pterror/interact-widgets/listbox-groups").i53;
                }>[];
                count: import("@pterror/interact-widgets/tree").i53;
                layout: Readonly<{
                    height: number;
                }>;
                start: number;
                end: number;
                width: number;
                multiple: boolean;
                anchor: import("@pterror/interact-behavior/view").ItemId | null;
                waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/tree").TreeCommand>[];
                focus: import("@pterror/interact-behavior/view").Ref | null;
                now: number;
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/tree").i53;
                told: Readonly<{
                    tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                    ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
                }>;
                columns: readonly string[];
                actions: string | null;
                branchAction: 'toggle' | 'activate';
                cell: import("@pterror/interact-widgets/tree").i32;
                pressed: import("@pterror/interact-widgets/tree").i32;
                menu: Readonly<{
                    navigation: Readonly<{
                        active: import("@pterror/interact-behavior/navigation").ItemId | null;
                        asked: import("@pterror/interact-behavior/navigation").i53;
                        last: import("@pterror/interact-behavior/navigation").i53;
                        queue: readonly import("@pterror/interact-behavior/navigation").Queued[];
                        failed: string | null;
                    }>;
                    selection: Readonly<{
                        multiple: boolean;
                        selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                        members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                        mixed: boolean;
                    }>;
                    chosen: Readonly<{
                        changes: readonly Readonly<{
                            id: import("@pterror/interact-behavior/optimistic").i53;
                            op: Readonly<{
                                type: 'add' | 'remove' | 'replace';
                                items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                            }>;
                        }>[];
                        last: import("@pterror/interact-behavior/optimistic").i53;
                    }>;
                    shown: Readonly<{
                        items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                        labels: readonly string[];
                        texts: readonly string[];
                        disabled: readonly boolean[];
                        groups: readonly string[];
                        ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                        unique: boolean;
                        moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
                    }>;
                    count: import("@pterror/interact-widgets/menu").i53;
                    selected: readonly import("@pterror/interact-behavior/view").ItemId[];
                    waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/menu").MenuCommand>[];
                    focus: import("@pterror/interact-behavior/view").Ref | null;
                    routes: readonly Readonly<{
                        id: import("@pterror/interact-widgets/routes").i53;
                        module: string;
                        inner: import("@pterror/interact-widgets/routes").i53;
                    }>[];
                    last: import("@pterror/interact-widgets/menu").i53;
                    typeahead: Readonly<{
                        pause: number;
                        prefix: string;
                        until: number;
                        asked: import("@pterror/interact-behavior/typeahead").i53;
                        last: import("@pterror/interact-behavior/typeahead").i53;
                        found: import("@pterror/interact-behavior/typeahead").ItemId | null;
                        failed: string | null;
                    }>;
                    now: number;
                    collection: Readonly<{
                        menus: Readonly<{
                            menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                            opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                            kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                            disabled: Readonly<Record<string, boolean>>;
                            groups: Readonly<Record<string, string>>;
                            groupLabels: Readonly<Record<string, string>>;
                        }>;
                        owner: import("@pterror/interact-behavior/view").ItemId | null;
                    }>;
                    path: readonly import("@pterror/interact-behavior/view").ItemId[];
                    open: boolean;
                    bar: boolean;
                    reopen: import("@pterror/interact-widgets/menu").i32;
                    down: Readonly<{
                        part: string;
                        item: import("@pterror/interact-behavior/view").ItemId | null;
                        open: boolean;
                    }> | null;
                }>;
            }>) => readonly Readonly<{
                item: import("@pterror/interact-behavior/windowing").ItemId;
                rank: import("@pterror/interact-behavior/windowing").i53;
            }>[];
            expanded: (state: Readonly<{
                navigation: Readonly<{
                    active: import("@pterror/interact-behavior/navigation").ItemId | null;
                    asked: import("@pterror/interact-behavior/navigation").i53;
                    last: import("@pterror/interact-behavior/navigation").i53;
                    queue: readonly import("@pterror/interact-behavior/navigation").Queued[];
                    failed: string | null;
                }>;
                typeahead: Readonly<{
                    pause: number;
                    prefix: string;
                    until: number;
                    asked: import("@pterror/interact-behavior/typeahead").i53;
                    last: import("@pterror/interact-behavior/typeahead").i53;
                    found: import("@pterror/interact-behavior/typeahead").ItemId | null;
                    failed: string | null;
                }>;
                ranks: Readonly<{
                    start: number;
                    end: number;
                    count: import("@pterror/interact-behavior/visible-ranks").i53;
                    ranks: import("@pterror/interact-behavior/visible-ranks").Ranks;
                    asked: import("@pterror/interact-behavior/visible-ranks").i53;
                    last: import("@pterror/interact-behavior/visible-ranks").i53;
                    failed: string | null;
                }>;
                windowing: Readonly<{
                    overscan: import("@pterror/interact-behavior/windowing").i53;
                    wanted: import("@pterror/interact-behavior/windowing").Ranks;
                    asked: import("@pterror/interact-behavior/windowing").i53;
                    held: readonly import("@pterror/interact-behavior/windowing").Placed[];
                    parts: readonly import("@pterror/interact-behavior/windowing").ItemsAtValue[];
                    tracked: readonly import("@pterror/interact-behavior/windowing").Tracked[];
                    drawn: readonly import("@pterror/interact-behavior/windowing").Placed[];
                    last: import("@pterror/interact-behavior/windowing").i53;
                    failed: string | null;
                }>;
                selection: Readonly<{
                    multiple: boolean;
                    selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                    mixed: boolean;
                }>;
                chosen: Readonly<{
                    changes: readonly Readonly<{
                        id: import("@pterror/interact-behavior/optimistic").i53;
                        op: Readonly<{
                            type: 'add' | 'remove' | 'replace';
                            items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                        }>;
                    }>[];
                    last: import("@pterror/interact-behavior/optimistic").i53;
                }>;
                selected: readonly import("@pterror/interact-behavior/view").ItemId[];
                expansion: Readonly<{
                    multiple: boolean;
                    selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                    mixed: boolean;
                }>;
                opened: Readonly<{
                    changes: readonly Readonly<{
                        id: import("@pterror/interact-behavior/optimistic").i53;
                        op: Readonly<{
                            type: 'add' | 'remove' | 'replace';
                            items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                        }>;
                    }>[];
                    last: import("@pterror/interact-behavior/optimistic").i53;
                }>;
                expanded: readonly import("@pterror/interact-behavior/view").ItemId[];
                collapse: Readonly<{
                    asked: import("@pterror/interact-behavior/collapse").i53;
                    closing: import("@pterror/interact-behavior/collapse").Closing | null;
                    queue: readonly import("@pterror/interact-behavior/collapse").Closing[];
                    last: import("@pterror/interact-behavior/collapse").i53;
                    failed: string | null;
                }>;
                cache: Readonly<{
                    roots: readonly import("@pterror/interact-behavior/tree-cache").ItemId[];
                    branches: Readonly<Record<string, readonly import("@pterror/interact-behavior/tree-cache").Read[]>>;
                    nodes: Readonly<Record<string, readonly import("@pterror/interact-behavior/tree-cache").Held[]>>;
                    size: import("@pterror/interact-behavior/tree-cache").i53;
                }>;
                top: Readonly<{
                    pages: readonly Readonly<{
                        cursor: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                        items: readonly Readonly<{
                            item: import("@pterror/interact-behavior/tree-cache").ItemId;
                            label: string;
                            branch: boolean;
                            disabled: boolean;
                        }>[];
                        next: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                    }>[];
                    read: boolean;
                    end: boolean;
                    asked: import("@pterror/interact-behavior/cursor-pages").i53;
                    at: import("@pterror/interact-behavior/cursor-pages").i53;
                    count: import("@pterror/interact-behavior/cursor-pages").i53;
                    parts: readonly Readonly<{
                        cursor: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                        items: readonly Readonly<{
                            item: import("@pterror/interact-behavior/tree-cache").ItemId;
                            label: string;
                            branch: boolean;
                            disabled: boolean;
                        }>[];
                        next: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                    }>[];
                    last: import("@pterror/interact-behavior/cursor-pages").i53;
                    failed: string | null;
                    again: Readonly<{
                        at: import("@pterror/interact-behavior/cursor-pages").i53;
                        count: import("@pterror/interact-behavior/cursor-pages").i53;
                    }> | null;
                }>;
                branches: Readonly<Record<string, readonly Readonly<{
                    branch: import("@pterror/interact-behavior/view").ItemId;
                    pages: import("@pterror/interact-behavior/cursor-pages").CursorPagesState<import("@pterror/interact-behavior/tree-cache").TreeNode>;
                }>[]>>;
                held: readonly import("@pterror/interact-behavior/view").ItemId[];
                reading: readonly Readonly<{
                    id: import("@pterror/interact-widgets/tree").i53;
                    branch: import("@pterror/interact-behavior/view").ItemId | null;
                    inner: import("@pterror/interact-widgets/tree").i53;
                }>[];
                collection: Readonly<{
                    roots: readonly import("@pterror/interact-behavior/nested-children").ItemId[];
                    children: Readonly<Record<string, readonly import("@pterror/interact-behavior/nested-children").ItemId[]>>;
                    labels: Readonly<Record<string, string>>;
                    disabled: Readonly<Record<string, boolean>>;
                }>;
                rows: readonly Readonly<{
                    item: import("@pterror/interact-behavior/view").ItemId;
                    label: string;
                    disabled: boolean;
                    branch: boolean;
                    open: boolean;
                    level: import("@pterror/interact-widgets/tree").i32;
                    posinset: import("@pterror/interact-widgets/tree").i53;
                    setsize: import("@pterror/interact-widgets/tree").i53;
                    parent: import("@pterror/interact-behavior/view").ItemId | null;
                    tail: boolean;
                    bare: boolean;
                }>[];
                shown: Readonly<{
                    items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                    labels: readonly string[];
                    texts: readonly string[];
                    disabled: readonly boolean[];
                    groups: readonly string[];
                    ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                    unique: boolean;
                    moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
                }>;
                runs: readonly Readonly<{
                    group: string;
                    start: import("@pterror/interact-widgets/listbox-groups").i53;
                }>[];
                count: import("@pterror/interact-widgets/tree").i53;
                layout: Readonly<{
                    height: number;
                }>;
                start: number;
                end: number;
                width: number;
                multiple: boolean;
                anchor: import("@pterror/interact-behavior/view").ItemId | null;
                waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/tree").TreeCommand>[];
                focus: import("@pterror/interact-behavior/view").Ref | null;
                now: number;
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/tree").i53;
                told: Readonly<{
                    tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                    ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
                }>;
                columns: readonly string[];
                actions: string | null;
                branchAction: 'toggle' | 'activate';
                cell: import("@pterror/interact-widgets/tree").i32;
                pressed: import("@pterror/interact-widgets/tree").i32;
                menu: Readonly<{
                    navigation: Readonly<{
                        active: import("@pterror/interact-behavior/navigation").ItemId | null;
                        asked: import("@pterror/interact-behavior/navigation").i53;
                        last: import("@pterror/interact-behavior/navigation").i53;
                        queue: readonly import("@pterror/interact-behavior/navigation").Queued[];
                        failed: string | null;
                    }>;
                    selection: Readonly<{
                        multiple: boolean;
                        selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                        members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                        mixed: boolean;
                    }>;
                    chosen: Readonly<{
                        changes: readonly Readonly<{
                            id: import("@pterror/interact-behavior/optimistic").i53;
                            op: Readonly<{
                                type: 'add' | 'remove' | 'replace';
                                items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                            }>;
                        }>[];
                        last: import("@pterror/interact-behavior/optimistic").i53;
                    }>;
                    shown: Readonly<{
                        items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                        labels: readonly string[];
                        texts: readonly string[];
                        disabled: readonly boolean[];
                        groups: readonly string[];
                        ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                        unique: boolean;
                        moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
                    }>;
                    count: import("@pterror/interact-widgets/menu").i53;
                    selected: readonly import("@pterror/interact-behavior/view").ItemId[];
                    waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/menu").MenuCommand>[];
                    focus: import("@pterror/interact-behavior/view").Ref | null;
                    routes: readonly Readonly<{
                        id: import("@pterror/interact-widgets/routes").i53;
                        module: string;
                        inner: import("@pterror/interact-widgets/routes").i53;
                    }>[];
                    last: import("@pterror/interact-widgets/menu").i53;
                    typeahead: Readonly<{
                        pause: number;
                        prefix: string;
                        until: number;
                        asked: import("@pterror/interact-behavior/typeahead").i53;
                        last: import("@pterror/interact-behavior/typeahead").i53;
                        found: import("@pterror/interact-behavior/typeahead").ItemId | null;
                        failed: string | null;
                    }>;
                    now: number;
                    collection: Readonly<{
                        menus: Readonly<{
                            menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                            opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                            kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                            disabled: Readonly<Record<string, boolean>>;
                            groups: Readonly<Record<string, string>>;
                            groupLabels: Readonly<Record<string, string>>;
                        }>;
                        owner: import("@pterror/interact-behavior/view").ItemId | null;
                    }>;
                    path: readonly import("@pterror/interact-behavior/view").ItemId[];
                    open: boolean;
                    bar: boolean;
                    reopen: import("@pterror/interact-widgets/menu").i32;
                    down: Readonly<{
                        part: string;
                        item: import("@pterror/interact-behavior/view").ItemId | null;
                        open: boolean;
                    }> | null;
                }>;
            }>) => readonly import("@pterror/interact-behavior/view").ItemId[];
            failed: (state: Readonly<{
                navigation: Readonly<{
                    active: import("@pterror/interact-behavior/navigation").ItemId | null;
                    asked: import("@pterror/interact-behavior/navigation").i53;
                    last: import("@pterror/interact-behavior/navigation").i53;
                    queue: readonly import("@pterror/interact-behavior/navigation").Queued[];
                    failed: string | null;
                }>;
                typeahead: Readonly<{
                    pause: number;
                    prefix: string;
                    until: number;
                    asked: import("@pterror/interact-behavior/typeahead").i53;
                    last: import("@pterror/interact-behavior/typeahead").i53;
                    found: import("@pterror/interact-behavior/typeahead").ItemId | null;
                    failed: string | null;
                }>;
                ranks: Readonly<{
                    start: number;
                    end: number;
                    count: import("@pterror/interact-behavior/visible-ranks").i53;
                    ranks: import("@pterror/interact-behavior/visible-ranks").Ranks;
                    asked: import("@pterror/interact-behavior/visible-ranks").i53;
                    last: import("@pterror/interact-behavior/visible-ranks").i53;
                    failed: string | null;
                }>;
                windowing: Readonly<{
                    overscan: import("@pterror/interact-behavior/windowing").i53;
                    wanted: import("@pterror/interact-behavior/windowing").Ranks;
                    asked: import("@pterror/interact-behavior/windowing").i53;
                    held: readonly import("@pterror/interact-behavior/windowing").Placed[];
                    parts: readonly import("@pterror/interact-behavior/windowing").ItemsAtValue[];
                    tracked: readonly import("@pterror/interact-behavior/windowing").Tracked[];
                    drawn: readonly import("@pterror/interact-behavior/windowing").Placed[];
                    last: import("@pterror/interact-behavior/windowing").i53;
                    failed: string | null;
                }>;
                selection: Readonly<{
                    multiple: boolean;
                    selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                    mixed: boolean;
                }>;
                chosen: Readonly<{
                    changes: readonly Readonly<{
                        id: import("@pterror/interact-behavior/optimistic").i53;
                        op: Readonly<{
                            type: 'add' | 'remove' | 'replace';
                            items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                        }>;
                    }>[];
                    last: import("@pterror/interact-behavior/optimistic").i53;
                }>;
                selected: readonly import("@pterror/interact-behavior/view").ItemId[];
                expansion: Readonly<{
                    multiple: boolean;
                    selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                    mixed: boolean;
                }>;
                opened: Readonly<{
                    changes: readonly Readonly<{
                        id: import("@pterror/interact-behavior/optimistic").i53;
                        op: Readonly<{
                            type: 'add' | 'remove' | 'replace';
                            items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                        }>;
                    }>[];
                    last: import("@pterror/interact-behavior/optimistic").i53;
                }>;
                expanded: readonly import("@pterror/interact-behavior/view").ItemId[];
                collapse: Readonly<{
                    asked: import("@pterror/interact-behavior/collapse").i53;
                    closing: import("@pterror/interact-behavior/collapse").Closing | null;
                    queue: readonly import("@pterror/interact-behavior/collapse").Closing[];
                    last: import("@pterror/interact-behavior/collapse").i53;
                    failed: string | null;
                }>;
                cache: Readonly<{
                    roots: readonly import("@pterror/interact-behavior/tree-cache").ItemId[];
                    branches: Readonly<Record<string, readonly import("@pterror/interact-behavior/tree-cache").Read[]>>;
                    nodes: Readonly<Record<string, readonly import("@pterror/interact-behavior/tree-cache").Held[]>>;
                    size: import("@pterror/interact-behavior/tree-cache").i53;
                }>;
                top: Readonly<{
                    pages: readonly Readonly<{
                        cursor: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                        items: readonly Readonly<{
                            item: import("@pterror/interact-behavior/tree-cache").ItemId;
                            label: string;
                            branch: boolean;
                            disabled: boolean;
                        }>[];
                        next: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                    }>[];
                    read: boolean;
                    end: boolean;
                    asked: import("@pterror/interact-behavior/cursor-pages").i53;
                    at: import("@pterror/interact-behavior/cursor-pages").i53;
                    count: import("@pterror/interact-behavior/cursor-pages").i53;
                    parts: readonly Readonly<{
                        cursor: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                        items: readonly Readonly<{
                            item: import("@pterror/interact-behavior/tree-cache").ItemId;
                            label: string;
                            branch: boolean;
                            disabled: boolean;
                        }>[];
                        next: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                    }>[];
                    last: import("@pterror/interact-behavior/cursor-pages").i53;
                    failed: string | null;
                    again: Readonly<{
                        at: import("@pterror/interact-behavior/cursor-pages").i53;
                        count: import("@pterror/interact-behavior/cursor-pages").i53;
                    }> | null;
                }>;
                branches: Readonly<Record<string, readonly Readonly<{
                    branch: import("@pterror/interact-behavior/view").ItemId;
                    pages: import("@pterror/interact-behavior/cursor-pages").CursorPagesState<import("@pterror/interact-behavior/tree-cache").TreeNode>;
                }>[]>>;
                held: readonly import("@pterror/interact-behavior/view").ItemId[];
                reading: readonly Readonly<{
                    id: import("@pterror/interact-widgets/tree").i53;
                    branch: import("@pterror/interact-behavior/view").ItemId | null;
                    inner: import("@pterror/interact-widgets/tree").i53;
                }>[];
                collection: Readonly<{
                    roots: readonly import("@pterror/interact-behavior/nested-children").ItemId[];
                    children: Readonly<Record<string, readonly import("@pterror/interact-behavior/nested-children").ItemId[]>>;
                    labels: Readonly<Record<string, string>>;
                    disabled: Readonly<Record<string, boolean>>;
                }>;
                rows: readonly Readonly<{
                    item: import("@pterror/interact-behavior/view").ItemId;
                    label: string;
                    disabled: boolean;
                    branch: boolean;
                    open: boolean;
                    level: import("@pterror/interact-widgets/tree").i32;
                    posinset: import("@pterror/interact-widgets/tree").i53;
                    setsize: import("@pterror/interact-widgets/tree").i53;
                    parent: import("@pterror/interact-behavior/view").ItemId | null;
                    tail: boolean;
                    bare: boolean;
                }>[];
                shown: Readonly<{
                    items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                    labels: readonly string[];
                    texts: readonly string[];
                    disabled: readonly boolean[];
                    groups: readonly string[];
                    ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                    unique: boolean;
                    moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
                }>;
                runs: readonly Readonly<{
                    group: string;
                    start: import("@pterror/interact-widgets/listbox-groups").i53;
                }>[];
                count: import("@pterror/interact-widgets/tree").i53;
                layout: Readonly<{
                    height: number;
                }>;
                start: number;
                end: number;
                width: number;
                multiple: boolean;
                anchor: import("@pterror/interact-behavior/view").ItemId | null;
                waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/tree").TreeCommand>[];
                focus: import("@pterror/interact-behavior/view").Ref | null;
                now: number;
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/tree").i53;
                told: Readonly<{
                    tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                    ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
                }>;
                columns: readonly string[];
                actions: string | null;
                branchAction: 'toggle' | 'activate';
                cell: import("@pterror/interact-widgets/tree").i32;
                pressed: import("@pterror/interact-widgets/tree").i32;
                menu: Readonly<{
                    navigation: Readonly<{
                        active: import("@pterror/interact-behavior/navigation").ItemId | null;
                        asked: import("@pterror/interact-behavior/navigation").i53;
                        last: import("@pterror/interact-behavior/navigation").i53;
                        queue: readonly import("@pterror/interact-behavior/navigation").Queued[];
                        failed: string | null;
                    }>;
                    selection: Readonly<{
                        multiple: boolean;
                        selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                        members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                        mixed: boolean;
                    }>;
                    chosen: Readonly<{
                        changes: readonly Readonly<{
                            id: import("@pterror/interact-behavior/optimistic").i53;
                            op: Readonly<{
                                type: 'add' | 'remove' | 'replace';
                                items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                            }>;
                        }>[];
                        last: import("@pterror/interact-behavior/optimistic").i53;
                    }>;
                    shown: Readonly<{
                        items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                        labels: readonly string[];
                        texts: readonly string[];
                        disabled: readonly boolean[];
                        groups: readonly string[];
                        ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                        unique: boolean;
                        moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
                    }>;
                    count: import("@pterror/interact-widgets/menu").i53;
                    selected: readonly import("@pterror/interact-behavior/view").ItemId[];
                    waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/menu").MenuCommand>[];
                    focus: import("@pterror/interact-behavior/view").Ref | null;
                    routes: readonly Readonly<{
                        id: import("@pterror/interact-widgets/routes").i53;
                        module: string;
                        inner: import("@pterror/interact-widgets/routes").i53;
                    }>[];
                    last: import("@pterror/interact-widgets/menu").i53;
                    typeahead: Readonly<{
                        pause: number;
                        prefix: string;
                        until: number;
                        asked: import("@pterror/interact-behavior/typeahead").i53;
                        last: import("@pterror/interact-behavior/typeahead").i53;
                        found: import("@pterror/interact-behavior/typeahead").ItemId | null;
                        failed: string | null;
                    }>;
                    now: number;
                    collection: Readonly<{
                        menus: Readonly<{
                            menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                            opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                            kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                            disabled: Readonly<Record<string, boolean>>;
                            groups: Readonly<Record<string, string>>;
                            groupLabels: Readonly<Record<string, string>>;
                        }>;
                        owner: import("@pterror/interact-behavior/view").ItemId | null;
                    }>;
                    path: readonly import("@pterror/interact-behavior/view").ItemId[];
                    open: boolean;
                    bar: boolean;
                    reopen: import("@pterror/interact-widgets/menu").i32;
                    down: Readonly<{
                        part: string;
                        item: import("@pterror/interact-behavior/view").ItemId | null;
                        open: boolean;
                    }> | null;
                }>;
            }>) => string | null;
            selected: (state: Readonly<{
                navigation: Readonly<{
                    active: import("@pterror/interact-behavior/navigation").ItemId | null;
                    asked: import("@pterror/interact-behavior/navigation").i53;
                    last: import("@pterror/interact-behavior/navigation").i53;
                    queue: readonly import("@pterror/interact-behavior/navigation").Queued[];
                    failed: string | null;
                }>;
                typeahead: Readonly<{
                    pause: number;
                    prefix: string;
                    until: number;
                    asked: import("@pterror/interact-behavior/typeahead").i53;
                    last: import("@pterror/interact-behavior/typeahead").i53;
                    found: import("@pterror/interact-behavior/typeahead").ItemId | null;
                    failed: string | null;
                }>;
                ranks: Readonly<{
                    start: number;
                    end: number;
                    count: import("@pterror/interact-behavior/visible-ranks").i53;
                    ranks: import("@pterror/interact-behavior/visible-ranks").Ranks;
                    asked: import("@pterror/interact-behavior/visible-ranks").i53;
                    last: import("@pterror/interact-behavior/visible-ranks").i53;
                    failed: string | null;
                }>;
                windowing: Readonly<{
                    overscan: import("@pterror/interact-behavior/windowing").i53;
                    wanted: import("@pterror/interact-behavior/windowing").Ranks;
                    asked: import("@pterror/interact-behavior/windowing").i53;
                    held: readonly import("@pterror/interact-behavior/windowing").Placed[];
                    parts: readonly import("@pterror/interact-behavior/windowing").ItemsAtValue[];
                    tracked: readonly import("@pterror/interact-behavior/windowing").Tracked[];
                    drawn: readonly import("@pterror/interact-behavior/windowing").Placed[];
                    last: import("@pterror/interact-behavior/windowing").i53;
                    failed: string | null;
                }>;
                selection: Readonly<{
                    multiple: boolean;
                    selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                    mixed: boolean;
                }>;
                chosen: Readonly<{
                    changes: readonly Readonly<{
                        id: import("@pterror/interact-behavior/optimistic").i53;
                        op: Readonly<{
                            type: 'add' | 'remove' | 'replace';
                            items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                        }>;
                    }>[];
                    last: import("@pterror/interact-behavior/optimistic").i53;
                }>;
                selected: readonly import("@pterror/interact-behavior/view").ItemId[];
                expansion: Readonly<{
                    multiple: boolean;
                    selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                    mixed: boolean;
                }>;
                opened: Readonly<{
                    changes: readonly Readonly<{
                        id: import("@pterror/interact-behavior/optimistic").i53;
                        op: Readonly<{
                            type: 'add' | 'remove' | 'replace';
                            items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                        }>;
                    }>[];
                    last: import("@pterror/interact-behavior/optimistic").i53;
                }>;
                expanded: readonly import("@pterror/interact-behavior/view").ItemId[];
                collapse: Readonly<{
                    asked: import("@pterror/interact-behavior/collapse").i53;
                    closing: import("@pterror/interact-behavior/collapse").Closing | null;
                    queue: readonly import("@pterror/interact-behavior/collapse").Closing[];
                    last: import("@pterror/interact-behavior/collapse").i53;
                    failed: string | null;
                }>;
                cache: Readonly<{
                    roots: readonly import("@pterror/interact-behavior/tree-cache").ItemId[];
                    branches: Readonly<Record<string, readonly import("@pterror/interact-behavior/tree-cache").Read[]>>;
                    nodes: Readonly<Record<string, readonly import("@pterror/interact-behavior/tree-cache").Held[]>>;
                    size: import("@pterror/interact-behavior/tree-cache").i53;
                }>;
                top: Readonly<{
                    pages: readonly Readonly<{
                        cursor: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                        items: readonly Readonly<{
                            item: import("@pterror/interact-behavior/tree-cache").ItemId;
                            label: string;
                            branch: boolean;
                            disabled: boolean;
                        }>[];
                        next: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                    }>[];
                    read: boolean;
                    end: boolean;
                    asked: import("@pterror/interact-behavior/cursor-pages").i53;
                    at: import("@pterror/interact-behavior/cursor-pages").i53;
                    count: import("@pterror/interact-behavior/cursor-pages").i53;
                    parts: readonly Readonly<{
                        cursor: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                        items: readonly Readonly<{
                            item: import("@pterror/interact-behavior/tree-cache").ItemId;
                            label: string;
                            branch: boolean;
                            disabled: boolean;
                        }>[];
                        next: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                    }>[];
                    last: import("@pterror/interact-behavior/cursor-pages").i53;
                    failed: string | null;
                    again: Readonly<{
                        at: import("@pterror/interact-behavior/cursor-pages").i53;
                        count: import("@pterror/interact-behavior/cursor-pages").i53;
                    }> | null;
                }>;
                branches: Readonly<Record<string, readonly Readonly<{
                    branch: import("@pterror/interact-behavior/view").ItemId;
                    pages: import("@pterror/interact-behavior/cursor-pages").CursorPagesState<import("@pterror/interact-behavior/tree-cache").TreeNode>;
                }>[]>>;
                held: readonly import("@pterror/interact-behavior/view").ItemId[];
                reading: readonly Readonly<{
                    id: import("@pterror/interact-widgets/tree").i53;
                    branch: import("@pterror/interact-behavior/view").ItemId | null;
                    inner: import("@pterror/interact-widgets/tree").i53;
                }>[];
                collection: Readonly<{
                    roots: readonly import("@pterror/interact-behavior/nested-children").ItemId[];
                    children: Readonly<Record<string, readonly import("@pterror/interact-behavior/nested-children").ItemId[]>>;
                    labels: Readonly<Record<string, string>>;
                    disabled: Readonly<Record<string, boolean>>;
                }>;
                rows: readonly Readonly<{
                    item: import("@pterror/interact-behavior/view").ItemId;
                    label: string;
                    disabled: boolean;
                    branch: boolean;
                    open: boolean;
                    level: import("@pterror/interact-widgets/tree").i32;
                    posinset: import("@pterror/interact-widgets/tree").i53;
                    setsize: import("@pterror/interact-widgets/tree").i53;
                    parent: import("@pterror/interact-behavior/view").ItemId | null;
                    tail: boolean;
                    bare: boolean;
                }>[];
                shown: Readonly<{
                    items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                    labels: readonly string[];
                    texts: readonly string[];
                    disabled: readonly boolean[];
                    groups: readonly string[];
                    ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                    unique: boolean;
                    moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
                }>;
                runs: readonly Readonly<{
                    group: string;
                    start: import("@pterror/interact-widgets/listbox-groups").i53;
                }>[];
                count: import("@pterror/interact-widgets/tree").i53;
                layout: Readonly<{
                    height: number;
                }>;
                start: number;
                end: number;
                width: number;
                multiple: boolean;
                anchor: import("@pterror/interact-behavior/view").ItemId | null;
                waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/tree").TreeCommand>[];
                focus: import("@pterror/interact-behavior/view").Ref | null;
                now: number;
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/tree").i53;
                told: Readonly<{
                    tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                    ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
                }>;
                columns: readonly string[];
                actions: string | null;
                branchAction: 'toggle' | 'activate';
                cell: import("@pterror/interact-widgets/tree").i32;
                pressed: import("@pterror/interact-widgets/tree").i32;
                menu: Readonly<{
                    navigation: Readonly<{
                        active: import("@pterror/interact-behavior/navigation").ItemId | null;
                        asked: import("@pterror/interact-behavior/navigation").i53;
                        last: import("@pterror/interact-behavior/navigation").i53;
                        queue: readonly import("@pterror/interact-behavior/navigation").Queued[];
                        failed: string | null;
                    }>;
                    selection: Readonly<{
                        multiple: boolean;
                        selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                        members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                        mixed: boolean;
                    }>;
                    chosen: Readonly<{
                        changes: readonly Readonly<{
                            id: import("@pterror/interact-behavior/optimistic").i53;
                            op: Readonly<{
                                type: 'add' | 'remove' | 'replace';
                                items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                            }>;
                        }>[];
                        last: import("@pterror/interact-behavior/optimistic").i53;
                    }>;
                    shown: Readonly<{
                        items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                        labels: readonly string[];
                        texts: readonly string[];
                        disabled: readonly boolean[];
                        groups: readonly string[];
                        ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                        unique: boolean;
                        moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
                    }>;
                    count: import("@pterror/interact-widgets/menu").i53;
                    selected: readonly import("@pterror/interact-behavior/view").ItemId[];
                    waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/menu").MenuCommand>[];
                    focus: import("@pterror/interact-behavior/view").Ref | null;
                    routes: readonly Readonly<{
                        id: import("@pterror/interact-widgets/routes").i53;
                        module: string;
                        inner: import("@pterror/interact-widgets/routes").i53;
                    }>[];
                    last: import("@pterror/interact-widgets/menu").i53;
                    typeahead: Readonly<{
                        pause: number;
                        prefix: string;
                        until: number;
                        asked: import("@pterror/interact-behavior/typeahead").i53;
                        last: import("@pterror/interact-behavior/typeahead").i53;
                        found: import("@pterror/interact-behavior/typeahead").ItemId | null;
                        failed: string | null;
                    }>;
                    now: number;
                    collection: Readonly<{
                        menus: Readonly<{
                            menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                            opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                            kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                            disabled: Readonly<Record<string, boolean>>;
                            groups: Readonly<Record<string, string>>;
                            groupLabels: Readonly<Record<string, string>>;
                        }>;
                        owner: import("@pterror/interact-behavior/view").ItemId | null;
                    }>;
                    path: readonly import("@pterror/interact-behavior/view").ItemId[];
                    open: boolean;
                    bar: boolean;
                    reopen: import("@pterror/interact-widgets/menu").i32;
                    down: Readonly<{
                        part: string;
                        item: import("@pterror/interact-behavior/view").ItemId | null;
                        open: boolean;
                    }> | null;
                }>;
            }>) => readonly import("@pterror/interact-behavior/view").ItemId[];
            shown: (state: Readonly<{
                navigation: Readonly<{
                    active: import("@pterror/interact-behavior/navigation").ItemId | null;
                    asked: import("@pterror/interact-behavior/navigation").i53;
                    last: import("@pterror/interact-behavior/navigation").i53;
                    queue: readonly import("@pterror/interact-behavior/navigation").Queued[];
                    failed: string | null;
                }>;
                typeahead: Readonly<{
                    pause: number;
                    prefix: string;
                    until: number;
                    asked: import("@pterror/interact-behavior/typeahead").i53;
                    last: import("@pterror/interact-behavior/typeahead").i53;
                    found: import("@pterror/interact-behavior/typeahead").ItemId | null;
                    failed: string | null;
                }>;
                ranks: Readonly<{
                    start: number;
                    end: number;
                    count: import("@pterror/interact-behavior/visible-ranks").i53;
                    ranks: import("@pterror/interact-behavior/visible-ranks").Ranks;
                    asked: import("@pterror/interact-behavior/visible-ranks").i53;
                    last: import("@pterror/interact-behavior/visible-ranks").i53;
                    failed: string | null;
                }>;
                windowing: Readonly<{
                    overscan: import("@pterror/interact-behavior/windowing").i53;
                    wanted: import("@pterror/interact-behavior/windowing").Ranks;
                    asked: import("@pterror/interact-behavior/windowing").i53;
                    held: readonly import("@pterror/interact-behavior/windowing").Placed[];
                    parts: readonly import("@pterror/interact-behavior/windowing").ItemsAtValue[];
                    tracked: readonly import("@pterror/interact-behavior/windowing").Tracked[];
                    drawn: readonly import("@pterror/interact-behavior/windowing").Placed[];
                    last: import("@pterror/interact-behavior/windowing").i53;
                    failed: string | null;
                }>;
                selection: Readonly<{
                    multiple: boolean;
                    selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                    mixed: boolean;
                }>;
                chosen: Readonly<{
                    changes: readonly Readonly<{
                        id: import("@pterror/interact-behavior/optimistic").i53;
                        op: Readonly<{
                            type: 'add' | 'remove' | 'replace';
                            items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                        }>;
                    }>[];
                    last: import("@pterror/interact-behavior/optimistic").i53;
                }>;
                selected: readonly import("@pterror/interact-behavior/view").ItemId[];
                expansion: Readonly<{
                    multiple: boolean;
                    selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                    mixed: boolean;
                }>;
                opened: Readonly<{
                    changes: readonly Readonly<{
                        id: import("@pterror/interact-behavior/optimistic").i53;
                        op: Readonly<{
                            type: 'add' | 'remove' | 'replace';
                            items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                        }>;
                    }>[];
                    last: import("@pterror/interact-behavior/optimistic").i53;
                }>;
                expanded: readonly import("@pterror/interact-behavior/view").ItemId[];
                collapse: Readonly<{
                    asked: import("@pterror/interact-behavior/collapse").i53;
                    closing: import("@pterror/interact-behavior/collapse").Closing | null;
                    queue: readonly import("@pterror/interact-behavior/collapse").Closing[];
                    last: import("@pterror/interact-behavior/collapse").i53;
                    failed: string | null;
                }>;
                cache: Readonly<{
                    roots: readonly import("@pterror/interact-behavior/tree-cache").ItemId[];
                    branches: Readonly<Record<string, readonly import("@pterror/interact-behavior/tree-cache").Read[]>>;
                    nodes: Readonly<Record<string, readonly import("@pterror/interact-behavior/tree-cache").Held[]>>;
                    size: import("@pterror/interact-behavior/tree-cache").i53;
                }>;
                top: Readonly<{
                    pages: readonly Readonly<{
                        cursor: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                        items: readonly Readonly<{
                            item: import("@pterror/interact-behavior/tree-cache").ItemId;
                            label: string;
                            branch: boolean;
                            disabled: boolean;
                        }>[];
                        next: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                    }>[];
                    read: boolean;
                    end: boolean;
                    asked: import("@pterror/interact-behavior/cursor-pages").i53;
                    at: import("@pterror/interact-behavior/cursor-pages").i53;
                    count: import("@pterror/interact-behavior/cursor-pages").i53;
                    parts: readonly Readonly<{
                        cursor: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                        items: readonly Readonly<{
                            item: import("@pterror/interact-behavior/tree-cache").ItemId;
                            label: string;
                            branch: boolean;
                            disabled: boolean;
                        }>[];
                        next: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                    }>[];
                    last: import("@pterror/interact-behavior/cursor-pages").i53;
                    failed: string | null;
                    again: Readonly<{
                        at: import("@pterror/interact-behavior/cursor-pages").i53;
                        count: import("@pterror/interact-behavior/cursor-pages").i53;
                    }> | null;
                }>;
                branches: Readonly<Record<string, readonly Readonly<{
                    branch: import("@pterror/interact-behavior/view").ItemId;
                    pages: import("@pterror/interact-behavior/cursor-pages").CursorPagesState<import("@pterror/interact-behavior/tree-cache").TreeNode>;
                }>[]>>;
                held: readonly import("@pterror/interact-behavior/view").ItemId[];
                reading: readonly Readonly<{
                    id: import("@pterror/interact-widgets/tree").i53;
                    branch: import("@pterror/interact-behavior/view").ItemId | null;
                    inner: import("@pterror/interact-widgets/tree").i53;
                }>[];
                collection: Readonly<{
                    roots: readonly import("@pterror/interact-behavior/nested-children").ItemId[];
                    children: Readonly<Record<string, readonly import("@pterror/interact-behavior/nested-children").ItemId[]>>;
                    labels: Readonly<Record<string, string>>;
                    disabled: Readonly<Record<string, boolean>>;
                }>;
                rows: readonly Readonly<{
                    item: import("@pterror/interact-behavior/view").ItemId;
                    label: string;
                    disabled: boolean;
                    branch: boolean;
                    open: boolean;
                    level: import("@pterror/interact-widgets/tree").i32;
                    posinset: import("@pterror/interact-widgets/tree").i53;
                    setsize: import("@pterror/interact-widgets/tree").i53;
                    parent: import("@pterror/interact-behavior/view").ItemId | null;
                    tail: boolean;
                    bare: boolean;
                }>[];
                shown: Readonly<{
                    items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                    labels: readonly string[];
                    texts: readonly string[];
                    disabled: readonly boolean[];
                    groups: readonly string[];
                    ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                    unique: boolean;
                    moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
                }>;
                runs: readonly Readonly<{
                    group: string;
                    start: import("@pterror/interact-widgets/listbox-groups").i53;
                }>[];
                count: import("@pterror/interact-widgets/tree").i53;
                layout: Readonly<{
                    height: number;
                }>;
                start: number;
                end: number;
                width: number;
                multiple: boolean;
                anchor: import("@pterror/interact-behavior/view").ItemId | null;
                waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/tree").TreeCommand>[];
                focus: import("@pterror/interact-behavior/view").Ref | null;
                now: number;
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/tree").i53;
                told: Readonly<{
                    tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                    ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
                }>;
                columns: readonly string[];
                actions: string | null;
                branchAction: 'toggle' | 'activate';
                cell: import("@pterror/interact-widgets/tree").i32;
                pressed: import("@pterror/interact-widgets/tree").i32;
                menu: Readonly<{
                    navigation: Readonly<{
                        active: import("@pterror/interact-behavior/navigation").ItemId | null;
                        asked: import("@pterror/interact-behavior/navigation").i53;
                        last: import("@pterror/interact-behavior/navigation").i53;
                        queue: readonly import("@pterror/interact-behavior/navigation").Queued[];
                        failed: string | null;
                    }>;
                    selection: Readonly<{
                        multiple: boolean;
                        selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                        members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                        mixed: boolean;
                    }>;
                    chosen: Readonly<{
                        changes: readonly Readonly<{
                            id: import("@pterror/interact-behavior/optimistic").i53;
                            op: Readonly<{
                                type: 'add' | 'remove' | 'replace';
                                items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                            }>;
                        }>[];
                        last: import("@pterror/interact-behavior/optimistic").i53;
                    }>;
                    shown: Readonly<{
                        items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                        labels: readonly string[];
                        texts: readonly string[];
                        disabled: readonly boolean[];
                        groups: readonly string[];
                        ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                        unique: boolean;
                        moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
                    }>;
                    count: import("@pterror/interact-widgets/menu").i53;
                    selected: readonly import("@pterror/interact-behavior/view").ItemId[];
                    waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/menu").MenuCommand>[];
                    focus: import("@pterror/interact-behavior/view").Ref | null;
                    routes: readonly Readonly<{
                        id: import("@pterror/interact-widgets/routes").i53;
                        module: string;
                        inner: import("@pterror/interact-widgets/routes").i53;
                    }>[];
                    last: import("@pterror/interact-widgets/menu").i53;
                    typeahead: Readonly<{
                        pause: number;
                        prefix: string;
                        until: number;
                        asked: import("@pterror/interact-behavior/typeahead").i53;
                        last: import("@pterror/interact-behavior/typeahead").i53;
                        found: import("@pterror/interact-behavior/typeahead").ItemId | null;
                        failed: string | null;
                    }>;
                    now: number;
                    collection: Readonly<{
                        menus: Readonly<{
                            menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                            opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                            kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                            disabled: Readonly<Record<string, boolean>>;
                            groups: Readonly<Record<string, string>>;
                            groupLabels: Readonly<Record<string, string>>;
                        }>;
                        owner: import("@pterror/interact-behavior/view").ItemId | null;
                    }>;
                    path: readonly import("@pterror/interact-behavior/view").ItemId[];
                    open: boolean;
                    bar: boolean;
                    reopen: import("@pterror/interact-widgets/menu").i32;
                    down: Readonly<{
                        part: string;
                        item: import("@pterror/interact-behavior/view").ItemId | null;
                        open: boolean;
                    }> | null;
                }>;
            }>) => readonly import("@pterror/interact-behavior/view").ItemId[];
            typing: (state: Readonly<{
                navigation: Readonly<{
                    active: import("@pterror/interact-behavior/navigation").ItemId | null;
                    asked: import("@pterror/interact-behavior/navigation").i53;
                    last: import("@pterror/interact-behavior/navigation").i53;
                    queue: readonly import("@pterror/interact-behavior/navigation").Queued[];
                    failed: string | null;
                }>;
                typeahead: Readonly<{
                    pause: number;
                    prefix: string;
                    until: number;
                    asked: import("@pterror/interact-behavior/typeahead").i53;
                    last: import("@pterror/interact-behavior/typeahead").i53;
                    found: import("@pterror/interact-behavior/typeahead").ItemId | null;
                    failed: string | null;
                }>;
                ranks: Readonly<{
                    start: number;
                    end: number;
                    count: import("@pterror/interact-behavior/visible-ranks").i53;
                    ranks: import("@pterror/interact-behavior/visible-ranks").Ranks;
                    asked: import("@pterror/interact-behavior/visible-ranks").i53;
                    last: import("@pterror/interact-behavior/visible-ranks").i53;
                    failed: string | null;
                }>;
                windowing: Readonly<{
                    overscan: import("@pterror/interact-behavior/windowing").i53;
                    wanted: import("@pterror/interact-behavior/windowing").Ranks;
                    asked: import("@pterror/interact-behavior/windowing").i53;
                    held: readonly import("@pterror/interact-behavior/windowing").Placed[];
                    parts: readonly import("@pterror/interact-behavior/windowing").ItemsAtValue[];
                    tracked: readonly import("@pterror/interact-behavior/windowing").Tracked[];
                    drawn: readonly import("@pterror/interact-behavior/windowing").Placed[];
                    last: import("@pterror/interact-behavior/windowing").i53;
                    failed: string | null;
                }>;
                selection: Readonly<{
                    multiple: boolean;
                    selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                    mixed: boolean;
                }>;
                chosen: Readonly<{
                    changes: readonly Readonly<{
                        id: import("@pterror/interact-behavior/optimistic").i53;
                        op: Readonly<{
                            type: 'add' | 'remove' | 'replace';
                            items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                        }>;
                    }>[];
                    last: import("@pterror/interact-behavior/optimistic").i53;
                }>;
                selected: readonly import("@pterror/interact-behavior/view").ItemId[];
                expansion: Readonly<{
                    multiple: boolean;
                    selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                    mixed: boolean;
                }>;
                opened: Readonly<{
                    changes: readonly Readonly<{
                        id: import("@pterror/interact-behavior/optimistic").i53;
                        op: Readonly<{
                            type: 'add' | 'remove' | 'replace';
                            items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                        }>;
                    }>[];
                    last: import("@pterror/interact-behavior/optimistic").i53;
                }>;
                expanded: readonly import("@pterror/interact-behavior/view").ItemId[];
                collapse: Readonly<{
                    asked: import("@pterror/interact-behavior/collapse").i53;
                    closing: import("@pterror/interact-behavior/collapse").Closing | null;
                    queue: readonly import("@pterror/interact-behavior/collapse").Closing[];
                    last: import("@pterror/interact-behavior/collapse").i53;
                    failed: string | null;
                }>;
                cache: Readonly<{
                    roots: readonly import("@pterror/interact-behavior/tree-cache").ItemId[];
                    branches: Readonly<Record<string, readonly import("@pterror/interact-behavior/tree-cache").Read[]>>;
                    nodes: Readonly<Record<string, readonly import("@pterror/interact-behavior/tree-cache").Held[]>>;
                    size: import("@pterror/interact-behavior/tree-cache").i53;
                }>;
                top: Readonly<{
                    pages: readonly Readonly<{
                        cursor: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                        items: readonly Readonly<{
                            item: import("@pterror/interact-behavior/tree-cache").ItemId;
                            label: string;
                            branch: boolean;
                            disabled: boolean;
                        }>[];
                        next: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                    }>[];
                    read: boolean;
                    end: boolean;
                    asked: import("@pterror/interact-behavior/cursor-pages").i53;
                    at: import("@pterror/interact-behavior/cursor-pages").i53;
                    count: import("@pterror/interact-behavior/cursor-pages").i53;
                    parts: readonly Readonly<{
                        cursor: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                        items: readonly Readonly<{
                            item: import("@pterror/interact-behavior/tree-cache").ItemId;
                            label: string;
                            branch: boolean;
                            disabled: boolean;
                        }>[];
                        next: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                    }>[];
                    last: import("@pterror/interact-behavior/cursor-pages").i53;
                    failed: string | null;
                    again: Readonly<{
                        at: import("@pterror/interact-behavior/cursor-pages").i53;
                        count: import("@pterror/interact-behavior/cursor-pages").i53;
                    }> | null;
                }>;
                branches: Readonly<Record<string, readonly Readonly<{
                    branch: import("@pterror/interact-behavior/view").ItemId;
                    pages: import("@pterror/interact-behavior/cursor-pages").CursorPagesState<import("@pterror/interact-behavior/tree-cache").TreeNode>;
                }>[]>>;
                held: readonly import("@pterror/interact-behavior/view").ItemId[];
                reading: readonly Readonly<{
                    id: import("@pterror/interact-widgets/tree").i53;
                    branch: import("@pterror/interact-behavior/view").ItemId | null;
                    inner: import("@pterror/interact-widgets/tree").i53;
                }>[];
                collection: Readonly<{
                    roots: readonly import("@pterror/interact-behavior/nested-children").ItemId[];
                    children: Readonly<Record<string, readonly import("@pterror/interact-behavior/nested-children").ItemId[]>>;
                    labels: Readonly<Record<string, string>>;
                    disabled: Readonly<Record<string, boolean>>;
                }>;
                rows: readonly Readonly<{
                    item: import("@pterror/interact-behavior/view").ItemId;
                    label: string;
                    disabled: boolean;
                    branch: boolean;
                    open: boolean;
                    level: import("@pterror/interact-widgets/tree").i32;
                    posinset: import("@pterror/interact-widgets/tree").i53;
                    setsize: import("@pterror/interact-widgets/tree").i53;
                    parent: import("@pterror/interact-behavior/view").ItemId | null;
                    tail: boolean;
                    bare: boolean;
                }>[];
                shown: Readonly<{
                    items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                    labels: readonly string[];
                    texts: readonly string[];
                    disabled: readonly boolean[];
                    groups: readonly string[];
                    ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                    unique: boolean;
                    moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
                }>;
                runs: readonly Readonly<{
                    group: string;
                    start: import("@pterror/interact-widgets/listbox-groups").i53;
                }>[];
                count: import("@pterror/interact-widgets/tree").i53;
                layout: Readonly<{
                    height: number;
                }>;
                start: number;
                end: number;
                width: number;
                multiple: boolean;
                anchor: import("@pterror/interact-behavior/view").ItemId | null;
                waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/tree").TreeCommand>[];
                focus: import("@pterror/interact-behavior/view").Ref | null;
                now: number;
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/tree").i53;
                told: Readonly<{
                    tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                    ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
                }>;
                columns: readonly string[];
                actions: string | null;
                branchAction: 'toggle' | 'activate';
                cell: import("@pterror/interact-widgets/tree").i32;
                pressed: import("@pterror/interact-widgets/tree").i32;
                menu: Readonly<{
                    navigation: Readonly<{
                        active: import("@pterror/interact-behavior/navigation").ItemId | null;
                        asked: import("@pterror/interact-behavior/navigation").i53;
                        last: import("@pterror/interact-behavior/navigation").i53;
                        queue: readonly import("@pterror/interact-behavior/navigation").Queued[];
                        failed: string | null;
                    }>;
                    selection: Readonly<{
                        multiple: boolean;
                        selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                        members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                        mixed: boolean;
                    }>;
                    chosen: Readonly<{
                        changes: readonly Readonly<{
                            id: import("@pterror/interact-behavior/optimistic").i53;
                            op: Readonly<{
                                type: 'add' | 'remove' | 'replace';
                                items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                            }>;
                        }>[];
                        last: import("@pterror/interact-behavior/optimistic").i53;
                    }>;
                    shown: Readonly<{
                        items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                        labels: readonly string[];
                        texts: readonly string[];
                        disabled: readonly boolean[];
                        groups: readonly string[];
                        ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                        unique: boolean;
                        moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
                    }>;
                    count: import("@pterror/interact-widgets/menu").i53;
                    selected: readonly import("@pterror/interact-behavior/view").ItemId[];
                    waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/menu").MenuCommand>[];
                    focus: import("@pterror/interact-behavior/view").Ref | null;
                    routes: readonly Readonly<{
                        id: import("@pterror/interact-widgets/routes").i53;
                        module: string;
                        inner: import("@pterror/interact-widgets/routes").i53;
                    }>[];
                    last: import("@pterror/interact-widgets/menu").i53;
                    typeahead: Readonly<{
                        pause: number;
                        prefix: string;
                        until: number;
                        asked: import("@pterror/interact-behavior/typeahead").i53;
                        last: import("@pterror/interact-behavior/typeahead").i53;
                        found: import("@pterror/interact-behavior/typeahead").ItemId | null;
                        failed: string | null;
                    }>;
                    now: number;
                    collection: Readonly<{
                        menus: Readonly<{
                            menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                            opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                            kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                            disabled: Readonly<Record<string, boolean>>;
                            groups: Readonly<Record<string, string>>;
                            groupLabels: Readonly<Record<string, string>>;
                        }>;
                        owner: import("@pterror/interact-behavior/view").ItemId | null;
                    }>;
                    path: readonly import("@pterror/interact-behavior/view").ItemId[];
                    open: boolean;
                    bar: boolean;
                    reopen: import("@pterror/interact-widgets/menu").i32;
                    down: Readonly<{
                        part: string;
                        item: import("@pterror/interact-behavior/view").ItemId | null;
                        open: boolean;
                    }> | null;
                }>;
            }>) => boolean;
            checked: (state: Readonly<{
                navigation: Readonly<{
                    active: import("@pterror/interact-behavior/navigation").ItemId | null;
                    asked: import("@pterror/interact-behavior/navigation").i53;
                    last: import("@pterror/interact-behavior/navigation").i53;
                    queue: readonly import("@pterror/interact-behavior/navigation").Queued[];
                    failed: string | null;
                }>;
                typeahead: Readonly<{
                    pause: number;
                    prefix: string;
                    until: number;
                    asked: import("@pterror/interact-behavior/typeahead").i53;
                    last: import("@pterror/interact-behavior/typeahead").i53;
                    found: import("@pterror/interact-behavior/typeahead").ItemId | null;
                    failed: string | null;
                }>;
                ranks: Readonly<{
                    start: number;
                    end: number;
                    count: import("@pterror/interact-behavior/visible-ranks").i53;
                    ranks: import("@pterror/interact-behavior/visible-ranks").Ranks;
                    asked: import("@pterror/interact-behavior/visible-ranks").i53;
                    last: import("@pterror/interact-behavior/visible-ranks").i53;
                    failed: string | null;
                }>;
                windowing: Readonly<{
                    overscan: import("@pterror/interact-behavior/windowing").i53;
                    wanted: import("@pterror/interact-behavior/windowing").Ranks;
                    asked: import("@pterror/interact-behavior/windowing").i53;
                    held: readonly import("@pterror/interact-behavior/windowing").Placed[];
                    parts: readonly import("@pterror/interact-behavior/windowing").ItemsAtValue[];
                    tracked: readonly import("@pterror/interact-behavior/windowing").Tracked[];
                    drawn: readonly import("@pterror/interact-behavior/windowing").Placed[];
                    last: import("@pterror/interact-behavior/windowing").i53;
                    failed: string | null;
                }>;
                selection: Readonly<{
                    multiple: boolean;
                    selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                    mixed: boolean;
                }>;
                chosen: Readonly<{
                    changes: readonly Readonly<{
                        id: import("@pterror/interact-behavior/optimistic").i53;
                        op: Readonly<{
                            type: 'add' | 'remove' | 'replace';
                            items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                        }>;
                    }>[];
                    last: import("@pterror/interact-behavior/optimistic").i53;
                }>;
                selected: readonly import("@pterror/interact-behavior/view").ItemId[];
                expansion: Readonly<{
                    multiple: boolean;
                    selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                    mixed: boolean;
                }>;
                opened: Readonly<{
                    changes: readonly Readonly<{
                        id: import("@pterror/interact-behavior/optimistic").i53;
                        op: Readonly<{
                            type: 'add' | 'remove' | 'replace';
                            items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                        }>;
                    }>[];
                    last: import("@pterror/interact-behavior/optimistic").i53;
                }>;
                expanded: readonly import("@pterror/interact-behavior/view").ItemId[];
                collapse: Readonly<{
                    asked: import("@pterror/interact-behavior/collapse").i53;
                    closing: import("@pterror/interact-behavior/collapse").Closing | null;
                    queue: readonly import("@pterror/interact-behavior/collapse").Closing[];
                    last: import("@pterror/interact-behavior/collapse").i53;
                    failed: string | null;
                }>;
                cache: Readonly<{
                    roots: readonly import("@pterror/interact-behavior/tree-cache").ItemId[];
                    branches: Readonly<Record<string, readonly import("@pterror/interact-behavior/tree-cache").Read[]>>;
                    nodes: Readonly<Record<string, readonly import("@pterror/interact-behavior/tree-cache").Held[]>>;
                    size: import("@pterror/interact-behavior/tree-cache").i53;
                }>;
                top: Readonly<{
                    pages: readonly Readonly<{
                        cursor: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                        items: readonly Readonly<{
                            item: import("@pterror/interact-behavior/tree-cache").ItemId;
                            label: string;
                            branch: boolean;
                            disabled: boolean;
                        }>[];
                        next: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                    }>[];
                    read: boolean;
                    end: boolean;
                    asked: import("@pterror/interact-behavior/cursor-pages").i53;
                    at: import("@pterror/interact-behavior/cursor-pages").i53;
                    count: import("@pterror/interact-behavior/cursor-pages").i53;
                    parts: readonly Readonly<{
                        cursor: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                        items: readonly Readonly<{
                            item: import("@pterror/interact-behavior/tree-cache").ItemId;
                            label: string;
                            branch: boolean;
                            disabled: boolean;
                        }>[];
                        next: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                    }>[];
                    last: import("@pterror/interact-behavior/cursor-pages").i53;
                    failed: string | null;
                    again: Readonly<{
                        at: import("@pterror/interact-behavior/cursor-pages").i53;
                        count: import("@pterror/interact-behavior/cursor-pages").i53;
                    }> | null;
                }>;
                branches: Readonly<Record<string, readonly Readonly<{
                    branch: import("@pterror/interact-behavior/view").ItemId;
                    pages: import("@pterror/interact-behavior/cursor-pages").CursorPagesState<import("@pterror/interact-behavior/tree-cache").TreeNode>;
                }>[]>>;
                held: readonly import("@pterror/interact-behavior/view").ItemId[];
                reading: readonly Readonly<{
                    id: import("@pterror/interact-widgets/tree").i53;
                    branch: import("@pterror/interact-behavior/view").ItemId | null;
                    inner: import("@pterror/interact-widgets/tree").i53;
                }>[];
                collection: Readonly<{
                    roots: readonly import("@pterror/interact-behavior/nested-children").ItemId[];
                    children: Readonly<Record<string, readonly import("@pterror/interact-behavior/nested-children").ItemId[]>>;
                    labels: Readonly<Record<string, string>>;
                    disabled: Readonly<Record<string, boolean>>;
                }>;
                rows: readonly Readonly<{
                    item: import("@pterror/interact-behavior/view").ItemId;
                    label: string;
                    disabled: boolean;
                    branch: boolean;
                    open: boolean;
                    level: import("@pterror/interact-widgets/tree").i32;
                    posinset: import("@pterror/interact-widgets/tree").i53;
                    setsize: import("@pterror/interact-widgets/tree").i53;
                    parent: import("@pterror/interact-behavior/view").ItemId | null;
                    tail: boolean;
                    bare: boolean;
                }>[];
                shown: Readonly<{
                    items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                    labels: readonly string[];
                    texts: readonly string[];
                    disabled: readonly boolean[];
                    groups: readonly string[];
                    ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                    unique: boolean;
                    moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
                }>;
                runs: readonly Readonly<{
                    group: string;
                    start: import("@pterror/interact-widgets/listbox-groups").i53;
                }>[];
                count: import("@pterror/interact-widgets/tree").i53;
                layout: Readonly<{
                    height: number;
                }>;
                start: number;
                end: number;
                width: number;
                multiple: boolean;
                anchor: import("@pterror/interact-behavior/view").ItemId | null;
                waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/tree").TreeCommand>[];
                focus: import("@pterror/interact-behavior/view").Ref | null;
                now: number;
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/tree").i53;
                told: Readonly<{
                    tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                    ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
                }>;
                columns: readonly string[];
                actions: string | null;
                branchAction: 'toggle' | 'activate';
                cell: import("@pterror/interact-widgets/tree").i32;
                pressed: import("@pterror/interact-widgets/tree").i32;
                menu: Readonly<{
                    navigation: Readonly<{
                        active: import("@pterror/interact-behavior/navigation").ItemId | null;
                        asked: import("@pterror/interact-behavior/navigation").i53;
                        last: import("@pterror/interact-behavior/navigation").i53;
                        queue: readonly import("@pterror/interact-behavior/navigation").Queued[];
                        failed: string | null;
                    }>;
                    selection: Readonly<{
                        multiple: boolean;
                        selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                        members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                        mixed: boolean;
                    }>;
                    chosen: Readonly<{
                        changes: readonly Readonly<{
                            id: import("@pterror/interact-behavior/optimistic").i53;
                            op: Readonly<{
                                type: 'add' | 'remove' | 'replace';
                                items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                            }>;
                        }>[];
                        last: import("@pterror/interact-behavior/optimistic").i53;
                    }>;
                    shown: Readonly<{
                        items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                        labels: readonly string[];
                        texts: readonly string[];
                        disabled: readonly boolean[];
                        groups: readonly string[];
                        ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                        unique: boolean;
                        moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
                    }>;
                    count: import("@pterror/interact-widgets/menu").i53;
                    selected: readonly import("@pterror/interact-behavior/view").ItemId[];
                    waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/menu").MenuCommand>[];
                    focus: import("@pterror/interact-behavior/view").Ref | null;
                    routes: readonly Readonly<{
                        id: import("@pterror/interact-widgets/routes").i53;
                        module: string;
                        inner: import("@pterror/interact-widgets/routes").i53;
                    }>[];
                    last: import("@pterror/interact-widgets/menu").i53;
                    typeahead: Readonly<{
                        pause: number;
                        prefix: string;
                        until: number;
                        asked: import("@pterror/interact-behavior/typeahead").i53;
                        last: import("@pterror/interact-behavior/typeahead").i53;
                        found: import("@pterror/interact-behavior/typeahead").ItemId | null;
                        failed: string | null;
                    }>;
                    now: number;
                    collection: Readonly<{
                        menus: Readonly<{
                            menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                            opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                            kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                            disabled: Readonly<Record<string, boolean>>;
                            groups: Readonly<Record<string, string>>;
                            groupLabels: Readonly<Record<string, string>>;
                        }>;
                        owner: import("@pterror/interact-behavior/view").ItemId | null;
                    }>;
                    path: readonly import("@pterror/interact-behavior/view").ItemId[];
                    open: boolean;
                    bar: boolean;
                    reopen: import("@pterror/interact-widgets/menu").i32;
                    down: Readonly<{
                        part: string;
                        item: import("@pterror/interact-behavior/view").ItemId | null;
                        open: boolean;
                    }> | null;
                }>;
            }>) => readonly import("@pterror/interact-behavior/view").ItemId[];
            menuShown: (state: Readonly<{
                navigation: Readonly<{
                    active: import("@pterror/interact-behavior/navigation").ItemId | null;
                    asked: import("@pterror/interact-behavior/navigation").i53;
                    last: import("@pterror/interact-behavior/navigation").i53;
                    queue: readonly import("@pterror/interact-behavior/navigation").Queued[];
                    failed: string | null;
                }>;
                typeahead: Readonly<{
                    pause: number;
                    prefix: string;
                    until: number;
                    asked: import("@pterror/interact-behavior/typeahead").i53;
                    last: import("@pterror/interact-behavior/typeahead").i53;
                    found: import("@pterror/interact-behavior/typeahead").ItemId | null;
                    failed: string | null;
                }>;
                ranks: Readonly<{
                    start: number;
                    end: number;
                    count: import("@pterror/interact-behavior/visible-ranks").i53;
                    ranks: import("@pterror/interact-behavior/visible-ranks").Ranks;
                    asked: import("@pterror/interact-behavior/visible-ranks").i53;
                    last: import("@pterror/interact-behavior/visible-ranks").i53;
                    failed: string | null;
                }>;
                windowing: Readonly<{
                    overscan: import("@pterror/interact-behavior/windowing").i53;
                    wanted: import("@pterror/interact-behavior/windowing").Ranks;
                    asked: import("@pterror/interact-behavior/windowing").i53;
                    held: readonly import("@pterror/interact-behavior/windowing").Placed[];
                    parts: readonly import("@pterror/interact-behavior/windowing").ItemsAtValue[];
                    tracked: readonly import("@pterror/interact-behavior/windowing").Tracked[];
                    drawn: readonly import("@pterror/interact-behavior/windowing").Placed[];
                    last: import("@pterror/interact-behavior/windowing").i53;
                    failed: string | null;
                }>;
                selection: Readonly<{
                    multiple: boolean;
                    selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                    mixed: boolean;
                }>;
                chosen: Readonly<{
                    changes: readonly Readonly<{
                        id: import("@pterror/interact-behavior/optimistic").i53;
                        op: Readonly<{
                            type: 'add' | 'remove' | 'replace';
                            items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                        }>;
                    }>[];
                    last: import("@pterror/interact-behavior/optimistic").i53;
                }>;
                selected: readonly import("@pterror/interact-behavior/view").ItemId[];
                expansion: Readonly<{
                    multiple: boolean;
                    selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                    mixed: boolean;
                }>;
                opened: Readonly<{
                    changes: readonly Readonly<{
                        id: import("@pterror/interact-behavior/optimistic").i53;
                        op: Readonly<{
                            type: 'add' | 'remove' | 'replace';
                            items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                        }>;
                    }>[];
                    last: import("@pterror/interact-behavior/optimistic").i53;
                }>;
                expanded: readonly import("@pterror/interact-behavior/view").ItemId[];
                collapse: Readonly<{
                    asked: import("@pterror/interact-behavior/collapse").i53;
                    closing: import("@pterror/interact-behavior/collapse").Closing | null;
                    queue: readonly import("@pterror/interact-behavior/collapse").Closing[];
                    last: import("@pterror/interact-behavior/collapse").i53;
                    failed: string | null;
                }>;
                cache: Readonly<{
                    roots: readonly import("@pterror/interact-behavior/tree-cache").ItemId[];
                    branches: Readonly<Record<string, readonly import("@pterror/interact-behavior/tree-cache").Read[]>>;
                    nodes: Readonly<Record<string, readonly import("@pterror/interact-behavior/tree-cache").Held[]>>;
                    size: import("@pterror/interact-behavior/tree-cache").i53;
                }>;
                top: Readonly<{
                    pages: readonly Readonly<{
                        cursor: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                        items: readonly Readonly<{
                            item: import("@pterror/interact-behavior/tree-cache").ItemId;
                            label: string;
                            branch: boolean;
                            disabled: boolean;
                        }>[];
                        next: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                    }>[];
                    read: boolean;
                    end: boolean;
                    asked: import("@pterror/interact-behavior/cursor-pages").i53;
                    at: import("@pterror/interact-behavior/cursor-pages").i53;
                    count: import("@pterror/interact-behavior/cursor-pages").i53;
                    parts: readonly Readonly<{
                        cursor: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                        items: readonly Readonly<{
                            item: import("@pterror/interact-behavior/tree-cache").ItemId;
                            label: string;
                            branch: boolean;
                            disabled: boolean;
                        }>[];
                        next: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                    }>[];
                    last: import("@pterror/interact-behavior/cursor-pages").i53;
                    failed: string | null;
                    again: Readonly<{
                        at: import("@pterror/interact-behavior/cursor-pages").i53;
                        count: import("@pterror/interact-behavior/cursor-pages").i53;
                    }> | null;
                }>;
                branches: Readonly<Record<string, readonly Readonly<{
                    branch: import("@pterror/interact-behavior/view").ItemId;
                    pages: import("@pterror/interact-behavior/cursor-pages").CursorPagesState<import("@pterror/interact-behavior/tree-cache").TreeNode>;
                }>[]>>;
                held: readonly import("@pterror/interact-behavior/view").ItemId[];
                reading: readonly Readonly<{
                    id: import("@pterror/interact-widgets/tree").i53;
                    branch: import("@pterror/interact-behavior/view").ItemId | null;
                    inner: import("@pterror/interact-widgets/tree").i53;
                }>[];
                collection: Readonly<{
                    roots: readonly import("@pterror/interact-behavior/nested-children").ItemId[];
                    children: Readonly<Record<string, readonly import("@pterror/interact-behavior/nested-children").ItemId[]>>;
                    labels: Readonly<Record<string, string>>;
                    disabled: Readonly<Record<string, boolean>>;
                }>;
                rows: readonly Readonly<{
                    item: import("@pterror/interact-behavior/view").ItemId;
                    label: string;
                    disabled: boolean;
                    branch: boolean;
                    open: boolean;
                    level: import("@pterror/interact-widgets/tree").i32;
                    posinset: import("@pterror/interact-widgets/tree").i53;
                    setsize: import("@pterror/interact-widgets/tree").i53;
                    parent: import("@pterror/interact-behavior/view").ItemId | null;
                    tail: boolean;
                    bare: boolean;
                }>[];
                shown: Readonly<{
                    items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                    labels: readonly string[];
                    texts: readonly string[];
                    disabled: readonly boolean[];
                    groups: readonly string[];
                    ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                    unique: boolean;
                    moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
                }>;
                runs: readonly Readonly<{
                    group: string;
                    start: import("@pterror/interact-widgets/listbox-groups").i53;
                }>[];
                count: import("@pterror/interact-widgets/tree").i53;
                layout: Readonly<{
                    height: number;
                }>;
                start: number;
                end: number;
                width: number;
                multiple: boolean;
                anchor: import("@pterror/interact-behavior/view").ItemId | null;
                waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/tree").TreeCommand>[];
                focus: import("@pterror/interact-behavior/view").Ref | null;
                now: number;
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/tree").i53;
                told: Readonly<{
                    tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                    ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
                }>;
                columns: readonly string[];
                actions: string | null;
                branchAction: 'toggle' | 'activate';
                cell: import("@pterror/interact-widgets/tree").i32;
                pressed: import("@pterror/interact-widgets/tree").i32;
                menu: Readonly<{
                    navigation: Readonly<{
                        active: import("@pterror/interact-behavior/navigation").ItemId | null;
                        asked: import("@pterror/interact-behavior/navigation").i53;
                        last: import("@pterror/interact-behavior/navigation").i53;
                        queue: readonly import("@pterror/interact-behavior/navigation").Queued[];
                        failed: string | null;
                    }>;
                    selection: Readonly<{
                        multiple: boolean;
                        selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                        members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                        mixed: boolean;
                    }>;
                    chosen: Readonly<{
                        changes: readonly Readonly<{
                            id: import("@pterror/interact-behavior/optimistic").i53;
                            op: Readonly<{
                                type: 'add' | 'remove' | 'replace';
                                items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                            }>;
                        }>[];
                        last: import("@pterror/interact-behavior/optimistic").i53;
                    }>;
                    shown: Readonly<{
                        items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                        labels: readonly string[];
                        texts: readonly string[];
                        disabled: readonly boolean[];
                        groups: readonly string[];
                        ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                        unique: boolean;
                        moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
                    }>;
                    count: import("@pterror/interact-widgets/menu").i53;
                    selected: readonly import("@pterror/interact-behavior/view").ItemId[];
                    waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/menu").MenuCommand>[];
                    focus: import("@pterror/interact-behavior/view").Ref | null;
                    routes: readonly Readonly<{
                        id: import("@pterror/interact-widgets/routes").i53;
                        module: string;
                        inner: import("@pterror/interact-widgets/routes").i53;
                    }>[];
                    last: import("@pterror/interact-widgets/menu").i53;
                    typeahead: Readonly<{
                        pause: number;
                        prefix: string;
                        until: number;
                        asked: import("@pterror/interact-behavior/typeahead").i53;
                        last: import("@pterror/interact-behavior/typeahead").i53;
                        found: import("@pterror/interact-behavior/typeahead").ItemId | null;
                        failed: string | null;
                    }>;
                    now: number;
                    collection: Readonly<{
                        menus: Readonly<{
                            menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                            opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                            kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                            disabled: Readonly<Record<string, boolean>>;
                            groups: Readonly<Record<string, string>>;
                            groupLabels: Readonly<Record<string, string>>;
                        }>;
                        owner: import("@pterror/interact-behavior/view").ItemId | null;
                    }>;
                    path: readonly import("@pterror/interact-behavior/view").ItemId[];
                    open: boolean;
                    bar: boolean;
                    reopen: import("@pterror/interact-widgets/menu").i32;
                    down: Readonly<{
                        part: string;
                        item: import("@pterror/interact-behavior/view").ItemId | null;
                        open: boolean;
                    }> | null;
                }>;
            }>) => import("@pterror/interact-behavior/view").ItemId | null;
        }>;
        implementations: Readonly<{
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
        }>;
        params: (props: Readonly<{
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
            branchAction?: 'toggle' | 'activate' | undefined;
            implementations?: Partial<import("@pterror/interact-widgets/tree").TreeImplementations<import("@pterror/interact-behavior/nested-children").NestedItems, import("@pterror/interact-widgets/tree-component").Layout, import("@pterror/interact-widgets/indexed-menu").IndexedMenu, import("@pterror/interact-behavior/indexed-items").IndexedItems>> | undefined;
        }>) => Readonly<{
            collection: Readonly<{
                roots: readonly import("@pterror/interact-behavior/nested-children").ItemId[];
                children: Readonly<Record<string, readonly import("@pterror/interact-behavior/nested-children").ItemId[]>>;
                labels: Readonly<Record<string, string>>;
                disabled: Readonly<Record<string, boolean>>;
            }>;
            selected: readonly import("@pterror/interact-behavior/view").ItemId[];
            expanded: readonly import("@pterror/interact-behavior/view").ItemId[];
            active: import("@pterror/interact-behavior/view").ItemId | null;
            multiple: boolean;
            layout: Readonly<{
                height: number;
            }>;
            start: number;
            end: number;
            width: number;
            overscan: import("@pterror/interact-widgets/tree").i53;
            pause: number;
            label: string | null;
            columns: readonly string[];
            columnHeaders: readonly string[];
            actions: string | null;
            menus: Readonly<{
                menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                disabled: Readonly<Record<string, boolean>>;
                groups: Readonly<Record<string, string>>;
                groupLabels: Readonly<Record<string, string>>;
            }>;
            checked: readonly import("@pterror/interact-behavior/view").ItemId[];
            direction: 'ltr' | 'rtl';
            branchAction: 'toggle' | 'activate';
        }>;
        paramsChanged?: ((params: Readonly<{
            collection: Readonly<{
                roots: readonly import("@pterror/interact-behavior/nested-children").ItemId[];
                children: Readonly<Record<string, readonly import("@pterror/interact-behavior/nested-children").ItemId[]>>;
                labels: Readonly<Record<string, string>>;
                disabled: Readonly<Record<string, boolean>>;
            }>;
            selected: readonly import("@pterror/interact-behavior/view").ItemId[];
            expanded: readonly import("@pterror/interact-behavior/view").ItemId[];
            active: import("@pterror/interact-behavior/view").ItemId | null;
            multiple: boolean;
            layout: Readonly<{
                height: number;
            }>;
            start: number;
            end: number;
            width: number;
            overscan: import("@pterror/interact-widgets/tree").i53;
            pause: number;
            label: string | null;
            columns: readonly string[];
            columnHeaders: readonly string[];
            actions: string | null;
            menus: Readonly<{
                menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                disabled: Readonly<Record<string, boolean>>;
                groups: Readonly<Record<string, string>>;
                groupLabels: Readonly<Record<string, string>>;
            }>;
            checked: readonly import("@pterror/interact-behavior/view").ItemId[];
            direction: 'ltr' | 'rtl';
            branchAction: 'toggle' | 'activate';
        }>) => import("@pterror/interact-widgets/tree-component").Input) | undefined;
        slots?: readonly string[] | undefined;
        itemLabel?: ((props: Readonly<{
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
            branchAction?: 'toggle' | 'activate' | undefined;
            implementations?: Partial<import("@pterror/interact-widgets/tree").TreeImplementations<import("@pterror/interact-behavior/nested-children").NestedItems, import("@pterror/interact-widgets/tree-component").Layout, import("@pterror/interact-widgets/indexed-menu").IndexedMenu, import("@pterror/interact-behavior/indexed-items").IndexedItems>> | undefined;
        }>, item: import("@pterror/interact-behavior/view").ItemId, collection: string) => string) | undefined;
        container?: ((props: Readonly<{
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
            branchAction?: 'toggle' | 'activate' | undefined;
            implementations?: Partial<import("@pterror/interact-widgets/tree").TreeImplementations<import("@pterror/interact-behavior/nested-children").NestedItems, import("@pterror/interact-widgets/tree-component").Layout, import("@pterror/interact-widgets/indexed-menu").IndexedMenu, import("@pterror/interact-behavior/indexed-items").IndexedItems>> | undefined;
        }>) => import("@pterror/interact-behavior/view").ItemId | null) | undefined;
        shared?: ((told: import("@pterror/interact-dom/drag-context").SharedDragTold) => import("@pterror/interact-widgets/tree-component").Input) | undefined;
    }> & Readonly<{
        messages: import("@pterror/interact-dom/messages").Messages;
        collection: string;
    }>;
    values: readonly Readonly<{
        prop: string;
        initial: (props: Readonly<{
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
            branchAction?: 'toggle' | 'activate' | undefined;
            implementations?: Partial<import("@pterror/interact-widgets/tree").TreeImplementations<import("@pterror/interact-behavior/nested-children").NestedItems, import("@pterror/interact-widgets/tree-component").Layout, import("@pterror/interact-widgets/indexed-menu").IndexedMenu, import("@pterror/interact-behavior/indexed-items").IndexedItems>> | undefined;
        }>) => unknown;
        start: (props: Readonly<{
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
            branchAction?: 'toggle' | 'activate' | undefined;
            implementations?: Partial<import("@pterror/interact-widgets/tree").TreeImplementations<import("@pterror/interact-behavior/nested-children").NestedItems, import("@pterror/interact-widgets/tree-component").Layout, import("@pterror/interact-widgets/indexed-menu").IndexedMenu, import("@pterror/interact-behavior/indexed-items").IndexedItems>> | undefined;
        }>, implementations: Readonly<{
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
        }>, out: Readonly<{
            send: (input: import("@pterror/interact-widgets/tree-component").Input) => void;
            changed: (prop: string, value: unknown, change: import("@pterror/interact-dom/component").Change) => void;
            side: (transfer: import("@pterror/interact-dom/component").i53, change: import("@pterror/interact-dom/component").Change) => void;
            later: () => void;
        }>) => Readonly<{
            effect: (effect: unknown) => boolean;
            settle: (props: Readonly<{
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
                branchAction?: 'toggle' | 'activate' | undefined;
                implementations?: Partial<import("@pterror/interact-widgets/tree").TreeImplementations<import("@pterror/interact-behavior/nested-children").NestedItems, import("@pterror/interact-widgets/tree-component").Layout, import("@pterror/interact-widgets/indexed-menu").IndexedMenu, import("@pterror/interact-behavior/indexed-items").IndexedItems>> | undefined;
            }>) => void;
        }>;
    }>[];
    bindings: Readonly<{
        scope: string;
        bindings: readonly import("@pterror/interact-widgets/listbox-bindings").ListboxBinding<import("@pterror/interact-widgets/tree").TreeCommand>[];
    }>;
    first: (widget: Readonly<{
        init: (params: Readonly<{
            collection: Readonly<{
                roots: readonly import("@pterror/interact-behavior/nested-children").ItemId[];
                children: Readonly<Record<string, readonly import("@pterror/interact-behavior/nested-children").ItemId[]>>;
                labels: Readonly<Record<string, string>>;
                disabled: Readonly<Record<string, boolean>>;
            }>;
            selected: readonly import("@pterror/interact-behavior/view").ItemId[];
            expanded: readonly import("@pterror/interact-behavior/view").ItemId[];
            active: import("@pterror/interact-behavior/view").ItemId | null;
            multiple: boolean;
            layout: Readonly<{
                height: number;
            }>;
            start: number;
            end: number;
            width: number;
            overscan: import("@pterror/interact-widgets/tree").i53;
            pause: number;
            label: string | null;
            columns: readonly string[];
            columnHeaders: readonly string[];
            actions: string | null;
            menus: Readonly<{
                menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                disabled: Readonly<Record<string, boolean>>;
                groups: Readonly<Record<string, string>>;
                groupLabels: Readonly<Record<string, string>>;
            }>;
            checked: readonly import("@pterror/interact-behavior/view").ItemId[];
            direction: 'ltr' | 'rtl';
            branchAction: 'toggle' | 'activate';
        }>) => import("@pterror/interact-widgets/routes").Result<Readonly<{
            navigation: Readonly<{
                active: import("@pterror/interact-behavior/navigation").ItemId | null;
                asked: import("@pterror/interact-behavior/navigation").i53;
                last: import("@pterror/interact-behavior/navigation").i53;
                queue: readonly import("@pterror/interact-behavior/navigation").Queued[];
                failed: string | null;
            }>;
            typeahead: Readonly<{
                pause: number;
                prefix: string;
                until: number;
                asked: import("@pterror/interact-behavior/typeahead").i53;
                last: import("@pterror/interact-behavior/typeahead").i53;
                found: import("@pterror/interact-behavior/typeahead").ItemId | null;
                failed: string | null;
            }>;
            ranks: Readonly<{
                start: number;
                end: number;
                count: import("@pterror/interact-behavior/visible-ranks").i53;
                ranks: import("@pterror/interact-behavior/visible-ranks").Ranks;
                asked: import("@pterror/interact-behavior/visible-ranks").i53;
                last: import("@pterror/interact-behavior/visible-ranks").i53;
                failed: string | null;
            }>;
            windowing: Readonly<{
                overscan: import("@pterror/interact-behavior/windowing").i53;
                wanted: import("@pterror/interact-behavior/windowing").Ranks;
                asked: import("@pterror/interact-behavior/windowing").i53;
                held: readonly import("@pterror/interact-behavior/windowing").Placed[];
                parts: readonly import("@pterror/interact-behavior/windowing").ItemsAtValue[];
                tracked: readonly import("@pterror/interact-behavior/windowing").Tracked[];
                drawn: readonly import("@pterror/interact-behavior/windowing").Placed[];
                last: import("@pterror/interact-behavior/windowing").i53;
                failed: string | null;
            }>;
            selection: Readonly<{
                multiple: boolean;
                selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                mixed: boolean;
            }>;
            chosen: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        type: 'add' | 'remove' | 'replace';
                        items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
            selected: readonly import("@pterror/interact-behavior/view").ItemId[];
            expansion: Readonly<{
                multiple: boolean;
                selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                mixed: boolean;
            }>;
            opened: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        type: 'add' | 'remove' | 'replace';
                        items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
            expanded: readonly import("@pterror/interact-behavior/view").ItemId[];
            collapse: Readonly<{
                asked: import("@pterror/interact-behavior/collapse").i53;
                closing: import("@pterror/interact-behavior/collapse").Closing | null;
                queue: readonly import("@pterror/interact-behavior/collapse").Closing[];
                last: import("@pterror/interact-behavior/collapse").i53;
                failed: string | null;
            }>;
            cache: Readonly<{
                roots: readonly import("@pterror/interact-behavior/tree-cache").ItemId[];
                branches: Readonly<Record<string, readonly import("@pterror/interact-behavior/tree-cache").Read[]>>;
                nodes: Readonly<Record<string, readonly import("@pterror/interact-behavior/tree-cache").Held[]>>;
                size: import("@pterror/interact-behavior/tree-cache").i53;
            }>;
            top: Readonly<{
                pages: readonly Readonly<{
                    cursor: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                    items: readonly Readonly<{
                        item: import("@pterror/interact-behavior/tree-cache").ItemId;
                        label: string;
                        branch: boolean;
                        disabled: boolean;
                    }>[];
                    next: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                }>[];
                read: boolean;
                end: boolean;
                asked: import("@pterror/interact-behavior/cursor-pages").i53;
                at: import("@pterror/interact-behavior/cursor-pages").i53;
                count: import("@pterror/interact-behavior/cursor-pages").i53;
                parts: readonly Readonly<{
                    cursor: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                    items: readonly Readonly<{
                        item: import("@pterror/interact-behavior/tree-cache").ItemId;
                        label: string;
                        branch: boolean;
                        disabled: boolean;
                    }>[];
                    next: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                }>[];
                last: import("@pterror/interact-behavior/cursor-pages").i53;
                failed: string | null;
                again: Readonly<{
                    at: import("@pterror/interact-behavior/cursor-pages").i53;
                    count: import("@pterror/interact-behavior/cursor-pages").i53;
                }> | null;
            }>;
            branches: Readonly<Record<string, readonly Readonly<{
                branch: import("@pterror/interact-behavior/view").ItemId;
                pages: import("@pterror/interact-behavior/cursor-pages").CursorPagesState<import("@pterror/interact-behavior/tree-cache").TreeNode>;
            }>[]>>;
            held: readonly import("@pterror/interact-behavior/view").ItemId[];
            reading: readonly Readonly<{
                id: import("@pterror/interact-widgets/tree").i53;
                branch: import("@pterror/interact-behavior/view").ItemId | null;
                inner: import("@pterror/interact-widgets/tree").i53;
            }>[];
            collection: Readonly<{
                roots: readonly import("@pterror/interact-behavior/nested-children").ItemId[];
                children: Readonly<Record<string, readonly import("@pterror/interact-behavior/nested-children").ItemId[]>>;
                labels: Readonly<Record<string, string>>;
                disabled: Readonly<Record<string, boolean>>;
            }>;
            rows: readonly Readonly<{
                item: import("@pterror/interact-behavior/view").ItemId;
                label: string;
                disabled: boolean;
                branch: boolean;
                open: boolean;
                level: import("@pterror/interact-widgets/tree").i32;
                posinset: import("@pterror/interact-widgets/tree").i53;
                setsize: import("@pterror/interact-widgets/tree").i53;
                parent: import("@pterror/interact-behavior/view").ItemId | null;
                tail: boolean;
                bare: boolean;
            }>[];
            shown: Readonly<{
                items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                labels: readonly string[];
                texts: readonly string[];
                disabled: readonly boolean[];
                groups: readonly string[];
                ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                unique: boolean;
                moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
            }>;
            runs: readonly Readonly<{
                group: string;
                start: import("@pterror/interact-widgets/listbox-groups").i53;
            }>[];
            count: import("@pterror/interact-widgets/tree").i53;
            layout: Readonly<{
                height: number;
            }>;
            start: number;
            end: number;
            width: number;
            multiple: boolean;
            anchor: import("@pterror/interact-behavior/view").ItemId | null;
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/tree").TreeCommand>[];
            focus: import("@pterror/interact-behavior/view").Ref | null;
            now: number;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/tree").i53;
            told: Readonly<{
                tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
            }>;
            columns: readonly string[];
            actions: string | null;
            branchAction: 'toggle' | 'activate';
            cell: import("@pterror/interact-widgets/tree").i32;
            pressed: import("@pterror/interact-widgets/tree").i32;
            menu: Readonly<{
                navigation: Readonly<{
                    active: import("@pterror/interact-behavior/navigation").ItemId | null;
                    asked: import("@pterror/interact-behavior/navigation").i53;
                    last: import("@pterror/interact-behavior/navigation").i53;
                    queue: readonly import("@pterror/interact-behavior/navigation").Queued[];
                    failed: string | null;
                }>;
                selection: Readonly<{
                    multiple: boolean;
                    selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                    mixed: boolean;
                }>;
                chosen: Readonly<{
                    changes: readonly Readonly<{
                        id: import("@pterror/interact-behavior/optimistic").i53;
                        op: Readonly<{
                            type: 'add' | 'remove' | 'replace';
                            items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                        }>;
                    }>[];
                    last: import("@pterror/interact-behavior/optimistic").i53;
                }>;
                shown: Readonly<{
                    items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                    labels: readonly string[];
                    texts: readonly string[];
                    disabled: readonly boolean[];
                    groups: readonly string[];
                    ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                    unique: boolean;
                    moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
                }>;
                count: import("@pterror/interact-widgets/menu").i53;
                selected: readonly import("@pterror/interact-behavior/view").ItemId[];
                waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/menu").MenuCommand>[];
                focus: import("@pterror/interact-behavior/view").Ref | null;
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/menu").i53;
                typeahead: Readonly<{
                    pause: number;
                    prefix: string;
                    until: number;
                    asked: import("@pterror/interact-behavior/typeahead").i53;
                    last: import("@pterror/interact-behavior/typeahead").i53;
                    found: import("@pterror/interact-behavior/typeahead").ItemId | null;
                    failed: string | null;
                }>;
                now: number;
                collection: Readonly<{
                    menus: Readonly<{
                        menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                        opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                        kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                        disabled: Readonly<Record<string, boolean>>;
                        groups: Readonly<Record<string, string>>;
                        groupLabels: Readonly<Record<string, string>>;
                    }>;
                    owner: import("@pterror/interact-behavior/view").ItemId | null;
                }>;
                path: readonly import("@pterror/interact-behavior/view").ItemId[];
                open: boolean;
                bar: boolean;
                reopen: import("@pterror/interact-widgets/menu").i32;
                down: Readonly<{
                    part: string;
                    item: import("@pterror/interact-behavior/view").ItemId | null;
                    open: boolean;
                }> | null;
            }>;
        }>, import("@pterror/interact-widgets/tree").TreeEffect>;
        step: (state: Readonly<{
            navigation: Readonly<{
                active: import("@pterror/interact-behavior/navigation").ItemId | null;
                asked: import("@pterror/interact-behavior/navigation").i53;
                last: import("@pterror/interact-behavior/navigation").i53;
                queue: readonly import("@pterror/interact-behavior/navigation").Queued[];
                failed: string | null;
            }>;
            typeahead: Readonly<{
                pause: number;
                prefix: string;
                until: number;
                asked: import("@pterror/interact-behavior/typeahead").i53;
                last: import("@pterror/interact-behavior/typeahead").i53;
                found: import("@pterror/interact-behavior/typeahead").ItemId | null;
                failed: string | null;
            }>;
            ranks: Readonly<{
                start: number;
                end: number;
                count: import("@pterror/interact-behavior/visible-ranks").i53;
                ranks: import("@pterror/interact-behavior/visible-ranks").Ranks;
                asked: import("@pterror/interact-behavior/visible-ranks").i53;
                last: import("@pterror/interact-behavior/visible-ranks").i53;
                failed: string | null;
            }>;
            windowing: Readonly<{
                overscan: import("@pterror/interact-behavior/windowing").i53;
                wanted: import("@pterror/interact-behavior/windowing").Ranks;
                asked: import("@pterror/interact-behavior/windowing").i53;
                held: readonly import("@pterror/interact-behavior/windowing").Placed[];
                parts: readonly import("@pterror/interact-behavior/windowing").ItemsAtValue[];
                tracked: readonly import("@pterror/interact-behavior/windowing").Tracked[];
                drawn: readonly import("@pterror/interact-behavior/windowing").Placed[];
                last: import("@pterror/interact-behavior/windowing").i53;
                failed: string | null;
            }>;
            selection: Readonly<{
                multiple: boolean;
                selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                mixed: boolean;
            }>;
            chosen: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        type: 'add' | 'remove' | 'replace';
                        items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
            selected: readonly import("@pterror/interact-behavior/view").ItemId[];
            expansion: Readonly<{
                multiple: boolean;
                selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                mixed: boolean;
            }>;
            opened: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        type: 'add' | 'remove' | 'replace';
                        items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
            expanded: readonly import("@pterror/interact-behavior/view").ItemId[];
            collapse: Readonly<{
                asked: import("@pterror/interact-behavior/collapse").i53;
                closing: import("@pterror/interact-behavior/collapse").Closing | null;
                queue: readonly import("@pterror/interact-behavior/collapse").Closing[];
                last: import("@pterror/interact-behavior/collapse").i53;
                failed: string | null;
            }>;
            cache: Readonly<{
                roots: readonly import("@pterror/interact-behavior/tree-cache").ItemId[];
                branches: Readonly<Record<string, readonly import("@pterror/interact-behavior/tree-cache").Read[]>>;
                nodes: Readonly<Record<string, readonly import("@pterror/interact-behavior/tree-cache").Held[]>>;
                size: import("@pterror/interact-behavior/tree-cache").i53;
            }>;
            top: Readonly<{
                pages: readonly Readonly<{
                    cursor: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                    items: readonly Readonly<{
                        item: import("@pterror/interact-behavior/tree-cache").ItemId;
                        label: string;
                        branch: boolean;
                        disabled: boolean;
                    }>[];
                    next: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                }>[];
                read: boolean;
                end: boolean;
                asked: import("@pterror/interact-behavior/cursor-pages").i53;
                at: import("@pterror/interact-behavior/cursor-pages").i53;
                count: import("@pterror/interact-behavior/cursor-pages").i53;
                parts: readonly Readonly<{
                    cursor: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                    items: readonly Readonly<{
                        item: import("@pterror/interact-behavior/tree-cache").ItemId;
                        label: string;
                        branch: boolean;
                        disabled: boolean;
                    }>[];
                    next: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                }>[];
                last: import("@pterror/interact-behavior/cursor-pages").i53;
                failed: string | null;
                again: Readonly<{
                    at: import("@pterror/interact-behavior/cursor-pages").i53;
                    count: import("@pterror/interact-behavior/cursor-pages").i53;
                }> | null;
            }>;
            branches: Readonly<Record<string, readonly Readonly<{
                branch: import("@pterror/interact-behavior/view").ItemId;
                pages: import("@pterror/interact-behavior/cursor-pages").CursorPagesState<import("@pterror/interact-behavior/tree-cache").TreeNode>;
            }>[]>>;
            held: readonly import("@pterror/interact-behavior/view").ItemId[];
            reading: readonly Readonly<{
                id: import("@pterror/interact-widgets/tree").i53;
                branch: import("@pterror/interact-behavior/view").ItemId | null;
                inner: import("@pterror/interact-widgets/tree").i53;
            }>[];
            collection: Readonly<{
                roots: readonly import("@pterror/interact-behavior/nested-children").ItemId[];
                children: Readonly<Record<string, readonly import("@pterror/interact-behavior/nested-children").ItemId[]>>;
                labels: Readonly<Record<string, string>>;
                disabled: Readonly<Record<string, boolean>>;
            }>;
            rows: readonly Readonly<{
                item: import("@pterror/interact-behavior/view").ItemId;
                label: string;
                disabled: boolean;
                branch: boolean;
                open: boolean;
                level: import("@pterror/interact-widgets/tree").i32;
                posinset: import("@pterror/interact-widgets/tree").i53;
                setsize: import("@pterror/interact-widgets/tree").i53;
                parent: import("@pterror/interact-behavior/view").ItemId | null;
                tail: boolean;
                bare: boolean;
            }>[];
            shown: Readonly<{
                items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                labels: readonly string[];
                texts: readonly string[];
                disabled: readonly boolean[];
                groups: readonly string[];
                ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                unique: boolean;
                moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
            }>;
            runs: readonly Readonly<{
                group: string;
                start: import("@pterror/interact-widgets/listbox-groups").i53;
            }>[];
            count: import("@pterror/interact-widgets/tree").i53;
            layout: Readonly<{
                height: number;
            }>;
            start: number;
            end: number;
            width: number;
            multiple: boolean;
            anchor: import("@pterror/interact-behavior/view").ItemId | null;
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/tree").TreeCommand>[];
            focus: import("@pterror/interact-behavior/view").Ref | null;
            now: number;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/tree").i53;
            told: Readonly<{
                tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
            }>;
            columns: readonly string[];
            actions: string | null;
            branchAction: 'toggle' | 'activate';
            cell: import("@pterror/interact-widgets/tree").i32;
            pressed: import("@pterror/interact-widgets/tree").i32;
            menu: Readonly<{
                navigation: Readonly<{
                    active: import("@pterror/interact-behavior/navigation").ItemId | null;
                    asked: import("@pterror/interact-behavior/navigation").i53;
                    last: import("@pterror/interact-behavior/navigation").i53;
                    queue: readonly import("@pterror/interact-behavior/navigation").Queued[];
                    failed: string | null;
                }>;
                selection: Readonly<{
                    multiple: boolean;
                    selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                    mixed: boolean;
                }>;
                chosen: Readonly<{
                    changes: readonly Readonly<{
                        id: import("@pterror/interact-behavior/optimistic").i53;
                        op: Readonly<{
                            type: 'add' | 'remove' | 'replace';
                            items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                        }>;
                    }>[];
                    last: import("@pterror/interact-behavior/optimistic").i53;
                }>;
                shown: Readonly<{
                    items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                    labels: readonly string[];
                    texts: readonly string[];
                    disabled: readonly boolean[];
                    groups: readonly string[];
                    ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                    unique: boolean;
                    moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
                }>;
                count: import("@pterror/interact-widgets/menu").i53;
                selected: readonly import("@pterror/interact-behavior/view").ItemId[];
                waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/menu").MenuCommand>[];
                focus: import("@pterror/interact-behavior/view").Ref | null;
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/menu").i53;
                typeahead: Readonly<{
                    pause: number;
                    prefix: string;
                    until: number;
                    asked: import("@pterror/interact-behavior/typeahead").i53;
                    last: import("@pterror/interact-behavior/typeahead").i53;
                    found: import("@pterror/interact-behavior/typeahead").ItemId | null;
                    failed: string | null;
                }>;
                now: number;
                collection: Readonly<{
                    menus: Readonly<{
                        menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                        opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                        kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                        disabled: Readonly<Record<string, boolean>>;
                        groups: Readonly<Record<string, string>>;
                        groupLabels: Readonly<Record<string, string>>;
                    }>;
                    owner: import("@pterror/interact-behavior/view").ItemId | null;
                }>;
                path: readonly import("@pterror/interact-behavior/view").ItemId[];
                open: boolean;
                bar: boolean;
                reopen: import("@pterror/interact-widgets/menu").i32;
                down: Readonly<{
                    part: string;
                    item: import("@pterror/interact-behavior/view").ItemId | null;
                    open: boolean;
                }> | null;
            }>;
        }>, input: import("@pterror/interact-widgets/tree").TreeInput<Readonly<{
            roots: readonly import("@pterror/interact-behavior/nested-children").ItemId[];
            children: Readonly<Record<string, readonly import("@pterror/interact-behavior/nested-children").ItemId[]>>;
            labels: Readonly<Record<string, string>>;
            disabled: Readonly<Record<string, boolean>>;
        }>, Readonly<{
            height: number;
        }>, Readonly<{
            menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
            opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
            kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
            disabled: Readonly<Record<string, boolean>>;
            groups: Readonly<Record<string, string>>;
            groupLabels: Readonly<Record<string, string>>;
        }>>) => import("@pterror/interact-widgets/routes").Result<Readonly<{
            navigation: Readonly<{
                active: import("@pterror/interact-behavior/navigation").ItemId | null;
                asked: import("@pterror/interact-behavior/navigation").i53;
                last: import("@pterror/interact-behavior/navigation").i53;
                queue: readonly import("@pterror/interact-behavior/navigation").Queued[];
                failed: string | null;
            }>;
            typeahead: Readonly<{
                pause: number;
                prefix: string;
                until: number;
                asked: import("@pterror/interact-behavior/typeahead").i53;
                last: import("@pterror/interact-behavior/typeahead").i53;
                found: import("@pterror/interact-behavior/typeahead").ItemId | null;
                failed: string | null;
            }>;
            ranks: Readonly<{
                start: number;
                end: number;
                count: import("@pterror/interact-behavior/visible-ranks").i53;
                ranks: import("@pterror/interact-behavior/visible-ranks").Ranks;
                asked: import("@pterror/interact-behavior/visible-ranks").i53;
                last: import("@pterror/interact-behavior/visible-ranks").i53;
                failed: string | null;
            }>;
            windowing: Readonly<{
                overscan: import("@pterror/interact-behavior/windowing").i53;
                wanted: import("@pterror/interact-behavior/windowing").Ranks;
                asked: import("@pterror/interact-behavior/windowing").i53;
                held: readonly import("@pterror/interact-behavior/windowing").Placed[];
                parts: readonly import("@pterror/interact-behavior/windowing").ItemsAtValue[];
                tracked: readonly import("@pterror/interact-behavior/windowing").Tracked[];
                drawn: readonly import("@pterror/interact-behavior/windowing").Placed[];
                last: import("@pterror/interact-behavior/windowing").i53;
                failed: string | null;
            }>;
            selection: Readonly<{
                multiple: boolean;
                selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                mixed: boolean;
            }>;
            chosen: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        type: 'add' | 'remove' | 'replace';
                        items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
            selected: readonly import("@pterror/interact-behavior/view").ItemId[];
            expansion: Readonly<{
                multiple: boolean;
                selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                mixed: boolean;
            }>;
            opened: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        type: 'add' | 'remove' | 'replace';
                        items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
            expanded: readonly import("@pterror/interact-behavior/view").ItemId[];
            collapse: Readonly<{
                asked: import("@pterror/interact-behavior/collapse").i53;
                closing: import("@pterror/interact-behavior/collapse").Closing | null;
                queue: readonly import("@pterror/interact-behavior/collapse").Closing[];
                last: import("@pterror/interact-behavior/collapse").i53;
                failed: string | null;
            }>;
            cache: Readonly<{
                roots: readonly import("@pterror/interact-behavior/tree-cache").ItemId[];
                branches: Readonly<Record<string, readonly import("@pterror/interact-behavior/tree-cache").Read[]>>;
                nodes: Readonly<Record<string, readonly import("@pterror/interact-behavior/tree-cache").Held[]>>;
                size: import("@pterror/interact-behavior/tree-cache").i53;
            }>;
            top: Readonly<{
                pages: readonly Readonly<{
                    cursor: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                    items: readonly Readonly<{
                        item: import("@pterror/interact-behavior/tree-cache").ItemId;
                        label: string;
                        branch: boolean;
                        disabled: boolean;
                    }>[];
                    next: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                }>[];
                read: boolean;
                end: boolean;
                asked: import("@pterror/interact-behavior/cursor-pages").i53;
                at: import("@pterror/interact-behavior/cursor-pages").i53;
                count: import("@pterror/interact-behavior/cursor-pages").i53;
                parts: readonly Readonly<{
                    cursor: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                    items: readonly Readonly<{
                        item: import("@pterror/interact-behavior/tree-cache").ItemId;
                        label: string;
                        branch: boolean;
                        disabled: boolean;
                    }>[];
                    next: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                }>[];
                last: import("@pterror/interact-behavior/cursor-pages").i53;
                failed: string | null;
                again: Readonly<{
                    at: import("@pterror/interact-behavior/cursor-pages").i53;
                    count: import("@pterror/interact-behavior/cursor-pages").i53;
                }> | null;
            }>;
            branches: Readonly<Record<string, readonly Readonly<{
                branch: import("@pterror/interact-behavior/view").ItemId;
                pages: import("@pterror/interact-behavior/cursor-pages").CursorPagesState<import("@pterror/interact-behavior/tree-cache").TreeNode>;
            }>[]>>;
            held: readonly import("@pterror/interact-behavior/view").ItemId[];
            reading: readonly Readonly<{
                id: import("@pterror/interact-widgets/tree").i53;
                branch: import("@pterror/interact-behavior/view").ItemId | null;
                inner: import("@pterror/interact-widgets/tree").i53;
            }>[];
            collection: Readonly<{
                roots: readonly import("@pterror/interact-behavior/nested-children").ItemId[];
                children: Readonly<Record<string, readonly import("@pterror/interact-behavior/nested-children").ItemId[]>>;
                labels: Readonly<Record<string, string>>;
                disabled: Readonly<Record<string, boolean>>;
            }>;
            rows: readonly Readonly<{
                item: import("@pterror/interact-behavior/view").ItemId;
                label: string;
                disabled: boolean;
                branch: boolean;
                open: boolean;
                level: import("@pterror/interact-widgets/tree").i32;
                posinset: import("@pterror/interact-widgets/tree").i53;
                setsize: import("@pterror/interact-widgets/tree").i53;
                parent: import("@pterror/interact-behavior/view").ItemId | null;
                tail: boolean;
                bare: boolean;
            }>[];
            shown: Readonly<{
                items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                labels: readonly string[];
                texts: readonly string[];
                disabled: readonly boolean[];
                groups: readonly string[];
                ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                unique: boolean;
                moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
            }>;
            runs: readonly Readonly<{
                group: string;
                start: import("@pterror/interact-widgets/listbox-groups").i53;
            }>[];
            count: import("@pterror/interact-widgets/tree").i53;
            layout: Readonly<{
                height: number;
            }>;
            start: number;
            end: number;
            width: number;
            multiple: boolean;
            anchor: import("@pterror/interact-behavior/view").ItemId | null;
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/tree").TreeCommand>[];
            focus: import("@pterror/interact-behavior/view").Ref | null;
            now: number;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/tree").i53;
            told: Readonly<{
                tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
            }>;
            columns: readonly string[];
            actions: string | null;
            branchAction: 'toggle' | 'activate';
            cell: import("@pterror/interact-widgets/tree").i32;
            pressed: import("@pterror/interact-widgets/tree").i32;
            menu: Readonly<{
                navigation: Readonly<{
                    active: import("@pterror/interact-behavior/navigation").ItemId | null;
                    asked: import("@pterror/interact-behavior/navigation").i53;
                    last: import("@pterror/interact-behavior/navigation").i53;
                    queue: readonly import("@pterror/interact-behavior/navigation").Queued[];
                    failed: string | null;
                }>;
                selection: Readonly<{
                    multiple: boolean;
                    selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                    mixed: boolean;
                }>;
                chosen: Readonly<{
                    changes: readonly Readonly<{
                        id: import("@pterror/interact-behavior/optimistic").i53;
                        op: Readonly<{
                            type: 'add' | 'remove' | 'replace';
                            items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                        }>;
                    }>[];
                    last: import("@pterror/interact-behavior/optimistic").i53;
                }>;
                shown: Readonly<{
                    items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                    labels: readonly string[];
                    texts: readonly string[];
                    disabled: readonly boolean[];
                    groups: readonly string[];
                    ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                    unique: boolean;
                    moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
                }>;
                count: import("@pterror/interact-widgets/menu").i53;
                selected: readonly import("@pterror/interact-behavior/view").ItemId[];
                waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/menu").MenuCommand>[];
                focus: import("@pterror/interact-behavior/view").Ref | null;
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/menu").i53;
                typeahead: Readonly<{
                    pause: number;
                    prefix: string;
                    until: number;
                    asked: import("@pterror/interact-behavior/typeahead").i53;
                    last: import("@pterror/interact-behavior/typeahead").i53;
                    found: import("@pterror/interact-behavior/typeahead").ItemId | null;
                    failed: string | null;
                }>;
                now: number;
                collection: Readonly<{
                    menus: Readonly<{
                        menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                        opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                        kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                        disabled: Readonly<Record<string, boolean>>;
                        groups: Readonly<Record<string, string>>;
                        groupLabels: Readonly<Record<string, string>>;
                    }>;
                    owner: import("@pterror/interact-behavior/view").ItemId | null;
                }>;
                path: readonly import("@pterror/interact-behavior/view").ItemId[];
                open: boolean;
                bar: boolean;
                reopen: import("@pterror/interact-widgets/menu").i32;
                down: Readonly<{
                    part: string;
                    item: import("@pterror/interact-behavior/view").ItemId | null;
                    open: boolean;
                }> | null;
            }>;
        }>, import("@pterror/interact-widgets/tree").TreeEffect>;
        view: (state: Readonly<{
            navigation: Readonly<{
                active: import("@pterror/interact-behavior/navigation").ItemId | null;
                asked: import("@pterror/interact-behavior/navigation").i53;
                last: import("@pterror/interact-behavior/navigation").i53;
                queue: readonly import("@pterror/interact-behavior/navigation").Queued[];
                failed: string | null;
            }>;
            typeahead: Readonly<{
                pause: number;
                prefix: string;
                until: number;
                asked: import("@pterror/interact-behavior/typeahead").i53;
                last: import("@pterror/interact-behavior/typeahead").i53;
                found: import("@pterror/interact-behavior/typeahead").ItemId | null;
                failed: string | null;
            }>;
            ranks: Readonly<{
                start: number;
                end: number;
                count: import("@pterror/interact-behavior/visible-ranks").i53;
                ranks: import("@pterror/interact-behavior/visible-ranks").Ranks;
                asked: import("@pterror/interact-behavior/visible-ranks").i53;
                last: import("@pterror/interact-behavior/visible-ranks").i53;
                failed: string | null;
            }>;
            windowing: Readonly<{
                overscan: import("@pterror/interact-behavior/windowing").i53;
                wanted: import("@pterror/interact-behavior/windowing").Ranks;
                asked: import("@pterror/interact-behavior/windowing").i53;
                held: readonly import("@pterror/interact-behavior/windowing").Placed[];
                parts: readonly import("@pterror/interact-behavior/windowing").ItemsAtValue[];
                tracked: readonly import("@pterror/interact-behavior/windowing").Tracked[];
                drawn: readonly import("@pterror/interact-behavior/windowing").Placed[];
                last: import("@pterror/interact-behavior/windowing").i53;
                failed: string | null;
            }>;
            selection: Readonly<{
                multiple: boolean;
                selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                mixed: boolean;
            }>;
            chosen: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        type: 'add' | 'remove' | 'replace';
                        items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
            selected: readonly import("@pterror/interact-behavior/view").ItemId[];
            expansion: Readonly<{
                multiple: boolean;
                selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                mixed: boolean;
            }>;
            opened: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        type: 'add' | 'remove' | 'replace';
                        items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
            expanded: readonly import("@pterror/interact-behavior/view").ItemId[];
            collapse: Readonly<{
                asked: import("@pterror/interact-behavior/collapse").i53;
                closing: import("@pterror/interact-behavior/collapse").Closing | null;
                queue: readonly import("@pterror/interact-behavior/collapse").Closing[];
                last: import("@pterror/interact-behavior/collapse").i53;
                failed: string | null;
            }>;
            cache: Readonly<{
                roots: readonly import("@pterror/interact-behavior/tree-cache").ItemId[];
                branches: Readonly<Record<string, readonly import("@pterror/interact-behavior/tree-cache").Read[]>>;
                nodes: Readonly<Record<string, readonly import("@pterror/interact-behavior/tree-cache").Held[]>>;
                size: import("@pterror/interact-behavior/tree-cache").i53;
            }>;
            top: Readonly<{
                pages: readonly Readonly<{
                    cursor: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                    items: readonly Readonly<{
                        item: import("@pterror/interact-behavior/tree-cache").ItemId;
                        label: string;
                        branch: boolean;
                        disabled: boolean;
                    }>[];
                    next: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                }>[];
                read: boolean;
                end: boolean;
                asked: import("@pterror/interact-behavior/cursor-pages").i53;
                at: import("@pterror/interact-behavior/cursor-pages").i53;
                count: import("@pterror/interact-behavior/cursor-pages").i53;
                parts: readonly Readonly<{
                    cursor: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                    items: readonly Readonly<{
                        item: import("@pterror/interact-behavior/tree-cache").ItemId;
                        label: string;
                        branch: boolean;
                        disabled: boolean;
                    }>[];
                    next: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                }>[];
                last: import("@pterror/interact-behavior/cursor-pages").i53;
                failed: string | null;
                again: Readonly<{
                    at: import("@pterror/interact-behavior/cursor-pages").i53;
                    count: import("@pterror/interact-behavior/cursor-pages").i53;
                }> | null;
            }>;
            branches: Readonly<Record<string, readonly Readonly<{
                branch: import("@pterror/interact-behavior/view").ItemId;
                pages: import("@pterror/interact-behavior/cursor-pages").CursorPagesState<import("@pterror/interact-behavior/tree-cache").TreeNode>;
            }>[]>>;
            held: readonly import("@pterror/interact-behavior/view").ItemId[];
            reading: readonly Readonly<{
                id: import("@pterror/interact-widgets/tree").i53;
                branch: import("@pterror/interact-behavior/view").ItemId | null;
                inner: import("@pterror/interact-widgets/tree").i53;
            }>[];
            collection: Readonly<{
                roots: readonly import("@pterror/interact-behavior/nested-children").ItemId[];
                children: Readonly<Record<string, readonly import("@pterror/interact-behavior/nested-children").ItemId[]>>;
                labels: Readonly<Record<string, string>>;
                disabled: Readonly<Record<string, boolean>>;
            }>;
            rows: readonly Readonly<{
                item: import("@pterror/interact-behavior/view").ItemId;
                label: string;
                disabled: boolean;
                branch: boolean;
                open: boolean;
                level: import("@pterror/interact-widgets/tree").i32;
                posinset: import("@pterror/interact-widgets/tree").i53;
                setsize: import("@pterror/interact-widgets/tree").i53;
                parent: import("@pterror/interact-behavior/view").ItemId | null;
                tail: boolean;
                bare: boolean;
            }>[];
            shown: Readonly<{
                items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                labels: readonly string[];
                texts: readonly string[];
                disabled: readonly boolean[];
                groups: readonly string[];
                ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                unique: boolean;
                moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
            }>;
            runs: readonly Readonly<{
                group: string;
                start: import("@pterror/interact-widgets/listbox-groups").i53;
            }>[];
            count: import("@pterror/interact-widgets/tree").i53;
            layout: Readonly<{
                height: number;
            }>;
            start: number;
            end: number;
            width: number;
            multiple: boolean;
            anchor: import("@pterror/interact-behavior/view").ItemId | null;
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/tree").TreeCommand>[];
            focus: import("@pterror/interact-behavior/view").Ref | null;
            now: number;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/tree").i53;
            told: Readonly<{
                tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
            }>;
            columns: readonly string[];
            actions: string | null;
            branchAction: 'toggle' | 'activate';
            cell: import("@pterror/interact-widgets/tree").i32;
            pressed: import("@pterror/interact-widgets/tree").i32;
            menu: Readonly<{
                navigation: Readonly<{
                    active: import("@pterror/interact-behavior/navigation").ItemId | null;
                    asked: import("@pterror/interact-behavior/navigation").i53;
                    last: import("@pterror/interact-behavior/navigation").i53;
                    queue: readonly import("@pterror/interact-behavior/navigation").Queued[];
                    failed: string | null;
                }>;
                selection: Readonly<{
                    multiple: boolean;
                    selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                    mixed: boolean;
                }>;
                chosen: Readonly<{
                    changes: readonly Readonly<{
                        id: import("@pterror/interact-behavior/optimistic").i53;
                        op: Readonly<{
                            type: 'add' | 'remove' | 'replace';
                            items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                        }>;
                    }>[];
                    last: import("@pterror/interact-behavior/optimistic").i53;
                }>;
                shown: Readonly<{
                    items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                    labels: readonly string[];
                    texts: readonly string[];
                    disabled: readonly boolean[];
                    groups: readonly string[];
                    ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                    unique: boolean;
                    moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
                }>;
                count: import("@pterror/interact-widgets/menu").i53;
                selected: readonly import("@pterror/interact-behavior/view").ItemId[];
                waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/menu").MenuCommand>[];
                focus: import("@pterror/interact-behavior/view").Ref | null;
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/menu").i53;
                typeahead: Readonly<{
                    pause: number;
                    prefix: string;
                    until: number;
                    asked: import("@pterror/interact-behavior/typeahead").i53;
                    last: import("@pterror/interact-behavior/typeahead").i53;
                    found: import("@pterror/interact-behavior/typeahead").ItemId | null;
                    failed: string | null;
                }>;
                now: number;
                collection: Readonly<{
                    menus: Readonly<{
                        menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                        opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                        kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                        disabled: Readonly<Record<string, boolean>>;
                        groups: Readonly<Record<string, string>>;
                        groupLabels: Readonly<Record<string, string>>;
                    }>;
                    owner: import("@pterror/interact-behavior/view").ItemId | null;
                }>;
                path: readonly import("@pterror/interact-behavior/view").ItemId[];
                open: boolean;
                bar: boolean;
                reopen: import("@pterror/interact-widgets/menu").i32;
                down: Readonly<{
                    part: string;
                    item: import("@pterror/interact-behavior/view").ItemId | null;
                    open: boolean;
                }> | null;
            }>;
        }>, params: Readonly<{
            collection: Readonly<{
                roots: readonly import("@pterror/interact-behavior/nested-children").ItemId[];
                children: Readonly<Record<string, readonly import("@pterror/interact-behavior/nested-children").ItemId[]>>;
                labels: Readonly<Record<string, string>>;
                disabled: Readonly<Record<string, boolean>>;
            }>;
            selected: readonly import("@pterror/interact-behavior/view").ItemId[];
            expanded: readonly import("@pterror/interact-behavior/view").ItemId[];
            active: import("@pterror/interact-behavior/view").ItemId | null;
            multiple: boolean;
            layout: Readonly<{
                height: number;
            }>;
            start: number;
            end: number;
            width: number;
            overscan: import("@pterror/interact-widgets/tree").i53;
            pause: number;
            label: string | null;
            columns: readonly string[];
            columnHeaders: readonly string[];
            actions: string | null;
            menus: Readonly<{
                menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                disabled: Readonly<Record<string, boolean>>;
                groups: Readonly<Record<string, string>>;
                groupLabels: Readonly<Record<string, string>>;
            }>;
            checked: readonly import("@pterror/interact-behavior/view").ItemId[];
            direction: 'ltr' | 'rtl';
            branchAction: 'toggle' | 'activate';
        }>) => Readonly<{
            root: import("@pterror/interact-behavior/view").Part;
            focus: import("@pterror/interact-behavior/view").Ref | null;
            reveal: import("@pterror/interact-behavior/view").Ref | null;
        }>;
        active: (state: Readonly<{
            navigation: Readonly<{
                active: import("@pterror/interact-behavior/navigation").ItemId | null;
                asked: import("@pterror/interact-behavior/navigation").i53;
                last: import("@pterror/interact-behavior/navigation").i53;
                queue: readonly import("@pterror/interact-behavior/navigation").Queued[];
                failed: string | null;
            }>;
            typeahead: Readonly<{
                pause: number;
                prefix: string;
                until: number;
                asked: import("@pterror/interact-behavior/typeahead").i53;
                last: import("@pterror/interact-behavior/typeahead").i53;
                found: import("@pterror/interact-behavior/typeahead").ItemId | null;
                failed: string | null;
            }>;
            ranks: Readonly<{
                start: number;
                end: number;
                count: import("@pterror/interact-behavior/visible-ranks").i53;
                ranks: import("@pterror/interact-behavior/visible-ranks").Ranks;
                asked: import("@pterror/interact-behavior/visible-ranks").i53;
                last: import("@pterror/interact-behavior/visible-ranks").i53;
                failed: string | null;
            }>;
            windowing: Readonly<{
                overscan: import("@pterror/interact-behavior/windowing").i53;
                wanted: import("@pterror/interact-behavior/windowing").Ranks;
                asked: import("@pterror/interact-behavior/windowing").i53;
                held: readonly import("@pterror/interact-behavior/windowing").Placed[];
                parts: readonly import("@pterror/interact-behavior/windowing").ItemsAtValue[];
                tracked: readonly import("@pterror/interact-behavior/windowing").Tracked[];
                drawn: readonly import("@pterror/interact-behavior/windowing").Placed[];
                last: import("@pterror/interact-behavior/windowing").i53;
                failed: string | null;
            }>;
            selection: Readonly<{
                multiple: boolean;
                selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                mixed: boolean;
            }>;
            chosen: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        type: 'add' | 'remove' | 'replace';
                        items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
            selected: readonly import("@pterror/interact-behavior/view").ItemId[];
            expansion: Readonly<{
                multiple: boolean;
                selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                mixed: boolean;
            }>;
            opened: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        type: 'add' | 'remove' | 'replace';
                        items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
            expanded: readonly import("@pterror/interact-behavior/view").ItemId[];
            collapse: Readonly<{
                asked: import("@pterror/interact-behavior/collapse").i53;
                closing: import("@pterror/interact-behavior/collapse").Closing | null;
                queue: readonly import("@pterror/interact-behavior/collapse").Closing[];
                last: import("@pterror/interact-behavior/collapse").i53;
                failed: string | null;
            }>;
            cache: Readonly<{
                roots: readonly import("@pterror/interact-behavior/tree-cache").ItemId[];
                branches: Readonly<Record<string, readonly import("@pterror/interact-behavior/tree-cache").Read[]>>;
                nodes: Readonly<Record<string, readonly import("@pterror/interact-behavior/tree-cache").Held[]>>;
                size: import("@pterror/interact-behavior/tree-cache").i53;
            }>;
            top: Readonly<{
                pages: readonly Readonly<{
                    cursor: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                    items: readonly Readonly<{
                        item: import("@pterror/interact-behavior/tree-cache").ItemId;
                        label: string;
                        branch: boolean;
                        disabled: boolean;
                    }>[];
                    next: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                }>[];
                read: boolean;
                end: boolean;
                asked: import("@pterror/interact-behavior/cursor-pages").i53;
                at: import("@pterror/interact-behavior/cursor-pages").i53;
                count: import("@pterror/interact-behavior/cursor-pages").i53;
                parts: readonly Readonly<{
                    cursor: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                    items: readonly Readonly<{
                        item: import("@pterror/interact-behavior/tree-cache").ItemId;
                        label: string;
                        branch: boolean;
                        disabled: boolean;
                    }>[];
                    next: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                }>[];
                last: import("@pterror/interact-behavior/cursor-pages").i53;
                failed: string | null;
                again: Readonly<{
                    at: import("@pterror/interact-behavior/cursor-pages").i53;
                    count: import("@pterror/interact-behavior/cursor-pages").i53;
                }> | null;
            }>;
            branches: Readonly<Record<string, readonly Readonly<{
                branch: import("@pterror/interact-behavior/view").ItemId;
                pages: import("@pterror/interact-behavior/cursor-pages").CursorPagesState<import("@pterror/interact-behavior/tree-cache").TreeNode>;
            }>[]>>;
            held: readonly import("@pterror/interact-behavior/view").ItemId[];
            reading: readonly Readonly<{
                id: import("@pterror/interact-widgets/tree").i53;
                branch: import("@pterror/interact-behavior/view").ItemId | null;
                inner: import("@pterror/interact-widgets/tree").i53;
            }>[];
            collection: Readonly<{
                roots: readonly import("@pterror/interact-behavior/nested-children").ItemId[];
                children: Readonly<Record<string, readonly import("@pterror/interact-behavior/nested-children").ItemId[]>>;
                labels: Readonly<Record<string, string>>;
                disabled: Readonly<Record<string, boolean>>;
            }>;
            rows: readonly Readonly<{
                item: import("@pterror/interact-behavior/view").ItemId;
                label: string;
                disabled: boolean;
                branch: boolean;
                open: boolean;
                level: import("@pterror/interact-widgets/tree").i32;
                posinset: import("@pterror/interact-widgets/tree").i53;
                setsize: import("@pterror/interact-widgets/tree").i53;
                parent: import("@pterror/interact-behavior/view").ItemId | null;
                tail: boolean;
                bare: boolean;
            }>[];
            shown: Readonly<{
                items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                labels: readonly string[];
                texts: readonly string[];
                disabled: readonly boolean[];
                groups: readonly string[];
                ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                unique: boolean;
                moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
            }>;
            runs: readonly Readonly<{
                group: string;
                start: import("@pterror/interact-widgets/listbox-groups").i53;
            }>[];
            count: import("@pterror/interact-widgets/tree").i53;
            layout: Readonly<{
                height: number;
            }>;
            start: number;
            end: number;
            width: number;
            multiple: boolean;
            anchor: import("@pterror/interact-behavior/view").ItemId | null;
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/tree").TreeCommand>[];
            focus: import("@pterror/interact-behavior/view").Ref | null;
            now: number;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/tree").i53;
            told: Readonly<{
                tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
            }>;
            columns: readonly string[];
            actions: string | null;
            branchAction: 'toggle' | 'activate';
            cell: import("@pterror/interact-widgets/tree").i32;
            pressed: import("@pterror/interact-widgets/tree").i32;
            menu: Readonly<{
                navigation: Readonly<{
                    active: import("@pterror/interact-behavior/navigation").ItemId | null;
                    asked: import("@pterror/interact-behavior/navigation").i53;
                    last: import("@pterror/interact-behavior/navigation").i53;
                    queue: readonly import("@pterror/interact-behavior/navigation").Queued[];
                    failed: string | null;
                }>;
                selection: Readonly<{
                    multiple: boolean;
                    selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                    mixed: boolean;
                }>;
                chosen: Readonly<{
                    changes: readonly Readonly<{
                        id: import("@pterror/interact-behavior/optimistic").i53;
                        op: Readonly<{
                            type: 'add' | 'remove' | 'replace';
                            items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                        }>;
                    }>[];
                    last: import("@pterror/interact-behavior/optimistic").i53;
                }>;
                shown: Readonly<{
                    items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                    labels: readonly string[];
                    texts: readonly string[];
                    disabled: readonly boolean[];
                    groups: readonly string[];
                    ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                    unique: boolean;
                    moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
                }>;
                count: import("@pterror/interact-widgets/menu").i53;
                selected: readonly import("@pterror/interact-behavior/view").ItemId[];
                waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/menu").MenuCommand>[];
                focus: import("@pterror/interact-behavior/view").Ref | null;
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/menu").i53;
                typeahead: Readonly<{
                    pause: number;
                    prefix: string;
                    until: number;
                    asked: import("@pterror/interact-behavior/typeahead").i53;
                    last: import("@pterror/interact-behavior/typeahead").i53;
                    found: import("@pterror/interact-behavior/typeahead").ItemId | null;
                    failed: string | null;
                }>;
                now: number;
                collection: Readonly<{
                    menus: Readonly<{
                        menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                        opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                        kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                        disabled: Readonly<Record<string, boolean>>;
                        groups: Readonly<Record<string, string>>;
                        groupLabels: Readonly<Record<string, string>>;
                    }>;
                    owner: import("@pterror/interact-behavior/view").ItemId | null;
                }>;
                path: readonly import("@pterror/interact-behavior/view").ItemId[];
                open: boolean;
                bar: boolean;
                reopen: import("@pterror/interact-widgets/menu").i32;
                down: Readonly<{
                    part: string;
                    item: import("@pterror/interact-behavior/view").ItemId | null;
                    open: boolean;
                }> | null;
            }>;
        }>) => import("@pterror/interact-behavior/view").ItemId | null;
        drawn: (state: Readonly<{
            navigation: Readonly<{
                active: import("@pterror/interact-behavior/navigation").ItemId | null;
                asked: import("@pterror/interact-behavior/navigation").i53;
                last: import("@pterror/interact-behavior/navigation").i53;
                queue: readonly import("@pterror/interact-behavior/navigation").Queued[];
                failed: string | null;
            }>;
            typeahead: Readonly<{
                pause: number;
                prefix: string;
                until: number;
                asked: import("@pterror/interact-behavior/typeahead").i53;
                last: import("@pterror/interact-behavior/typeahead").i53;
                found: import("@pterror/interact-behavior/typeahead").ItemId | null;
                failed: string | null;
            }>;
            ranks: Readonly<{
                start: number;
                end: number;
                count: import("@pterror/interact-behavior/visible-ranks").i53;
                ranks: import("@pterror/interact-behavior/visible-ranks").Ranks;
                asked: import("@pterror/interact-behavior/visible-ranks").i53;
                last: import("@pterror/interact-behavior/visible-ranks").i53;
                failed: string | null;
            }>;
            windowing: Readonly<{
                overscan: import("@pterror/interact-behavior/windowing").i53;
                wanted: import("@pterror/interact-behavior/windowing").Ranks;
                asked: import("@pterror/interact-behavior/windowing").i53;
                held: readonly import("@pterror/interact-behavior/windowing").Placed[];
                parts: readonly import("@pterror/interact-behavior/windowing").ItemsAtValue[];
                tracked: readonly import("@pterror/interact-behavior/windowing").Tracked[];
                drawn: readonly import("@pterror/interact-behavior/windowing").Placed[];
                last: import("@pterror/interact-behavior/windowing").i53;
                failed: string | null;
            }>;
            selection: Readonly<{
                multiple: boolean;
                selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                mixed: boolean;
            }>;
            chosen: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        type: 'add' | 'remove' | 'replace';
                        items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
            selected: readonly import("@pterror/interact-behavior/view").ItemId[];
            expansion: Readonly<{
                multiple: boolean;
                selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                mixed: boolean;
            }>;
            opened: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        type: 'add' | 'remove' | 'replace';
                        items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
            expanded: readonly import("@pterror/interact-behavior/view").ItemId[];
            collapse: Readonly<{
                asked: import("@pterror/interact-behavior/collapse").i53;
                closing: import("@pterror/interact-behavior/collapse").Closing | null;
                queue: readonly import("@pterror/interact-behavior/collapse").Closing[];
                last: import("@pterror/interact-behavior/collapse").i53;
                failed: string | null;
            }>;
            cache: Readonly<{
                roots: readonly import("@pterror/interact-behavior/tree-cache").ItemId[];
                branches: Readonly<Record<string, readonly import("@pterror/interact-behavior/tree-cache").Read[]>>;
                nodes: Readonly<Record<string, readonly import("@pterror/interact-behavior/tree-cache").Held[]>>;
                size: import("@pterror/interact-behavior/tree-cache").i53;
            }>;
            top: Readonly<{
                pages: readonly Readonly<{
                    cursor: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                    items: readonly Readonly<{
                        item: import("@pterror/interact-behavior/tree-cache").ItemId;
                        label: string;
                        branch: boolean;
                        disabled: boolean;
                    }>[];
                    next: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                }>[];
                read: boolean;
                end: boolean;
                asked: import("@pterror/interact-behavior/cursor-pages").i53;
                at: import("@pterror/interact-behavior/cursor-pages").i53;
                count: import("@pterror/interact-behavior/cursor-pages").i53;
                parts: readonly Readonly<{
                    cursor: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                    items: readonly Readonly<{
                        item: import("@pterror/interact-behavior/tree-cache").ItemId;
                        label: string;
                        branch: boolean;
                        disabled: boolean;
                    }>[];
                    next: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                }>[];
                last: import("@pterror/interact-behavior/cursor-pages").i53;
                failed: string | null;
                again: Readonly<{
                    at: import("@pterror/interact-behavior/cursor-pages").i53;
                    count: import("@pterror/interact-behavior/cursor-pages").i53;
                }> | null;
            }>;
            branches: Readonly<Record<string, readonly Readonly<{
                branch: import("@pterror/interact-behavior/view").ItemId;
                pages: import("@pterror/interact-behavior/cursor-pages").CursorPagesState<import("@pterror/interact-behavior/tree-cache").TreeNode>;
            }>[]>>;
            held: readonly import("@pterror/interact-behavior/view").ItemId[];
            reading: readonly Readonly<{
                id: import("@pterror/interact-widgets/tree").i53;
                branch: import("@pterror/interact-behavior/view").ItemId | null;
                inner: import("@pterror/interact-widgets/tree").i53;
            }>[];
            collection: Readonly<{
                roots: readonly import("@pterror/interact-behavior/nested-children").ItemId[];
                children: Readonly<Record<string, readonly import("@pterror/interact-behavior/nested-children").ItemId[]>>;
                labels: Readonly<Record<string, string>>;
                disabled: Readonly<Record<string, boolean>>;
            }>;
            rows: readonly Readonly<{
                item: import("@pterror/interact-behavior/view").ItemId;
                label: string;
                disabled: boolean;
                branch: boolean;
                open: boolean;
                level: import("@pterror/interact-widgets/tree").i32;
                posinset: import("@pterror/interact-widgets/tree").i53;
                setsize: import("@pterror/interact-widgets/tree").i53;
                parent: import("@pterror/interact-behavior/view").ItemId | null;
                tail: boolean;
                bare: boolean;
            }>[];
            shown: Readonly<{
                items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                labels: readonly string[];
                texts: readonly string[];
                disabled: readonly boolean[];
                groups: readonly string[];
                ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                unique: boolean;
                moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
            }>;
            runs: readonly Readonly<{
                group: string;
                start: import("@pterror/interact-widgets/listbox-groups").i53;
            }>[];
            count: import("@pterror/interact-widgets/tree").i53;
            layout: Readonly<{
                height: number;
            }>;
            start: number;
            end: number;
            width: number;
            multiple: boolean;
            anchor: import("@pterror/interact-behavior/view").ItemId | null;
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/tree").TreeCommand>[];
            focus: import("@pterror/interact-behavior/view").Ref | null;
            now: number;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/tree").i53;
            told: Readonly<{
                tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
            }>;
            columns: readonly string[];
            actions: string | null;
            branchAction: 'toggle' | 'activate';
            cell: import("@pterror/interact-widgets/tree").i32;
            pressed: import("@pterror/interact-widgets/tree").i32;
            menu: Readonly<{
                navigation: Readonly<{
                    active: import("@pterror/interact-behavior/navigation").ItemId | null;
                    asked: import("@pterror/interact-behavior/navigation").i53;
                    last: import("@pterror/interact-behavior/navigation").i53;
                    queue: readonly import("@pterror/interact-behavior/navigation").Queued[];
                    failed: string | null;
                }>;
                selection: Readonly<{
                    multiple: boolean;
                    selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                    mixed: boolean;
                }>;
                chosen: Readonly<{
                    changes: readonly Readonly<{
                        id: import("@pterror/interact-behavior/optimistic").i53;
                        op: Readonly<{
                            type: 'add' | 'remove' | 'replace';
                            items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                        }>;
                    }>[];
                    last: import("@pterror/interact-behavior/optimistic").i53;
                }>;
                shown: Readonly<{
                    items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                    labels: readonly string[];
                    texts: readonly string[];
                    disabled: readonly boolean[];
                    groups: readonly string[];
                    ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                    unique: boolean;
                    moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
                }>;
                count: import("@pterror/interact-widgets/menu").i53;
                selected: readonly import("@pterror/interact-behavior/view").ItemId[];
                waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/menu").MenuCommand>[];
                focus: import("@pterror/interact-behavior/view").Ref | null;
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/menu").i53;
                typeahead: Readonly<{
                    pause: number;
                    prefix: string;
                    until: number;
                    asked: import("@pterror/interact-behavior/typeahead").i53;
                    last: import("@pterror/interact-behavior/typeahead").i53;
                    found: import("@pterror/interact-behavior/typeahead").ItemId | null;
                    failed: string | null;
                }>;
                now: number;
                collection: Readonly<{
                    menus: Readonly<{
                        menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                        opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                        kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                        disabled: Readonly<Record<string, boolean>>;
                        groups: Readonly<Record<string, string>>;
                        groupLabels: Readonly<Record<string, string>>;
                    }>;
                    owner: import("@pterror/interact-behavior/view").ItemId | null;
                }>;
                path: readonly import("@pterror/interact-behavior/view").ItemId[];
                open: boolean;
                bar: boolean;
                reopen: import("@pterror/interact-widgets/menu").i32;
                down: Readonly<{
                    part: string;
                    item: import("@pterror/interact-behavior/view").ItemId | null;
                    open: boolean;
                }> | null;
            }>;
        }>) => readonly Readonly<{
            item: import("@pterror/interact-behavior/windowing").ItemId;
            rank: import("@pterror/interact-behavior/windowing").i53;
        }>[];
        expanded: (state: Readonly<{
            navigation: Readonly<{
                active: import("@pterror/interact-behavior/navigation").ItemId | null;
                asked: import("@pterror/interact-behavior/navigation").i53;
                last: import("@pterror/interact-behavior/navigation").i53;
                queue: readonly import("@pterror/interact-behavior/navigation").Queued[];
                failed: string | null;
            }>;
            typeahead: Readonly<{
                pause: number;
                prefix: string;
                until: number;
                asked: import("@pterror/interact-behavior/typeahead").i53;
                last: import("@pterror/interact-behavior/typeahead").i53;
                found: import("@pterror/interact-behavior/typeahead").ItemId | null;
                failed: string | null;
            }>;
            ranks: Readonly<{
                start: number;
                end: number;
                count: import("@pterror/interact-behavior/visible-ranks").i53;
                ranks: import("@pterror/interact-behavior/visible-ranks").Ranks;
                asked: import("@pterror/interact-behavior/visible-ranks").i53;
                last: import("@pterror/interact-behavior/visible-ranks").i53;
                failed: string | null;
            }>;
            windowing: Readonly<{
                overscan: import("@pterror/interact-behavior/windowing").i53;
                wanted: import("@pterror/interact-behavior/windowing").Ranks;
                asked: import("@pterror/interact-behavior/windowing").i53;
                held: readonly import("@pterror/interact-behavior/windowing").Placed[];
                parts: readonly import("@pterror/interact-behavior/windowing").ItemsAtValue[];
                tracked: readonly import("@pterror/interact-behavior/windowing").Tracked[];
                drawn: readonly import("@pterror/interact-behavior/windowing").Placed[];
                last: import("@pterror/interact-behavior/windowing").i53;
                failed: string | null;
            }>;
            selection: Readonly<{
                multiple: boolean;
                selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                mixed: boolean;
            }>;
            chosen: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        type: 'add' | 'remove' | 'replace';
                        items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
            selected: readonly import("@pterror/interact-behavior/view").ItemId[];
            expansion: Readonly<{
                multiple: boolean;
                selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                mixed: boolean;
            }>;
            opened: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        type: 'add' | 'remove' | 'replace';
                        items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
            expanded: readonly import("@pterror/interact-behavior/view").ItemId[];
            collapse: Readonly<{
                asked: import("@pterror/interact-behavior/collapse").i53;
                closing: import("@pterror/interact-behavior/collapse").Closing | null;
                queue: readonly import("@pterror/interact-behavior/collapse").Closing[];
                last: import("@pterror/interact-behavior/collapse").i53;
                failed: string | null;
            }>;
            cache: Readonly<{
                roots: readonly import("@pterror/interact-behavior/tree-cache").ItemId[];
                branches: Readonly<Record<string, readonly import("@pterror/interact-behavior/tree-cache").Read[]>>;
                nodes: Readonly<Record<string, readonly import("@pterror/interact-behavior/tree-cache").Held[]>>;
                size: import("@pterror/interact-behavior/tree-cache").i53;
            }>;
            top: Readonly<{
                pages: readonly Readonly<{
                    cursor: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                    items: readonly Readonly<{
                        item: import("@pterror/interact-behavior/tree-cache").ItemId;
                        label: string;
                        branch: boolean;
                        disabled: boolean;
                    }>[];
                    next: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                }>[];
                read: boolean;
                end: boolean;
                asked: import("@pterror/interact-behavior/cursor-pages").i53;
                at: import("@pterror/interact-behavior/cursor-pages").i53;
                count: import("@pterror/interact-behavior/cursor-pages").i53;
                parts: readonly Readonly<{
                    cursor: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                    items: readonly Readonly<{
                        item: import("@pterror/interact-behavior/tree-cache").ItemId;
                        label: string;
                        branch: boolean;
                        disabled: boolean;
                    }>[];
                    next: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                }>[];
                last: import("@pterror/interact-behavior/cursor-pages").i53;
                failed: string | null;
                again: Readonly<{
                    at: import("@pterror/interact-behavior/cursor-pages").i53;
                    count: import("@pterror/interact-behavior/cursor-pages").i53;
                }> | null;
            }>;
            branches: Readonly<Record<string, readonly Readonly<{
                branch: import("@pterror/interact-behavior/view").ItemId;
                pages: import("@pterror/interact-behavior/cursor-pages").CursorPagesState<import("@pterror/interact-behavior/tree-cache").TreeNode>;
            }>[]>>;
            held: readonly import("@pterror/interact-behavior/view").ItemId[];
            reading: readonly Readonly<{
                id: import("@pterror/interact-widgets/tree").i53;
                branch: import("@pterror/interact-behavior/view").ItemId | null;
                inner: import("@pterror/interact-widgets/tree").i53;
            }>[];
            collection: Readonly<{
                roots: readonly import("@pterror/interact-behavior/nested-children").ItemId[];
                children: Readonly<Record<string, readonly import("@pterror/interact-behavior/nested-children").ItemId[]>>;
                labels: Readonly<Record<string, string>>;
                disabled: Readonly<Record<string, boolean>>;
            }>;
            rows: readonly Readonly<{
                item: import("@pterror/interact-behavior/view").ItemId;
                label: string;
                disabled: boolean;
                branch: boolean;
                open: boolean;
                level: import("@pterror/interact-widgets/tree").i32;
                posinset: import("@pterror/interact-widgets/tree").i53;
                setsize: import("@pterror/interact-widgets/tree").i53;
                parent: import("@pterror/interact-behavior/view").ItemId | null;
                tail: boolean;
                bare: boolean;
            }>[];
            shown: Readonly<{
                items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                labels: readonly string[];
                texts: readonly string[];
                disabled: readonly boolean[];
                groups: readonly string[];
                ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                unique: boolean;
                moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
            }>;
            runs: readonly Readonly<{
                group: string;
                start: import("@pterror/interact-widgets/listbox-groups").i53;
            }>[];
            count: import("@pterror/interact-widgets/tree").i53;
            layout: Readonly<{
                height: number;
            }>;
            start: number;
            end: number;
            width: number;
            multiple: boolean;
            anchor: import("@pterror/interact-behavior/view").ItemId | null;
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/tree").TreeCommand>[];
            focus: import("@pterror/interact-behavior/view").Ref | null;
            now: number;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/tree").i53;
            told: Readonly<{
                tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
            }>;
            columns: readonly string[];
            actions: string | null;
            branchAction: 'toggle' | 'activate';
            cell: import("@pterror/interact-widgets/tree").i32;
            pressed: import("@pterror/interact-widgets/tree").i32;
            menu: Readonly<{
                navigation: Readonly<{
                    active: import("@pterror/interact-behavior/navigation").ItemId | null;
                    asked: import("@pterror/interact-behavior/navigation").i53;
                    last: import("@pterror/interact-behavior/navigation").i53;
                    queue: readonly import("@pterror/interact-behavior/navigation").Queued[];
                    failed: string | null;
                }>;
                selection: Readonly<{
                    multiple: boolean;
                    selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                    mixed: boolean;
                }>;
                chosen: Readonly<{
                    changes: readonly Readonly<{
                        id: import("@pterror/interact-behavior/optimistic").i53;
                        op: Readonly<{
                            type: 'add' | 'remove' | 'replace';
                            items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                        }>;
                    }>[];
                    last: import("@pterror/interact-behavior/optimistic").i53;
                }>;
                shown: Readonly<{
                    items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                    labels: readonly string[];
                    texts: readonly string[];
                    disabled: readonly boolean[];
                    groups: readonly string[];
                    ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                    unique: boolean;
                    moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
                }>;
                count: import("@pterror/interact-widgets/menu").i53;
                selected: readonly import("@pterror/interact-behavior/view").ItemId[];
                waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/menu").MenuCommand>[];
                focus: import("@pterror/interact-behavior/view").Ref | null;
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/menu").i53;
                typeahead: Readonly<{
                    pause: number;
                    prefix: string;
                    until: number;
                    asked: import("@pterror/interact-behavior/typeahead").i53;
                    last: import("@pterror/interact-behavior/typeahead").i53;
                    found: import("@pterror/interact-behavior/typeahead").ItemId | null;
                    failed: string | null;
                }>;
                now: number;
                collection: Readonly<{
                    menus: Readonly<{
                        menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                        opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                        kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                        disabled: Readonly<Record<string, boolean>>;
                        groups: Readonly<Record<string, string>>;
                        groupLabels: Readonly<Record<string, string>>;
                    }>;
                    owner: import("@pterror/interact-behavior/view").ItemId | null;
                }>;
                path: readonly import("@pterror/interact-behavior/view").ItemId[];
                open: boolean;
                bar: boolean;
                reopen: import("@pterror/interact-widgets/menu").i32;
                down: Readonly<{
                    part: string;
                    item: import("@pterror/interact-behavior/view").ItemId | null;
                    open: boolean;
                }> | null;
            }>;
        }>) => readonly import("@pterror/interact-behavior/view").ItemId[];
        failed: (state: Readonly<{
            navigation: Readonly<{
                active: import("@pterror/interact-behavior/navigation").ItemId | null;
                asked: import("@pterror/interact-behavior/navigation").i53;
                last: import("@pterror/interact-behavior/navigation").i53;
                queue: readonly import("@pterror/interact-behavior/navigation").Queued[];
                failed: string | null;
            }>;
            typeahead: Readonly<{
                pause: number;
                prefix: string;
                until: number;
                asked: import("@pterror/interact-behavior/typeahead").i53;
                last: import("@pterror/interact-behavior/typeahead").i53;
                found: import("@pterror/interact-behavior/typeahead").ItemId | null;
                failed: string | null;
            }>;
            ranks: Readonly<{
                start: number;
                end: number;
                count: import("@pterror/interact-behavior/visible-ranks").i53;
                ranks: import("@pterror/interact-behavior/visible-ranks").Ranks;
                asked: import("@pterror/interact-behavior/visible-ranks").i53;
                last: import("@pterror/interact-behavior/visible-ranks").i53;
                failed: string | null;
            }>;
            windowing: Readonly<{
                overscan: import("@pterror/interact-behavior/windowing").i53;
                wanted: import("@pterror/interact-behavior/windowing").Ranks;
                asked: import("@pterror/interact-behavior/windowing").i53;
                held: readonly import("@pterror/interact-behavior/windowing").Placed[];
                parts: readonly import("@pterror/interact-behavior/windowing").ItemsAtValue[];
                tracked: readonly import("@pterror/interact-behavior/windowing").Tracked[];
                drawn: readonly import("@pterror/interact-behavior/windowing").Placed[];
                last: import("@pterror/interact-behavior/windowing").i53;
                failed: string | null;
            }>;
            selection: Readonly<{
                multiple: boolean;
                selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                mixed: boolean;
            }>;
            chosen: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        type: 'add' | 'remove' | 'replace';
                        items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
            selected: readonly import("@pterror/interact-behavior/view").ItemId[];
            expansion: Readonly<{
                multiple: boolean;
                selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                mixed: boolean;
            }>;
            opened: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        type: 'add' | 'remove' | 'replace';
                        items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
            expanded: readonly import("@pterror/interact-behavior/view").ItemId[];
            collapse: Readonly<{
                asked: import("@pterror/interact-behavior/collapse").i53;
                closing: import("@pterror/interact-behavior/collapse").Closing | null;
                queue: readonly import("@pterror/interact-behavior/collapse").Closing[];
                last: import("@pterror/interact-behavior/collapse").i53;
                failed: string | null;
            }>;
            cache: Readonly<{
                roots: readonly import("@pterror/interact-behavior/tree-cache").ItemId[];
                branches: Readonly<Record<string, readonly import("@pterror/interact-behavior/tree-cache").Read[]>>;
                nodes: Readonly<Record<string, readonly import("@pterror/interact-behavior/tree-cache").Held[]>>;
                size: import("@pterror/interact-behavior/tree-cache").i53;
            }>;
            top: Readonly<{
                pages: readonly Readonly<{
                    cursor: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                    items: readonly Readonly<{
                        item: import("@pterror/interact-behavior/tree-cache").ItemId;
                        label: string;
                        branch: boolean;
                        disabled: boolean;
                    }>[];
                    next: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                }>[];
                read: boolean;
                end: boolean;
                asked: import("@pterror/interact-behavior/cursor-pages").i53;
                at: import("@pterror/interact-behavior/cursor-pages").i53;
                count: import("@pterror/interact-behavior/cursor-pages").i53;
                parts: readonly Readonly<{
                    cursor: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                    items: readonly Readonly<{
                        item: import("@pterror/interact-behavior/tree-cache").ItemId;
                        label: string;
                        branch: boolean;
                        disabled: boolean;
                    }>[];
                    next: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                }>[];
                last: import("@pterror/interact-behavior/cursor-pages").i53;
                failed: string | null;
                again: Readonly<{
                    at: import("@pterror/interact-behavior/cursor-pages").i53;
                    count: import("@pterror/interact-behavior/cursor-pages").i53;
                }> | null;
            }>;
            branches: Readonly<Record<string, readonly Readonly<{
                branch: import("@pterror/interact-behavior/view").ItemId;
                pages: import("@pterror/interact-behavior/cursor-pages").CursorPagesState<import("@pterror/interact-behavior/tree-cache").TreeNode>;
            }>[]>>;
            held: readonly import("@pterror/interact-behavior/view").ItemId[];
            reading: readonly Readonly<{
                id: import("@pterror/interact-widgets/tree").i53;
                branch: import("@pterror/interact-behavior/view").ItemId | null;
                inner: import("@pterror/interact-widgets/tree").i53;
            }>[];
            collection: Readonly<{
                roots: readonly import("@pterror/interact-behavior/nested-children").ItemId[];
                children: Readonly<Record<string, readonly import("@pterror/interact-behavior/nested-children").ItemId[]>>;
                labels: Readonly<Record<string, string>>;
                disabled: Readonly<Record<string, boolean>>;
            }>;
            rows: readonly Readonly<{
                item: import("@pterror/interact-behavior/view").ItemId;
                label: string;
                disabled: boolean;
                branch: boolean;
                open: boolean;
                level: import("@pterror/interact-widgets/tree").i32;
                posinset: import("@pterror/interact-widgets/tree").i53;
                setsize: import("@pterror/interact-widgets/tree").i53;
                parent: import("@pterror/interact-behavior/view").ItemId | null;
                tail: boolean;
                bare: boolean;
            }>[];
            shown: Readonly<{
                items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                labels: readonly string[];
                texts: readonly string[];
                disabled: readonly boolean[];
                groups: readonly string[];
                ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                unique: boolean;
                moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
            }>;
            runs: readonly Readonly<{
                group: string;
                start: import("@pterror/interact-widgets/listbox-groups").i53;
            }>[];
            count: import("@pterror/interact-widgets/tree").i53;
            layout: Readonly<{
                height: number;
            }>;
            start: number;
            end: number;
            width: number;
            multiple: boolean;
            anchor: import("@pterror/interact-behavior/view").ItemId | null;
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/tree").TreeCommand>[];
            focus: import("@pterror/interact-behavior/view").Ref | null;
            now: number;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/tree").i53;
            told: Readonly<{
                tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
            }>;
            columns: readonly string[];
            actions: string | null;
            branchAction: 'toggle' | 'activate';
            cell: import("@pterror/interact-widgets/tree").i32;
            pressed: import("@pterror/interact-widgets/tree").i32;
            menu: Readonly<{
                navigation: Readonly<{
                    active: import("@pterror/interact-behavior/navigation").ItemId | null;
                    asked: import("@pterror/interact-behavior/navigation").i53;
                    last: import("@pterror/interact-behavior/navigation").i53;
                    queue: readonly import("@pterror/interact-behavior/navigation").Queued[];
                    failed: string | null;
                }>;
                selection: Readonly<{
                    multiple: boolean;
                    selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                    mixed: boolean;
                }>;
                chosen: Readonly<{
                    changes: readonly Readonly<{
                        id: import("@pterror/interact-behavior/optimistic").i53;
                        op: Readonly<{
                            type: 'add' | 'remove' | 'replace';
                            items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                        }>;
                    }>[];
                    last: import("@pterror/interact-behavior/optimistic").i53;
                }>;
                shown: Readonly<{
                    items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                    labels: readonly string[];
                    texts: readonly string[];
                    disabled: readonly boolean[];
                    groups: readonly string[];
                    ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                    unique: boolean;
                    moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
                }>;
                count: import("@pterror/interact-widgets/menu").i53;
                selected: readonly import("@pterror/interact-behavior/view").ItemId[];
                waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/menu").MenuCommand>[];
                focus: import("@pterror/interact-behavior/view").Ref | null;
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/menu").i53;
                typeahead: Readonly<{
                    pause: number;
                    prefix: string;
                    until: number;
                    asked: import("@pterror/interact-behavior/typeahead").i53;
                    last: import("@pterror/interact-behavior/typeahead").i53;
                    found: import("@pterror/interact-behavior/typeahead").ItemId | null;
                    failed: string | null;
                }>;
                now: number;
                collection: Readonly<{
                    menus: Readonly<{
                        menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                        opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                        kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                        disabled: Readonly<Record<string, boolean>>;
                        groups: Readonly<Record<string, string>>;
                        groupLabels: Readonly<Record<string, string>>;
                    }>;
                    owner: import("@pterror/interact-behavior/view").ItemId | null;
                }>;
                path: readonly import("@pterror/interact-behavior/view").ItemId[];
                open: boolean;
                bar: boolean;
                reopen: import("@pterror/interact-widgets/menu").i32;
                down: Readonly<{
                    part: string;
                    item: import("@pterror/interact-behavior/view").ItemId | null;
                    open: boolean;
                }> | null;
            }>;
        }>) => string | null;
        selected: (state: Readonly<{
            navigation: Readonly<{
                active: import("@pterror/interact-behavior/navigation").ItemId | null;
                asked: import("@pterror/interact-behavior/navigation").i53;
                last: import("@pterror/interact-behavior/navigation").i53;
                queue: readonly import("@pterror/interact-behavior/navigation").Queued[];
                failed: string | null;
            }>;
            typeahead: Readonly<{
                pause: number;
                prefix: string;
                until: number;
                asked: import("@pterror/interact-behavior/typeahead").i53;
                last: import("@pterror/interact-behavior/typeahead").i53;
                found: import("@pterror/interact-behavior/typeahead").ItemId | null;
                failed: string | null;
            }>;
            ranks: Readonly<{
                start: number;
                end: number;
                count: import("@pterror/interact-behavior/visible-ranks").i53;
                ranks: import("@pterror/interact-behavior/visible-ranks").Ranks;
                asked: import("@pterror/interact-behavior/visible-ranks").i53;
                last: import("@pterror/interact-behavior/visible-ranks").i53;
                failed: string | null;
            }>;
            windowing: Readonly<{
                overscan: import("@pterror/interact-behavior/windowing").i53;
                wanted: import("@pterror/interact-behavior/windowing").Ranks;
                asked: import("@pterror/interact-behavior/windowing").i53;
                held: readonly import("@pterror/interact-behavior/windowing").Placed[];
                parts: readonly import("@pterror/interact-behavior/windowing").ItemsAtValue[];
                tracked: readonly import("@pterror/interact-behavior/windowing").Tracked[];
                drawn: readonly import("@pterror/interact-behavior/windowing").Placed[];
                last: import("@pterror/interact-behavior/windowing").i53;
                failed: string | null;
            }>;
            selection: Readonly<{
                multiple: boolean;
                selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                mixed: boolean;
            }>;
            chosen: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        type: 'add' | 'remove' | 'replace';
                        items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
            selected: readonly import("@pterror/interact-behavior/view").ItemId[];
            expansion: Readonly<{
                multiple: boolean;
                selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                mixed: boolean;
            }>;
            opened: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        type: 'add' | 'remove' | 'replace';
                        items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
            expanded: readonly import("@pterror/interact-behavior/view").ItemId[];
            collapse: Readonly<{
                asked: import("@pterror/interact-behavior/collapse").i53;
                closing: import("@pterror/interact-behavior/collapse").Closing | null;
                queue: readonly import("@pterror/interact-behavior/collapse").Closing[];
                last: import("@pterror/interact-behavior/collapse").i53;
                failed: string | null;
            }>;
            cache: Readonly<{
                roots: readonly import("@pterror/interact-behavior/tree-cache").ItemId[];
                branches: Readonly<Record<string, readonly import("@pterror/interact-behavior/tree-cache").Read[]>>;
                nodes: Readonly<Record<string, readonly import("@pterror/interact-behavior/tree-cache").Held[]>>;
                size: import("@pterror/interact-behavior/tree-cache").i53;
            }>;
            top: Readonly<{
                pages: readonly Readonly<{
                    cursor: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                    items: readonly Readonly<{
                        item: import("@pterror/interact-behavior/tree-cache").ItemId;
                        label: string;
                        branch: boolean;
                        disabled: boolean;
                    }>[];
                    next: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                }>[];
                read: boolean;
                end: boolean;
                asked: import("@pterror/interact-behavior/cursor-pages").i53;
                at: import("@pterror/interact-behavior/cursor-pages").i53;
                count: import("@pterror/interact-behavior/cursor-pages").i53;
                parts: readonly Readonly<{
                    cursor: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                    items: readonly Readonly<{
                        item: import("@pterror/interact-behavior/tree-cache").ItemId;
                        label: string;
                        branch: boolean;
                        disabled: boolean;
                    }>[];
                    next: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                }>[];
                last: import("@pterror/interact-behavior/cursor-pages").i53;
                failed: string | null;
                again: Readonly<{
                    at: import("@pterror/interact-behavior/cursor-pages").i53;
                    count: import("@pterror/interact-behavior/cursor-pages").i53;
                }> | null;
            }>;
            branches: Readonly<Record<string, readonly Readonly<{
                branch: import("@pterror/interact-behavior/view").ItemId;
                pages: import("@pterror/interact-behavior/cursor-pages").CursorPagesState<import("@pterror/interact-behavior/tree-cache").TreeNode>;
            }>[]>>;
            held: readonly import("@pterror/interact-behavior/view").ItemId[];
            reading: readonly Readonly<{
                id: import("@pterror/interact-widgets/tree").i53;
                branch: import("@pterror/interact-behavior/view").ItemId | null;
                inner: import("@pterror/interact-widgets/tree").i53;
            }>[];
            collection: Readonly<{
                roots: readonly import("@pterror/interact-behavior/nested-children").ItemId[];
                children: Readonly<Record<string, readonly import("@pterror/interact-behavior/nested-children").ItemId[]>>;
                labels: Readonly<Record<string, string>>;
                disabled: Readonly<Record<string, boolean>>;
            }>;
            rows: readonly Readonly<{
                item: import("@pterror/interact-behavior/view").ItemId;
                label: string;
                disabled: boolean;
                branch: boolean;
                open: boolean;
                level: import("@pterror/interact-widgets/tree").i32;
                posinset: import("@pterror/interact-widgets/tree").i53;
                setsize: import("@pterror/interact-widgets/tree").i53;
                parent: import("@pterror/interact-behavior/view").ItemId | null;
                tail: boolean;
                bare: boolean;
            }>[];
            shown: Readonly<{
                items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                labels: readonly string[];
                texts: readonly string[];
                disabled: readonly boolean[];
                groups: readonly string[];
                ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                unique: boolean;
                moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
            }>;
            runs: readonly Readonly<{
                group: string;
                start: import("@pterror/interact-widgets/listbox-groups").i53;
            }>[];
            count: import("@pterror/interact-widgets/tree").i53;
            layout: Readonly<{
                height: number;
            }>;
            start: number;
            end: number;
            width: number;
            multiple: boolean;
            anchor: import("@pterror/interact-behavior/view").ItemId | null;
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/tree").TreeCommand>[];
            focus: import("@pterror/interact-behavior/view").Ref | null;
            now: number;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/tree").i53;
            told: Readonly<{
                tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
            }>;
            columns: readonly string[];
            actions: string | null;
            branchAction: 'toggle' | 'activate';
            cell: import("@pterror/interact-widgets/tree").i32;
            pressed: import("@pterror/interact-widgets/tree").i32;
            menu: Readonly<{
                navigation: Readonly<{
                    active: import("@pterror/interact-behavior/navigation").ItemId | null;
                    asked: import("@pterror/interact-behavior/navigation").i53;
                    last: import("@pterror/interact-behavior/navigation").i53;
                    queue: readonly import("@pterror/interact-behavior/navigation").Queued[];
                    failed: string | null;
                }>;
                selection: Readonly<{
                    multiple: boolean;
                    selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                    mixed: boolean;
                }>;
                chosen: Readonly<{
                    changes: readonly Readonly<{
                        id: import("@pterror/interact-behavior/optimistic").i53;
                        op: Readonly<{
                            type: 'add' | 'remove' | 'replace';
                            items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                        }>;
                    }>[];
                    last: import("@pterror/interact-behavior/optimistic").i53;
                }>;
                shown: Readonly<{
                    items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                    labels: readonly string[];
                    texts: readonly string[];
                    disabled: readonly boolean[];
                    groups: readonly string[];
                    ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                    unique: boolean;
                    moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
                }>;
                count: import("@pterror/interact-widgets/menu").i53;
                selected: readonly import("@pterror/interact-behavior/view").ItemId[];
                waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/menu").MenuCommand>[];
                focus: import("@pterror/interact-behavior/view").Ref | null;
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/menu").i53;
                typeahead: Readonly<{
                    pause: number;
                    prefix: string;
                    until: number;
                    asked: import("@pterror/interact-behavior/typeahead").i53;
                    last: import("@pterror/interact-behavior/typeahead").i53;
                    found: import("@pterror/interact-behavior/typeahead").ItemId | null;
                    failed: string | null;
                }>;
                now: number;
                collection: Readonly<{
                    menus: Readonly<{
                        menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                        opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                        kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                        disabled: Readonly<Record<string, boolean>>;
                        groups: Readonly<Record<string, string>>;
                        groupLabels: Readonly<Record<string, string>>;
                    }>;
                    owner: import("@pterror/interact-behavior/view").ItemId | null;
                }>;
                path: readonly import("@pterror/interact-behavior/view").ItemId[];
                open: boolean;
                bar: boolean;
                reopen: import("@pterror/interact-widgets/menu").i32;
                down: Readonly<{
                    part: string;
                    item: import("@pterror/interact-behavior/view").ItemId | null;
                    open: boolean;
                }> | null;
            }>;
        }>) => readonly import("@pterror/interact-behavior/view").ItemId[];
        shown: (state: Readonly<{
            navigation: Readonly<{
                active: import("@pterror/interact-behavior/navigation").ItemId | null;
                asked: import("@pterror/interact-behavior/navigation").i53;
                last: import("@pterror/interact-behavior/navigation").i53;
                queue: readonly import("@pterror/interact-behavior/navigation").Queued[];
                failed: string | null;
            }>;
            typeahead: Readonly<{
                pause: number;
                prefix: string;
                until: number;
                asked: import("@pterror/interact-behavior/typeahead").i53;
                last: import("@pterror/interact-behavior/typeahead").i53;
                found: import("@pterror/interact-behavior/typeahead").ItemId | null;
                failed: string | null;
            }>;
            ranks: Readonly<{
                start: number;
                end: number;
                count: import("@pterror/interact-behavior/visible-ranks").i53;
                ranks: import("@pterror/interact-behavior/visible-ranks").Ranks;
                asked: import("@pterror/interact-behavior/visible-ranks").i53;
                last: import("@pterror/interact-behavior/visible-ranks").i53;
                failed: string | null;
            }>;
            windowing: Readonly<{
                overscan: import("@pterror/interact-behavior/windowing").i53;
                wanted: import("@pterror/interact-behavior/windowing").Ranks;
                asked: import("@pterror/interact-behavior/windowing").i53;
                held: readonly import("@pterror/interact-behavior/windowing").Placed[];
                parts: readonly import("@pterror/interact-behavior/windowing").ItemsAtValue[];
                tracked: readonly import("@pterror/interact-behavior/windowing").Tracked[];
                drawn: readonly import("@pterror/interact-behavior/windowing").Placed[];
                last: import("@pterror/interact-behavior/windowing").i53;
                failed: string | null;
            }>;
            selection: Readonly<{
                multiple: boolean;
                selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                mixed: boolean;
            }>;
            chosen: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        type: 'add' | 'remove' | 'replace';
                        items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
            selected: readonly import("@pterror/interact-behavior/view").ItemId[];
            expansion: Readonly<{
                multiple: boolean;
                selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                mixed: boolean;
            }>;
            opened: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        type: 'add' | 'remove' | 'replace';
                        items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
            expanded: readonly import("@pterror/interact-behavior/view").ItemId[];
            collapse: Readonly<{
                asked: import("@pterror/interact-behavior/collapse").i53;
                closing: import("@pterror/interact-behavior/collapse").Closing | null;
                queue: readonly import("@pterror/interact-behavior/collapse").Closing[];
                last: import("@pterror/interact-behavior/collapse").i53;
                failed: string | null;
            }>;
            cache: Readonly<{
                roots: readonly import("@pterror/interact-behavior/tree-cache").ItemId[];
                branches: Readonly<Record<string, readonly import("@pterror/interact-behavior/tree-cache").Read[]>>;
                nodes: Readonly<Record<string, readonly import("@pterror/interact-behavior/tree-cache").Held[]>>;
                size: import("@pterror/interact-behavior/tree-cache").i53;
            }>;
            top: Readonly<{
                pages: readonly Readonly<{
                    cursor: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                    items: readonly Readonly<{
                        item: import("@pterror/interact-behavior/tree-cache").ItemId;
                        label: string;
                        branch: boolean;
                        disabled: boolean;
                    }>[];
                    next: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                }>[];
                read: boolean;
                end: boolean;
                asked: import("@pterror/interact-behavior/cursor-pages").i53;
                at: import("@pterror/interact-behavior/cursor-pages").i53;
                count: import("@pterror/interact-behavior/cursor-pages").i53;
                parts: readonly Readonly<{
                    cursor: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                    items: readonly Readonly<{
                        item: import("@pterror/interact-behavior/tree-cache").ItemId;
                        label: string;
                        branch: boolean;
                        disabled: boolean;
                    }>[];
                    next: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                }>[];
                last: import("@pterror/interact-behavior/cursor-pages").i53;
                failed: string | null;
                again: Readonly<{
                    at: import("@pterror/interact-behavior/cursor-pages").i53;
                    count: import("@pterror/interact-behavior/cursor-pages").i53;
                }> | null;
            }>;
            branches: Readonly<Record<string, readonly Readonly<{
                branch: import("@pterror/interact-behavior/view").ItemId;
                pages: import("@pterror/interact-behavior/cursor-pages").CursorPagesState<import("@pterror/interact-behavior/tree-cache").TreeNode>;
            }>[]>>;
            held: readonly import("@pterror/interact-behavior/view").ItemId[];
            reading: readonly Readonly<{
                id: import("@pterror/interact-widgets/tree").i53;
                branch: import("@pterror/interact-behavior/view").ItemId | null;
                inner: import("@pterror/interact-widgets/tree").i53;
            }>[];
            collection: Readonly<{
                roots: readonly import("@pterror/interact-behavior/nested-children").ItemId[];
                children: Readonly<Record<string, readonly import("@pterror/interact-behavior/nested-children").ItemId[]>>;
                labels: Readonly<Record<string, string>>;
                disabled: Readonly<Record<string, boolean>>;
            }>;
            rows: readonly Readonly<{
                item: import("@pterror/interact-behavior/view").ItemId;
                label: string;
                disabled: boolean;
                branch: boolean;
                open: boolean;
                level: import("@pterror/interact-widgets/tree").i32;
                posinset: import("@pterror/interact-widgets/tree").i53;
                setsize: import("@pterror/interact-widgets/tree").i53;
                parent: import("@pterror/interact-behavior/view").ItemId | null;
                tail: boolean;
                bare: boolean;
            }>[];
            shown: Readonly<{
                items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                labels: readonly string[];
                texts: readonly string[];
                disabled: readonly boolean[];
                groups: readonly string[];
                ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                unique: boolean;
                moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
            }>;
            runs: readonly Readonly<{
                group: string;
                start: import("@pterror/interact-widgets/listbox-groups").i53;
            }>[];
            count: import("@pterror/interact-widgets/tree").i53;
            layout: Readonly<{
                height: number;
            }>;
            start: number;
            end: number;
            width: number;
            multiple: boolean;
            anchor: import("@pterror/interact-behavior/view").ItemId | null;
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/tree").TreeCommand>[];
            focus: import("@pterror/interact-behavior/view").Ref | null;
            now: number;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/tree").i53;
            told: Readonly<{
                tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
            }>;
            columns: readonly string[];
            actions: string | null;
            branchAction: 'toggle' | 'activate';
            cell: import("@pterror/interact-widgets/tree").i32;
            pressed: import("@pterror/interact-widgets/tree").i32;
            menu: Readonly<{
                navigation: Readonly<{
                    active: import("@pterror/interact-behavior/navigation").ItemId | null;
                    asked: import("@pterror/interact-behavior/navigation").i53;
                    last: import("@pterror/interact-behavior/navigation").i53;
                    queue: readonly import("@pterror/interact-behavior/navigation").Queued[];
                    failed: string | null;
                }>;
                selection: Readonly<{
                    multiple: boolean;
                    selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                    mixed: boolean;
                }>;
                chosen: Readonly<{
                    changes: readonly Readonly<{
                        id: import("@pterror/interact-behavior/optimistic").i53;
                        op: Readonly<{
                            type: 'add' | 'remove' | 'replace';
                            items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                        }>;
                    }>[];
                    last: import("@pterror/interact-behavior/optimistic").i53;
                }>;
                shown: Readonly<{
                    items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                    labels: readonly string[];
                    texts: readonly string[];
                    disabled: readonly boolean[];
                    groups: readonly string[];
                    ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                    unique: boolean;
                    moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
                }>;
                count: import("@pterror/interact-widgets/menu").i53;
                selected: readonly import("@pterror/interact-behavior/view").ItemId[];
                waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/menu").MenuCommand>[];
                focus: import("@pterror/interact-behavior/view").Ref | null;
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/menu").i53;
                typeahead: Readonly<{
                    pause: number;
                    prefix: string;
                    until: number;
                    asked: import("@pterror/interact-behavior/typeahead").i53;
                    last: import("@pterror/interact-behavior/typeahead").i53;
                    found: import("@pterror/interact-behavior/typeahead").ItemId | null;
                    failed: string | null;
                }>;
                now: number;
                collection: Readonly<{
                    menus: Readonly<{
                        menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                        opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                        kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                        disabled: Readonly<Record<string, boolean>>;
                        groups: Readonly<Record<string, string>>;
                        groupLabels: Readonly<Record<string, string>>;
                    }>;
                    owner: import("@pterror/interact-behavior/view").ItemId | null;
                }>;
                path: readonly import("@pterror/interact-behavior/view").ItemId[];
                open: boolean;
                bar: boolean;
                reopen: import("@pterror/interact-widgets/menu").i32;
                down: Readonly<{
                    part: string;
                    item: import("@pterror/interact-behavior/view").ItemId | null;
                    open: boolean;
                }> | null;
            }>;
        }>) => readonly import("@pterror/interact-behavior/view").ItemId[];
        typing: (state: Readonly<{
            navigation: Readonly<{
                active: import("@pterror/interact-behavior/navigation").ItemId | null;
                asked: import("@pterror/interact-behavior/navigation").i53;
                last: import("@pterror/interact-behavior/navigation").i53;
                queue: readonly import("@pterror/interact-behavior/navigation").Queued[];
                failed: string | null;
            }>;
            typeahead: Readonly<{
                pause: number;
                prefix: string;
                until: number;
                asked: import("@pterror/interact-behavior/typeahead").i53;
                last: import("@pterror/interact-behavior/typeahead").i53;
                found: import("@pterror/interact-behavior/typeahead").ItemId | null;
                failed: string | null;
            }>;
            ranks: Readonly<{
                start: number;
                end: number;
                count: import("@pterror/interact-behavior/visible-ranks").i53;
                ranks: import("@pterror/interact-behavior/visible-ranks").Ranks;
                asked: import("@pterror/interact-behavior/visible-ranks").i53;
                last: import("@pterror/interact-behavior/visible-ranks").i53;
                failed: string | null;
            }>;
            windowing: Readonly<{
                overscan: import("@pterror/interact-behavior/windowing").i53;
                wanted: import("@pterror/interact-behavior/windowing").Ranks;
                asked: import("@pterror/interact-behavior/windowing").i53;
                held: readonly import("@pterror/interact-behavior/windowing").Placed[];
                parts: readonly import("@pterror/interact-behavior/windowing").ItemsAtValue[];
                tracked: readonly import("@pterror/interact-behavior/windowing").Tracked[];
                drawn: readonly import("@pterror/interact-behavior/windowing").Placed[];
                last: import("@pterror/interact-behavior/windowing").i53;
                failed: string | null;
            }>;
            selection: Readonly<{
                multiple: boolean;
                selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                mixed: boolean;
            }>;
            chosen: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        type: 'add' | 'remove' | 'replace';
                        items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
            selected: readonly import("@pterror/interact-behavior/view").ItemId[];
            expansion: Readonly<{
                multiple: boolean;
                selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                mixed: boolean;
            }>;
            opened: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        type: 'add' | 'remove' | 'replace';
                        items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
            expanded: readonly import("@pterror/interact-behavior/view").ItemId[];
            collapse: Readonly<{
                asked: import("@pterror/interact-behavior/collapse").i53;
                closing: import("@pterror/interact-behavior/collapse").Closing | null;
                queue: readonly import("@pterror/interact-behavior/collapse").Closing[];
                last: import("@pterror/interact-behavior/collapse").i53;
                failed: string | null;
            }>;
            cache: Readonly<{
                roots: readonly import("@pterror/interact-behavior/tree-cache").ItemId[];
                branches: Readonly<Record<string, readonly import("@pterror/interact-behavior/tree-cache").Read[]>>;
                nodes: Readonly<Record<string, readonly import("@pterror/interact-behavior/tree-cache").Held[]>>;
                size: import("@pterror/interact-behavior/tree-cache").i53;
            }>;
            top: Readonly<{
                pages: readonly Readonly<{
                    cursor: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                    items: readonly Readonly<{
                        item: import("@pterror/interact-behavior/tree-cache").ItemId;
                        label: string;
                        branch: boolean;
                        disabled: boolean;
                    }>[];
                    next: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                }>[];
                read: boolean;
                end: boolean;
                asked: import("@pterror/interact-behavior/cursor-pages").i53;
                at: import("@pterror/interact-behavior/cursor-pages").i53;
                count: import("@pterror/interact-behavior/cursor-pages").i53;
                parts: readonly Readonly<{
                    cursor: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                    items: readonly Readonly<{
                        item: import("@pterror/interact-behavior/tree-cache").ItemId;
                        label: string;
                        branch: boolean;
                        disabled: boolean;
                    }>[];
                    next: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                }>[];
                last: import("@pterror/interact-behavior/cursor-pages").i53;
                failed: string | null;
                again: Readonly<{
                    at: import("@pterror/interact-behavior/cursor-pages").i53;
                    count: import("@pterror/interact-behavior/cursor-pages").i53;
                }> | null;
            }>;
            branches: Readonly<Record<string, readonly Readonly<{
                branch: import("@pterror/interact-behavior/view").ItemId;
                pages: import("@pterror/interact-behavior/cursor-pages").CursorPagesState<import("@pterror/interact-behavior/tree-cache").TreeNode>;
            }>[]>>;
            held: readonly import("@pterror/interact-behavior/view").ItemId[];
            reading: readonly Readonly<{
                id: import("@pterror/interact-widgets/tree").i53;
                branch: import("@pterror/interact-behavior/view").ItemId | null;
                inner: import("@pterror/interact-widgets/tree").i53;
            }>[];
            collection: Readonly<{
                roots: readonly import("@pterror/interact-behavior/nested-children").ItemId[];
                children: Readonly<Record<string, readonly import("@pterror/interact-behavior/nested-children").ItemId[]>>;
                labels: Readonly<Record<string, string>>;
                disabled: Readonly<Record<string, boolean>>;
            }>;
            rows: readonly Readonly<{
                item: import("@pterror/interact-behavior/view").ItemId;
                label: string;
                disabled: boolean;
                branch: boolean;
                open: boolean;
                level: import("@pterror/interact-widgets/tree").i32;
                posinset: import("@pterror/interact-widgets/tree").i53;
                setsize: import("@pterror/interact-widgets/tree").i53;
                parent: import("@pterror/interact-behavior/view").ItemId | null;
                tail: boolean;
                bare: boolean;
            }>[];
            shown: Readonly<{
                items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                labels: readonly string[];
                texts: readonly string[];
                disabled: readonly boolean[];
                groups: readonly string[];
                ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                unique: boolean;
                moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
            }>;
            runs: readonly Readonly<{
                group: string;
                start: import("@pterror/interact-widgets/listbox-groups").i53;
            }>[];
            count: import("@pterror/interact-widgets/tree").i53;
            layout: Readonly<{
                height: number;
            }>;
            start: number;
            end: number;
            width: number;
            multiple: boolean;
            anchor: import("@pterror/interact-behavior/view").ItemId | null;
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/tree").TreeCommand>[];
            focus: import("@pterror/interact-behavior/view").Ref | null;
            now: number;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/tree").i53;
            told: Readonly<{
                tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
            }>;
            columns: readonly string[];
            actions: string | null;
            branchAction: 'toggle' | 'activate';
            cell: import("@pterror/interact-widgets/tree").i32;
            pressed: import("@pterror/interact-widgets/tree").i32;
            menu: Readonly<{
                navigation: Readonly<{
                    active: import("@pterror/interact-behavior/navigation").ItemId | null;
                    asked: import("@pterror/interact-behavior/navigation").i53;
                    last: import("@pterror/interact-behavior/navigation").i53;
                    queue: readonly import("@pterror/interact-behavior/navigation").Queued[];
                    failed: string | null;
                }>;
                selection: Readonly<{
                    multiple: boolean;
                    selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                    mixed: boolean;
                }>;
                chosen: Readonly<{
                    changes: readonly Readonly<{
                        id: import("@pterror/interact-behavior/optimistic").i53;
                        op: Readonly<{
                            type: 'add' | 'remove' | 'replace';
                            items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                        }>;
                    }>[];
                    last: import("@pterror/interact-behavior/optimistic").i53;
                }>;
                shown: Readonly<{
                    items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                    labels: readonly string[];
                    texts: readonly string[];
                    disabled: readonly boolean[];
                    groups: readonly string[];
                    ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                    unique: boolean;
                    moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
                }>;
                count: import("@pterror/interact-widgets/menu").i53;
                selected: readonly import("@pterror/interact-behavior/view").ItemId[];
                waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/menu").MenuCommand>[];
                focus: import("@pterror/interact-behavior/view").Ref | null;
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/menu").i53;
                typeahead: Readonly<{
                    pause: number;
                    prefix: string;
                    until: number;
                    asked: import("@pterror/interact-behavior/typeahead").i53;
                    last: import("@pterror/interact-behavior/typeahead").i53;
                    found: import("@pterror/interact-behavior/typeahead").ItemId | null;
                    failed: string | null;
                }>;
                now: number;
                collection: Readonly<{
                    menus: Readonly<{
                        menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                        opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                        kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                        disabled: Readonly<Record<string, boolean>>;
                        groups: Readonly<Record<string, string>>;
                        groupLabels: Readonly<Record<string, string>>;
                    }>;
                    owner: import("@pterror/interact-behavior/view").ItemId | null;
                }>;
                path: readonly import("@pterror/interact-behavior/view").ItemId[];
                open: boolean;
                bar: boolean;
                reopen: import("@pterror/interact-widgets/menu").i32;
                down: Readonly<{
                    part: string;
                    item: import("@pterror/interact-behavior/view").ItemId | null;
                    open: boolean;
                }> | null;
            }>;
        }>) => boolean;
        checked: (state: Readonly<{
            navigation: Readonly<{
                active: import("@pterror/interact-behavior/navigation").ItemId | null;
                asked: import("@pterror/interact-behavior/navigation").i53;
                last: import("@pterror/interact-behavior/navigation").i53;
                queue: readonly import("@pterror/interact-behavior/navigation").Queued[];
                failed: string | null;
            }>;
            typeahead: Readonly<{
                pause: number;
                prefix: string;
                until: number;
                asked: import("@pterror/interact-behavior/typeahead").i53;
                last: import("@pterror/interact-behavior/typeahead").i53;
                found: import("@pterror/interact-behavior/typeahead").ItemId | null;
                failed: string | null;
            }>;
            ranks: Readonly<{
                start: number;
                end: number;
                count: import("@pterror/interact-behavior/visible-ranks").i53;
                ranks: import("@pterror/interact-behavior/visible-ranks").Ranks;
                asked: import("@pterror/interact-behavior/visible-ranks").i53;
                last: import("@pterror/interact-behavior/visible-ranks").i53;
                failed: string | null;
            }>;
            windowing: Readonly<{
                overscan: import("@pterror/interact-behavior/windowing").i53;
                wanted: import("@pterror/interact-behavior/windowing").Ranks;
                asked: import("@pterror/interact-behavior/windowing").i53;
                held: readonly import("@pterror/interact-behavior/windowing").Placed[];
                parts: readonly import("@pterror/interact-behavior/windowing").ItemsAtValue[];
                tracked: readonly import("@pterror/interact-behavior/windowing").Tracked[];
                drawn: readonly import("@pterror/interact-behavior/windowing").Placed[];
                last: import("@pterror/interact-behavior/windowing").i53;
                failed: string | null;
            }>;
            selection: Readonly<{
                multiple: boolean;
                selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                mixed: boolean;
            }>;
            chosen: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        type: 'add' | 'remove' | 'replace';
                        items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
            selected: readonly import("@pterror/interact-behavior/view").ItemId[];
            expansion: Readonly<{
                multiple: boolean;
                selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                mixed: boolean;
            }>;
            opened: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        type: 'add' | 'remove' | 'replace';
                        items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
            expanded: readonly import("@pterror/interact-behavior/view").ItemId[];
            collapse: Readonly<{
                asked: import("@pterror/interact-behavior/collapse").i53;
                closing: import("@pterror/interact-behavior/collapse").Closing | null;
                queue: readonly import("@pterror/interact-behavior/collapse").Closing[];
                last: import("@pterror/interact-behavior/collapse").i53;
                failed: string | null;
            }>;
            cache: Readonly<{
                roots: readonly import("@pterror/interact-behavior/tree-cache").ItemId[];
                branches: Readonly<Record<string, readonly import("@pterror/interact-behavior/tree-cache").Read[]>>;
                nodes: Readonly<Record<string, readonly import("@pterror/interact-behavior/tree-cache").Held[]>>;
                size: import("@pterror/interact-behavior/tree-cache").i53;
            }>;
            top: Readonly<{
                pages: readonly Readonly<{
                    cursor: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                    items: readonly Readonly<{
                        item: import("@pterror/interact-behavior/tree-cache").ItemId;
                        label: string;
                        branch: boolean;
                        disabled: boolean;
                    }>[];
                    next: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                }>[];
                read: boolean;
                end: boolean;
                asked: import("@pterror/interact-behavior/cursor-pages").i53;
                at: import("@pterror/interact-behavior/cursor-pages").i53;
                count: import("@pterror/interact-behavior/cursor-pages").i53;
                parts: readonly Readonly<{
                    cursor: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                    items: readonly Readonly<{
                        item: import("@pterror/interact-behavior/tree-cache").ItemId;
                        label: string;
                        branch: boolean;
                        disabled: boolean;
                    }>[];
                    next: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                }>[];
                last: import("@pterror/interact-behavior/cursor-pages").i53;
                failed: string | null;
                again: Readonly<{
                    at: import("@pterror/interact-behavior/cursor-pages").i53;
                    count: import("@pterror/interact-behavior/cursor-pages").i53;
                }> | null;
            }>;
            branches: Readonly<Record<string, readonly Readonly<{
                branch: import("@pterror/interact-behavior/view").ItemId;
                pages: import("@pterror/interact-behavior/cursor-pages").CursorPagesState<import("@pterror/interact-behavior/tree-cache").TreeNode>;
            }>[]>>;
            held: readonly import("@pterror/interact-behavior/view").ItemId[];
            reading: readonly Readonly<{
                id: import("@pterror/interact-widgets/tree").i53;
                branch: import("@pterror/interact-behavior/view").ItemId | null;
                inner: import("@pterror/interact-widgets/tree").i53;
            }>[];
            collection: Readonly<{
                roots: readonly import("@pterror/interact-behavior/nested-children").ItemId[];
                children: Readonly<Record<string, readonly import("@pterror/interact-behavior/nested-children").ItemId[]>>;
                labels: Readonly<Record<string, string>>;
                disabled: Readonly<Record<string, boolean>>;
            }>;
            rows: readonly Readonly<{
                item: import("@pterror/interact-behavior/view").ItemId;
                label: string;
                disabled: boolean;
                branch: boolean;
                open: boolean;
                level: import("@pterror/interact-widgets/tree").i32;
                posinset: import("@pterror/interact-widgets/tree").i53;
                setsize: import("@pterror/interact-widgets/tree").i53;
                parent: import("@pterror/interact-behavior/view").ItemId | null;
                tail: boolean;
                bare: boolean;
            }>[];
            shown: Readonly<{
                items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                labels: readonly string[];
                texts: readonly string[];
                disabled: readonly boolean[];
                groups: readonly string[];
                ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                unique: boolean;
                moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
            }>;
            runs: readonly Readonly<{
                group: string;
                start: import("@pterror/interact-widgets/listbox-groups").i53;
            }>[];
            count: import("@pterror/interact-widgets/tree").i53;
            layout: Readonly<{
                height: number;
            }>;
            start: number;
            end: number;
            width: number;
            multiple: boolean;
            anchor: import("@pterror/interact-behavior/view").ItemId | null;
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/tree").TreeCommand>[];
            focus: import("@pterror/interact-behavior/view").Ref | null;
            now: number;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/tree").i53;
            told: Readonly<{
                tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
            }>;
            columns: readonly string[];
            actions: string | null;
            branchAction: 'toggle' | 'activate';
            cell: import("@pterror/interact-widgets/tree").i32;
            pressed: import("@pterror/interact-widgets/tree").i32;
            menu: Readonly<{
                navigation: Readonly<{
                    active: import("@pterror/interact-behavior/navigation").ItemId | null;
                    asked: import("@pterror/interact-behavior/navigation").i53;
                    last: import("@pterror/interact-behavior/navigation").i53;
                    queue: readonly import("@pterror/interact-behavior/navigation").Queued[];
                    failed: string | null;
                }>;
                selection: Readonly<{
                    multiple: boolean;
                    selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                    mixed: boolean;
                }>;
                chosen: Readonly<{
                    changes: readonly Readonly<{
                        id: import("@pterror/interact-behavior/optimistic").i53;
                        op: Readonly<{
                            type: 'add' | 'remove' | 'replace';
                            items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                        }>;
                    }>[];
                    last: import("@pterror/interact-behavior/optimistic").i53;
                }>;
                shown: Readonly<{
                    items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                    labels: readonly string[];
                    texts: readonly string[];
                    disabled: readonly boolean[];
                    groups: readonly string[];
                    ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                    unique: boolean;
                    moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
                }>;
                count: import("@pterror/interact-widgets/menu").i53;
                selected: readonly import("@pterror/interact-behavior/view").ItemId[];
                waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/menu").MenuCommand>[];
                focus: import("@pterror/interact-behavior/view").Ref | null;
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/menu").i53;
                typeahead: Readonly<{
                    pause: number;
                    prefix: string;
                    until: number;
                    asked: import("@pterror/interact-behavior/typeahead").i53;
                    last: import("@pterror/interact-behavior/typeahead").i53;
                    found: import("@pterror/interact-behavior/typeahead").ItemId | null;
                    failed: string | null;
                }>;
                now: number;
                collection: Readonly<{
                    menus: Readonly<{
                        menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                        opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                        kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                        disabled: Readonly<Record<string, boolean>>;
                        groups: Readonly<Record<string, string>>;
                        groupLabels: Readonly<Record<string, string>>;
                    }>;
                    owner: import("@pterror/interact-behavior/view").ItemId | null;
                }>;
                path: readonly import("@pterror/interact-behavior/view").ItemId[];
                open: boolean;
                bar: boolean;
                reopen: import("@pterror/interact-widgets/menu").i32;
                down: Readonly<{
                    part: string;
                    item: import("@pterror/interact-behavior/view").ItemId | null;
                    open: boolean;
                }> | null;
            }>;
        }>) => readonly import("@pterror/interact-behavior/view").ItemId[];
        menuShown: (state: Readonly<{
            navigation: Readonly<{
                active: import("@pterror/interact-behavior/navigation").ItemId | null;
                asked: import("@pterror/interact-behavior/navigation").i53;
                last: import("@pterror/interact-behavior/navigation").i53;
                queue: readonly import("@pterror/interact-behavior/navigation").Queued[];
                failed: string | null;
            }>;
            typeahead: Readonly<{
                pause: number;
                prefix: string;
                until: number;
                asked: import("@pterror/interact-behavior/typeahead").i53;
                last: import("@pterror/interact-behavior/typeahead").i53;
                found: import("@pterror/interact-behavior/typeahead").ItemId | null;
                failed: string | null;
            }>;
            ranks: Readonly<{
                start: number;
                end: number;
                count: import("@pterror/interact-behavior/visible-ranks").i53;
                ranks: import("@pterror/interact-behavior/visible-ranks").Ranks;
                asked: import("@pterror/interact-behavior/visible-ranks").i53;
                last: import("@pterror/interact-behavior/visible-ranks").i53;
                failed: string | null;
            }>;
            windowing: Readonly<{
                overscan: import("@pterror/interact-behavior/windowing").i53;
                wanted: import("@pterror/interact-behavior/windowing").Ranks;
                asked: import("@pterror/interact-behavior/windowing").i53;
                held: readonly import("@pterror/interact-behavior/windowing").Placed[];
                parts: readonly import("@pterror/interact-behavior/windowing").ItemsAtValue[];
                tracked: readonly import("@pterror/interact-behavior/windowing").Tracked[];
                drawn: readonly import("@pterror/interact-behavior/windowing").Placed[];
                last: import("@pterror/interact-behavior/windowing").i53;
                failed: string | null;
            }>;
            selection: Readonly<{
                multiple: boolean;
                selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                mixed: boolean;
            }>;
            chosen: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        type: 'add' | 'remove' | 'replace';
                        items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
            selected: readonly import("@pterror/interact-behavior/view").ItemId[];
            expansion: Readonly<{
                multiple: boolean;
                selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                mixed: boolean;
            }>;
            opened: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        type: 'add' | 'remove' | 'replace';
                        items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
            expanded: readonly import("@pterror/interact-behavior/view").ItemId[];
            collapse: Readonly<{
                asked: import("@pterror/interact-behavior/collapse").i53;
                closing: import("@pterror/interact-behavior/collapse").Closing | null;
                queue: readonly import("@pterror/interact-behavior/collapse").Closing[];
                last: import("@pterror/interact-behavior/collapse").i53;
                failed: string | null;
            }>;
            cache: Readonly<{
                roots: readonly import("@pterror/interact-behavior/tree-cache").ItemId[];
                branches: Readonly<Record<string, readonly import("@pterror/interact-behavior/tree-cache").Read[]>>;
                nodes: Readonly<Record<string, readonly import("@pterror/interact-behavior/tree-cache").Held[]>>;
                size: import("@pterror/interact-behavior/tree-cache").i53;
            }>;
            top: Readonly<{
                pages: readonly Readonly<{
                    cursor: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                    items: readonly Readonly<{
                        item: import("@pterror/interact-behavior/tree-cache").ItemId;
                        label: string;
                        branch: boolean;
                        disabled: boolean;
                    }>[];
                    next: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                }>[];
                read: boolean;
                end: boolean;
                asked: import("@pterror/interact-behavior/cursor-pages").i53;
                at: import("@pterror/interact-behavior/cursor-pages").i53;
                count: import("@pterror/interact-behavior/cursor-pages").i53;
                parts: readonly Readonly<{
                    cursor: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                    items: readonly Readonly<{
                        item: import("@pterror/interact-behavior/tree-cache").ItemId;
                        label: string;
                        branch: boolean;
                        disabled: boolean;
                    }>[];
                    next: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                }>[];
                last: import("@pterror/interact-behavior/cursor-pages").i53;
                failed: string | null;
                again: Readonly<{
                    at: import("@pterror/interact-behavior/cursor-pages").i53;
                    count: import("@pterror/interact-behavior/cursor-pages").i53;
                }> | null;
            }>;
            branches: Readonly<Record<string, readonly Readonly<{
                branch: import("@pterror/interact-behavior/view").ItemId;
                pages: import("@pterror/interact-behavior/cursor-pages").CursorPagesState<import("@pterror/interact-behavior/tree-cache").TreeNode>;
            }>[]>>;
            held: readonly import("@pterror/interact-behavior/view").ItemId[];
            reading: readonly Readonly<{
                id: import("@pterror/interact-widgets/tree").i53;
                branch: import("@pterror/interact-behavior/view").ItemId | null;
                inner: import("@pterror/interact-widgets/tree").i53;
            }>[];
            collection: Readonly<{
                roots: readonly import("@pterror/interact-behavior/nested-children").ItemId[];
                children: Readonly<Record<string, readonly import("@pterror/interact-behavior/nested-children").ItemId[]>>;
                labels: Readonly<Record<string, string>>;
                disabled: Readonly<Record<string, boolean>>;
            }>;
            rows: readonly Readonly<{
                item: import("@pterror/interact-behavior/view").ItemId;
                label: string;
                disabled: boolean;
                branch: boolean;
                open: boolean;
                level: import("@pterror/interact-widgets/tree").i32;
                posinset: import("@pterror/interact-widgets/tree").i53;
                setsize: import("@pterror/interact-widgets/tree").i53;
                parent: import("@pterror/interact-behavior/view").ItemId | null;
                tail: boolean;
                bare: boolean;
            }>[];
            shown: Readonly<{
                items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                labels: readonly string[];
                texts: readonly string[];
                disabled: readonly boolean[];
                groups: readonly string[];
                ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                unique: boolean;
                moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
            }>;
            runs: readonly Readonly<{
                group: string;
                start: import("@pterror/interact-widgets/listbox-groups").i53;
            }>[];
            count: import("@pterror/interact-widgets/tree").i53;
            layout: Readonly<{
                height: number;
            }>;
            start: number;
            end: number;
            width: number;
            multiple: boolean;
            anchor: import("@pterror/interact-behavior/view").ItemId | null;
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/tree").TreeCommand>[];
            focus: import("@pterror/interact-behavior/view").Ref | null;
            now: number;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/tree").i53;
            told: Readonly<{
                tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
            }>;
            columns: readonly string[];
            actions: string | null;
            branchAction: 'toggle' | 'activate';
            cell: import("@pterror/interact-widgets/tree").i32;
            pressed: import("@pterror/interact-widgets/tree").i32;
            menu: Readonly<{
                navigation: Readonly<{
                    active: import("@pterror/interact-behavior/navigation").ItemId | null;
                    asked: import("@pterror/interact-behavior/navigation").i53;
                    last: import("@pterror/interact-behavior/navigation").i53;
                    queue: readonly import("@pterror/interact-behavior/navigation").Queued[];
                    failed: string | null;
                }>;
                selection: Readonly<{
                    multiple: boolean;
                    selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                    mixed: boolean;
                }>;
                chosen: Readonly<{
                    changes: readonly Readonly<{
                        id: import("@pterror/interact-behavior/optimistic").i53;
                        op: Readonly<{
                            type: 'add' | 'remove' | 'replace';
                            items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                        }>;
                    }>[];
                    last: import("@pterror/interact-behavior/optimistic").i53;
                }>;
                shown: Readonly<{
                    items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                    labels: readonly string[];
                    texts: readonly string[];
                    disabled: readonly boolean[];
                    groups: readonly string[];
                    ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                    unique: boolean;
                    moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
                }>;
                count: import("@pterror/interact-widgets/menu").i53;
                selected: readonly import("@pterror/interact-behavior/view").ItemId[];
                waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/menu").MenuCommand>[];
                focus: import("@pterror/interact-behavior/view").Ref | null;
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/menu").i53;
                typeahead: Readonly<{
                    pause: number;
                    prefix: string;
                    until: number;
                    asked: import("@pterror/interact-behavior/typeahead").i53;
                    last: import("@pterror/interact-behavior/typeahead").i53;
                    found: import("@pterror/interact-behavior/typeahead").ItemId | null;
                    failed: string | null;
                }>;
                now: number;
                collection: Readonly<{
                    menus: Readonly<{
                        menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                        opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                        kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                        disabled: Readonly<Record<string, boolean>>;
                        groups: Readonly<Record<string, string>>;
                        groupLabels: Readonly<Record<string, string>>;
                    }>;
                    owner: import("@pterror/interact-behavior/view").ItemId | null;
                }>;
                path: readonly import("@pterror/interact-behavior/view").ItemId[];
                open: boolean;
                bar: boolean;
                reopen: import("@pterror/interact-widgets/menu").i32;
                down: Readonly<{
                    part: string;
                    item: import("@pterror/interact-behavior/view").ItemId | null;
                    open: boolean;
                }> | null;
            }>;
        }>) => import("@pterror/interact-behavior/view").ItemId | null;
    }>, params: Readonly<{
        collection: Readonly<{
            roots: readonly import("@pterror/interact-behavior/nested-children").ItemId[];
            children: Readonly<Record<string, readonly import("@pterror/interact-behavior/nested-children").ItemId[]>>;
            labels: Readonly<Record<string, string>>;
            disabled: Readonly<Record<string, boolean>>;
        }>;
        selected: readonly import("@pterror/interact-behavior/view").ItemId[];
        expanded: readonly import("@pterror/interact-behavior/view").ItemId[];
        active: import("@pterror/interact-behavior/view").ItemId | null;
        multiple: boolean;
        layout: Readonly<{
            height: number;
        }>;
        start: number;
        end: number;
        width: number;
        overscan: import("@pterror/interact-widgets/tree").i53;
        pause: number;
        label: string | null;
        columns: readonly string[];
        columnHeaders: readonly string[];
        actions: string | null;
        menus: Readonly<{
            menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
            opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
            kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
            disabled: Readonly<Record<string, boolean>>;
            groups: Readonly<Record<string, string>>;
            groupLabels: Readonly<Record<string, string>>;
        }>;
        checked: readonly import("@pterror/interact-behavior/view").ItemId[];
        direction: 'ltr' | 'rtl';
        branchAction: 'toggle' | 'activate';
    }>) => Readonly<{
        root: import("@pterror/interact-behavior/view").Part;
        focus: import("@pterror/interact-behavior/view").Ref | null;
        reveal: import("@pterror/interact-behavior/view").Ref | null;
    }>;
    run: (widget: Readonly<{
        init: (params: Readonly<{
            collection: Readonly<{
                roots: readonly import("@pterror/interact-behavior/nested-children").ItemId[];
                children: Readonly<Record<string, readonly import("@pterror/interact-behavior/nested-children").ItemId[]>>;
                labels: Readonly<Record<string, string>>;
                disabled: Readonly<Record<string, boolean>>;
            }>;
            selected: readonly import("@pterror/interact-behavior/view").ItemId[];
            expanded: readonly import("@pterror/interact-behavior/view").ItemId[];
            active: import("@pterror/interact-behavior/view").ItemId | null;
            multiple: boolean;
            layout: Readonly<{
                height: number;
            }>;
            start: number;
            end: number;
            width: number;
            overscan: import("@pterror/interact-widgets/tree").i53;
            pause: number;
            label: string | null;
            columns: readonly string[];
            columnHeaders: readonly string[];
            actions: string | null;
            menus: Readonly<{
                menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                disabled: Readonly<Record<string, boolean>>;
                groups: Readonly<Record<string, string>>;
                groupLabels: Readonly<Record<string, string>>;
            }>;
            checked: readonly import("@pterror/interact-behavior/view").ItemId[];
            direction: 'ltr' | 'rtl';
            branchAction: 'toggle' | 'activate';
        }>) => import("@pterror/interact-widgets/routes").Result<Readonly<{
            navigation: Readonly<{
                active: import("@pterror/interact-behavior/navigation").ItemId | null;
                asked: import("@pterror/interact-behavior/navigation").i53;
                last: import("@pterror/interact-behavior/navigation").i53;
                queue: readonly import("@pterror/interact-behavior/navigation").Queued[];
                failed: string | null;
            }>;
            typeahead: Readonly<{
                pause: number;
                prefix: string;
                until: number;
                asked: import("@pterror/interact-behavior/typeahead").i53;
                last: import("@pterror/interact-behavior/typeahead").i53;
                found: import("@pterror/interact-behavior/typeahead").ItemId | null;
                failed: string | null;
            }>;
            ranks: Readonly<{
                start: number;
                end: number;
                count: import("@pterror/interact-behavior/visible-ranks").i53;
                ranks: import("@pterror/interact-behavior/visible-ranks").Ranks;
                asked: import("@pterror/interact-behavior/visible-ranks").i53;
                last: import("@pterror/interact-behavior/visible-ranks").i53;
                failed: string | null;
            }>;
            windowing: Readonly<{
                overscan: import("@pterror/interact-behavior/windowing").i53;
                wanted: import("@pterror/interact-behavior/windowing").Ranks;
                asked: import("@pterror/interact-behavior/windowing").i53;
                held: readonly import("@pterror/interact-behavior/windowing").Placed[];
                parts: readonly import("@pterror/interact-behavior/windowing").ItemsAtValue[];
                tracked: readonly import("@pterror/interact-behavior/windowing").Tracked[];
                drawn: readonly import("@pterror/interact-behavior/windowing").Placed[];
                last: import("@pterror/interact-behavior/windowing").i53;
                failed: string | null;
            }>;
            selection: Readonly<{
                multiple: boolean;
                selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                mixed: boolean;
            }>;
            chosen: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        type: 'add' | 'remove' | 'replace';
                        items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
            selected: readonly import("@pterror/interact-behavior/view").ItemId[];
            expansion: Readonly<{
                multiple: boolean;
                selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                mixed: boolean;
            }>;
            opened: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        type: 'add' | 'remove' | 'replace';
                        items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
            expanded: readonly import("@pterror/interact-behavior/view").ItemId[];
            collapse: Readonly<{
                asked: import("@pterror/interact-behavior/collapse").i53;
                closing: import("@pterror/interact-behavior/collapse").Closing | null;
                queue: readonly import("@pterror/interact-behavior/collapse").Closing[];
                last: import("@pterror/interact-behavior/collapse").i53;
                failed: string | null;
            }>;
            cache: Readonly<{
                roots: readonly import("@pterror/interact-behavior/tree-cache").ItemId[];
                branches: Readonly<Record<string, readonly import("@pterror/interact-behavior/tree-cache").Read[]>>;
                nodes: Readonly<Record<string, readonly import("@pterror/interact-behavior/tree-cache").Held[]>>;
                size: import("@pterror/interact-behavior/tree-cache").i53;
            }>;
            top: Readonly<{
                pages: readonly Readonly<{
                    cursor: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                    items: readonly Readonly<{
                        item: import("@pterror/interact-behavior/tree-cache").ItemId;
                        label: string;
                        branch: boolean;
                        disabled: boolean;
                    }>[];
                    next: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                }>[];
                read: boolean;
                end: boolean;
                asked: import("@pterror/interact-behavior/cursor-pages").i53;
                at: import("@pterror/interact-behavior/cursor-pages").i53;
                count: import("@pterror/interact-behavior/cursor-pages").i53;
                parts: readonly Readonly<{
                    cursor: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                    items: readonly Readonly<{
                        item: import("@pterror/interact-behavior/tree-cache").ItemId;
                        label: string;
                        branch: boolean;
                        disabled: boolean;
                    }>[];
                    next: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                }>[];
                last: import("@pterror/interact-behavior/cursor-pages").i53;
                failed: string | null;
                again: Readonly<{
                    at: import("@pterror/interact-behavior/cursor-pages").i53;
                    count: import("@pterror/interact-behavior/cursor-pages").i53;
                }> | null;
            }>;
            branches: Readonly<Record<string, readonly Readonly<{
                branch: import("@pterror/interact-behavior/view").ItemId;
                pages: import("@pterror/interact-behavior/cursor-pages").CursorPagesState<import("@pterror/interact-behavior/tree-cache").TreeNode>;
            }>[]>>;
            held: readonly import("@pterror/interact-behavior/view").ItemId[];
            reading: readonly Readonly<{
                id: import("@pterror/interact-widgets/tree").i53;
                branch: import("@pterror/interact-behavior/view").ItemId | null;
                inner: import("@pterror/interact-widgets/tree").i53;
            }>[];
            collection: Readonly<{
                roots: readonly import("@pterror/interact-behavior/nested-children").ItemId[];
                children: Readonly<Record<string, readonly import("@pterror/interact-behavior/nested-children").ItemId[]>>;
                labels: Readonly<Record<string, string>>;
                disabled: Readonly<Record<string, boolean>>;
            }>;
            rows: readonly Readonly<{
                item: import("@pterror/interact-behavior/view").ItemId;
                label: string;
                disabled: boolean;
                branch: boolean;
                open: boolean;
                level: import("@pterror/interact-widgets/tree").i32;
                posinset: import("@pterror/interact-widgets/tree").i53;
                setsize: import("@pterror/interact-widgets/tree").i53;
                parent: import("@pterror/interact-behavior/view").ItemId | null;
                tail: boolean;
                bare: boolean;
            }>[];
            shown: Readonly<{
                items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                labels: readonly string[];
                texts: readonly string[];
                disabled: readonly boolean[];
                groups: readonly string[];
                ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                unique: boolean;
                moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
            }>;
            runs: readonly Readonly<{
                group: string;
                start: import("@pterror/interact-widgets/listbox-groups").i53;
            }>[];
            count: import("@pterror/interact-widgets/tree").i53;
            layout: Readonly<{
                height: number;
            }>;
            start: number;
            end: number;
            width: number;
            multiple: boolean;
            anchor: import("@pterror/interact-behavior/view").ItemId | null;
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/tree").TreeCommand>[];
            focus: import("@pterror/interact-behavior/view").Ref | null;
            now: number;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/tree").i53;
            told: Readonly<{
                tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
            }>;
            columns: readonly string[];
            actions: string | null;
            branchAction: 'toggle' | 'activate';
            cell: import("@pterror/interact-widgets/tree").i32;
            pressed: import("@pterror/interact-widgets/tree").i32;
            menu: Readonly<{
                navigation: Readonly<{
                    active: import("@pterror/interact-behavior/navigation").ItemId | null;
                    asked: import("@pterror/interact-behavior/navigation").i53;
                    last: import("@pterror/interact-behavior/navigation").i53;
                    queue: readonly import("@pterror/interact-behavior/navigation").Queued[];
                    failed: string | null;
                }>;
                selection: Readonly<{
                    multiple: boolean;
                    selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                    mixed: boolean;
                }>;
                chosen: Readonly<{
                    changes: readonly Readonly<{
                        id: import("@pterror/interact-behavior/optimistic").i53;
                        op: Readonly<{
                            type: 'add' | 'remove' | 'replace';
                            items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                        }>;
                    }>[];
                    last: import("@pterror/interact-behavior/optimistic").i53;
                }>;
                shown: Readonly<{
                    items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                    labels: readonly string[];
                    texts: readonly string[];
                    disabled: readonly boolean[];
                    groups: readonly string[];
                    ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                    unique: boolean;
                    moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
                }>;
                count: import("@pterror/interact-widgets/menu").i53;
                selected: readonly import("@pterror/interact-behavior/view").ItemId[];
                waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/menu").MenuCommand>[];
                focus: import("@pterror/interact-behavior/view").Ref | null;
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/menu").i53;
                typeahead: Readonly<{
                    pause: number;
                    prefix: string;
                    until: number;
                    asked: import("@pterror/interact-behavior/typeahead").i53;
                    last: import("@pterror/interact-behavior/typeahead").i53;
                    found: import("@pterror/interact-behavior/typeahead").ItemId | null;
                    failed: string | null;
                }>;
                now: number;
                collection: Readonly<{
                    menus: Readonly<{
                        menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                        opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                        kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                        disabled: Readonly<Record<string, boolean>>;
                        groups: Readonly<Record<string, string>>;
                        groupLabels: Readonly<Record<string, string>>;
                    }>;
                    owner: import("@pterror/interact-behavior/view").ItemId | null;
                }>;
                path: readonly import("@pterror/interact-behavior/view").ItemId[];
                open: boolean;
                bar: boolean;
                reopen: import("@pterror/interact-widgets/menu").i32;
                down: Readonly<{
                    part: string;
                    item: import("@pterror/interact-behavior/view").ItemId | null;
                    open: boolean;
                }> | null;
            }>;
        }>, import("@pterror/interact-widgets/tree").TreeEffect>;
        step: (state: Readonly<{
            navigation: Readonly<{
                active: import("@pterror/interact-behavior/navigation").ItemId | null;
                asked: import("@pterror/interact-behavior/navigation").i53;
                last: import("@pterror/interact-behavior/navigation").i53;
                queue: readonly import("@pterror/interact-behavior/navigation").Queued[];
                failed: string | null;
            }>;
            typeahead: Readonly<{
                pause: number;
                prefix: string;
                until: number;
                asked: import("@pterror/interact-behavior/typeahead").i53;
                last: import("@pterror/interact-behavior/typeahead").i53;
                found: import("@pterror/interact-behavior/typeahead").ItemId | null;
                failed: string | null;
            }>;
            ranks: Readonly<{
                start: number;
                end: number;
                count: import("@pterror/interact-behavior/visible-ranks").i53;
                ranks: import("@pterror/interact-behavior/visible-ranks").Ranks;
                asked: import("@pterror/interact-behavior/visible-ranks").i53;
                last: import("@pterror/interact-behavior/visible-ranks").i53;
                failed: string | null;
            }>;
            windowing: Readonly<{
                overscan: import("@pterror/interact-behavior/windowing").i53;
                wanted: import("@pterror/interact-behavior/windowing").Ranks;
                asked: import("@pterror/interact-behavior/windowing").i53;
                held: readonly import("@pterror/interact-behavior/windowing").Placed[];
                parts: readonly import("@pterror/interact-behavior/windowing").ItemsAtValue[];
                tracked: readonly import("@pterror/interact-behavior/windowing").Tracked[];
                drawn: readonly import("@pterror/interact-behavior/windowing").Placed[];
                last: import("@pterror/interact-behavior/windowing").i53;
                failed: string | null;
            }>;
            selection: Readonly<{
                multiple: boolean;
                selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                mixed: boolean;
            }>;
            chosen: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        type: 'add' | 'remove' | 'replace';
                        items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
            selected: readonly import("@pterror/interact-behavior/view").ItemId[];
            expansion: Readonly<{
                multiple: boolean;
                selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                mixed: boolean;
            }>;
            opened: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        type: 'add' | 'remove' | 'replace';
                        items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
            expanded: readonly import("@pterror/interact-behavior/view").ItemId[];
            collapse: Readonly<{
                asked: import("@pterror/interact-behavior/collapse").i53;
                closing: import("@pterror/interact-behavior/collapse").Closing | null;
                queue: readonly import("@pterror/interact-behavior/collapse").Closing[];
                last: import("@pterror/interact-behavior/collapse").i53;
                failed: string | null;
            }>;
            cache: Readonly<{
                roots: readonly import("@pterror/interact-behavior/tree-cache").ItemId[];
                branches: Readonly<Record<string, readonly import("@pterror/interact-behavior/tree-cache").Read[]>>;
                nodes: Readonly<Record<string, readonly import("@pterror/interact-behavior/tree-cache").Held[]>>;
                size: import("@pterror/interact-behavior/tree-cache").i53;
            }>;
            top: Readonly<{
                pages: readonly Readonly<{
                    cursor: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                    items: readonly Readonly<{
                        item: import("@pterror/interact-behavior/tree-cache").ItemId;
                        label: string;
                        branch: boolean;
                        disabled: boolean;
                    }>[];
                    next: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                }>[];
                read: boolean;
                end: boolean;
                asked: import("@pterror/interact-behavior/cursor-pages").i53;
                at: import("@pterror/interact-behavior/cursor-pages").i53;
                count: import("@pterror/interact-behavior/cursor-pages").i53;
                parts: readonly Readonly<{
                    cursor: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                    items: readonly Readonly<{
                        item: import("@pterror/interact-behavior/tree-cache").ItemId;
                        label: string;
                        branch: boolean;
                        disabled: boolean;
                    }>[];
                    next: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                }>[];
                last: import("@pterror/interact-behavior/cursor-pages").i53;
                failed: string | null;
                again: Readonly<{
                    at: import("@pterror/interact-behavior/cursor-pages").i53;
                    count: import("@pterror/interact-behavior/cursor-pages").i53;
                }> | null;
            }>;
            branches: Readonly<Record<string, readonly Readonly<{
                branch: import("@pterror/interact-behavior/view").ItemId;
                pages: import("@pterror/interact-behavior/cursor-pages").CursorPagesState<import("@pterror/interact-behavior/tree-cache").TreeNode>;
            }>[]>>;
            held: readonly import("@pterror/interact-behavior/view").ItemId[];
            reading: readonly Readonly<{
                id: import("@pterror/interact-widgets/tree").i53;
                branch: import("@pterror/interact-behavior/view").ItemId | null;
                inner: import("@pterror/interact-widgets/tree").i53;
            }>[];
            collection: Readonly<{
                roots: readonly import("@pterror/interact-behavior/nested-children").ItemId[];
                children: Readonly<Record<string, readonly import("@pterror/interact-behavior/nested-children").ItemId[]>>;
                labels: Readonly<Record<string, string>>;
                disabled: Readonly<Record<string, boolean>>;
            }>;
            rows: readonly Readonly<{
                item: import("@pterror/interact-behavior/view").ItemId;
                label: string;
                disabled: boolean;
                branch: boolean;
                open: boolean;
                level: import("@pterror/interact-widgets/tree").i32;
                posinset: import("@pterror/interact-widgets/tree").i53;
                setsize: import("@pterror/interact-widgets/tree").i53;
                parent: import("@pterror/interact-behavior/view").ItemId | null;
                tail: boolean;
                bare: boolean;
            }>[];
            shown: Readonly<{
                items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                labels: readonly string[];
                texts: readonly string[];
                disabled: readonly boolean[];
                groups: readonly string[];
                ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                unique: boolean;
                moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
            }>;
            runs: readonly Readonly<{
                group: string;
                start: import("@pterror/interact-widgets/listbox-groups").i53;
            }>[];
            count: import("@pterror/interact-widgets/tree").i53;
            layout: Readonly<{
                height: number;
            }>;
            start: number;
            end: number;
            width: number;
            multiple: boolean;
            anchor: import("@pterror/interact-behavior/view").ItemId | null;
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/tree").TreeCommand>[];
            focus: import("@pterror/interact-behavior/view").Ref | null;
            now: number;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/tree").i53;
            told: Readonly<{
                tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
            }>;
            columns: readonly string[];
            actions: string | null;
            branchAction: 'toggle' | 'activate';
            cell: import("@pterror/interact-widgets/tree").i32;
            pressed: import("@pterror/interact-widgets/tree").i32;
            menu: Readonly<{
                navigation: Readonly<{
                    active: import("@pterror/interact-behavior/navigation").ItemId | null;
                    asked: import("@pterror/interact-behavior/navigation").i53;
                    last: import("@pterror/interact-behavior/navigation").i53;
                    queue: readonly import("@pterror/interact-behavior/navigation").Queued[];
                    failed: string | null;
                }>;
                selection: Readonly<{
                    multiple: boolean;
                    selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                    mixed: boolean;
                }>;
                chosen: Readonly<{
                    changes: readonly Readonly<{
                        id: import("@pterror/interact-behavior/optimistic").i53;
                        op: Readonly<{
                            type: 'add' | 'remove' | 'replace';
                            items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                        }>;
                    }>[];
                    last: import("@pterror/interact-behavior/optimistic").i53;
                }>;
                shown: Readonly<{
                    items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                    labels: readonly string[];
                    texts: readonly string[];
                    disabled: readonly boolean[];
                    groups: readonly string[];
                    ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                    unique: boolean;
                    moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
                }>;
                count: import("@pterror/interact-widgets/menu").i53;
                selected: readonly import("@pterror/interact-behavior/view").ItemId[];
                waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/menu").MenuCommand>[];
                focus: import("@pterror/interact-behavior/view").Ref | null;
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/menu").i53;
                typeahead: Readonly<{
                    pause: number;
                    prefix: string;
                    until: number;
                    asked: import("@pterror/interact-behavior/typeahead").i53;
                    last: import("@pterror/interact-behavior/typeahead").i53;
                    found: import("@pterror/interact-behavior/typeahead").ItemId | null;
                    failed: string | null;
                }>;
                now: number;
                collection: Readonly<{
                    menus: Readonly<{
                        menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                        opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                        kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                        disabled: Readonly<Record<string, boolean>>;
                        groups: Readonly<Record<string, string>>;
                        groupLabels: Readonly<Record<string, string>>;
                    }>;
                    owner: import("@pterror/interact-behavior/view").ItemId | null;
                }>;
                path: readonly import("@pterror/interact-behavior/view").ItemId[];
                open: boolean;
                bar: boolean;
                reopen: import("@pterror/interact-widgets/menu").i32;
                down: Readonly<{
                    part: string;
                    item: import("@pterror/interact-behavior/view").ItemId | null;
                    open: boolean;
                }> | null;
            }>;
        }>, input: import("@pterror/interact-widgets/tree").TreeInput<Readonly<{
            roots: readonly import("@pterror/interact-behavior/nested-children").ItemId[];
            children: Readonly<Record<string, readonly import("@pterror/interact-behavior/nested-children").ItemId[]>>;
            labels: Readonly<Record<string, string>>;
            disabled: Readonly<Record<string, boolean>>;
        }>, Readonly<{
            height: number;
        }>, Readonly<{
            menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
            opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
            kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
            disabled: Readonly<Record<string, boolean>>;
            groups: Readonly<Record<string, string>>;
            groupLabels: Readonly<Record<string, string>>;
        }>>) => import("@pterror/interact-widgets/routes").Result<Readonly<{
            navigation: Readonly<{
                active: import("@pterror/interact-behavior/navigation").ItemId | null;
                asked: import("@pterror/interact-behavior/navigation").i53;
                last: import("@pterror/interact-behavior/navigation").i53;
                queue: readonly import("@pterror/interact-behavior/navigation").Queued[];
                failed: string | null;
            }>;
            typeahead: Readonly<{
                pause: number;
                prefix: string;
                until: number;
                asked: import("@pterror/interact-behavior/typeahead").i53;
                last: import("@pterror/interact-behavior/typeahead").i53;
                found: import("@pterror/interact-behavior/typeahead").ItemId | null;
                failed: string | null;
            }>;
            ranks: Readonly<{
                start: number;
                end: number;
                count: import("@pterror/interact-behavior/visible-ranks").i53;
                ranks: import("@pterror/interact-behavior/visible-ranks").Ranks;
                asked: import("@pterror/interact-behavior/visible-ranks").i53;
                last: import("@pterror/interact-behavior/visible-ranks").i53;
                failed: string | null;
            }>;
            windowing: Readonly<{
                overscan: import("@pterror/interact-behavior/windowing").i53;
                wanted: import("@pterror/interact-behavior/windowing").Ranks;
                asked: import("@pterror/interact-behavior/windowing").i53;
                held: readonly import("@pterror/interact-behavior/windowing").Placed[];
                parts: readonly import("@pterror/interact-behavior/windowing").ItemsAtValue[];
                tracked: readonly import("@pterror/interact-behavior/windowing").Tracked[];
                drawn: readonly import("@pterror/interact-behavior/windowing").Placed[];
                last: import("@pterror/interact-behavior/windowing").i53;
                failed: string | null;
            }>;
            selection: Readonly<{
                multiple: boolean;
                selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                mixed: boolean;
            }>;
            chosen: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        type: 'add' | 'remove' | 'replace';
                        items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
            selected: readonly import("@pterror/interact-behavior/view").ItemId[];
            expansion: Readonly<{
                multiple: boolean;
                selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                mixed: boolean;
            }>;
            opened: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        type: 'add' | 'remove' | 'replace';
                        items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
            expanded: readonly import("@pterror/interact-behavior/view").ItemId[];
            collapse: Readonly<{
                asked: import("@pterror/interact-behavior/collapse").i53;
                closing: import("@pterror/interact-behavior/collapse").Closing | null;
                queue: readonly import("@pterror/interact-behavior/collapse").Closing[];
                last: import("@pterror/interact-behavior/collapse").i53;
                failed: string | null;
            }>;
            cache: Readonly<{
                roots: readonly import("@pterror/interact-behavior/tree-cache").ItemId[];
                branches: Readonly<Record<string, readonly import("@pterror/interact-behavior/tree-cache").Read[]>>;
                nodes: Readonly<Record<string, readonly import("@pterror/interact-behavior/tree-cache").Held[]>>;
                size: import("@pterror/interact-behavior/tree-cache").i53;
            }>;
            top: Readonly<{
                pages: readonly Readonly<{
                    cursor: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                    items: readonly Readonly<{
                        item: import("@pterror/interact-behavior/tree-cache").ItemId;
                        label: string;
                        branch: boolean;
                        disabled: boolean;
                    }>[];
                    next: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                }>[];
                read: boolean;
                end: boolean;
                asked: import("@pterror/interact-behavior/cursor-pages").i53;
                at: import("@pterror/interact-behavior/cursor-pages").i53;
                count: import("@pterror/interact-behavior/cursor-pages").i53;
                parts: readonly Readonly<{
                    cursor: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                    items: readonly Readonly<{
                        item: import("@pterror/interact-behavior/tree-cache").ItemId;
                        label: string;
                        branch: boolean;
                        disabled: boolean;
                    }>[];
                    next: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                }>[];
                last: import("@pterror/interact-behavior/cursor-pages").i53;
                failed: string | null;
                again: Readonly<{
                    at: import("@pterror/interact-behavior/cursor-pages").i53;
                    count: import("@pterror/interact-behavior/cursor-pages").i53;
                }> | null;
            }>;
            branches: Readonly<Record<string, readonly Readonly<{
                branch: import("@pterror/interact-behavior/view").ItemId;
                pages: import("@pterror/interact-behavior/cursor-pages").CursorPagesState<import("@pterror/interact-behavior/tree-cache").TreeNode>;
            }>[]>>;
            held: readonly import("@pterror/interact-behavior/view").ItemId[];
            reading: readonly Readonly<{
                id: import("@pterror/interact-widgets/tree").i53;
                branch: import("@pterror/interact-behavior/view").ItemId | null;
                inner: import("@pterror/interact-widgets/tree").i53;
            }>[];
            collection: Readonly<{
                roots: readonly import("@pterror/interact-behavior/nested-children").ItemId[];
                children: Readonly<Record<string, readonly import("@pterror/interact-behavior/nested-children").ItemId[]>>;
                labels: Readonly<Record<string, string>>;
                disabled: Readonly<Record<string, boolean>>;
            }>;
            rows: readonly Readonly<{
                item: import("@pterror/interact-behavior/view").ItemId;
                label: string;
                disabled: boolean;
                branch: boolean;
                open: boolean;
                level: import("@pterror/interact-widgets/tree").i32;
                posinset: import("@pterror/interact-widgets/tree").i53;
                setsize: import("@pterror/interact-widgets/tree").i53;
                parent: import("@pterror/interact-behavior/view").ItemId | null;
                tail: boolean;
                bare: boolean;
            }>[];
            shown: Readonly<{
                items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                labels: readonly string[];
                texts: readonly string[];
                disabled: readonly boolean[];
                groups: readonly string[];
                ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                unique: boolean;
                moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
            }>;
            runs: readonly Readonly<{
                group: string;
                start: import("@pterror/interact-widgets/listbox-groups").i53;
            }>[];
            count: import("@pterror/interact-widgets/tree").i53;
            layout: Readonly<{
                height: number;
            }>;
            start: number;
            end: number;
            width: number;
            multiple: boolean;
            anchor: import("@pterror/interact-behavior/view").ItemId | null;
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/tree").TreeCommand>[];
            focus: import("@pterror/interact-behavior/view").Ref | null;
            now: number;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/tree").i53;
            told: Readonly<{
                tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
            }>;
            columns: readonly string[];
            actions: string | null;
            branchAction: 'toggle' | 'activate';
            cell: import("@pterror/interact-widgets/tree").i32;
            pressed: import("@pterror/interact-widgets/tree").i32;
            menu: Readonly<{
                navigation: Readonly<{
                    active: import("@pterror/interact-behavior/navigation").ItemId | null;
                    asked: import("@pterror/interact-behavior/navigation").i53;
                    last: import("@pterror/interact-behavior/navigation").i53;
                    queue: readonly import("@pterror/interact-behavior/navigation").Queued[];
                    failed: string | null;
                }>;
                selection: Readonly<{
                    multiple: boolean;
                    selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                    mixed: boolean;
                }>;
                chosen: Readonly<{
                    changes: readonly Readonly<{
                        id: import("@pterror/interact-behavior/optimistic").i53;
                        op: Readonly<{
                            type: 'add' | 'remove' | 'replace';
                            items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                        }>;
                    }>[];
                    last: import("@pterror/interact-behavior/optimistic").i53;
                }>;
                shown: Readonly<{
                    items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                    labels: readonly string[];
                    texts: readonly string[];
                    disabled: readonly boolean[];
                    groups: readonly string[];
                    ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                    unique: boolean;
                    moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
                }>;
                count: import("@pterror/interact-widgets/menu").i53;
                selected: readonly import("@pterror/interact-behavior/view").ItemId[];
                waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/menu").MenuCommand>[];
                focus: import("@pterror/interact-behavior/view").Ref | null;
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/menu").i53;
                typeahead: Readonly<{
                    pause: number;
                    prefix: string;
                    until: number;
                    asked: import("@pterror/interact-behavior/typeahead").i53;
                    last: import("@pterror/interact-behavior/typeahead").i53;
                    found: import("@pterror/interact-behavior/typeahead").ItemId | null;
                    failed: string | null;
                }>;
                now: number;
                collection: Readonly<{
                    menus: Readonly<{
                        menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                        opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                        kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                        disabled: Readonly<Record<string, boolean>>;
                        groups: Readonly<Record<string, string>>;
                        groupLabels: Readonly<Record<string, string>>;
                    }>;
                    owner: import("@pterror/interact-behavior/view").ItemId | null;
                }>;
                path: readonly import("@pterror/interact-behavior/view").ItemId[];
                open: boolean;
                bar: boolean;
                reopen: import("@pterror/interact-widgets/menu").i32;
                down: Readonly<{
                    part: string;
                    item: import("@pterror/interact-behavior/view").ItemId | null;
                    open: boolean;
                }> | null;
            }>;
        }>, import("@pterror/interact-widgets/tree").TreeEffect>;
        view: (state: Readonly<{
            navigation: Readonly<{
                active: import("@pterror/interact-behavior/navigation").ItemId | null;
                asked: import("@pterror/interact-behavior/navigation").i53;
                last: import("@pterror/interact-behavior/navigation").i53;
                queue: readonly import("@pterror/interact-behavior/navigation").Queued[];
                failed: string | null;
            }>;
            typeahead: Readonly<{
                pause: number;
                prefix: string;
                until: number;
                asked: import("@pterror/interact-behavior/typeahead").i53;
                last: import("@pterror/interact-behavior/typeahead").i53;
                found: import("@pterror/interact-behavior/typeahead").ItemId | null;
                failed: string | null;
            }>;
            ranks: Readonly<{
                start: number;
                end: number;
                count: import("@pterror/interact-behavior/visible-ranks").i53;
                ranks: import("@pterror/interact-behavior/visible-ranks").Ranks;
                asked: import("@pterror/interact-behavior/visible-ranks").i53;
                last: import("@pterror/interact-behavior/visible-ranks").i53;
                failed: string | null;
            }>;
            windowing: Readonly<{
                overscan: import("@pterror/interact-behavior/windowing").i53;
                wanted: import("@pterror/interact-behavior/windowing").Ranks;
                asked: import("@pterror/interact-behavior/windowing").i53;
                held: readonly import("@pterror/interact-behavior/windowing").Placed[];
                parts: readonly import("@pterror/interact-behavior/windowing").ItemsAtValue[];
                tracked: readonly import("@pterror/interact-behavior/windowing").Tracked[];
                drawn: readonly import("@pterror/interact-behavior/windowing").Placed[];
                last: import("@pterror/interact-behavior/windowing").i53;
                failed: string | null;
            }>;
            selection: Readonly<{
                multiple: boolean;
                selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                mixed: boolean;
            }>;
            chosen: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        type: 'add' | 'remove' | 'replace';
                        items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
            selected: readonly import("@pterror/interact-behavior/view").ItemId[];
            expansion: Readonly<{
                multiple: boolean;
                selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                mixed: boolean;
            }>;
            opened: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        type: 'add' | 'remove' | 'replace';
                        items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
            expanded: readonly import("@pterror/interact-behavior/view").ItemId[];
            collapse: Readonly<{
                asked: import("@pterror/interact-behavior/collapse").i53;
                closing: import("@pterror/interact-behavior/collapse").Closing | null;
                queue: readonly import("@pterror/interact-behavior/collapse").Closing[];
                last: import("@pterror/interact-behavior/collapse").i53;
                failed: string | null;
            }>;
            cache: Readonly<{
                roots: readonly import("@pterror/interact-behavior/tree-cache").ItemId[];
                branches: Readonly<Record<string, readonly import("@pterror/interact-behavior/tree-cache").Read[]>>;
                nodes: Readonly<Record<string, readonly import("@pterror/interact-behavior/tree-cache").Held[]>>;
                size: import("@pterror/interact-behavior/tree-cache").i53;
            }>;
            top: Readonly<{
                pages: readonly Readonly<{
                    cursor: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                    items: readonly Readonly<{
                        item: import("@pterror/interact-behavior/tree-cache").ItemId;
                        label: string;
                        branch: boolean;
                        disabled: boolean;
                    }>[];
                    next: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                }>[];
                read: boolean;
                end: boolean;
                asked: import("@pterror/interact-behavior/cursor-pages").i53;
                at: import("@pterror/interact-behavior/cursor-pages").i53;
                count: import("@pterror/interact-behavior/cursor-pages").i53;
                parts: readonly Readonly<{
                    cursor: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                    items: readonly Readonly<{
                        item: import("@pterror/interact-behavior/tree-cache").ItemId;
                        label: string;
                        branch: boolean;
                        disabled: boolean;
                    }>[];
                    next: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                }>[];
                last: import("@pterror/interact-behavior/cursor-pages").i53;
                failed: string | null;
                again: Readonly<{
                    at: import("@pterror/interact-behavior/cursor-pages").i53;
                    count: import("@pterror/interact-behavior/cursor-pages").i53;
                }> | null;
            }>;
            branches: Readonly<Record<string, readonly Readonly<{
                branch: import("@pterror/interact-behavior/view").ItemId;
                pages: import("@pterror/interact-behavior/cursor-pages").CursorPagesState<import("@pterror/interact-behavior/tree-cache").TreeNode>;
            }>[]>>;
            held: readonly import("@pterror/interact-behavior/view").ItemId[];
            reading: readonly Readonly<{
                id: import("@pterror/interact-widgets/tree").i53;
                branch: import("@pterror/interact-behavior/view").ItemId | null;
                inner: import("@pterror/interact-widgets/tree").i53;
            }>[];
            collection: Readonly<{
                roots: readonly import("@pterror/interact-behavior/nested-children").ItemId[];
                children: Readonly<Record<string, readonly import("@pterror/interact-behavior/nested-children").ItemId[]>>;
                labels: Readonly<Record<string, string>>;
                disabled: Readonly<Record<string, boolean>>;
            }>;
            rows: readonly Readonly<{
                item: import("@pterror/interact-behavior/view").ItemId;
                label: string;
                disabled: boolean;
                branch: boolean;
                open: boolean;
                level: import("@pterror/interact-widgets/tree").i32;
                posinset: import("@pterror/interact-widgets/tree").i53;
                setsize: import("@pterror/interact-widgets/tree").i53;
                parent: import("@pterror/interact-behavior/view").ItemId | null;
                tail: boolean;
                bare: boolean;
            }>[];
            shown: Readonly<{
                items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                labels: readonly string[];
                texts: readonly string[];
                disabled: readonly boolean[];
                groups: readonly string[];
                ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                unique: boolean;
                moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
            }>;
            runs: readonly Readonly<{
                group: string;
                start: import("@pterror/interact-widgets/listbox-groups").i53;
            }>[];
            count: import("@pterror/interact-widgets/tree").i53;
            layout: Readonly<{
                height: number;
            }>;
            start: number;
            end: number;
            width: number;
            multiple: boolean;
            anchor: import("@pterror/interact-behavior/view").ItemId | null;
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/tree").TreeCommand>[];
            focus: import("@pterror/interact-behavior/view").Ref | null;
            now: number;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/tree").i53;
            told: Readonly<{
                tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
            }>;
            columns: readonly string[];
            actions: string | null;
            branchAction: 'toggle' | 'activate';
            cell: import("@pterror/interact-widgets/tree").i32;
            pressed: import("@pterror/interact-widgets/tree").i32;
            menu: Readonly<{
                navigation: Readonly<{
                    active: import("@pterror/interact-behavior/navigation").ItemId | null;
                    asked: import("@pterror/interact-behavior/navigation").i53;
                    last: import("@pterror/interact-behavior/navigation").i53;
                    queue: readonly import("@pterror/interact-behavior/navigation").Queued[];
                    failed: string | null;
                }>;
                selection: Readonly<{
                    multiple: boolean;
                    selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                    mixed: boolean;
                }>;
                chosen: Readonly<{
                    changes: readonly Readonly<{
                        id: import("@pterror/interact-behavior/optimistic").i53;
                        op: Readonly<{
                            type: 'add' | 'remove' | 'replace';
                            items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                        }>;
                    }>[];
                    last: import("@pterror/interact-behavior/optimistic").i53;
                }>;
                shown: Readonly<{
                    items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                    labels: readonly string[];
                    texts: readonly string[];
                    disabled: readonly boolean[];
                    groups: readonly string[];
                    ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                    unique: boolean;
                    moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
                }>;
                count: import("@pterror/interact-widgets/menu").i53;
                selected: readonly import("@pterror/interact-behavior/view").ItemId[];
                waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/menu").MenuCommand>[];
                focus: import("@pterror/interact-behavior/view").Ref | null;
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/menu").i53;
                typeahead: Readonly<{
                    pause: number;
                    prefix: string;
                    until: number;
                    asked: import("@pterror/interact-behavior/typeahead").i53;
                    last: import("@pterror/interact-behavior/typeahead").i53;
                    found: import("@pterror/interact-behavior/typeahead").ItemId | null;
                    failed: string | null;
                }>;
                now: number;
                collection: Readonly<{
                    menus: Readonly<{
                        menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                        opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                        kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                        disabled: Readonly<Record<string, boolean>>;
                        groups: Readonly<Record<string, string>>;
                        groupLabels: Readonly<Record<string, string>>;
                    }>;
                    owner: import("@pterror/interact-behavior/view").ItemId | null;
                }>;
                path: readonly import("@pterror/interact-behavior/view").ItemId[];
                open: boolean;
                bar: boolean;
                reopen: import("@pterror/interact-widgets/menu").i32;
                down: Readonly<{
                    part: string;
                    item: import("@pterror/interact-behavior/view").ItemId | null;
                    open: boolean;
                }> | null;
            }>;
        }>, params: Readonly<{
            collection: Readonly<{
                roots: readonly import("@pterror/interact-behavior/nested-children").ItemId[];
                children: Readonly<Record<string, readonly import("@pterror/interact-behavior/nested-children").ItemId[]>>;
                labels: Readonly<Record<string, string>>;
                disabled: Readonly<Record<string, boolean>>;
            }>;
            selected: readonly import("@pterror/interact-behavior/view").ItemId[];
            expanded: readonly import("@pterror/interact-behavior/view").ItemId[];
            active: import("@pterror/interact-behavior/view").ItemId | null;
            multiple: boolean;
            layout: Readonly<{
                height: number;
            }>;
            start: number;
            end: number;
            width: number;
            overscan: import("@pterror/interact-widgets/tree").i53;
            pause: number;
            label: string | null;
            columns: readonly string[];
            columnHeaders: readonly string[];
            actions: string | null;
            menus: Readonly<{
                menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                disabled: Readonly<Record<string, boolean>>;
                groups: Readonly<Record<string, string>>;
                groupLabels: Readonly<Record<string, string>>;
            }>;
            checked: readonly import("@pterror/interact-behavior/view").ItemId[];
            direction: 'ltr' | 'rtl';
            branchAction: 'toggle' | 'activate';
        }>) => Readonly<{
            root: import("@pterror/interact-behavior/view").Part;
            focus: import("@pterror/interact-behavior/view").Ref | null;
            reveal: import("@pterror/interact-behavior/view").Ref | null;
        }>;
        active: (state: Readonly<{
            navigation: Readonly<{
                active: import("@pterror/interact-behavior/navigation").ItemId | null;
                asked: import("@pterror/interact-behavior/navigation").i53;
                last: import("@pterror/interact-behavior/navigation").i53;
                queue: readonly import("@pterror/interact-behavior/navigation").Queued[];
                failed: string | null;
            }>;
            typeahead: Readonly<{
                pause: number;
                prefix: string;
                until: number;
                asked: import("@pterror/interact-behavior/typeahead").i53;
                last: import("@pterror/interact-behavior/typeahead").i53;
                found: import("@pterror/interact-behavior/typeahead").ItemId | null;
                failed: string | null;
            }>;
            ranks: Readonly<{
                start: number;
                end: number;
                count: import("@pterror/interact-behavior/visible-ranks").i53;
                ranks: import("@pterror/interact-behavior/visible-ranks").Ranks;
                asked: import("@pterror/interact-behavior/visible-ranks").i53;
                last: import("@pterror/interact-behavior/visible-ranks").i53;
                failed: string | null;
            }>;
            windowing: Readonly<{
                overscan: import("@pterror/interact-behavior/windowing").i53;
                wanted: import("@pterror/interact-behavior/windowing").Ranks;
                asked: import("@pterror/interact-behavior/windowing").i53;
                held: readonly import("@pterror/interact-behavior/windowing").Placed[];
                parts: readonly import("@pterror/interact-behavior/windowing").ItemsAtValue[];
                tracked: readonly import("@pterror/interact-behavior/windowing").Tracked[];
                drawn: readonly import("@pterror/interact-behavior/windowing").Placed[];
                last: import("@pterror/interact-behavior/windowing").i53;
                failed: string | null;
            }>;
            selection: Readonly<{
                multiple: boolean;
                selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                mixed: boolean;
            }>;
            chosen: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        type: 'add' | 'remove' | 'replace';
                        items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
            selected: readonly import("@pterror/interact-behavior/view").ItemId[];
            expansion: Readonly<{
                multiple: boolean;
                selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                mixed: boolean;
            }>;
            opened: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        type: 'add' | 'remove' | 'replace';
                        items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
            expanded: readonly import("@pterror/interact-behavior/view").ItemId[];
            collapse: Readonly<{
                asked: import("@pterror/interact-behavior/collapse").i53;
                closing: import("@pterror/interact-behavior/collapse").Closing | null;
                queue: readonly import("@pterror/interact-behavior/collapse").Closing[];
                last: import("@pterror/interact-behavior/collapse").i53;
                failed: string | null;
            }>;
            cache: Readonly<{
                roots: readonly import("@pterror/interact-behavior/tree-cache").ItemId[];
                branches: Readonly<Record<string, readonly import("@pterror/interact-behavior/tree-cache").Read[]>>;
                nodes: Readonly<Record<string, readonly import("@pterror/interact-behavior/tree-cache").Held[]>>;
                size: import("@pterror/interact-behavior/tree-cache").i53;
            }>;
            top: Readonly<{
                pages: readonly Readonly<{
                    cursor: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                    items: readonly Readonly<{
                        item: import("@pterror/interact-behavior/tree-cache").ItemId;
                        label: string;
                        branch: boolean;
                        disabled: boolean;
                    }>[];
                    next: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                }>[];
                read: boolean;
                end: boolean;
                asked: import("@pterror/interact-behavior/cursor-pages").i53;
                at: import("@pterror/interact-behavior/cursor-pages").i53;
                count: import("@pterror/interact-behavior/cursor-pages").i53;
                parts: readonly Readonly<{
                    cursor: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                    items: readonly Readonly<{
                        item: import("@pterror/interact-behavior/tree-cache").ItemId;
                        label: string;
                        branch: boolean;
                        disabled: boolean;
                    }>[];
                    next: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                }>[];
                last: import("@pterror/interact-behavior/cursor-pages").i53;
                failed: string | null;
                again: Readonly<{
                    at: import("@pterror/interact-behavior/cursor-pages").i53;
                    count: import("@pterror/interact-behavior/cursor-pages").i53;
                }> | null;
            }>;
            branches: Readonly<Record<string, readonly Readonly<{
                branch: import("@pterror/interact-behavior/view").ItemId;
                pages: import("@pterror/interact-behavior/cursor-pages").CursorPagesState<import("@pterror/interact-behavior/tree-cache").TreeNode>;
            }>[]>>;
            held: readonly import("@pterror/interact-behavior/view").ItemId[];
            reading: readonly Readonly<{
                id: import("@pterror/interact-widgets/tree").i53;
                branch: import("@pterror/interact-behavior/view").ItemId | null;
                inner: import("@pterror/interact-widgets/tree").i53;
            }>[];
            collection: Readonly<{
                roots: readonly import("@pterror/interact-behavior/nested-children").ItemId[];
                children: Readonly<Record<string, readonly import("@pterror/interact-behavior/nested-children").ItemId[]>>;
                labels: Readonly<Record<string, string>>;
                disabled: Readonly<Record<string, boolean>>;
            }>;
            rows: readonly Readonly<{
                item: import("@pterror/interact-behavior/view").ItemId;
                label: string;
                disabled: boolean;
                branch: boolean;
                open: boolean;
                level: import("@pterror/interact-widgets/tree").i32;
                posinset: import("@pterror/interact-widgets/tree").i53;
                setsize: import("@pterror/interact-widgets/tree").i53;
                parent: import("@pterror/interact-behavior/view").ItemId | null;
                tail: boolean;
                bare: boolean;
            }>[];
            shown: Readonly<{
                items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                labels: readonly string[];
                texts: readonly string[];
                disabled: readonly boolean[];
                groups: readonly string[];
                ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                unique: boolean;
                moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
            }>;
            runs: readonly Readonly<{
                group: string;
                start: import("@pterror/interact-widgets/listbox-groups").i53;
            }>[];
            count: import("@pterror/interact-widgets/tree").i53;
            layout: Readonly<{
                height: number;
            }>;
            start: number;
            end: number;
            width: number;
            multiple: boolean;
            anchor: import("@pterror/interact-behavior/view").ItemId | null;
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/tree").TreeCommand>[];
            focus: import("@pterror/interact-behavior/view").Ref | null;
            now: number;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/tree").i53;
            told: Readonly<{
                tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
            }>;
            columns: readonly string[];
            actions: string | null;
            branchAction: 'toggle' | 'activate';
            cell: import("@pterror/interact-widgets/tree").i32;
            pressed: import("@pterror/interact-widgets/tree").i32;
            menu: Readonly<{
                navigation: Readonly<{
                    active: import("@pterror/interact-behavior/navigation").ItemId | null;
                    asked: import("@pterror/interact-behavior/navigation").i53;
                    last: import("@pterror/interact-behavior/navigation").i53;
                    queue: readonly import("@pterror/interact-behavior/navigation").Queued[];
                    failed: string | null;
                }>;
                selection: Readonly<{
                    multiple: boolean;
                    selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                    mixed: boolean;
                }>;
                chosen: Readonly<{
                    changes: readonly Readonly<{
                        id: import("@pterror/interact-behavior/optimistic").i53;
                        op: Readonly<{
                            type: 'add' | 'remove' | 'replace';
                            items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                        }>;
                    }>[];
                    last: import("@pterror/interact-behavior/optimistic").i53;
                }>;
                shown: Readonly<{
                    items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                    labels: readonly string[];
                    texts: readonly string[];
                    disabled: readonly boolean[];
                    groups: readonly string[];
                    ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                    unique: boolean;
                    moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
                }>;
                count: import("@pterror/interact-widgets/menu").i53;
                selected: readonly import("@pterror/interact-behavior/view").ItemId[];
                waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/menu").MenuCommand>[];
                focus: import("@pterror/interact-behavior/view").Ref | null;
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/menu").i53;
                typeahead: Readonly<{
                    pause: number;
                    prefix: string;
                    until: number;
                    asked: import("@pterror/interact-behavior/typeahead").i53;
                    last: import("@pterror/interact-behavior/typeahead").i53;
                    found: import("@pterror/interact-behavior/typeahead").ItemId | null;
                    failed: string | null;
                }>;
                now: number;
                collection: Readonly<{
                    menus: Readonly<{
                        menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                        opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                        kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                        disabled: Readonly<Record<string, boolean>>;
                        groups: Readonly<Record<string, string>>;
                        groupLabels: Readonly<Record<string, string>>;
                    }>;
                    owner: import("@pterror/interact-behavior/view").ItemId | null;
                }>;
                path: readonly import("@pterror/interact-behavior/view").ItemId[];
                open: boolean;
                bar: boolean;
                reopen: import("@pterror/interact-widgets/menu").i32;
                down: Readonly<{
                    part: string;
                    item: import("@pterror/interact-behavior/view").ItemId | null;
                    open: boolean;
                }> | null;
            }>;
        }>) => import("@pterror/interact-behavior/view").ItemId | null;
        drawn: (state: Readonly<{
            navigation: Readonly<{
                active: import("@pterror/interact-behavior/navigation").ItemId | null;
                asked: import("@pterror/interact-behavior/navigation").i53;
                last: import("@pterror/interact-behavior/navigation").i53;
                queue: readonly import("@pterror/interact-behavior/navigation").Queued[];
                failed: string | null;
            }>;
            typeahead: Readonly<{
                pause: number;
                prefix: string;
                until: number;
                asked: import("@pterror/interact-behavior/typeahead").i53;
                last: import("@pterror/interact-behavior/typeahead").i53;
                found: import("@pterror/interact-behavior/typeahead").ItemId | null;
                failed: string | null;
            }>;
            ranks: Readonly<{
                start: number;
                end: number;
                count: import("@pterror/interact-behavior/visible-ranks").i53;
                ranks: import("@pterror/interact-behavior/visible-ranks").Ranks;
                asked: import("@pterror/interact-behavior/visible-ranks").i53;
                last: import("@pterror/interact-behavior/visible-ranks").i53;
                failed: string | null;
            }>;
            windowing: Readonly<{
                overscan: import("@pterror/interact-behavior/windowing").i53;
                wanted: import("@pterror/interact-behavior/windowing").Ranks;
                asked: import("@pterror/interact-behavior/windowing").i53;
                held: readonly import("@pterror/interact-behavior/windowing").Placed[];
                parts: readonly import("@pterror/interact-behavior/windowing").ItemsAtValue[];
                tracked: readonly import("@pterror/interact-behavior/windowing").Tracked[];
                drawn: readonly import("@pterror/interact-behavior/windowing").Placed[];
                last: import("@pterror/interact-behavior/windowing").i53;
                failed: string | null;
            }>;
            selection: Readonly<{
                multiple: boolean;
                selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                mixed: boolean;
            }>;
            chosen: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        type: 'add' | 'remove' | 'replace';
                        items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
            selected: readonly import("@pterror/interact-behavior/view").ItemId[];
            expansion: Readonly<{
                multiple: boolean;
                selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                mixed: boolean;
            }>;
            opened: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        type: 'add' | 'remove' | 'replace';
                        items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
            expanded: readonly import("@pterror/interact-behavior/view").ItemId[];
            collapse: Readonly<{
                asked: import("@pterror/interact-behavior/collapse").i53;
                closing: import("@pterror/interact-behavior/collapse").Closing | null;
                queue: readonly import("@pterror/interact-behavior/collapse").Closing[];
                last: import("@pterror/interact-behavior/collapse").i53;
                failed: string | null;
            }>;
            cache: Readonly<{
                roots: readonly import("@pterror/interact-behavior/tree-cache").ItemId[];
                branches: Readonly<Record<string, readonly import("@pterror/interact-behavior/tree-cache").Read[]>>;
                nodes: Readonly<Record<string, readonly import("@pterror/interact-behavior/tree-cache").Held[]>>;
                size: import("@pterror/interact-behavior/tree-cache").i53;
            }>;
            top: Readonly<{
                pages: readonly Readonly<{
                    cursor: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                    items: readonly Readonly<{
                        item: import("@pterror/interact-behavior/tree-cache").ItemId;
                        label: string;
                        branch: boolean;
                        disabled: boolean;
                    }>[];
                    next: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                }>[];
                read: boolean;
                end: boolean;
                asked: import("@pterror/interact-behavior/cursor-pages").i53;
                at: import("@pterror/interact-behavior/cursor-pages").i53;
                count: import("@pterror/interact-behavior/cursor-pages").i53;
                parts: readonly Readonly<{
                    cursor: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                    items: readonly Readonly<{
                        item: import("@pterror/interact-behavior/tree-cache").ItemId;
                        label: string;
                        branch: boolean;
                        disabled: boolean;
                    }>[];
                    next: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                }>[];
                last: import("@pterror/interact-behavior/cursor-pages").i53;
                failed: string | null;
                again: Readonly<{
                    at: import("@pterror/interact-behavior/cursor-pages").i53;
                    count: import("@pterror/interact-behavior/cursor-pages").i53;
                }> | null;
            }>;
            branches: Readonly<Record<string, readonly Readonly<{
                branch: import("@pterror/interact-behavior/view").ItemId;
                pages: import("@pterror/interact-behavior/cursor-pages").CursorPagesState<import("@pterror/interact-behavior/tree-cache").TreeNode>;
            }>[]>>;
            held: readonly import("@pterror/interact-behavior/view").ItemId[];
            reading: readonly Readonly<{
                id: import("@pterror/interact-widgets/tree").i53;
                branch: import("@pterror/interact-behavior/view").ItemId | null;
                inner: import("@pterror/interact-widgets/tree").i53;
            }>[];
            collection: Readonly<{
                roots: readonly import("@pterror/interact-behavior/nested-children").ItemId[];
                children: Readonly<Record<string, readonly import("@pterror/interact-behavior/nested-children").ItemId[]>>;
                labels: Readonly<Record<string, string>>;
                disabled: Readonly<Record<string, boolean>>;
            }>;
            rows: readonly Readonly<{
                item: import("@pterror/interact-behavior/view").ItemId;
                label: string;
                disabled: boolean;
                branch: boolean;
                open: boolean;
                level: import("@pterror/interact-widgets/tree").i32;
                posinset: import("@pterror/interact-widgets/tree").i53;
                setsize: import("@pterror/interact-widgets/tree").i53;
                parent: import("@pterror/interact-behavior/view").ItemId | null;
                tail: boolean;
                bare: boolean;
            }>[];
            shown: Readonly<{
                items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                labels: readonly string[];
                texts: readonly string[];
                disabled: readonly boolean[];
                groups: readonly string[];
                ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                unique: boolean;
                moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
            }>;
            runs: readonly Readonly<{
                group: string;
                start: import("@pterror/interact-widgets/listbox-groups").i53;
            }>[];
            count: import("@pterror/interact-widgets/tree").i53;
            layout: Readonly<{
                height: number;
            }>;
            start: number;
            end: number;
            width: number;
            multiple: boolean;
            anchor: import("@pterror/interact-behavior/view").ItemId | null;
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/tree").TreeCommand>[];
            focus: import("@pterror/interact-behavior/view").Ref | null;
            now: number;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/tree").i53;
            told: Readonly<{
                tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
            }>;
            columns: readonly string[];
            actions: string | null;
            branchAction: 'toggle' | 'activate';
            cell: import("@pterror/interact-widgets/tree").i32;
            pressed: import("@pterror/interact-widgets/tree").i32;
            menu: Readonly<{
                navigation: Readonly<{
                    active: import("@pterror/interact-behavior/navigation").ItemId | null;
                    asked: import("@pterror/interact-behavior/navigation").i53;
                    last: import("@pterror/interact-behavior/navigation").i53;
                    queue: readonly import("@pterror/interact-behavior/navigation").Queued[];
                    failed: string | null;
                }>;
                selection: Readonly<{
                    multiple: boolean;
                    selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                    mixed: boolean;
                }>;
                chosen: Readonly<{
                    changes: readonly Readonly<{
                        id: import("@pterror/interact-behavior/optimistic").i53;
                        op: Readonly<{
                            type: 'add' | 'remove' | 'replace';
                            items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                        }>;
                    }>[];
                    last: import("@pterror/interact-behavior/optimistic").i53;
                }>;
                shown: Readonly<{
                    items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                    labels: readonly string[];
                    texts: readonly string[];
                    disabled: readonly boolean[];
                    groups: readonly string[];
                    ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                    unique: boolean;
                    moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
                }>;
                count: import("@pterror/interact-widgets/menu").i53;
                selected: readonly import("@pterror/interact-behavior/view").ItemId[];
                waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/menu").MenuCommand>[];
                focus: import("@pterror/interact-behavior/view").Ref | null;
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/menu").i53;
                typeahead: Readonly<{
                    pause: number;
                    prefix: string;
                    until: number;
                    asked: import("@pterror/interact-behavior/typeahead").i53;
                    last: import("@pterror/interact-behavior/typeahead").i53;
                    found: import("@pterror/interact-behavior/typeahead").ItemId | null;
                    failed: string | null;
                }>;
                now: number;
                collection: Readonly<{
                    menus: Readonly<{
                        menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                        opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                        kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                        disabled: Readonly<Record<string, boolean>>;
                        groups: Readonly<Record<string, string>>;
                        groupLabels: Readonly<Record<string, string>>;
                    }>;
                    owner: import("@pterror/interact-behavior/view").ItemId | null;
                }>;
                path: readonly import("@pterror/interact-behavior/view").ItemId[];
                open: boolean;
                bar: boolean;
                reopen: import("@pterror/interact-widgets/menu").i32;
                down: Readonly<{
                    part: string;
                    item: import("@pterror/interact-behavior/view").ItemId | null;
                    open: boolean;
                }> | null;
            }>;
        }>) => readonly Readonly<{
            item: import("@pterror/interact-behavior/windowing").ItemId;
            rank: import("@pterror/interact-behavior/windowing").i53;
        }>[];
        expanded: (state: Readonly<{
            navigation: Readonly<{
                active: import("@pterror/interact-behavior/navigation").ItemId | null;
                asked: import("@pterror/interact-behavior/navigation").i53;
                last: import("@pterror/interact-behavior/navigation").i53;
                queue: readonly import("@pterror/interact-behavior/navigation").Queued[];
                failed: string | null;
            }>;
            typeahead: Readonly<{
                pause: number;
                prefix: string;
                until: number;
                asked: import("@pterror/interact-behavior/typeahead").i53;
                last: import("@pterror/interact-behavior/typeahead").i53;
                found: import("@pterror/interact-behavior/typeahead").ItemId | null;
                failed: string | null;
            }>;
            ranks: Readonly<{
                start: number;
                end: number;
                count: import("@pterror/interact-behavior/visible-ranks").i53;
                ranks: import("@pterror/interact-behavior/visible-ranks").Ranks;
                asked: import("@pterror/interact-behavior/visible-ranks").i53;
                last: import("@pterror/interact-behavior/visible-ranks").i53;
                failed: string | null;
            }>;
            windowing: Readonly<{
                overscan: import("@pterror/interact-behavior/windowing").i53;
                wanted: import("@pterror/interact-behavior/windowing").Ranks;
                asked: import("@pterror/interact-behavior/windowing").i53;
                held: readonly import("@pterror/interact-behavior/windowing").Placed[];
                parts: readonly import("@pterror/interact-behavior/windowing").ItemsAtValue[];
                tracked: readonly import("@pterror/interact-behavior/windowing").Tracked[];
                drawn: readonly import("@pterror/interact-behavior/windowing").Placed[];
                last: import("@pterror/interact-behavior/windowing").i53;
                failed: string | null;
            }>;
            selection: Readonly<{
                multiple: boolean;
                selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                mixed: boolean;
            }>;
            chosen: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        type: 'add' | 'remove' | 'replace';
                        items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
            selected: readonly import("@pterror/interact-behavior/view").ItemId[];
            expansion: Readonly<{
                multiple: boolean;
                selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                mixed: boolean;
            }>;
            opened: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        type: 'add' | 'remove' | 'replace';
                        items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
            expanded: readonly import("@pterror/interact-behavior/view").ItemId[];
            collapse: Readonly<{
                asked: import("@pterror/interact-behavior/collapse").i53;
                closing: import("@pterror/interact-behavior/collapse").Closing | null;
                queue: readonly import("@pterror/interact-behavior/collapse").Closing[];
                last: import("@pterror/interact-behavior/collapse").i53;
                failed: string | null;
            }>;
            cache: Readonly<{
                roots: readonly import("@pterror/interact-behavior/tree-cache").ItemId[];
                branches: Readonly<Record<string, readonly import("@pterror/interact-behavior/tree-cache").Read[]>>;
                nodes: Readonly<Record<string, readonly import("@pterror/interact-behavior/tree-cache").Held[]>>;
                size: import("@pterror/interact-behavior/tree-cache").i53;
            }>;
            top: Readonly<{
                pages: readonly Readonly<{
                    cursor: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                    items: readonly Readonly<{
                        item: import("@pterror/interact-behavior/tree-cache").ItemId;
                        label: string;
                        branch: boolean;
                        disabled: boolean;
                    }>[];
                    next: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                }>[];
                read: boolean;
                end: boolean;
                asked: import("@pterror/interact-behavior/cursor-pages").i53;
                at: import("@pterror/interact-behavior/cursor-pages").i53;
                count: import("@pterror/interact-behavior/cursor-pages").i53;
                parts: readonly Readonly<{
                    cursor: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                    items: readonly Readonly<{
                        item: import("@pterror/interact-behavior/tree-cache").ItemId;
                        label: string;
                        branch: boolean;
                        disabled: boolean;
                    }>[];
                    next: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                }>[];
                last: import("@pterror/interact-behavior/cursor-pages").i53;
                failed: string | null;
                again: Readonly<{
                    at: import("@pterror/interact-behavior/cursor-pages").i53;
                    count: import("@pterror/interact-behavior/cursor-pages").i53;
                }> | null;
            }>;
            branches: Readonly<Record<string, readonly Readonly<{
                branch: import("@pterror/interact-behavior/view").ItemId;
                pages: import("@pterror/interact-behavior/cursor-pages").CursorPagesState<import("@pterror/interact-behavior/tree-cache").TreeNode>;
            }>[]>>;
            held: readonly import("@pterror/interact-behavior/view").ItemId[];
            reading: readonly Readonly<{
                id: import("@pterror/interact-widgets/tree").i53;
                branch: import("@pterror/interact-behavior/view").ItemId | null;
                inner: import("@pterror/interact-widgets/tree").i53;
            }>[];
            collection: Readonly<{
                roots: readonly import("@pterror/interact-behavior/nested-children").ItemId[];
                children: Readonly<Record<string, readonly import("@pterror/interact-behavior/nested-children").ItemId[]>>;
                labels: Readonly<Record<string, string>>;
                disabled: Readonly<Record<string, boolean>>;
            }>;
            rows: readonly Readonly<{
                item: import("@pterror/interact-behavior/view").ItemId;
                label: string;
                disabled: boolean;
                branch: boolean;
                open: boolean;
                level: import("@pterror/interact-widgets/tree").i32;
                posinset: import("@pterror/interact-widgets/tree").i53;
                setsize: import("@pterror/interact-widgets/tree").i53;
                parent: import("@pterror/interact-behavior/view").ItemId | null;
                tail: boolean;
                bare: boolean;
            }>[];
            shown: Readonly<{
                items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                labels: readonly string[];
                texts: readonly string[];
                disabled: readonly boolean[];
                groups: readonly string[];
                ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                unique: boolean;
                moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
            }>;
            runs: readonly Readonly<{
                group: string;
                start: import("@pterror/interact-widgets/listbox-groups").i53;
            }>[];
            count: import("@pterror/interact-widgets/tree").i53;
            layout: Readonly<{
                height: number;
            }>;
            start: number;
            end: number;
            width: number;
            multiple: boolean;
            anchor: import("@pterror/interact-behavior/view").ItemId | null;
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/tree").TreeCommand>[];
            focus: import("@pterror/interact-behavior/view").Ref | null;
            now: number;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/tree").i53;
            told: Readonly<{
                tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
            }>;
            columns: readonly string[];
            actions: string | null;
            branchAction: 'toggle' | 'activate';
            cell: import("@pterror/interact-widgets/tree").i32;
            pressed: import("@pterror/interact-widgets/tree").i32;
            menu: Readonly<{
                navigation: Readonly<{
                    active: import("@pterror/interact-behavior/navigation").ItemId | null;
                    asked: import("@pterror/interact-behavior/navigation").i53;
                    last: import("@pterror/interact-behavior/navigation").i53;
                    queue: readonly import("@pterror/interact-behavior/navigation").Queued[];
                    failed: string | null;
                }>;
                selection: Readonly<{
                    multiple: boolean;
                    selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                    mixed: boolean;
                }>;
                chosen: Readonly<{
                    changes: readonly Readonly<{
                        id: import("@pterror/interact-behavior/optimistic").i53;
                        op: Readonly<{
                            type: 'add' | 'remove' | 'replace';
                            items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                        }>;
                    }>[];
                    last: import("@pterror/interact-behavior/optimistic").i53;
                }>;
                shown: Readonly<{
                    items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                    labels: readonly string[];
                    texts: readonly string[];
                    disabled: readonly boolean[];
                    groups: readonly string[];
                    ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                    unique: boolean;
                    moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
                }>;
                count: import("@pterror/interact-widgets/menu").i53;
                selected: readonly import("@pterror/interact-behavior/view").ItemId[];
                waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/menu").MenuCommand>[];
                focus: import("@pterror/interact-behavior/view").Ref | null;
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/menu").i53;
                typeahead: Readonly<{
                    pause: number;
                    prefix: string;
                    until: number;
                    asked: import("@pterror/interact-behavior/typeahead").i53;
                    last: import("@pterror/interact-behavior/typeahead").i53;
                    found: import("@pterror/interact-behavior/typeahead").ItemId | null;
                    failed: string | null;
                }>;
                now: number;
                collection: Readonly<{
                    menus: Readonly<{
                        menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                        opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                        kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                        disabled: Readonly<Record<string, boolean>>;
                        groups: Readonly<Record<string, string>>;
                        groupLabels: Readonly<Record<string, string>>;
                    }>;
                    owner: import("@pterror/interact-behavior/view").ItemId | null;
                }>;
                path: readonly import("@pterror/interact-behavior/view").ItemId[];
                open: boolean;
                bar: boolean;
                reopen: import("@pterror/interact-widgets/menu").i32;
                down: Readonly<{
                    part: string;
                    item: import("@pterror/interact-behavior/view").ItemId | null;
                    open: boolean;
                }> | null;
            }>;
        }>) => readonly import("@pterror/interact-behavior/view").ItemId[];
        failed: (state: Readonly<{
            navigation: Readonly<{
                active: import("@pterror/interact-behavior/navigation").ItemId | null;
                asked: import("@pterror/interact-behavior/navigation").i53;
                last: import("@pterror/interact-behavior/navigation").i53;
                queue: readonly import("@pterror/interact-behavior/navigation").Queued[];
                failed: string | null;
            }>;
            typeahead: Readonly<{
                pause: number;
                prefix: string;
                until: number;
                asked: import("@pterror/interact-behavior/typeahead").i53;
                last: import("@pterror/interact-behavior/typeahead").i53;
                found: import("@pterror/interact-behavior/typeahead").ItemId | null;
                failed: string | null;
            }>;
            ranks: Readonly<{
                start: number;
                end: number;
                count: import("@pterror/interact-behavior/visible-ranks").i53;
                ranks: import("@pterror/interact-behavior/visible-ranks").Ranks;
                asked: import("@pterror/interact-behavior/visible-ranks").i53;
                last: import("@pterror/interact-behavior/visible-ranks").i53;
                failed: string | null;
            }>;
            windowing: Readonly<{
                overscan: import("@pterror/interact-behavior/windowing").i53;
                wanted: import("@pterror/interact-behavior/windowing").Ranks;
                asked: import("@pterror/interact-behavior/windowing").i53;
                held: readonly import("@pterror/interact-behavior/windowing").Placed[];
                parts: readonly import("@pterror/interact-behavior/windowing").ItemsAtValue[];
                tracked: readonly import("@pterror/interact-behavior/windowing").Tracked[];
                drawn: readonly import("@pterror/interact-behavior/windowing").Placed[];
                last: import("@pterror/interact-behavior/windowing").i53;
                failed: string | null;
            }>;
            selection: Readonly<{
                multiple: boolean;
                selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                mixed: boolean;
            }>;
            chosen: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        type: 'add' | 'remove' | 'replace';
                        items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
            selected: readonly import("@pterror/interact-behavior/view").ItemId[];
            expansion: Readonly<{
                multiple: boolean;
                selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                mixed: boolean;
            }>;
            opened: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        type: 'add' | 'remove' | 'replace';
                        items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
            expanded: readonly import("@pterror/interact-behavior/view").ItemId[];
            collapse: Readonly<{
                asked: import("@pterror/interact-behavior/collapse").i53;
                closing: import("@pterror/interact-behavior/collapse").Closing | null;
                queue: readonly import("@pterror/interact-behavior/collapse").Closing[];
                last: import("@pterror/interact-behavior/collapse").i53;
                failed: string | null;
            }>;
            cache: Readonly<{
                roots: readonly import("@pterror/interact-behavior/tree-cache").ItemId[];
                branches: Readonly<Record<string, readonly import("@pterror/interact-behavior/tree-cache").Read[]>>;
                nodes: Readonly<Record<string, readonly import("@pterror/interact-behavior/tree-cache").Held[]>>;
                size: import("@pterror/interact-behavior/tree-cache").i53;
            }>;
            top: Readonly<{
                pages: readonly Readonly<{
                    cursor: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                    items: readonly Readonly<{
                        item: import("@pterror/interact-behavior/tree-cache").ItemId;
                        label: string;
                        branch: boolean;
                        disabled: boolean;
                    }>[];
                    next: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                }>[];
                read: boolean;
                end: boolean;
                asked: import("@pterror/interact-behavior/cursor-pages").i53;
                at: import("@pterror/interact-behavior/cursor-pages").i53;
                count: import("@pterror/interact-behavior/cursor-pages").i53;
                parts: readonly Readonly<{
                    cursor: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                    items: readonly Readonly<{
                        item: import("@pterror/interact-behavior/tree-cache").ItemId;
                        label: string;
                        branch: boolean;
                        disabled: boolean;
                    }>[];
                    next: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                }>[];
                last: import("@pterror/interact-behavior/cursor-pages").i53;
                failed: string | null;
                again: Readonly<{
                    at: import("@pterror/interact-behavior/cursor-pages").i53;
                    count: import("@pterror/interact-behavior/cursor-pages").i53;
                }> | null;
            }>;
            branches: Readonly<Record<string, readonly Readonly<{
                branch: import("@pterror/interact-behavior/view").ItemId;
                pages: import("@pterror/interact-behavior/cursor-pages").CursorPagesState<import("@pterror/interact-behavior/tree-cache").TreeNode>;
            }>[]>>;
            held: readonly import("@pterror/interact-behavior/view").ItemId[];
            reading: readonly Readonly<{
                id: import("@pterror/interact-widgets/tree").i53;
                branch: import("@pterror/interact-behavior/view").ItemId | null;
                inner: import("@pterror/interact-widgets/tree").i53;
            }>[];
            collection: Readonly<{
                roots: readonly import("@pterror/interact-behavior/nested-children").ItemId[];
                children: Readonly<Record<string, readonly import("@pterror/interact-behavior/nested-children").ItemId[]>>;
                labels: Readonly<Record<string, string>>;
                disabled: Readonly<Record<string, boolean>>;
            }>;
            rows: readonly Readonly<{
                item: import("@pterror/interact-behavior/view").ItemId;
                label: string;
                disabled: boolean;
                branch: boolean;
                open: boolean;
                level: import("@pterror/interact-widgets/tree").i32;
                posinset: import("@pterror/interact-widgets/tree").i53;
                setsize: import("@pterror/interact-widgets/tree").i53;
                parent: import("@pterror/interact-behavior/view").ItemId | null;
                tail: boolean;
                bare: boolean;
            }>[];
            shown: Readonly<{
                items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                labels: readonly string[];
                texts: readonly string[];
                disabled: readonly boolean[];
                groups: readonly string[];
                ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                unique: boolean;
                moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
            }>;
            runs: readonly Readonly<{
                group: string;
                start: import("@pterror/interact-widgets/listbox-groups").i53;
            }>[];
            count: import("@pterror/interact-widgets/tree").i53;
            layout: Readonly<{
                height: number;
            }>;
            start: number;
            end: number;
            width: number;
            multiple: boolean;
            anchor: import("@pterror/interact-behavior/view").ItemId | null;
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/tree").TreeCommand>[];
            focus: import("@pterror/interact-behavior/view").Ref | null;
            now: number;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/tree").i53;
            told: Readonly<{
                tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
            }>;
            columns: readonly string[];
            actions: string | null;
            branchAction: 'toggle' | 'activate';
            cell: import("@pterror/interact-widgets/tree").i32;
            pressed: import("@pterror/interact-widgets/tree").i32;
            menu: Readonly<{
                navigation: Readonly<{
                    active: import("@pterror/interact-behavior/navigation").ItemId | null;
                    asked: import("@pterror/interact-behavior/navigation").i53;
                    last: import("@pterror/interact-behavior/navigation").i53;
                    queue: readonly import("@pterror/interact-behavior/navigation").Queued[];
                    failed: string | null;
                }>;
                selection: Readonly<{
                    multiple: boolean;
                    selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                    mixed: boolean;
                }>;
                chosen: Readonly<{
                    changes: readonly Readonly<{
                        id: import("@pterror/interact-behavior/optimistic").i53;
                        op: Readonly<{
                            type: 'add' | 'remove' | 'replace';
                            items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                        }>;
                    }>[];
                    last: import("@pterror/interact-behavior/optimistic").i53;
                }>;
                shown: Readonly<{
                    items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                    labels: readonly string[];
                    texts: readonly string[];
                    disabled: readonly boolean[];
                    groups: readonly string[];
                    ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                    unique: boolean;
                    moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
                }>;
                count: import("@pterror/interact-widgets/menu").i53;
                selected: readonly import("@pterror/interact-behavior/view").ItemId[];
                waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/menu").MenuCommand>[];
                focus: import("@pterror/interact-behavior/view").Ref | null;
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/menu").i53;
                typeahead: Readonly<{
                    pause: number;
                    prefix: string;
                    until: number;
                    asked: import("@pterror/interact-behavior/typeahead").i53;
                    last: import("@pterror/interact-behavior/typeahead").i53;
                    found: import("@pterror/interact-behavior/typeahead").ItemId | null;
                    failed: string | null;
                }>;
                now: number;
                collection: Readonly<{
                    menus: Readonly<{
                        menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                        opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                        kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                        disabled: Readonly<Record<string, boolean>>;
                        groups: Readonly<Record<string, string>>;
                        groupLabels: Readonly<Record<string, string>>;
                    }>;
                    owner: import("@pterror/interact-behavior/view").ItemId | null;
                }>;
                path: readonly import("@pterror/interact-behavior/view").ItemId[];
                open: boolean;
                bar: boolean;
                reopen: import("@pterror/interact-widgets/menu").i32;
                down: Readonly<{
                    part: string;
                    item: import("@pterror/interact-behavior/view").ItemId | null;
                    open: boolean;
                }> | null;
            }>;
        }>) => string | null;
        selected: (state: Readonly<{
            navigation: Readonly<{
                active: import("@pterror/interact-behavior/navigation").ItemId | null;
                asked: import("@pterror/interact-behavior/navigation").i53;
                last: import("@pterror/interact-behavior/navigation").i53;
                queue: readonly import("@pterror/interact-behavior/navigation").Queued[];
                failed: string | null;
            }>;
            typeahead: Readonly<{
                pause: number;
                prefix: string;
                until: number;
                asked: import("@pterror/interact-behavior/typeahead").i53;
                last: import("@pterror/interact-behavior/typeahead").i53;
                found: import("@pterror/interact-behavior/typeahead").ItemId | null;
                failed: string | null;
            }>;
            ranks: Readonly<{
                start: number;
                end: number;
                count: import("@pterror/interact-behavior/visible-ranks").i53;
                ranks: import("@pterror/interact-behavior/visible-ranks").Ranks;
                asked: import("@pterror/interact-behavior/visible-ranks").i53;
                last: import("@pterror/interact-behavior/visible-ranks").i53;
                failed: string | null;
            }>;
            windowing: Readonly<{
                overscan: import("@pterror/interact-behavior/windowing").i53;
                wanted: import("@pterror/interact-behavior/windowing").Ranks;
                asked: import("@pterror/interact-behavior/windowing").i53;
                held: readonly import("@pterror/interact-behavior/windowing").Placed[];
                parts: readonly import("@pterror/interact-behavior/windowing").ItemsAtValue[];
                tracked: readonly import("@pterror/interact-behavior/windowing").Tracked[];
                drawn: readonly import("@pterror/interact-behavior/windowing").Placed[];
                last: import("@pterror/interact-behavior/windowing").i53;
                failed: string | null;
            }>;
            selection: Readonly<{
                multiple: boolean;
                selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                mixed: boolean;
            }>;
            chosen: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        type: 'add' | 'remove' | 'replace';
                        items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
            selected: readonly import("@pterror/interact-behavior/view").ItemId[];
            expansion: Readonly<{
                multiple: boolean;
                selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                mixed: boolean;
            }>;
            opened: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        type: 'add' | 'remove' | 'replace';
                        items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
            expanded: readonly import("@pterror/interact-behavior/view").ItemId[];
            collapse: Readonly<{
                asked: import("@pterror/interact-behavior/collapse").i53;
                closing: import("@pterror/interact-behavior/collapse").Closing | null;
                queue: readonly import("@pterror/interact-behavior/collapse").Closing[];
                last: import("@pterror/interact-behavior/collapse").i53;
                failed: string | null;
            }>;
            cache: Readonly<{
                roots: readonly import("@pterror/interact-behavior/tree-cache").ItemId[];
                branches: Readonly<Record<string, readonly import("@pterror/interact-behavior/tree-cache").Read[]>>;
                nodes: Readonly<Record<string, readonly import("@pterror/interact-behavior/tree-cache").Held[]>>;
                size: import("@pterror/interact-behavior/tree-cache").i53;
            }>;
            top: Readonly<{
                pages: readonly Readonly<{
                    cursor: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                    items: readonly Readonly<{
                        item: import("@pterror/interact-behavior/tree-cache").ItemId;
                        label: string;
                        branch: boolean;
                        disabled: boolean;
                    }>[];
                    next: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                }>[];
                read: boolean;
                end: boolean;
                asked: import("@pterror/interact-behavior/cursor-pages").i53;
                at: import("@pterror/interact-behavior/cursor-pages").i53;
                count: import("@pterror/interact-behavior/cursor-pages").i53;
                parts: readonly Readonly<{
                    cursor: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                    items: readonly Readonly<{
                        item: import("@pterror/interact-behavior/tree-cache").ItemId;
                        label: string;
                        branch: boolean;
                        disabled: boolean;
                    }>[];
                    next: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                }>[];
                last: import("@pterror/interact-behavior/cursor-pages").i53;
                failed: string | null;
                again: Readonly<{
                    at: import("@pterror/interact-behavior/cursor-pages").i53;
                    count: import("@pterror/interact-behavior/cursor-pages").i53;
                }> | null;
            }>;
            branches: Readonly<Record<string, readonly Readonly<{
                branch: import("@pterror/interact-behavior/view").ItemId;
                pages: import("@pterror/interact-behavior/cursor-pages").CursorPagesState<import("@pterror/interact-behavior/tree-cache").TreeNode>;
            }>[]>>;
            held: readonly import("@pterror/interact-behavior/view").ItemId[];
            reading: readonly Readonly<{
                id: import("@pterror/interact-widgets/tree").i53;
                branch: import("@pterror/interact-behavior/view").ItemId | null;
                inner: import("@pterror/interact-widgets/tree").i53;
            }>[];
            collection: Readonly<{
                roots: readonly import("@pterror/interact-behavior/nested-children").ItemId[];
                children: Readonly<Record<string, readonly import("@pterror/interact-behavior/nested-children").ItemId[]>>;
                labels: Readonly<Record<string, string>>;
                disabled: Readonly<Record<string, boolean>>;
            }>;
            rows: readonly Readonly<{
                item: import("@pterror/interact-behavior/view").ItemId;
                label: string;
                disabled: boolean;
                branch: boolean;
                open: boolean;
                level: import("@pterror/interact-widgets/tree").i32;
                posinset: import("@pterror/interact-widgets/tree").i53;
                setsize: import("@pterror/interact-widgets/tree").i53;
                parent: import("@pterror/interact-behavior/view").ItemId | null;
                tail: boolean;
                bare: boolean;
            }>[];
            shown: Readonly<{
                items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                labels: readonly string[];
                texts: readonly string[];
                disabled: readonly boolean[];
                groups: readonly string[];
                ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                unique: boolean;
                moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
            }>;
            runs: readonly Readonly<{
                group: string;
                start: import("@pterror/interact-widgets/listbox-groups").i53;
            }>[];
            count: import("@pterror/interact-widgets/tree").i53;
            layout: Readonly<{
                height: number;
            }>;
            start: number;
            end: number;
            width: number;
            multiple: boolean;
            anchor: import("@pterror/interact-behavior/view").ItemId | null;
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/tree").TreeCommand>[];
            focus: import("@pterror/interact-behavior/view").Ref | null;
            now: number;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/tree").i53;
            told: Readonly<{
                tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
            }>;
            columns: readonly string[];
            actions: string | null;
            branchAction: 'toggle' | 'activate';
            cell: import("@pterror/interact-widgets/tree").i32;
            pressed: import("@pterror/interact-widgets/tree").i32;
            menu: Readonly<{
                navigation: Readonly<{
                    active: import("@pterror/interact-behavior/navigation").ItemId | null;
                    asked: import("@pterror/interact-behavior/navigation").i53;
                    last: import("@pterror/interact-behavior/navigation").i53;
                    queue: readonly import("@pterror/interact-behavior/navigation").Queued[];
                    failed: string | null;
                }>;
                selection: Readonly<{
                    multiple: boolean;
                    selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                    mixed: boolean;
                }>;
                chosen: Readonly<{
                    changes: readonly Readonly<{
                        id: import("@pterror/interact-behavior/optimistic").i53;
                        op: Readonly<{
                            type: 'add' | 'remove' | 'replace';
                            items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                        }>;
                    }>[];
                    last: import("@pterror/interact-behavior/optimistic").i53;
                }>;
                shown: Readonly<{
                    items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                    labels: readonly string[];
                    texts: readonly string[];
                    disabled: readonly boolean[];
                    groups: readonly string[];
                    ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                    unique: boolean;
                    moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
                }>;
                count: import("@pterror/interact-widgets/menu").i53;
                selected: readonly import("@pterror/interact-behavior/view").ItemId[];
                waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/menu").MenuCommand>[];
                focus: import("@pterror/interact-behavior/view").Ref | null;
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/menu").i53;
                typeahead: Readonly<{
                    pause: number;
                    prefix: string;
                    until: number;
                    asked: import("@pterror/interact-behavior/typeahead").i53;
                    last: import("@pterror/interact-behavior/typeahead").i53;
                    found: import("@pterror/interact-behavior/typeahead").ItemId | null;
                    failed: string | null;
                }>;
                now: number;
                collection: Readonly<{
                    menus: Readonly<{
                        menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                        opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                        kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                        disabled: Readonly<Record<string, boolean>>;
                        groups: Readonly<Record<string, string>>;
                        groupLabels: Readonly<Record<string, string>>;
                    }>;
                    owner: import("@pterror/interact-behavior/view").ItemId | null;
                }>;
                path: readonly import("@pterror/interact-behavior/view").ItemId[];
                open: boolean;
                bar: boolean;
                reopen: import("@pterror/interact-widgets/menu").i32;
                down: Readonly<{
                    part: string;
                    item: import("@pterror/interact-behavior/view").ItemId | null;
                    open: boolean;
                }> | null;
            }>;
        }>) => readonly import("@pterror/interact-behavior/view").ItemId[];
        shown: (state: Readonly<{
            navigation: Readonly<{
                active: import("@pterror/interact-behavior/navigation").ItemId | null;
                asked: import("@pterror/interact-behavior/navigation").i53;
                last: import("@pterror/interact-behavior/navigation").i53;
                queue: readonly import("@pterror/interact-behavior/navigation").Queued[];
                failed: string | null;
            }>;
            typeahead: Readonly<{
                pause: number;
                prefix: string;
                until: number;
                asked: import("@pterror/interact-behavior/typeahead").i53;
                last: import("@pterror/interact-behavior/typeahead").i53;
                found: import("@pterror/interact-behavior/typeahead").ItemId | null;
                failed: string | null;
            }>;
            ranks: Readonly<{
                start: number;
                end: number;
                count: import("@pterror/interact-behavior/visible-ranks").i53;
                ranks: import("@pterror/interact-behavior/visible-ranks").Ranks;
                asked: import("@pterror/interact-behavior/visible-ranks").i53;
                last: import("@pterror/interact-behavior/visible-ranks").i53;
                failed: string | null;
            }>;
            windowing: Readonly<{
                overscan: import("@pterror/interact-behavior/windowing").i53;
                wanted: import("@pterror/interact-behavior/windowing").Ranks;
                asked: import("@pterror/interact-behavior/windowing").i53;
                held: readonly import("@pterror/interact-behavior/windowing").Placed[];
                parts: readonly import("@pterror/interact-behavior/windowing").ItemsAtValue[];
                tracked: readonly import("@pterror/interact-behavior/windowing").Tracked[];
                drawn: readonly import("@pterror/interact-behavior/windowing").Placed[];
                last: import("@pterror/interact-behavior/windowing").i53;
                failed: string | null;
            }>;
            selection: Readonly<{
                multiple: boolean;
                selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                mixed: boolean;
            }>;
            chosen: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        type: 'add' | 'remove' | 'replace';
                        items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
            selected: readonly import("@pterror/interact-behavior/view").ItemId[];
            expansion: Readonly<{
                multiple: boolean;
                selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                mixed: boolean;
            }>;
            opened: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        type: 'add' | 'remove' | 'replace';
                        items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
            expanded: readonly import("@pterror/interact-behavior/view").ItemId[];
            collapse: Readonly<{
                asked: import("@pterror/interact-behavior/collapse").i53;
                closing: import("@pterror/interact-behavior/collapse").Closing | null;
                queue: readonly import("@pterror/interact-behavior/collapse").Closing[];
                last: import("@pterror/interact-behavior/collapse").i53;
                failed: string | null;
            }>;
            cache: Readonly<{
                roots: readonly import("@pterror/interact-behavior/tree-cache").ItemId[];
                branches: Readonly<Record<string, readonly import("@pterror/interact-behavior/tree-cache").Read[]>>;
                nodes: Readonly<Record<string, readonly import("@pterror/interact-behavior/tree-cache").Held[]>>;
                size: import("@pterror/interact-behavior/tree-cache").i53;
            }>;
            top: Readonly<{
                pages: readonly Readonly<{
                    cursor: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                    items: readonly Readonly<{
                        item: import("@pterror/interact-behavior/tree-cache").ItemId;
                        label: string;
                        branch: boolean;
                        disabled: boolean;
                    }>[];
                    next: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                }>[];
                read: boolean;
                end: boolean;
                asked: import("@pterror/interact-behavior/cursor-pages").i53;
                at: import("@pterror/interact-behavior/cursor-pages").i53;
                count: import("@pterror/interact-behavior/cursor-pages").i53;
                parts: readonly Readonly<{
                    cursor: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                    items: readonly Readonly<{
                        item: import("@pterror/interact-behavior/tree-cache").ItemId;
                        label: string;
                        branch: boolean;
                        disabled: boolean;
                    }>[];
                    next: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                }>[];
                last: import("@pterror/interact-behavior/cursor-pages").i53;
                failed: string | null;
                again: Readonly<{
                    at: import("@pterror/interact-behavior/cursor-pages").i53;
                    count: import("@pterror/interact-behavior/cursor-pages").i53;
                }> | null;
            }>;
            branches: Readonly<Record<string, readonly Readonly<{
                branch: import("@pterror/interact-behavior/view").ItemId;
                pages: import("@pterror/interact-behavior/cursor-pages").CursorPagesState<import("@pterror/interact-behavior/tree-cache").TreeNode>;
            }>[]>>;
            held: readonly import("@pterror/interact-behavior/view").ItemId[];
            reading: readonly Readonly<{
                id: import("@pterror/interact-widgets/tree").i53;
                branch: import("@pterror/interact-behavior/view").ItemId | null;
                inner: import("@pterror/interact-widgets/tree").i53;
            }>[];
            collection: Readonly<{
                roots: readonly import("@pterror/interact-behavior/nested-children").ItemId[];
                children: Readonly<Record<string, readonly import("@pterror/interact-behavior/nested-children").ItemId[]>>;
                labels: Readonly<Record<string, string>>;
                disabled: Readonly<Record<string, boolean>>;
            }>;
            rows: readonly Readonly<{
                item: import("@pterror/interact-behavior/view").ItemId;
                label: string;
                disabled: boolean;
                branch: boolean;
                open: boolean;
                level: import("@pterror/interact-widgets/tree").i32;
                posinset: import("@pterror/interact-widgets/tree").i53;
                setsize: import("@pterror/interact-widgets/tree").i53;
                parent: import("@pterror/interact-behavior/view").ItemId | null;
                tail: boolean;
                bare: boolean;
            }>[];
            shown: Readonly<{
                items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                labels: readonly string[];
                texts: readonly string[];
                disabled: readonly boolean[];
                groups: readonly string[];
                ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                unique: boolean;
                moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
            }>;
            runs: readonly Readonly<{
                group: string;
                start: import("@pterror/interact-widgets/listbox-groups").i53;
            }>[];
            count: import("@pterror/interact-widgets/tree").i53;
            layout: Readonly<{
                height: number;
            }>;
            start: number;
            end: number;
            width: number;
            multiple: boolean;
            anchor: import("@pterror/interact-behavior/view").ItemId | null;
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/tree").TreeCommand>[];
            focus: import("@pterror/interact-behavior/view").Ref | null;
            now: number;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/tree").i53;
            told: Readonly<{
                tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
            }>;
            columns: readonly string[];
            actions: string | null;
            branchAction: 'toggle' | 'activate';
            cell: import("@pterror/interact-widgets/tree").i32;
            pressed: import("@pterror/interact-widgets/tree").i32;
            menu: Readonly<{
                navigation: Readonly<{
                    active: import("@pterror/interact-behavior/navigation").ItemId | null;
                    asked: import("@pterror/interact-behavior/navigation").i53;
                    last: import("@pterror/interact-behavior/navigation").i53;
                    queue: readonly import("@pterror/interact-behavior/navigation").Queued[];
                    failed: string | null;
                }>;
                selection: Readonly<{
                    multiple: boolean;
                    selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                    mixed: boolean;
                }>;
                chosen: Readonly<{
                    changes: readonly Readonly<{
                        id: import("@pterror/interact-behavior/optimistic").i53;
                        op: Readonly<{
                            type: 'add' | 'remove' | 'replace';
                            items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                        }>;
                    }>[];
                    last: import("@pterror/interact-behavior/optimistic").i53;
                }>;
                shown: Readonly<{
                    items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                    labels: readonly string[];
                    texts: readonly string[];
                    disabled: readonly boolean[];
                    groups: readonly string[];
                    ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                    unique: boolean;
                    moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
                }>;
                count: import("@pterror/interact-widgets/menu").i53;
                selected: readonly import("@pterror/interact-behavior/view").ItemId[];
                waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/menu").MenuCommand>[];
                focus: import("@pterror/interact-behavior/view").Ref | null;
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/menu").i53;
                typeahead: Readonly<{
                    pause: number;
                    prefix: string;
                    until: number;
                    asked: import("@pterror/interact-behavior/typeahead").i53;
                    last: import("@pterror/interact-behavior/typeahead").i53;
                    found: import("@pterror/interact-behavior/typeahead").ItemId | null;
                    failed: string | null;
                }>;
                now: number;
                collection: Readonly<{
                    menus: Readonly<{
                        menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                        opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                        kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                        disabled: Readonly<Record<string, boolean>>;
                        groups: Readonly<Record<string, string>>;
                        groupLabels: Readonly<Record<string, string>>;
                    }>;
                    owner: import("@pterror/interact-behavior/view").ItemId | null;
                }>;
                path: readonly import("@pterror/interact-behavior/view").ItemId[];
                open: boolean;
                bar: boolean;
                reopen: import("@pterror/interact-widgets/menu").i32;
                down: Readonly<{
                    part: string;
                    item: import("@pterror/interact-behavior/view").ItemId | null;
                    open: boolean;
                }> | null;
            }>;
        }>) => readonly import("@pterror/interact-behavior/view").ItemId[];
        typing: (state: Readonly<{
            navigation: Readonly<{
                active: import("@pterror/interact-behavior/navigation").ItemId | null;
                asked: import("@pterror/interact-behavior/navigation").i53;
                last: import("@pterror/interact-behavior/navigation").i53;
                queue: readonly import("@pterror/interact-behavior/navigation").Queued[];
                failed: string | null;
            }>;
            typeahead: Readonly<{
                pause: number;
                prefix: string;
                until: number;
                asked: import("@pterror/interact-behavior/typeahead").i53;
                last: import("@pterror/interact-behavior/typeahead").i53;
                found: import("@pterror/interact-behavior/typeahead").ItemId | null;
                failed: string | null;
            }>;
            ranks: Readonly<{
                start: number;
                end: number;
                count: import("@pterror/interact-behavior/visible-ranks").i53;
                ranks: import("@pterror/interact-behavior/visible-ranks").Ranks;
                asked: import("@pterror/interact-behavior/visible-ranks").i53;
                last: import("@pterror/interact-behavior/visible-ranks").i53;
                failed: string | null;
            }>;
            windowing: Readonly<{
                overscan: import("@pterror/interact-behavior/windowing").i53;
                wanted: import("@pterror/interact-behavior/windowing").Ranks;
                asked: import("@pterror/interact-behavior/windowing").i53;
                held: readonly import("@pterror/interact-behavior/windowing").Placed[];
                parts: readonly import("@pterror/interact-behavior/windowing").ItemsAtValue[];
                tracked: readonly import("@pterror/interact-behavior/windowing").Tracked[];
                drawn: readonly import("@pterror/interact-behavior/windowing").Placed[];
                last: import("@pterror/interact-behavior/windowing").i53;
                failed: string | null;
            }>;
            selection: Readonly<{
                multiple: boolean;
                selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                mixed: boolean;
            }>;
            chosen: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        type: 'add' | 'remove' | 'replace';
                        items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
            selected: readonly import("@pterror/interact-behavior/view").ItemId[];
            expansion: Readonly<{
                multiple: boolean;
                selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                mixed: boolean;
            }>;
            opened: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        type: 'add' | 'remove' | 'replace';
                        items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
            expanded: readonly import("@pterror/interact-behavior/view").ItemId[];
            collapse: Readonly<{
                asked: import("@pterror/interact-behavior/collapse").i53;
                closing: import("@pterror/interact-behavior/collapse").Closing | null;
                queue: readonly import("@pterror/interact-behavior/collapse").Closing[];
                last: import("@pterror/interact-behavior/collapse").i53;
                failed: string | null;
            }>;
            cache: Readonly<{
                roots: readonly import("@pterror/interact-behavior/tree-cache").ItemId[];
                branches: Readonly<Record<string, readonly import("@pterror/interact-behavior/tree-cache").Read[]>>;
                nodes: Readonly<Record<string, readonly import("@pterror/interact-behavior/tree-cache").Held[]>>;
                size: import("@pterror/interact-behavior/tree-cache").i53;
            }>;
            top: Readonly<{
                pages: readonly Readonly<{
                    cursor: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                    items: readonly Readonly<{
                        item: import("@pterror/interact-behavior/tree-cache").ItemId;
                        label: string;
                        branch: boolean;
                        disabled: boolean;
                    }>[];
                    next: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                }>[];
                read: boolean;
                end: boolean;
                asked: import("@pterror/interact-behavior/cursor-pages").i53;
                at: import("@pterror/interact-behavior/cursor-pages").i53;
                count: import("@pterror/interact-behavior/cursor-pages").i53;
                parts: readonly Readonly<{
                    cursor: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                    items: readonly Readonly<{
                        item: import("@pterror/interact-behavior/tree-cache").ItemId;
                        label: string;
                        branch: boolean;
                        disabled: boolean;
                    }>[];
                    next: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                }>[];
                last: import("@pterror/interact-behavior/cursor-pages").i53;
                failed: string | null;
                again: Readonly<{
                    at: import("@pterror/interact-behavior/cursor-pages").i53;
                    count: import("@pterror/interact-behavior/cursor-pages").i53;
                }> | null;
            }>;
            branches: Readonly<Record<string, readonly Readonly<{
                branch: import("@pterror/interact-behavior/view").ItemId;
                pages: import("@pterror/interact-behavior/cursor-pages").CursorPagesState<import("@pterror/interact-behavior/tree-cache").TreeNode>;
            }>[]>>;
            held: readonly import("@pterror/interact-behavior/view").ItemId[];
            reading: readonly Readonly<{
                id: import("@pterror/interact-widgets/tree").i53;
                branch: import("@pterror/interact-behavior/view").ItemId | null;
                inner: import("@pterror/interact-widgets/tree").i53;
            }>[];
            collection: Readonly<{
                roots: readonly import("@pterror/interact-behavior/nested-children").ItemId[];
                children: Readonly<Record<string, readonly import("@pterror/interact-behavior/nested-children").ItemId[]>>;
                labels: Readonly<Record<string, string>>;
                disabled: Readonly<Record<string, boolean>>;
            }>;
            rows: readonly Readonly<{
                item: import("@pterror/interact-behavior/view").ItemId;
                label: string;
                disabled: boolean;
                branch: boolean;
                open: boolean;
                level: import("@pterror/interact-widgets/tree").i32;
                posinset: import("@pterror/interact-widgets/tree").i53;
                setsize: import("@pterror/interact-widgets/tree").i53;
                parent: import("@pterror/interact-behavior/view").ItemId | null;
                tail: boolean;
                bare: boolean;
            }>[];
            shown: Readonly<{
                items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                labels: readonly string[];
                texts: readonly string[];
                disabled: readonly boolean[];
                groups: readonly string[];
                ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                unique: boolean;
                moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
            }>;
            runs: readonly Readonly<{
                group: string;
                start: import("@pterror/interact-widgets/listbox-groups").i53;
            }>[];
            count: import("@pterror/interact-widgets/tree").i53;
            layout: Readonly<{
                height: number;
            }>;
            start: number;
            end: number;
            width: number;
            multiple: boolean;
            anchor: import("@pterror/interact-behavior/view").ItemId | null;
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/tree").TreeCommand>[];
            focus: import("@pterror/interact-behavior/view").Ref | null;
            now: number;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/tree").i53;
            told: Readonly<{
                tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
            }>;
            columns: readonly string[];
            actions: string | null;
            branchAction: 'toggle' | 'activate';
            cell: import("@pterror/interact-widgets/tree").i32;
            pressed: import("@pterror/interact-widgets/tree").i32;
            menu: Readonly<{
                navigation: Readonly<{
                    active: import("@pterror/interact-behavior/navigation").ItemId | null;
                    asked: import("@pterror/interact-behavior/navigation").i53;
                    last: import("@pterror/interact-behavior/navigation").i53;
                    queue: readonly import("@pterror/interact-behavior/navigation").Queued[];
                    failed: string | null;
                }>;
                selection: Readonly<{
                    multiple: boolean;
                    selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                    mixed: boolean;
                }>;
                chosen: Readonly<{
                    changes: readonly Readonly<{
                        id: import("@pterror/interact-behavior/optimistic").i53;
                        op: Readonly<{
                            type: 'add' | 'remove' | 'replace';
                            items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                        }>;
                    }>[];
                    last: import("@pterror/interact-behavior/optimistic").i53;
                }>;
                shown: Readonly<{
                    items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                    labels: readonly string[];
                    texts: readonly string[];
                    disabled: readonly boolean[];
                    groups: readonly string[];
                    ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                    unique: boolean;
                    moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
                }>;
                count: import("@pterror/interact-widgets/menu").i53;
                selected: readonly import("@pterror/interact-behavior/view").ItemId[];
                waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/menu").MenuCommand>[];
                focus: import("@pterror/interact-behavior/view").Ref | null;
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/menu").i53;
                typeahead: Readonly<{
                    pause: number;
                    prefix: string;
                    until: number;
                    asked: import("@pterror/interact-behavior/typeahead").i53;
                    last: import("@pterror/interact-behavior/typeahead").i53;
                    found: import("@pterror/interact-behavior/typeahead").ItemId | null;
                    failed: string | null;
                }>;
                now: number;
                collection: Readonly<{
                    menus: Readonly<{
                        menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                        opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                        kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                        disabled: Readonly<Record<string, boolean>>;
                        groups: Readonly<Record<string, string>>;
                        groupLabels: Readonly<Record<string, string>>;
                    }>;
                    owner: import("@pterror/interact-behavior/view").ItemId | null;
                }>;
                path: readonly import("@pterror/interact-behavior/view").ItemId[];
                open: boolean;
                bar: boolean;
                reopen: import("@pterror/interact-widgets/menu").i32;
                down: Readonly<{
                    part: string;
                    item: import("@pterror/interact-behavior/view").ItemId | null;
                    open: boolean;
                }> | null;
            }>;
        }>) => boolean;
        checked: (state: Readonly<{
            navigation: Readonly<{
                active: import("@pterror/interact-behavior/navigation").ItemId | null;
                asked: import("@pterror/interact-behavior/navigation").i53;
                last: import("@pterror/interact-behavior/navigation").i53;
                queue: readonly import("@pterror/interact-behavior/navigation").Queued[];
                failed: string | null;
            }>;
            typeahead: Readonly<{
                pause: number;
                prefix: string;
                until: number;
                asked: import("@pterror/interact-behavior/typeahead").i53;
                last: import("@pterror/interact-behavior/typeahead").i53;
                found: import("@pterror/interact-behavior/typeahead").ItemId | null;
                failed: string | null;
            }>;
            ranks: Readonly<{
                start: number;
                end: number;
                count: import("@pterror/interact-behavior/visible-ranks").i53;
                ranks: import("@pterror/interact-behavior/visible-ranks").Ranks;
                asked: import("@pterror/interact-behavior/visible-ranks").i53;
                last: import("@pterror/interact-behavior/visible-ranks").i53;
                failed: string | null;
            }>;
            windowing: Readonly<{
                overscan: import("@pterror/interact-behavior/windowing").i53;
                wanted: import("@pterror/interact-behavior/windowing").Ranks;
                asked: import("@pterror/interact-behavior/windowing").i53;
                held: readonly import("@pterror/interact-behavior/windowing").Placed[];
                parts: readonly import("@pterror/interact-behavior/windowing").ItemsAtValue[];
                tracked: readonly import("@pterror/interact-behavior/windowing").Tracked[];
                drawn: readonly import("@pterror/interact-behavior/windowing").Placed[];
                last: import("@pterror/interact-behavior/windowing").i53;
                failed: string | null;
            }>;
            selection: Readonly<{
                multiple: boolean;
                selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                mixed: boolean;
            }>;
            chosen: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        type: 'add' | 'remove' | 'replace';
                        items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
            selected: readonly import("@pterror/interact-behavior/view").ItemId[];
            expansion: Readonly<{
                multiple: boolean;
                selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                mixed: boolean;
            }>;
            opened: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        type: 'add' | 'remove' | 'replace';
                        items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
            expanded: readonly import("@pterror/interact-behavior/view").ItemId[];
            collapse: Readonly<{
                asked: import("@pterror/interact-behavior/collapse").i53;
                closing: import("@pterror/interact-behavior/collapse").Closing | null;
                queue: readonly import("@pterror/interact-behavior/collapse").Closing[];
                last: import("@pterror/interact-behavior/collapse").i53;
                failed: string | null;
            }>;
            cache: Readonly<{
                roots: readonly import("@pterror/interact-behavior/tree-cache").ItemId[];
                branches: Readonly<Record<string, readonly import("@pterror/interact-behavior/tree-cache").Read[]>>;
                nodes: Readonly<Record<string, readonly import("@pterror/interact-behavior/tree-cache").Held[]>>;
                size: import("@pterror/interact-behavior/tree-cache").i53;
            }>;
            top: Readonly<{
                pages: readonly Readonly<{
                    cursor: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                    items: readonly Readonly<{
                        item: import("@pterror/interact-behavior/tree-cache").ItemId;
                        label: string;
                        branch: boolean;
                        disabled: boolean;
                    }>[];
                    next: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                }>[];
                read: boolean;
                end: boolean;
                asked: import("@pterror/interact-behavior/cursor-pages").i53;
                at: import("@pterror/interact-behavior/cursor-pages").i53;
                count: import("@pterror/interact-behavior/cursor-pages").i53;
                parts: readonly Readonly<{
                    cursor: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                    items: readonly Readonly<{
                        item: import("@pterror/interact-behavior/tree-cache").ItemId;
                        label: string;
                        branch: boolean;
                        disabled: boolean;
                    }>[];
                    next: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                }>[];
                last: import("@pterror/interact-behavior/cursor-pages").i53;
                failed: string | null;
                again: Readonly<{
                    at: import("@pterror/interact-behavior/cursor-pages").i53;
                    count: import("@pterror/interact-behavior/cursor-pages").i53;
                }> | null;
            }>;
            branches: Readonly<Record<string, readonly Readonly<{
                branch: import("@pterror/interact-behavior/view").ItemId;
                pages: import("@pterror/interact-behavior/cursor-pages").CursorPagesState<import("@pterror/interact-behavior/tree-cache").TreeNode>;
            }>[]>>;
            held: readonly import("@pterror/interact-behavior/view").ItemId[];
            reading: readonly Readonly<{
                id: import("@pterror/interact-widgets/tree").i53;
                branch: import("@pterror/interact-behavior/view").ItemId | null;
                inner: import("@pterror/interact-widgets/tree").i53;
            }>[];
            collection: Readonly<{
                roots: readonly import("@pterror/interact-behavior/nested-children").ItemId[];
                children: Readonly<Record<string, readonly import("@pterror/interact-behavior/nested-children").ItemId[]>>;
                labels: Readonly<Record<string, string>>;
                disabled: Readonly<Record<string, boolean>>;
            }>;
            rows: readonly Readonly<{
                item: import("@pterror/interact-behavior/view").ItemId;
                label: string;
                disabled: boolean;
                branch: boolean;
                open: boolean;
                level: import("@pterror/interact-widgets/tree").i32;
                posinset: import("@pterror/interact-widgets/tree").i53;
                setsize: import("@pterror/interact-widgets/tree").i53;
                parent: import("@pterror/interact-behavior/view").ItemId | null;
                tail: boolean;
                bare: boolean;
            }>[];
            shown: Readonly<{
                items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                labels: readonly string[];
                texts: readonly string[];
                disabled: readonly boolean[];
                groups: readonly string[];
                ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                unique: boolean;
                moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
            }>;
            runs: readonly Readonly<{
                group: string;
                start: import("@pterror/interact-widgets/listbox-groups").i53;
            }>[];
            count: import("@pterror/interact-widgets/tree").i53;
            layout: Readonly<{
                height: number;
            }>;
            start: number;
            end: number;
            width: number;
            multiple: boolean;
            anchor: import("@pterror/interact-behavior/view").ItemId | null;
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/tree").TreeCommand>[];
            focus: import("@pterror/interact-behavior/view").Ref | null;
            now: number;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/tree").i53;
            told: Readonly<{
                tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
            }>;
            columns: readonly string[];
            actions: string | null;
            branchAction: 'toggle' | 'activate';
            cell: import("@pterror/interact-widgets/tree").i32;
            pressed: import("@pterror/interact-widgets/tree").i32;
            menu: Readonly<{
                navigation: Readonly<{
                    active: import("@pterror/interact-behavior/navigation").ItemId | null;
                    asked: import("@pterror/interact-behavior/navigation").i53;
                    last: import("@pterror/interact-behavior/navigation").i53;
                    queue: readonly import("@pterror/interact-behavior/navigation").Queued[];
                    failed: string | null;
                }>;
                selection: Readonly<{
                    multiple: boolean;
                    selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                    mixed: boolean;
                }>;
                chosen: Readonly<{
                    changes: readonly Readonly<{
                        id: import("@pterror/interact-behavior/optimistic").i53;
                        op: Readonly<{
                            type: 'add' | 'remove' | 'replace';
                            items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                        }>;
                    }>[];
                    last: import("@pterror/interact-behavior/optimistic").i53;
                }>;
                shown: Readonly<{
                    items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                    labels: readonly string[];
                    texts: readonly string[];
                    disabled: readonly boolean[];
                    groups: readonly string[];
                    ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                    unique: boolean;
                    moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
                }>;
                count: import("@pterror/interact-widgets/menu").i53;
                selected: readonly import("@pterror/interact-behavior/view").ItemId[];
                waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/menu").MenuCommand>[];
                focus: import("@pterror/interact-behavior/view").Ref | null;
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/menu").i53;
                typeahead: Readonly<{
                    pause: number;
                    prefix: string;
                    until: number;
                    asked: import("@pterror/interact-behavior/typeahead").i53;
                    last: import("@pterror/interact-behavior/typeahead").i53;
                    found: import("@pterror/interact-behavior/typeahead").ItemId | null;
                    failed: string | null;
                }>;
                now: number;
                collection: Readonly<{
                    menus: Readonly<{
                        menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                        opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                        kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                        disabled: Readonly<Record<string, boolean>>;
                        groups: Readonly<Record<string, string>>;
                        groupLabels: Readonly<Record<string, string>>;
                    }>;
                    owner: import("@pterror/interact-behavior/view").ItemId | null;
                }>;
                path: readonly import("@pterror/interact-behavior/view").ItemId[];
                open: boolean;
                bar: boolean;
                reopen: import("@pterror/interact-widgets/menu").i32;
                down: Readonly<{
                    part: string;
                    item: import("@pterror/interact-behavior/view").ItemId | null;
                    open: boolean;
                }> | null;
            }>;
        }>) => readonly import("@pterror/interact-behavior/view").ItemId[];
        menuShown: (state: Readonly<{
            navigation: Readonly<{
                active: import("@pterror/interact-behavior/navigation").ItemId | null;
                asked: import("@pterror/interact-behavior/navigation").i53;
                last: import("@pterror/interact-behavior/navigation").i53;
                queue: readonly import("@pterror/interact-behavior/navigation").Queued[];
                failed: string | null;
            }>;
            typeahead: Readonly<{
                pause: number;
                prefix: string;
                until: number;
                asked: import("@pterror/interact-behavior/typeahead").i53;
                last: import("@pterror/interact-behavior/typeahead").i53;
                found: import("@pterror/interact-behavior/typeahead").ItemId | null;
                failed: string | null;
            }>;
            ranks: Readonly<{
                start: number;
                end: number;
                count: import("@pterror/interact-behavior/visible-ranks").i53;
                ranks: import("@pterror/interact-behavior/visible-ranks").Ranks;
                asked: import("@pterror/interact-behavior/visible-ranks").i53;
                last: import("@pterror/interact-behavior/visible-ranks").i53;
                failed: string | null;
            }>;
            windowing: Readonly<{
                overscan: import("@pterror/interact-behavior/windowing").i53;
                wanted: import("@pterror/interact-behavior/windowing").Ranks;
                asked: import("@pterror/interact-behavior/windowing").i53;
                held: readonly import("@pterror/interact-behavior/windowing").Placed[];
                parts: readonly import("@pterror/interact-behavior/windowing").ItemsAtValue[];
                tracked: readonly import("@pterror/interact-behavior/windowing").Tracked[];
                drawn: readonly import("@pterror/interact-behavior/windowing").Placed[];
                last: import("@pterror/interact-behavior/windowing").i53;
                failed: string | null;
            }>;
            selection: Readonly<{
                multiple: boolean;
                selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                mixed: boolean;
            }>;
            chosen: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        type: 'add' | 'remove' | 'replace';
                        items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
            selected: readonly import("@pterror/interact-behavior/view").ItemId[];
            expansion: Readonly<{
                multiple: boolean;
                selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                mixed: boolean;
            }>;
            opened: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        type: 'add' | 'remove' | 'replace';
                        items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
            expanded: readonly import("@pterror/interact-behavior/view").ItemId[];
            collapse: Readonly<{
                asked: import("@pterror/interact-behavior/collapse").i53;
                closing: import("@pterror/interact-behavior/collapse").Closing | null;
                queue: readonly import("@pterror/interact-behavior/collapse").Closing[];
                last: import("@pterror/interact-behavior/collapse").i53;
                failed: string | null;
            }>;
            cache: Readonly<{
                roots: readonly import("@pterror/interact-behavior/tree-cache").ItemId[];
                branches: Readonly<Record<string, readonly import("@pterror/interact-behavior/tree-cache").Read[]>>;
                nodes: Readonly<Record<string, readonly import("@pterror/interact-behavior/tree-cache").Held[]>>;
                size: import("@pterror/interact-behavior/tree-cache").i53;
            }>;
            top: Readonly<{
                pages: readonly Readonly<{
                    cursor: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                    items: readonly Readonly<{
                        item: import("@pterror/interact-behavior/tree-cache").ItemId;
                        label: string;
                        branch: boolean;
                        disabled: boolean;
                    }>[];
                    next: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                }>[];
                read: boolean;
                end: boolean;
                asked: import("@pterror/interact-behavior/cursor-pages").i53;
                at: import("@pterror/interact-behavior/cursor-pages").i53;
                count: import("@pterror/interact-behavior/cursor-pages").i53;
                parts: readonly Readonly<{
                    cursor: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                    items: readonly Readonly<{
                        item: import("@pterror/interact-behavior/tree-cache").ItemId;
                        label: string;
                        branch: boolean;
                        disabled: boolean;
                    }>[];
                    next: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                }>[];
                last: import("@pterror/interact-behavior/cursor-pages").i53;
                failed: string | null;
                again: Readonly<{
                    at: import("@pterror/interact-behavior/cursor-pages").i53;
                    count: import("@pterror/interact-behavior/cursor-pages").i53;
                }> | null;
            }>;
            branches: Readonly<Record<string, readonly Readonly<{
                branch: import("@pterror/interact-behavior/view").ItemId;
                pages: import("@pterror/interact-behavior/cursor-pages").CursorPagesState<import("@pterror/interact-behavior/tree-cache").TreeNode>;
            }>[]>>;
            held: readonly import("@pterror/interact-behavior/view").ItemId[];
            reading: readonly Readonly<{
                id: import("@pterror/interact-widgets/tree").i53;
                branch: import("@pterror/interact-behavior/view").ItemId | null;
                inner: import("@pterror/interact-widgets/tree").i53;
            }>[];
            collection: Readonly<{
                roots: readonly import("@pterror/interact-behavior/nested-children").ItemId[];
                children: Readonly<Record<string, readonly import("@pterror/interact-behavior/nested-children").ItemId[]>>;
                labels: Readonly<Record<string, string>>;
                disabled: Readonly<Record<string, boolean>>;
            }>;
            rows: readonly Readonly<{
                item: import("@pterror/interact-behavior/view").ItemId;
                label: string;
                disabled: boolean;
                branch: boolean;
                open: boolean;
                level: import("@pterror/interact-widgets/tree").i32;
                posinset: import("@pterror/interact-widgets/tree").i53;
                setsize: import("@pterror/interact-widgets/tree").i53;
                parent: import("@pterror/interact-behavior/view").ItemId | null;
                tail: boolean;
                bare: boolean;
            }>[];
            shown: Readonly<{
                items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                labels: readonly string[];
                texts: readonly string[];
                disabled: readonly boolean[];
                groups: readonly string[];
                ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                unique: boolean;
                moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
            }>;
            runs: readonly Readonly<{
                group: string;
                start: import("@pterror/interact-widgets/listbox-groups").i53;
            }>[];
            count: import("@pterror/interact-widgets/tree").i53;
            layout: Readonly<{
                height: number;
            }>;
            start: number;
            end: number;
            width: number;
            multiple: boolean;
            anchor: import("@pterror/interact-behavior/view").ItemId | null;
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/tree").TreeCommand>[];
            focus: import("@pterror/interact-behavior/view").Ref | null;
            now: number;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/tree").i53;
            told: Readonly<{
                tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
            }>;
            columns: readonly string[];
            actions: string | null;
            branchAction: 'toggle' | 'activate';
            cell: import("@pterror/interact-widgets/tree").i32;
            pressed: import("@pterror/interact-widgets/tree").i32;
            menu: Readonly<{
                navigation: Readonly<{
                    active: import("@pterror/interact-behavior/navigation").ItemId | null;
                    asked: import("@pterror/interact-behavior/navigation").i53;
                    last: import("@pterror/interact-behavior/navigation").i53;
                    queue: readonly import("@pterror/interact-behavior/navigation").Queued[];
                    failed: string | null;
                }>;
                selection: Readonly<{
                    multiple: boolean;
                    selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                    mixed: boolean;
                }>;
                chosen: Readonly<{
                    changes: readonly Readonly<{
                        id: import("@pterror/interact-behavior/optimistic").i53;
                        op: Readonly<{
                            type: 'add' | 'remove' | 'replace';
                            items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                        }>;
                    }>[];
                    last: import("@pterror/interact-behavior/optimistic").i53;
                }>;
                shown: Readonly<{
                    items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                    labels: readonly string[];
                    texts: readonly string[];
                    disabled: readonly boolean[];
                    groups: readonly string[];
                    ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                    unique: boolean;
                    moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
                }>;
                count: import("@pterror/interact-widgets/menu").i53;
                selected: readonly import("@pterror/interact-behavior/view").ItemId[];
                waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/menu").MenuCommand>[];
                focus: import("@pterror/interact-behavior/view").Ref | null;
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/menu").i53;
                typeahead: Readonly<{
                    pause: number;
                    prefix: string;
                    until: number;
                    asked: import("@pterror/interact-behavior/typeahead").i53;
                    last: import("@pterror/interact-behavior/typeahead").i53;
                    found: import("@pterror/interact-behavior/typeahead").ItemId | null;
                    failed: string | null;
                }>;
                now: number;
                collection: Readonly<{
                    menus: Readonly<{
                        menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                        opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                        kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                        disabled: Readonly<Record<string, boolean>>;
                        groups: Readonly<Record<string, string>>;
                        groupLabels: Readonly<Record<string, string>>;
                    }>;
                    owner: import("@pterror/interact-behavior/view").ItemId | null;
                }>;
                path: readonly import("@pterror/interact-behavior/view").ItemId[];
                open: boolean;
                bar: boolean;
                reopen: import("@pterror/interact-widgets/menu").i32;
                down: Readonly<{
                    part: string;
                    item: import("@pterror/interact-behavior/view").ItemId | null;
                    open: boolean;
                }> | null;
            }>;
        }>) => import("@pterror/interact-behavior/view").ItemId | null;
    }>, params: Readonly<{
        collection: Readonly<{
            roots: readonly import("@pterror/interact-behavior/nested-children").ItemId[];
            children: Readonly<Record<string, readonly import("@pterror/interact-behavior/nested-children").ItemId[]>>;
            labels: Readonly<Record<string, string>>;
            disabled: Readonly<Record<string, boolean>>;
        }>;
        selected: readonly import("@pterror/interact-behavior/view").ItemId[];
        expanded: readonly import("@pterror/interact-behavior/view").ItemId[];
        active: import("@pterror/interact-behavior/view").ItemId | null;
        multiple: boolean;
        layout: Readonly<{
            height: number;
        }>;
        start: number;
        end: number;
        width: number;
        overscan: import("@pterror/interact-widgets/tree").i53;
        pause: number;
        label: string | null;
        columns: readonly string[];
        columnHeaders: readonly string[];
        actions: string | null;
        menus: Readonly<{
            menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
            opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
            kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
            disabled: Readonly<Record<string, boolean>>;
            groups: Readonly<Record<string, string>>;
            groupLabels: Readonly<Record<string, string>>;
        }>;
        checked: readonly import("@pterror/interact-behavior/view").ItemId[];
        direction: 'ltr' | 'rtl';
        branchAction: 'toggle' | 'activate';
    }>, host: Readonly<{
        view: (view: import("@pterror/interact-behavior/view").View) => void;
        effect: (effect: unknown) => void;
        implementations: Readonly<{
            [question: string]: import("@pterror/interact-behavior/host").Implementation<import("@pterror/interact-widgets/tree-component").Input>;
        }>;
        tables: readonly Readonly<{
            scope: string;
            bindings: readonly import("@pterror/interact-widgets/listbox-bindings").ListboxBinding<import("@pterror/interact-widgets/tree").TreeCommand>[];
        }>[] | undefined;
        now: () => number;
        schedule: (at: number, run: () => void) => () => void;
        mac: boolean;
    }>) => Readonly<{
        input: (input: import("@pterror/interact-dom/input").DomInput) => boolean;
        send: (input: import("@pterror/interact-widgets/tree-component").Input) => void;
        params: (params: Readonly<{
            collection: Readonly<{
                roots: readonly import("@pterror/interact-behavior/nested-children").ItemId[];
                children: Readonly<Record<string, readonly import("@pterror/interact-behavior/nested-children").ItemId[]>>;
                labels: Readonly<Record<string, string>>;
                disabled: Readonly<Record<string, boolean>>;
            }>;
            selected: readonly import("@pterror/interact-behavior/view").ItemId[];
            expanded: readonly import("@pterror/interact-behavior/view").ItemId[];
            active: import("@pterror/interact-behavior/view").ItemId | null;
            multiple: boolean;
            layout: Readonly<{
                height: number;
            }>;
            start: number;
            end: number;
            width: number;
            overscan: import("@pterror/interact-widgets/tree").i53;
            pause: number;
            label: string | null;
            columns: readonly string[];
            columnHeaders: readonly string[];
            actions: string | null;
            menus: Readonly<{
                menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                disabled: Readonly<Record<string, boolean>>;
                groups: Readonly<Record<string, string>>;
                groupLabels: Readonly<Record<string, string>>;
            }>;
            checked: readonly import("@pterror/interact-behavior/view").ItemId[];
            direction: 'ltr' | 'rtl';
            branchAction: 'toggle' | 'activate';
        }>) => void;
        stop: () => void;
    }>;
}>;
export type TreeProps = PropsOf<typeof ready>;
export type TreeElement = ElementOf<typeof ready>;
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
 * Enter or a press on it opens the node's menu against the cell, the items `submenus` gives the node (any of which may
 * open a submenu of its own), with `itemKinds`, `itemGroups`, `groupLabels` and `checked` (or `defaultChecked`) as
 * the menus have them (menu-parts.js), an item activated the `menuAction` event (its `item` the node, its `action`
 * the menu's). The menus' items have labels and are disabled apart from the nodes (`menuItemLabels`,
 * `disabledMenuItems`).
 *
 * As a custom element (`<interact-tree>`): each prop is a property, and those an attribute can give an attribute too,
 * in kebab case. `items` and `selected` and `expanded` and `checked` hold the value now, and a change to one is a
 * cancelable `itemschange` or `selectedchange` or `expandedchange` or `checkedchange` event (`detail.value` the value
 * after it), which the property takes unless the event is canceled. It draws in a shadow root of its own, or into
 * itself with the `light` attribute; server HTML (`treeHTML`) is hydrated where it draws.
 * @returns {new () => TreeElement} The element's class, made anew each call, for the app to define
 */
declare function treeElement(): new () => TreeElement;
/**
 * Defines the element in a registry (by default the page's), under a tag (by default `interact-tree`), unless the
 * registry has that tag already
 * @param {CustomElementRegistry} [registry] - The registry
 * @param {string} [tag] - The tag
 * @returns {void}
 */
declare function defineTree(registry?: CustomElementRegistry, tag?: string): void;
/**
 * The element as a server renders it, from its props: its tag, its attributes (its `id`, `light`, and the props an
 * attribute gives), and its drawing, in a declarative shadow root unless it is in light DOM. The client gives the
 * element the same props, setting those no attribute gives as properties before the element is defined
 * @param {TreeProps} props - Its props
 * @param {ServerOptions} [options] - How it is rendered
 * @returns {string} The HTML
 */
declare function treeHTML(props: TreeProps, options?: ServerOptions): string;
export { defineTree, treeElement, treeHTML };
