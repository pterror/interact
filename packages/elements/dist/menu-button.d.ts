import type { ElementOf, PropsOf, ServerOptions } from './ready.js';
/** @import { ElementOf, PropsOf, ServerOptions } from './ready.js' */
declare const ready: Readonly<{
    description: Readonly<{
        widget: (implementations: Readonly<{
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
        }>) => Readonly<{
            init: (params: Readonly<{
                collection: Readonly<{
                    menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                    opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                    kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                    disabled: Readonly<Record<string, boolean>>;
                    groups: Readonly<Record<string, string>>;
                    groupLabels: Readonly<Record<string, string>>;
                }>;
                checked: readonly import("@pterror/interact-behavior/view").ItemId[];
                bar: boolean;
                label: string | null;
                direction: 'ltr' | 'rtl';
                pause: number;
                namespace: string;
            }>) => import("@pterror/interact-widgets/routes").Result<Readonly<{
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
                    menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                    opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                    kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                    disabled: Readonly<Record<string, boolean>>;
                    groups: Readonly<Record<string, string>>;
                    groupLabels: Readonly<Record<string, string>>;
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
            }>, import("@pterror/interact-widgets/menu").MenuEffect>;
            step: (state: Readonly<{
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
                    menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                    opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                    kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                    disabled: Readonly<Record<string, boolean>>;
                    groups: Readonly<Record<string, string>>;
                    groupLabels: Readonly<Record<string, string>>;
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
            }>, input: import("@pterror/interact-widgets/menu").MenuInput<Readonly<{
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
                    menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                    opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                    kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                    disabled: Readonly<Record<string, boolean>>;
                    groups: Readonly<Record<string, string>>;
                    groupLabels: Readonly<Record<string, string>>;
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
            }>, import("@pterror/interact-widgets/menu").MenuEffect>;
            view: (state: Readonly<{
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
                    menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                    opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                    kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                    disabled: Readonly<Record<string, boolean>>;
                    groups: Readonly<Record<string, string>>;
                    groupLabels: Readonly<Record<string, string>>;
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
            }>, params: Readonly<{
                collection: Readonly<{
                    menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                    opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                    kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                    disabled: Readonly<Record<string, boolean>>;
                    groups: Readonly<Record<string, string>>;
                    groupLabels: Readonly<Record<string, string>>;
                }>;
                checked: readonly import("@pterror/interact-behavior/view").ItemId[];
                bar: boolean;
                label: string | null;
                direction: 'ltr' | 'rtl';
                pause: number;
                namespace: string;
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
                    menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                    opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                    kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                    disabled: Readonly<Record<string, boolean>>;
                    groups: Readonly<Record<string, string>>;
                    groupLabels: Readonly<Record<string, string>>;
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
            }>) => import("@pterror/interact-behavior/view").ItemId | null;
            checked: (state: Readonly<{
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
                    menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                    opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                    kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                    disabled: Readonly<Record<string, boolean>>;
                    groups: Readonly<Record<string, string>>;
                    groupLabels: Readonly<Record<string, string>>;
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
            }>) => readonly import("@pterror/interact-behavior/view").ItemId[];
            path: (state: Readonly<{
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
                    menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                    opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                    kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                    disabled: Readonly<Record<string, boolean>>;
                    groups: Readonly<Record<string, string>>;
                    groupLabels: Readonly<Record<string, string>>;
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
            }>) => readonly import("@pterror/interact-behavior/view").ItemId[];
            isOpen: (state: Readonly<{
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
                    menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                    opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                    kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                    disabled: Readonly<Record<string, boolean>>;
                    groups: Readonly<Record<string, string>>;
                    groupLabels: Readonly<Record<string, string>>;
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
            }>) => boolean;
            typing: (state: Readonly<{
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
                    menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                    opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                    kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                    disabled: Readonly<Record<string, boolean>>;
                    groups: Readonly<Record<string, string>>;
                    groupLabels: Readonly<Record<string, string>>;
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
            }>) => boolean;
        }>;
        implementations: Readonly<{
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
        }>;
        params: (props: Readonly<{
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
        }>) => Readonly<{
            collection: Readonly<{
                menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                disabled: Readonly<Record<string, boolean>>;
                groups: Readonly<Record<string, string>>;
                groupLabels: Readonly<Record<string, string>>;
            }>;
            checked: readonly import("@pterror/interact-behavior/view").ItemId[];
            bar: boolean;
            label: string | null;
            direction: 'ltr' | 'rtl';
            pause: number;
            namespace: string;
        }>;
        paramsChanged?: ((params: Readonly<{
            collection: Readonly<{
                menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                disabled: Readonly<Record<string, boolean>>;
                groups: Readonly<Record<string, string>>;
                groupLabels: Readonly<Record<string, string>>;
            }>;
            checked: readonly import("@pterror/interact-behavior/view").ItemId[];
            bar: boolean;
            label: string | null;
            direction: 'ltr' | 'rtl';
            pause: number;
            namespace: string;
        }>) => import("@pterror/interact-widgets/menu-parts").Input) | undefined;
        slots?: readonly string[] | undefined;
        itemLabel?: ((props: Readonly<{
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
        }>, item: import("@pterror/interact-behavior/view").ItemId, collection: string) => string) | undefined;
        container?: ((props: Readonly<{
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
        }>) => import("@pterror/interact-behavior/view").ItemId | null) | undefined;
        shared?: ((told: import("@pterror/interact-dom/drag-context").SharedDragTold) => import("@pterror/interact-widgets/menu-parts").Input) | undefined;
    }> & Readonly<{
        messages: import("@pterror/interact-dom/messages").Messages;
        collection: string;
    }>;
    values: readonly Readonly<{
        prop: string;
        initial: (props: Readonly<{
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
        }>) => unknown;
        start: (props: Readonly<{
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
        }>, implementations: Readonly<{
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
        }>, out: Readonly<{
            send: (input: import("@pterror/interact-widgets/menu-parts").Input) => void;
            changed: (prop: string, value: unknown, change: import("@pterror/interact-dom/component").Change) => void;
            side: (transfer: import("@pterror/interact-dom/component").i53, change: import("@pterror/interact-dom/component").Change) => void;
            later: () => void;
        }>) => Readonly<{
            effect: (effect: unknown) => boolean;
            settle: (props: Readonly<{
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
            }>) => void;
        }>;
    }>[];
    bindings: Readonly<{
        scope: string;
        bindings: readonly import("@pterror/interact-widgets/listbox-bindings").ListboxBinding<import("@pterror/interact-widgets/menu").MenuCommand>[];
    }>;
    first: (widget: Readonly<{
        init: (params: Readonly<{
            collection: Readonly<{
                menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                disabled: Readonly<Record<string, boolean>>;
                groups: Readonly<Record<string, string>>;
                groupLabels: Readonly<Record<string, string>>;
            }>;
            checked: readonly import("@pterror/interact-behavior/view").ItemId[];
            bar: boolean;
            label: string | null;
            direction: 'ltr' | 'rtl';
            pause: number;
            namespace: string;
        }>) => import("@pterror/interact-widgets/routes").Result<Readonly<{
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
                menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                disabled: Readonly<Record<string, boolean>>;
                groups: Readonly<Record<string, string>>;
                groupLabels: Readonly<Record<string, string>>;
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
        }>, import("@pterror/interact-widgets/menu").MenuEffect>;
        step: (state: Readonly<{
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
                menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                disabled: Readonly<Record<string, boolean>>;
                groups: Readonly<Record<string, string>>;
                groupLabels: Readonly<Record<string, string>>;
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
        }>, input: import("@pterror/interact-widgets/menu").MenuInput<Readonly<{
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
                menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                disabled: Readonly<Record<string, boolean>>;
                groups: Readonly<Record<string, string>>;
                groupLabels: Readonly<Record<string, string>>;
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
        }>, import("@pterror/interact-widgets/menu").MenuEffect>;
        view: (state: Readonly<{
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
                menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                disabled: Readonly<Record<string, boolean>>;
                groups: Readonly<Record<string, string>>;
                groupLabels: Readonly<Record<string, string>>;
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
        }>, params: Readonly<{
            collection: Readonly<{
                menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                disabled: Readonly<Record<string, boolean>>;
                groups: Readonly<Record<string, string>>;
                groupLabels: Readonly<Record<string, string>>;
            }>;
            checked: readonly import("@pterror/interact-behavior/view").ItemId[];
            bar: boolean;
            label: string | null;
            direction: 'ltr' | 'rtl';
            pause: number;
            namespace: string;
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
                menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                disabled: Readonly<Record<string, boolean>>;
                groups: Readonly<Record<string, string>>;
                groupLabels: Readonly<Record<string, string>>;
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
        }>) => import("@pterror/interact-behavior/view").ItemId | null;
        checked: (state: Readonly<{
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
                menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                disabled: Readonly<Record<string, boolean>>;
                groups: Readonly<Record<string, string>>;
                groupLabels: Readonly<Record<string, string>>;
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
        }>) => readonly import("@pterror/interact-behavior/view").ItemId[];
        path: (state: Readonly<{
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
                menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                disabled: Readonly<Record<string, boolean>>;
                groups: Readonly<Record<string, string>>;
                groupLabels: Readonly<Record<string, string>>;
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
        }>) => readonly import("@pterror/interact-behavior/view").ItemId[];
        isOpen: (state: Readonly<{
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
                menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                disabled: Readonly<Record<string, boolean>>;
                groups: Readonly<Record<string, string>>;
                groupLabels: Readonly<Record<string, string>>;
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
        }>) => boolean;
        typing: (state: Readonly<{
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
                menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                disabled: Readonly<Record<string, boolean>>;
                groups: Readonly<Record<string, string>>;
                groupLabels: Readonly<Record<string, string>>;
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
        }>) => boolean;
    }>, params: Readonly<{
        collection: Readonly<{
            menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
            opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
            kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
            disabled: Readonly<Record<string, boolean>>;
            groups: Readonly<Record<string, string>>;
            groupLabels: Readonly<Record<string, string>>;
        }>;
        checked: readonly import("@pterror/interact-behavior/view").ItemId[];
        bar: boolean;
        label: string | null;
        direction: 'ltr' | 'rtl';
        pause: number;
        namespace: string;
    }>) => Readonly<{
        root: import("@pterror/interact-behavior/view").Part;
        focus: import("@pterror/interact-behavior/view").Ref | null;
        reveal: import("@pterror/interact-behavior/view").Ref | null;
    }>;
    run: (widget: Readonly<{
        init: (params: Readonly<{
            collection: Readonly<{
                menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                disabled: Readonly<Record<string, boolean>>;
                groups: Readonly<Record<string, string>>;
                groupLabels: Readonly<Record<string, string>>;
            }>;
            checked: readonly import("@pterror/interact-behavior/view").ItemId[];
            bar: boolean;
            label: string | null;
            direction: 'ltr' | 'rtl';
            pause: number;
            namespace: string;
        }>) => import("@pterror/interact-widgets/routes").Result<Readonly<{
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
                menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                disabled: Readonly<Record<string, boolean>>;
                groups: Readonly<Record<string, string>>;
                groupLabels: Readonly<Record<string, string>>;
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
        }>, import("@pterror/interact-widgets/menu").MenuEffect>;
        step: (state: Readonly<{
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
                menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                disabled: Readonly<Record<string, boolean>>;
                groups: Readonly<Record<string, string>>;
                groupLabels: Readonly<Record<string, string>>;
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
        }>, input: import("@pterror/interact-widgets/menu").MenuInput<Readonly<{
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
                menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                disabled: Readonly<Record<string, boolean>>;
                groups: Readonly<Record<string, string>>;
                groupLabels: Readonly<Record<string, string>>;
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
        }>, import("@pterror/interact-widgets/menu").MenuEffect>;
        view: (state: Readonly<{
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
                menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                disabled: Readonly<Record<string, boolean>>;
                groups: Readonly<Record<string, string>>;
                groupLabels: Readonly<Record<string, string>>;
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
        }>, params: Readonly<{
            collection: Readonly<{
                menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                disabled: Readonly<Record<string, boolean>>;
                groups: Readonly<Record<string, string>>;
                groupLabels: Readonly<Record<string, string>>;
            }>;
            checked: readonly import("@pterror/interact-behavior/view").ItemId[];
            bar: boolean;
            label: string | null;
            direction: 'ltr' | 'rtl';
            pause: number;
            namespace: string;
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
                menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                disabled: Readonly<Record<string, boolean>>;
                groups: Readonly<Record<string, string>>;
                groupLabels: Readonly<Record<string, string>>;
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
        }>) => import("@pterror/interact-behavior/view").ItemId | null;
        checked: (state: Readonly<{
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
                menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                disabled: Readonly<Record<string, boolean>>;
                groups: Readonly<Record<string, string>>;
                groupLabels: Readonly<Record<string, string>>;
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
        }>) => readonly import("@pterror/interact-behavior/view").ItemId[];
        path: (state: Readonly<{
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
                menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                disabled: Readonly<Record<string, boolean>>;
                groups: Readonly<Record<string, string>>;
                groupLabels: Readonly<Record<string, string>>;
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
        }>) => readonly import("@pterror/interact-behavior/view").ItemId[];
        isOpen: (state: Readonly<{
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
                menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                disabled: Readonly<Record<string, boolean>>;
                groups: Readonly<Record<string, string>>;
                groupLabels: Readonly<Record<string, string>>;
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
        }>) => boolean;
        typing: (state: Readonly<{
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
                menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                disabled: Readonly<Record<string, boolean>>;
                groups: Readonly<Record<string, string>>;
                groupLabels: Readonly<Record<string, string>>;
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
        }>) => boolean;
    }>, params: Readonly<{
        collection: Readonly<{
            menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
            opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
            kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
            disabled: Readonly<Record<string, boolean>>;
            groups: Readonly<Record<string, string>>;
            groupLabels: Readonly<Record<string, string>>;
        }>;
        checked: readonly import("@pterror/interact-behavior/view").ItemId[];
        bar: boolean;
        label: string | null;
        direction: 'ltr' | 'rtl';
        pause: number;
        namespace: string;
    }>, host: Readonly<{
        view: (view: import("@pterror/interact-behavior/view").View) => void;
        effect: (effect: unknown) => void;
        implementations: Readonly<{
            [question: string]: import("@pterror/interact-behavior/host").Implementation<import("@pterror/interact-widgets/menu-parts").Input>;
        }>;
        tables: readonly Readonly<{
            scope: string;
            bindings: readonly import("@pterror/interact-widgets/listbox-bindings").ListboxBinding<import("@pterror/interact-widgets/menu").MenuCommand>[];
        }>[] | undefined;
        now: () => number;
        schedule: (at: number, run: () => void) => () => void;
        mac: boolean;
    }>) => Readonly<{
        input: (input: import("@pterror/interact-dom/input").DomInput) => boolean;
        send: (input: import("@pterror/interact-widgets/menu-parts").Input) => void;
        params: (params: Readonly<{
            collection: Readonly<{
                menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                disabled: Readonly<Record<string, boolean>>;
                groups: Readonly<Record<string, string>>;
                groupLabels: Readonly<Record<string, string>>;
            }>;
            checked: readonly import("@pterror/interact-behavior/view").ItemId[];
            bar: boolean;
            label: string | null;
            direction: 'ltr' | 'rtl';
            pause: number;
            namespace: string;
        }>) => void;
        stop: () => void;
    }>;
}>;
export type MenuButtonProps = PropsOf<typeof ready>;
export type MenuButtonElement = ElementOf<typeof ready>;
/**
 * The menu button of the WAI-ARIA APG (https://www.w3.org/WAI/ARIA/apg/patterns/menu-button/): a button holding the
 * app's content that opens a menu of the app's items against it, drawn by the host (by default as their labels), with
 * submenus, checkbox and radio items, separators and groups (menu-parts.js has the props). Opening it gives the menu's
 * first item focus (its last, by Up); an item activated tells its action (the `action` event, its `item` the item) or
 * toggles it, told to the app, which settles it, and the menu closes, focus back on the button; Escape closes a menu,
 * and focus leaving or a press outside closes them all. The menus never change the items.
 *
 * As a custom element (`<interact-menu-button>`): each prop is a property, and those an attribute can give an attribute
 * too, in kebab case. `checked` and `items` hold the value now, and a change to one is a cancelable `checkedchange` or
 * `itemschange` event (`detail.value` the value after it), which the property takes unless the event is canceled. It
 * draws in a shadow root of its own, or into itself with the `light` attribute; server HTML (`menuButtonHTML`) is
 * hydrated where it draws.
 * @returns {new () => MenuButtonElement} The element's class, made anew each call, for the app to define
 */
declare function menuButtonElement(): new () => MenuButtonElement;
/**
 * Defines the element in a registry (by default the page's), under a tag (by default `interact-menu-button`), unless the
 * registry has that tag already
 * @param {CustomElementRegistry} [registry] - The registry
 * @param {string} [tag] - The tag
 * @returns {void}
 */
declare function defineMenuButton(registry?: CustomElementRegistry, tag?: string): void;
/**
 * The element as a server renders it, from its props: its tag, its attributes (its `id`, `light`, and the props an
 * attribute gives), and its drawing, in a declarative shadow root unless it is in light DOM. The client gives the
 * element the same props, setting those no attribute gives as properties before the element is defined
 * @param {MenuButtonProps} props - Its props
 * @param {ServerOptions} [options] - How it is rendered
 * @returns {string} The HTML
 */
declare function menuButtonHTML(props: MenuButtonProps, options?: ServerOptions): string;
export { defineMenuButton, menuButtonElement, menuButtonHTML };
