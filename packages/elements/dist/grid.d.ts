import type { ElementOf, PropsOf, ServerOptions } from './ready.js';
/** @import { ElementOf, PropsOf, ServerOptions } from './ready.js' */
declare const ready: Readonly<{
    description: Readonly<{
        widget: (implementations: Readonly<{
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
        }>) => Readonly<{
            init: (params: Readonly<{
                collection: Readonly<{
                    items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                    labels: readonly string[];
                    texts: readonly string[];
                    disabled: readonly boolean[];
                    groups: readonly string[];
                    ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                    unique: boolean;
                    moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
                }>;
                count: import("@pterror/interact-widgets/grid").i53;
                selected: readonly Readonly<{
                    selected: boolean;
                    from: import("@pterror/interact-behavior/range-selection").ItemId | null;
                    to: import("@pterror/interact-behavior/range-selection").ItemId | null;
                }>[];
                active: import("@pterror/interact-behavior/view").ItemId | null;
                multiple: boolean;
                layout: Readonly<{
                    height: number;
                    columns: import("@pterror/interact-behavior/grid-rows").i53;
                }>;
                columnWidth: number;
                start: number;
                end: number;
                width: number;
                overscan: import("@pterror/interact-widgets/grid").i53;
                pause: number;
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
                label: string | null;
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
                    intervals: readonly import("@pterror/interact-behavior/range-selection").Interval[];
                    drawn: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                    queue: readonly import("@pterror/interact-behavior/range-selection").Waiting[];
                    known: readonly import("@pterror/interact-behavior/range-selection").Placement[];
                    knownExact: boolean;
                    knownMerged: readonly import("@pterror/interact-behavior/range-selection").Placement[];
                    knownAt: Readonly<Record<string, import("@pterror/interact-behavior/range-selection").i53>>;
                    knownPlaces: readonly Readonly<Record<string, import("@pterror/interact-behavior/range-selection").i53>>[];
                    asked: import("@pterror/interact-behavior/range-selection").i53;
                    askedItems: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                    askedOthers: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                    unanswered: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                    last: import("@pterror/interact-behavior/range-selection").i53;
                    extending: import("@pterror/interact-behavior/range-selection").ItemId | null;
                    beforeExtending: readonly import("@pterror/interact-behavior/range-selection").Interval[];
                    failed: string | null;
                }>;
                chosen: import("@pterror/interact-behavior/optimistic").OptimisticState<import("@pterror/interact-behavior/range-selection").IntervalOp>;
                selected: readonly Readonly<{
                    selected: boolean;
                    from: import("@pterror/interact-behavior/range-selection").ItemId | null;
                    to: import("@pterror/interact-behavior/range-selection").ItemId | null;
                }>[];
                multiple: boolean;
                anchor: import("@pterror/interact-behavior/view").ItemId | null;
                follows: readonly boolean[];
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
                runs: readonly never[];
                count: import("@pterror/interact-widgets/grid").i53;
                layout: Readonly<{
                    height: number;
                    columns: import("@pterror/interact-behavior/grid-rows").i53;
                }>;
                columnWidth: number;
                start: number;
                end: number;
                width: number;
                cell: import("@pterror/interact-widgets/grid").i32;
                actions: string | null;
                waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/grid").GridCommand>[];
                focus: import("@pterror/interact-behavior/view").Ref | null;
                now: number;
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/grid").i53;
                told: Readonly<{
                    tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                    ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
                    drawn: readonly import("@pterror/interact-behavior/view").ItemId[];
                }>;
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
            }>, import("@pterror/interact-widgets/grid").GridEffect>;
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
                    intervals: readonly import("@pterror/interact-behavior/range-selection").Interval[];
                    drawn: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                    queue: readonly import("@pterror/interact-behavior/range-selection").Waiting[];
                    known: readonly import("@pterror/interact-behavior/range-selection").Placement[];
                    knownExact: boolean;
                    knownMerged: readonly import("@pterror/interact-behavior/range-selection").Placement[];
                    knownAt: Readonly<Record<string, import("@pterror/interact-behavior/range-selection").i53>>;
                    knownPlaces: readonly Readonly<Record<string, import("@pterror/interact-behavior/range-selection").i53>>[];
                    asked: import("@pterror/interact-behavior/range-selection").i53;
                    askedItems: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                    askedOthers: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                    unanswered: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                    last: import("@pterror/interact-behavior/range-selection").i53;
                    extending: import("@pterror/interact-behavior/range-selection").ItemId | null;
                    beforeExtending: readonly import("@pterror/interact-behavior/range-selection").Interval[];
                    failed: string | null;
                }>;
                chosen: import("@pterror/interact-behavior/optimistic").OptimisticState<import("@pterror/interact-behavior/range-selection").IntervalOp>;
                selected: readonly Readonly<{
                    selected: boolean;
                    from: import("@pterror/interact-behavior/range-selection").ItemId | null;
                    to: import("@pterror/interact-behavior/range-selection").ItemId | null;
                }>[];
                multiple: boolean;
                anchor: import("@pterror/interact-behavior/view").ItemId | null;
                follows: readonly boolean[];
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
                runs: readonly never[];
                count: import("@pterror/interact-widgets/grid").i53;
                layout: Readonly<{
                    height: number;
                    columns: import("@pterror/interact-behavior/grid-rows").i53;
                }>;
                columnWidth: number;
                start: number;
                end: number;
                width: number;
                cell: import("@pterror/interact-widgets/grid").i32;
                actions: string | null;
                waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/grid").GridCommand>[];
                focus: import("@pterror/interact-behavior/view").Ref | null;
                now: number;
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/grid").i53;
                told: Readonly<{
                    tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                    ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
                    drawn: readonly import("@pterror/interact-behavior/view").ItemId[];
                }>;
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
            }>, input: import("@pterror/interact-widgets/grid").GridInput<Readonly<{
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
                    intervals: readonly import("@pterror/interact-behavior/range-selection").Interval[];
                    drawn: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                    queue: readonly import("@pterror/interact-behavior/range-selection").Waiting[];
                    known: readonly import("@pterror/interact-behavior/range-selection").Placement[];
                    knownExact: boolean;
                    knownMerged: readonly import("@pterror/interact-behavior/range-selection").Placement[];
                    knownAt: Readonly<Record<string, import("@pterror/interact-behavior/range-selection").i53>>;
                    knownPlaces: readonly Readonly<Record<string, import("@pterror/interact-behavior/range-selection").i53>>[];
                    asked: import("@pterror/interact-behavior/range-selection").i53;
                    askedItems: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                    askedOthers: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                    unanswered: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                    last: import("@pterror/interact-behavior/range-selection").i53;
                    extending: import("@pterror/interact-behavior/range-selection").ItemId | null;
                    beforeExtending: readonly import("@pterror/interact-behavior/range-selection").Interval[];
                    failed: string | null;
                }>;
                chosen: import("@pterror/interact-behavior/optimistic").OptimisticState<import("@pterror/interact-behavior/range-selection").IntervalOp>;
                selected: readonly Readonly<{
                    selected: boolean;
                    from: import("@pterror/interact-behavior/range-selection").ItemId | null;
                    to: import("@pterror/interact-behavior/range-selection").ItemId | null;
                }>[];
                multiple: boolean;
                anchor: import("@pterror/interact-behavior/view").ItemId | null;
                follows: readonly boolean[];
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
                runs: readonly never[];
                count: import("@pterror/interact-widgets/grid").i53;
                layout: Readonly<{
                    height: number;
                    columns: import("@pterror/interact-behavior/grid-rows").i53;
                }>;
                columnWidth: number;
                start: number;
                end: number;
                width: number;
                cell: import("@pterror/interact-widgets/grid").i32;
                actions: string | null;
                waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/grid").GridCommand>[];
                focus: import("@pterror/interact-behavior/view").Ref | null;
                now: number;
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/grid").i53;
                told: Readonly<{
                    tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                    ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
                    drawn: readonly import("@pterror/interact-behavior/view").ItemId[];
                }>;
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
            }>, import("@pterror/interact-widgets/grid").GridEffect>;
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
                    intervals: readonly import("@pterror/interact-behavior/range-selection").Interval[];
                    drawn: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                    queue: readonly import("@pterror/interact-behavior/range-selection").Waiting[];
                    known: readonly import("@pterror/interact-behavior/range-selection").Placement[];
                    knownExact: boolean;
                    knownMerged: readonly import("@pterror/interact-behavior/range-selection").Placement[];
                    knownAt: Readonly<Record<string, import("@pterror/interact-behavior/range-selection").i53>>;
                    knownPlaces: readonly Readonly<Record<string, import("@pterror/interact-behavior/range-selection").i53>>[];
                    asked: import("@pterror/interact-behavior/range-selection").i53;
                    askedItems: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                    askedOthers: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                    unanswered: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                    last: import("@pterror/interact-behavior/range-selection").i53;
                    extending: import("@pterror/interact-behavior/range-selection").ItemId | null;
                    beforeExtending: readonly import("@pterror/interact-behavior/range-selection").Interval[];
                    failed: string | null;
                }>;
                chosen: import("@pterror/interact-behavior/optimistic").OptimisticState<import("@pterror/interact-behavior/range-selection").IntervalOp>;
                selected: readonly Readonly<{
                    selected: boolean;
                    from: import("@pterror/interact-behavior/range-selection").ItemId | null;
                    to: import("@pterror/interact-behavior/range-selection").ItemId | null;
                }>[];
                multiple: boolean;
                anchor: import("@pterror/interact-behavior/view").ItemId | null;
                follows: readonly boolean[];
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
                runs: readonly never[];
                count: import("@pterror/interact-widgets/grid").i53;
                layout: Readonly<{
                    height: number;
                    columns: import("@pterror/interact-behavior/grid-rows").i53;
                }>;
                columnWidth: number;
                start: number;
                end: number;
                width: number;
                cell: import("@pterror/interact-widgets/grid").i32;
                actions: string | null;
                waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/grid").GridCommand>[];
                focus: import("@pterror/interact-behavior/view").Ref | null;
                now: number;
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/grid").i53;
                told: Readonly<{
                    tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                    ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
                    drawn: readonly import("@pterror/interact-behavior/view").ItemId[];
                }>;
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
                    items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                    labels: readonly string[];
                    texts: readonly string[];
                    disabled: readonly boolean[];
                    groups: readonly string[];
                    ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                    unique: boolean;
                    moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
                }>;
                count: import("@pterror/interact-widgets/grid").i53;
                selected: readonly Readonly<{
                    selected: boolean;
                    from: import("@pterror/interact-behavior/range-selection").ItemId | null;
                    to: import("@pterror/interact-behavior/range-selection").ItemId | null;
                }>[];
                active: import("@pterror/interact-behavior/view").ItemId | null;
                multiple: boolean;
                layout: Readonly<{
                    height: number;
                    columns: import("@pterror/interact-behavior/grid-rows").i53;
                }>;
                columnWidth: number;
                start: number;
                end: number;
                width: number;
                overscan: import("@pterror/interact-widgets/grid").i53;
                pause: number;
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
                label: string | null;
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
                    intervals: readonly import("@pterror/interact-behavior/range-selection").Interval[];
                    drawn: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                    queue: readonly import("@pterror/interact-behavior/range-selection").Waiting[];
                    known: readonly import("@pterror/interact-behavior/range-selection").Placement[];
                    knownExact: boolean;
                    knownMerged: readonly import("@pterror/interact-behavior/range-selection").Placement[];
                    knownAt: Readonly<Record<string, import("@pterror/interact-behavior/range-selection").i53>>;
                    knownPlaces: readonly Readonly<Record<string, import("@pterror/interact-behavior/range-selection").i53>>[];
                    asked: import("@pterror/interact-behavior/range-selection").i53;
                    askedItems: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                    askedOthers: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                    unanswered: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                    last: import("@pterror/interact-behavior/range-selection").i53;
                    extending: import("@pterror/interact-behavior/range-selection").ItemId | null;
                    beforeExtending: readonly import("@pterror/interact-behavior/range-selection").Interval[];
                    failed: string | null;
                }>;
                chosen: import("@pterror/interact-behavior/optimistic").OptimisticState<import("@pterror/interact-behavior/range-selection").IntervalOp>;
                selected: readonly Readonly<{
                    selected: boolean;
                    from: import("@pterror/interact-behavior/range-selection").ItemId | null;
                    to: import("@pterror/interact-behavior/range-selection").ItemId | null;
                }>[];
                multiple: boolean;
                anchor: import("@pterror/interact-behavior/view").ItemId | null;
                follows: readonly boolean[];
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
                runs: readonly never[];
                count: import("@pterror/interact-widgets/grid").i53;
                layout: Readonly<{
                    height: number;
                    columns: import("@pterror/interact-behavior/grid-rows").i53;
                }>;
                columnWidth: number;
                start: number;
                end: number;
                width: number;
                cell: import("@pterror/interact-widgets/grid").i32;
                actions: string | null;
                waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/grid").GridCommand>[];
                focus: import("@pterror/interact-behavior/view").Ref | null;
                now: number;
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/grid").i53;
                told: Readonly<{
                    tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                    ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
                    drawn: readonly import("@pterror/interact-behavior/view").ItemId[];
                }>;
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
            cell: (state: Readonly<{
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
                    intervals: readonly import("@pterror/interact-behavior/range-selection").Interval[];
                    drawn: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                    queue: readonly import("@pterror/interact-behavior/range-selection").Waiting[];
                    known: readonly import("@pterror/interact-behavior/range-selection").Placement[];
                    knownExact: boolean;
                    knownMerged: readonly import("@pterror/interact-behavior/range-selection").Placement[];
                    knownAt: Readonly<Record<string, import("@pterror/interact-behavior/range-selection").i53>>;
                    knownPlaces: readonly Readonly<Record<string, import("@pterror/interact-behavior/range-selection").i53>>[];
                    asked: import("@pterror/interact-behavior/range-selection").i53;
                    askedItems: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                    askedOthers: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                    unanswered: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                    last: import("@pterror/interact-behavior/range-selection").i53;
                    extending: import("@pterror/interact-behavior/range-selection").ItemId | null;
                    beforeExtending: readonly import("@pterror/interact-behavior/range-selection").Interval[];
                    failed: string | null;
                }>;
                chosen: import("@pterror/interact-behavior/optimistic").OptimisticState<import("@pterror/interact-behavior/range-selection").IntervalOp>;
                selected: readonly Readonly<{
                    selected: boolean;
                    from: import("@pterror/interact-behavior/range-selection").ItemId | null;
                    to: import("@pterror/interact-behavior/range-selection").ItemId | null;
                }>[];
                multiple: boolean;
                anchor: import("@pterror/interact-behavior/view").ItemId | null;
                follows: readonly boolean[];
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
                runs: readonly never[];
                count: import("@pterror/interact-widgets/grid").i53;
                layout: Readonly<{
                    height: number;
                    columns: import("@pterror/interact-behavior/grid-rows").i53;
                }>;
                columnWidth: number;
                start: number;
                end: number;
                width: number;
                cell: import("@pterror/interact-widgets/grid").i32;
                actions: string | null;
                waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/grid").GridCommand>[];
                focus: import("@pterror/interact-behavior/view").Ref | null;
                now: number;
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/grid").i53;
                told: Readonly<{
                    tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                    ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
                    drawn: readonly import("@pterror/interact-behavior/view").ItemId[];
                }>;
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
            }>) => import("@pterror/interact-widgets/grid").i32;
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
                    intervals: readonly import("@pterror/interact-behavior/range-selection").Interval[];
                    drawn: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                    queue: readonly import("@pterror/interact-behavior/range-selection").Waiting[];
                    known: readonly import("@pterror/interact-behavior/range-selection").Placement[];
                    knownExact: boolean;
                    knownMerged: readonly import("@pterror/interact-behavior/range-selection").Placement[];
                    knownAt: Readonly<Record<string, import("@pterror/interact-behavior/range-selection").i53>>;
                    knownPlaces: readonly Readonly<Record<string, import("@pterror/interact-behavior/range-selection").i53>>[];
                    asked: import("@pterror/interact-behavior/range-selection").i53;
                    askedItems: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                    askedOthers: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                    unanswered: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                    last: import("@pterror/interact-behavior/range-selection").i53;
                    extending: import("@pterror/interact-behavior/range-selection").ItemId | null;
                    beforeExtending: readonly import("@pterror/interact-behavior/range-selection").Interval[];
                    failed: string | null;
                }>;
                chosen: import("@pterror/interact-behavior/optimistic").OptimisticState<import("@pterror/interact-behavior/range-selection").IntervalOp>;
                selected: readonly Readonly<{
                    selected: boolean;
                    from: import("@pterror/interact-behavior/range-selection").ItemId | null;
                    to: import("@pterror/interact-behavior/range-selection").ItemId | null;
                }>[];
                multiple: boolean;
                anchor: import("@pterror/interact-behavior/view").ItemId | null;
                follows: readonly boolean[];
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
                runs: readonly never[];
                count: import("@pterror/interact-widgets/grid").i53;
                layout: Readonly<{
                    height: number;
                    columns: import("@pterror/interact-behavior/grid-rows").i53;
                }>;
                columnWidth: number;
                start: number;
                end: number;
                width: number;
                cell: import("@pterror/interact-widgets/grid").i32;
                actions: string | null;
                waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/grid").GridCommand>[];
                focus: import("@pterror/interact-behavior/view").Ref | null;
                now: number;
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/grid").i53;
                told: Readonly<{
                    tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                    ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
                    drawn: readonly import("@pterror/interact-behavior/view").ItemId[];
                }>;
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
                    intervals: readonly import("@pterror/interact-behavior/range-selection").Interval[];
                    drawn: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                    queue: readonly import("@pterror/interact-behavior/range-selection").Waiting[];
                    known: readonly import("@pterror/interact-behavior/range-selection").Placement[];
                    knownExact: boolean;
                    knownMerged: readonly import("@pterror/interact-behavior/range-selection").Placement[];
                    knownAt: Readonly<Record<string, import("@pterror/interact-behavior/range-selection").i53>>;
                    knownPlaces: readonly Readonly<Record<string, import("@pterror/interact-behavior/range-selection").i53>>[];
                    asked: import("@pterror/interact-behavior/range-selection").i53;
                    askedItems: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                    askedOthers: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                    unanswered: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                    last: import("@pterror/interact-behavior/range-selection").i53;
                    extending: import("@pterror/interact-behavior/range-selection").ItemId | null;
                    beforeExtending: readonly import("@pterror/interact-behavior/range-selection").Interval[];
                    failed: string | null;
                }>;
                chosen: import("@pterror/interact-behavior/optimistic").OptimisticState<import("@pterror/interact-behavior/range-selection").IntervalOp>;
                selected: readonly Readonly<{
                    selected: boolean;
                    from: import("@pterror/interact-behavior/range-selection").ItemId | null;
                    to: import("@pterror/interact-behavior/range-selection").ItemId | null;
                }>[];
                multiple: boolean;
                anchor: import("@pterror/interact-behavior/view").ItemId | null;
                follows: readonly boolean[];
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
                runs: readonly never[];
                count: import("@pterror/interact-widgets/grid").i53;
                layout: Readonly<{
                    height: number;
                    columns: import("@pterror/interact-behavior/grid-rows").i53;
                }>;
                columnWidth: number;
                start: number;
                end: number;
                width: number;
                cell: import("@pterror/interact-widgets/grid").i32;
                actions: string | null;
                waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/grid").GridCommand>[];
                focus: import("@pterror/interact-behavior/view").Ref | null;
                now: number;
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/grid").i53;
                told: Readonly<{
                    tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                    ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
                    drawn: readonly import("@pterror/interact-behavior/view").ItemId[];
                }>;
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
            isSelected: (state: Readonly<{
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
                    intervals: readonly import("@pterror/interact-behavior/range-selection").Interval[];
                    drawn: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                    queue: readonly import("@pterror/interact-behavior/range-selection").Waiting[];
                    known: readonly import("@pterror/interact-behavior/range-selection").Placement[];
                    knownExact: boolean;
                    knownMerged: readonly import("@pterror/interact-behavior/range-selection").Placement[];
                    knownAt: Readonly<Record<string, import("@pterror/interact-behavior/range-selection").i53>>;
                    knownPlaces: readonly Readonly<Record<string, import("@pterror/interact-behavior/range-selection").i53>>[];
                    asked: import("@pterror/interact-behavior/range-selection").i53;
                    askedItems: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                    askedOthers: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                    unanswered: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                    last: import("@pterror/interact-behavior/range-selection").i53;
                    extending: import("@pterror/interact-behavior/range-selection").ItemId | null;
                    beforeExtending: readonly import("@pterror/interact-behavior/range-selection").Interval[];
                    failed: string | null;
                }>;
                chosen: import("@pterror/interact-behavior/optimistic").OptimisticState<import("@pterror/interact-behavior/range-selection").IntervalOp>;
                selected: readonly Readonly<{
                    selected: boolean;
                    from: import("@pterror/interact-behavior/range-selection").ItemId | null;
                    to: import("@pterror/interact-behavior/range-selection").ItemId | null;
                }>[];
                multiple: boolean;
                anchor: import("@pterror/interact-behavior/view").ItemId | null;
                follows: readonly boolean[];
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
                runs: readonly never[];
                count: import("@pterror/interact-widgets/grid").i53;
                layout: Readonly<{
                    height: number;
                    columns: import("@pterror/interact-behavior/grid-rows").i53;
                }>;
                columnWidth: number;
                start: number;
                end: number;
                width: number;
                cell: import("@pterror/interact-widgets/grid").i32;
                actions: string | null;
                waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/grid").GridCommand>[];
                focus: import("@pterror/interact-behavior/view").Ref | null;
                now: number;
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/grid").i53;
                told: Readonly<{
                    tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                    ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
                    drawn: readonly import("@pterror/interact-behavior/view").ItemId[];
                }>;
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
            }>, item: import("@pterror/interact-behavior/view").ItemId) => boolean | null;
            selection: (state: Readonly<{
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
                    intervals: readonly import("@pterror/interact-behavior/range-selection").Interval[];
                    drawn: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                    queue: readonly import("@pterror/interact-behavior/range-selection").Waiting[];
                    known: readonly import("@pterror/interact-behavior/range-selection").Placement[];
                    knownExact: boolean;
                    knownMerged: readonly import("@pterror/interact-behavior/range-selection").Placement[];
                    knownAt: Readonly<Record<string, import("@pterror/interact-behavior/range-selection").i53>>;
                    knownPlaces: readonly Readonly<Record<string, import("@pterror/interact-behavior/range-selection").i53>>[];
                    asked: import("@pterror/interact-behavior/range-selection").i53;
                    askedItems: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                    askedOthers: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                    unanswered: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                    last: import("@pterror/interact-behavior/range-selection").i53;
                    extending: import("@pterror/interact-behavior/range-selection").ItemId | null;
                    beforeExtending: readonly import("@pterror/interact-behavior/range-selection").Interval[];
                    failed: string | null;
                }>;
                chosen: import("@pterror/interact-behavior/optimistic").OptimisticState<import("@pterror/interact-behavior/range-selection").IntervalOp>;
                selected: readonly Readonly<{
                    selected: boolean;
                    from: import("@pterror/interact-behavior/range-selection").ItemId | null;
                    to: import("@pterror/interact-behavior/range-selection").ItemId | null;
                }>[];
                multiple: boolean;
                anchor: import("@pterror/interact-behavior/view").ItemId | null;
                follows: readonly boolean[];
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
                runs: readonly never[];
                count: import("@pterror/interact-widgets/grid").i53;
                layout: Readonly<{
                    height: number;
                    columns: import("@pterror/interact-behavior/grid-rows").i53;
                }>;
                columnWidth: number;
                start: number;
                end: number;
                width: number;
                cell: import("@pterror/interact-widgets/grid").i32;
                actions: string | null;
                waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/grid").GridCommand>[];
                focus: import("@pterror/interact-behavior/view").Ref | null;
                now: number;
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/grid").i53;
                told: Readonly<{
                    tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                    ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
                    drawn: readonly import("@pterror/interact-behavior/view").ItemId[];
                }>;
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
                selected: boolean;
                from: import("@pterror/interact-behavior/range-selection").ItemId | null;
                to: import("@pterror/interact-behavior/range-selection").ItemId | null;
            }>[];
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
                    intervals: readonly import("@pterror/interact-behavior/range-selection").Interval[];
                    drawn: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                    queue: readonly import("@pterror/interact-behavior/range-selection").Waiting[];
                    known: readonly import("@pterror/interact-behavior/range-selection").Placement[];
                    knownExact: boolean;
                    knownMerged: readonly import("@pterror/interact-behavior/range-selection").Placement[];
                    knownAt: Readonly<Record<string, import("@pterror/interact-behavior/range-selection").i53>>;
                    knownPlaces: readonly Readonly<Record<string, import("@pterror/interact-behavior/range-selection").i53>>[];
                    asked: import("@pterror/interact-behavior/range-selection").i53;
                    askedItems: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                    askedOthers: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                    unanswered: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                    last: import("@pterror/interact-behavior/range-selection").i53;
                    extending: import("@pterror/interact-behavior/range-selection").ItemId | null;
                    beforeExtending: readonly import("@pterror/interact-behavior/range-selection").Interval[];
                    failed: string | null;
                }>;
                chosen: import("@pterror/interact-behavior/optimistic").OptimisticState<import("@pterror/interact-behavior/range-selection").IntervalOp>;
                selected: readonly Readonly<{
                    selected: boolean;
                    from: import("@pterror/interact-behavior/range-selection").ItemId | null;
                    to: import("@pterror/interact-behavior/range-selection").ItemId | null;
                }>[];
                multiple: boolean;
                anchor: import("@pterror/interact-behavior/view").ItemId | null;
                follows: readonly boolean[];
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
                runs: readonly never[];
                count: import("@pterror/interact-widgets/grid").i53;
                layout: Readonly<{
                    height: number;
                    columns: import("@pterror/interact-behavior/grid-rows").i53;
                }>;
                columnWidth: number;
                start: number;
                end: number;
                width: number;
                cell: import("@pterror/interact-widgets/grid").i32;
                actions: string | null;
                waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/grid").GridCommand>[];
                focus: import("@pterror/interact-behavior/view").Ref | null;
                now: number;
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/grid").i53;
                told: Readonly<{
                    tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                    ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
                    drawn: readonly import("@pterror/interact-behavior/view").ItemId[];
                }>;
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
                    intervals: readonly import("@pterror/interact-behavior/range-selection").Interval[];
                    drawn: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                    queue: readonly import("@pterror/interact-behavior/range-selection").Waiting[];
                    known: readonly import("@pterror/interact-behavior/range-selection").Placement[];
                    knownExact: boolean;
                    knownMerged: readonly import("@pterror/interact-behavior/range-selection").Placement[];
                    knownAt: Readonly<Record<string, import("@pterror/interact-behavior/range-selection").i53>>;
                    knownPlaces: readonly Readonly<Record<string, import("@pterror/interact-behavior/range-selection").i53>>[];
                    asked: import("@pterror/interact-behavior/range-selection").i53;
                    askedItems: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                    askedOthers: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                    unanswered: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                    last: import("@pterror/interact-behavior/range-selection").i53;
                    extending: import("@pterror/interact-behavior/range-selection").ItemId | null;
                    beforeExtending: readonly import("@pterror/interact-behavior/range-selection").Interval[];
                    failed: string | null;
                }>;
                chosen: import("@pterror/interact-behavior/optimistic").OptimisticState<import("@pterror/interact-behavior/range-selection").IntervalOp>;
                selected: readonly Readonly<{
                    selected: boolean;
                    from: import("@pterror/interact-behavior/range-selection").ItemId | null;
                    to: import("@pterror/interact-behavior/range-selection").ItemId | null;
                }>[];
                multiple: boolean;
                anchor: import("@pterror/interact-behavior/view").ItemId | null;
                follows: readonly boolean[];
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
                runs: readonly never[];
                count: import("@pterror/interact-widgets/grid").i53;
                layout: Readonly<{
                    height: number;
                    columns: import("@pterror/interact-behavior/grid-rows").i53;
                }>;
                columnWidth: number;
                start: number;
                end: number;
                width: number;
                cell: import("@pterror/interact-widgets/grid").i32;
                actions: string | null;
                waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/grid").GridCommand>[];
                focus: import("@pterror/interact-behavior/view").Ref | null;
                now: number;
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/grid").i53;
                told: Readonly<{
                    tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                    ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
                    drawn: readonly import("@pterror/interact-behavior/view").ItemId[];
                }>;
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
                    intervals: readonly import("@pterror/interact-behavior/range-selection").Interval[];
                    drawn: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                    queue: readonly import("@pterror/interact-behavior/range-selection").Waiting[];
                    known: readonly import("@pterror/interact-behavior/range-selection").Placement[];
                    knownExact: boolean;
                    knownMerged: readonly import("@pterror/interact-behavior/range-selection").Placement[];
                    knownAt: Readonly<Record<string, import("@pterror/interact-behavior/range-selection").i53>>;
                    knownPlaces: readonly Readonly<Record<string, import("@pterror/interact-behavior/range-selection").i53>>[];
                    asked: import("@pterror/interact-behavior/range-selection").i53;
                    askedItems: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                    askedOthers: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                    unanswered: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                    last: import("@pterror/interact-behavior/range-selection").i53;
                    extending: import("@pterror/interact-behavior/range-selection").ItemId | null;
                    beforeExtending: readonly import("@pterror/interact-behavior/range-selection").Interval[];
                    failed: string | null;
                }>;
                chosen: import("@pterror/interact-behavior/optimistic").OptimisticState<import("@pterror/interact-behavior/range-selection").IntervalOp>;
                selected: readonly Readonly<{
                    selected: boolean;
                    from: import("@pterror/interact-behavior/range-selection").ItemId | null;
                    to: import("@pterror/interact-behavior/range-selection").ItemId | null;
                }>[];
                multiple: boolean;
                anchor: import("@pterror/interact-behavior/view").ItemId | null;
                follows: readonly boolean[];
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
                runs: readonly never[];
                count: import("@pterror/interact-widgets/grid").i53;
                layout: Readonly<{
                    height: number;
                    columns: import("@pterror/interact-behavior/grid-rows").i53;
                }>;
                columnWidth: number;
                start: number;
                end: number;
                width: number;
                cell: import("@pterror/interact-widgets/grid").i32;
                actions: string | null;
                waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/grid").GridCommand>[];
                focus: import("@pterror/interact-behavior/view").Ref | null;
                now: number;
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/grid").i53;
                told: Readonly<{
                    tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                    ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
                    drawn: readonly import("@pterror/interact-behavior/view").ItemId[];
                }>;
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
        }>;
        params: (props: Readonly<{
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
        }>) => Readonly<{
            collection: Readonly<{
                items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                labels: readonly string[];
                texts: readonly string[];
                disabled: readonly boolean[];
                groups: readonly string[];
                ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                unique: boolean;
                moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
            }>;
            count: import("@pterror/interact-widgets/grid").i53;
            selected: readonly Readonly<{
                selected: boolean;
                from: import("@pterror/interact-behavior/range-selection").ItemId | null;
                to: import("@pterror/interact-behavior/range-selection").ItemId | null;
            }>[];
            active: import("@pterror/interact-behavior/view").ItemId | null;
            multiple: boolean;
            layout: Readonly<{
                height: number;
                columns: import("@pterror/interact-behavior/grid-rows").i53;
            }>;
            columnWidth: number;
            start: number;
            end: number;
            width: number;
            overscan: import("@pterror/interact-widgets/grid").i53;
            pause: number;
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
            label: string | null;
        }>;
        paramsChanged?: ((params: Readonly<{
            collection: Readonly<{
                items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                labels: readonly string[];
                texts: readonly string[];
                disabled: readonly boolean[];
                groups: readonly string[];
                ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                unique: boolean;
                moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
            }>;
            count: import("@pterror/interact-widgets/grid").i53;
            selected: readonly Readonly<{
                selected: boolean;
                from: import("@pterror/interact-behavior/range-selection").ItemId | null;
                to: import("@pterror/interact-behavior/range-selection").ItemId | null;
            }>[];
            active: import("@pterror/interact-behavior/view").ItemId | null;
            multiple: boolean;
            layout: Readonly<{
                height: number;
                columns: import("@pterror/interact-behavior/grid-rows").i53;
            }>;
            columnWidth: number;
            start: number;
            end: number;
            width: number;
            overscan: import("@pterror/interact-widgets/grid").i53;
            pause: number;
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
            label: string | null;
        }>) => import("@pterror/interact-widgets/grid-component").Input) | undefined;
        slots?: readonly string[] | undefined;
        itemLabel?: ((props: Readonly<{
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
        }>, item: import("@pterror/interact-behavior/view").ItemId, collection: string) => string) | undefined;
        container?: ((props: Readonly<{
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
        }>) => import("@pterror/interact-behavior/view").ItemId | null) | undefined;
        shared?: ((told: import("@pterror/interact-dom/drag-context").SharedDragTold) => import("@pterror/interact-widgets/grid-component").Input) | undefined;
    }> & Readonly<{
        messages: import("@pterror/interact-dom/messages").Messages;
        collection: string;
    }>;
    values: readonly Readonly<{
        prop: string;
        initial: (props: Readonly<{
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
        }>) => unknown;
        start: (props: Readonly<{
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
        }>, implementations: Readonly<{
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
        }>, out: Readonly<{
            send: (input: import("@pterror/interact-widgets/grid-component").Input) => void;
            changed: (prop: string, value: unknown, change: import("@pterror/interact-dom/component").Change) => void;
            side: (transfer: import("@pterror/interact-dom/component").i53, change: import("@pterror/interact-dom/component").Change) => void;
            later: () => void;
        }>) => Readonly<{
            effect: (effect: unknown) => boolean;
            settle: (props: Readonly<{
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
            }>) => void;
        }>;
    }>[];
    bindings: Readonly<{
        scope: string;
        bindings: readonly import("@pterror/interact-widgets/listbox-bindings").ListboxBinding<import("@pterror/interact-widgets/grid").GridCommand>[];
    }>;
    first: (widget: Readonly<{
        init: (params: Readonly<{
            collection: Readonly<{
                items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                labels: readonly string[];
                texts: readonly string[];
                disabled: readonly boolean[];
                groups: readonly string[];
                ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                unique: boolean;
                moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
            }>;
            count: import("@pterror/interact-widgets/grid").i53;
            selected: readonly Readonly<{
                selected: boolean;
                from: import("@pterror/interact-behavior/range-selection").ItemId | null;
                to: import("@pterror/interact-behavior/range-selection").ItemId | null;
            }>[];
            active: import("@pterror/interact-behavior/view").ItemId | null;
            multiple: boolean;
            layout: Readonly<{
                height: number;
                columns: import("@pterror/interact-behavior/grid-rows").i53;
            }>;
            columnWidth: number;
            start: number;
            end: number;
            width: number;
            overscan: import("@pterror/interact-widgets/grid").i53;
            pause: number;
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
            label: string | null;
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
                intervals: readonly import("@pterror/interact-behavior/range-selection").Interval[];
                drawn: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                queue: readonly import("@pterror/interact-behavior/range-selection").Waiting[];
                known: readonly import("@pterror/interact-behavior/range-selection").Placement[];
                knownExact: boolean;
                knownMerged: readonly import("@pterror/interact-behavior/range-selection").Placement[];
                knownAt: Readonly<Record<string, import("@pterror/interact-behavior/range-selection").i53>>;
                knownPlaces: readonly Readonly<Record<string, import("@pterror/interact-behavior/range-selection").i53>>[];
                asked: import("@pterror/interact-behavior/range-selection").i53;
                askedItems: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                askedOthers: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                unanswered: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                last: import("@pterror/interact-behavior/range-selection").i53;
                extending: import("@pterror/interact-behavior/range-selection").ItemId | null;
                beforeExtending: readonly import("@pterror/interact-behavior/range-selection").Interval[];
                failed: string | null;
            }>;
            chosen: import("@pterror/interact-behavior/optimistic").OptimisticState<import("@pterror/interact-behavior/range-selection").IntervalOp>;
            selected: readonly Readonly<{
                selected: boolean;
                from: import("@pterror/interact-behavior/range-selection").ItemId | null;
                to: import("@pterror/interact-behavior/range-selection").ItemId | null;
            }>[];
            multiple: boolean;
            anchor: import("@pterror/interact-behavior/view").ItemId | null;
            follows: readonly boolean[];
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
            runs: readonly never[];
            count: import("@pterror/interact-widgets/grid").i53;
            layout: Readonly<{
                height: number;
                columns: import("@pterror/interact-behavior/grid-rows").i53;
            }>;
            columnWidth: number;
            start: number;
            end: number;
            width: number;
            cell: import("@pterror/interact-widgets/grid").i32;
            actions: string | null;
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/grid").GridCommand>[];
            focus: import("@pterror/interact-behavior/view").Ref | null;
            now: number;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/grid").i53;
            told: Readonly<{
                tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
                drawn: readonly import("@pterror/interact-behavior/view").ItemId[];
            }>;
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
        }>, import("@pterror/interact-widgets/grid").GridEffect>;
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
                intervals: readonly import("@pterror/interact-behavior/range-selection").Interval[];
                drawn: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                queue: readonly import("@pterror/interact-behavior/range-selection").Waiting[];
                known: readonly import("@pterror/interact-behavior/range-selection").Placement[];
                knownExact: boolean;
                knownMerged: readonly import("@pterror/interact-behavior/range-selection").Placement[];
                knownAt: Readonly<Record<string, import("@pterror/interact-behavior/range-selection").i53>>;
                knownPlaces: readonly Readonly<Record<string, import("@pterror/interact-behavior/range-selection").i53>>[];
                asked: import("@pterror/interact-behavior/range-selection").i53;
                askedItems: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                askedOthers: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                unanswered: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                last: import("@pterror/interact-behavior/range-selection").i53;
                extending: import("@pterror/interact-behavior/range-selection").ItemId | null;
                beforeExtending: readonly import("@pterror/interact-behavior/range-selection").Interval[];
                failed: string | null;
            }>;
            chosen: import("@pterror/interact-behavior/optimistic").OptimisticState<import("@pterror/interact-behavior/range-selection").IntervalOp>;
            selected: readonly Readonly<{
                selected: boolean;
                from: import("@pterror/interact-behavior/range-selection").ItemId | null;
                to: import("@pterror/interact-behavior/range-selection").ItemId | null;
            }>[];
            multiple: boolean;
            anchor: import("@pterror/interact-behavior/view").ItemId | null;
            follows: readonly boolean[];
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
            runs: readonly never[];
            count: import("@pterror/interact-widgets/grid").i53;
            layout: Readonly<{
                height: number;
                columns: import("@pterror/interact-behavior/grid-rows").i53;
            }>;
            columnWidth: number;
            start: number;
            end: number;
            width: number;
            cell: import("@pterror/interact-widgets/grid").i32;
            actions: string | null;
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/grid").GridCommand>[];
            focus: import("@pterror/interact-behavior/view").Ref | null;
            now: number;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/grid").i53;
            told: Readonly<{
                tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
                drawn: readonly import("@pterror/interact-behavior/view").ItemId[];
            }>;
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
        }>, input: import("@pterror/interact-widgets/grid").GridInput<Readonly<{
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
                intervals: readonly import("@pterror/interact-behavior/range-selection").Interval[];
                drawn: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                queue: readonly import("@pterror/interact-behavior/range-selection").Waiting[];
                known: readonly import("@pterror/interact-behavior/range-selection").Placement[];
                knownExact: boolean;
                knownMerged: readonly import("@pterror/interact-behavior/range-selection").Placement[];
                knownAt: Readonly<Record<string, import("@pterror/interact-behavior/range-selection").i53>>;
                knownPlaces: readonly Readonly<Record<string, import("@pterror/interact-behavior/range-selection").i53>>[];
                asked: import("@pterror/interact-behavior/range-selection").i53;
                askedItems: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                askedOthers: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                unanswered: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                last: import("@pterror/interact-behavior/range-selection").i53;
                extending: import("@pterror/interact-behavior/range-selection").ItemId | null;
                beforeExtending: readonly import("@pterror/interact-behavior/range-selection").Interval[];
                failed: string | null;
            }>;
            chosen: import("@pterror/interact-behavior/optimistic").OptimisticState<import("@pterror/interact-behavior/range-selection").IntervalOp>;
            selected: readonly Readonly<{
                selected: boolean;
                from: import("@pterror/interact-behavior/range-selection").ItemId | null;
                to: import("@pterror/interact-behavior/range-selection").ItemId | null;
            }>[];
            multiple: boolean;
            anchor: import("@pterror/interact-behavior/view").ItemId | null;
            follows: readonly boolean[];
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
            runs: readonly never[];
            count: import("@pterror/interact-widgets/grid").i53;
            layout: Readonly<{
                height: number;
                columns: import("@pterror/interact-behavior/grid-rows").i53;
            }>;
            columnWidth: number;
            start: number;
            end: number;
            width: number;
            cell: import("@pterror/interact-widgets/grid").i32;
            actions: string | null;
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/grid").GridCommand>[];
            focus: import("@pterror/interact-behavior/view").Ref | null;
            now: number;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/grid").i53;
            told: Readonly<{
                tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
                drawn: readonly import("@pterror/interact-behavior/view").ItemId[];
            }>;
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
        }>, import("@pterror/interact-widgets/grid").GridEffect>;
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
                intervals: readonly import("@pterror/interact-behavior/range-selection").Interval[];
                drawn: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                queue: readonly import("@pterror/interact-behavior/range-selection").Waiting[];
                known: readonly import("@pterror/interact-behavior/range-selection").Placement[];
                knownExact: boolean;
                knownMerged: readonly import("@pterror/interact-behavior/range-selection").Placement[];
                knownAt: Readonly<Record<string, import("@pterror/interact-behavior/range-selection").i53>>;
                knownPlaces: readonly Readonly<Record<string, import("@pterror/interact-behavior/range-selection").i53>>[];
                asked: import("@pterror/interact-behavior/range-selection").i53;
                askedItems: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                askedOthers: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                unanswered: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                last: import("@pterror/interact-behavior/range-selection").i53;
                extending: import("@pterror/interact-behavior/range-selection").ItemId | null;
                beforeExtending: readonly import("@pterror/interact-behavior/range-selection").Interval[];
                failed: string | null;
            }>;
            chosen: import("@pterror/interact-behavior/optimistic").OptimisticState<import("@pterror/interact-behavior/range-selection").IntervalOp>;
            selected: readonly Readonly<{
                selected: boolean;
                from: import("@pterror/interact-behavior/range-selection").ItemId | null;
                to: import("@pterror/interact-behavior/range-selection").ItemId | null;
            }>[];
            multiple: boolean;
            anchor: import("@pterror/interact-behavior/view").ItemId | null;
            follows: readonly boolean[];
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
            runs: readonly never[];
            count: import("@pterror/interact-widgets/grid").i53;
            layout: Readonly<{
                height: number;
                columns: import("@pterror/interact-behavior/grid-rows").i53;
            }>;
            columnWidth: number;
            start: number;
            end: number;
            width: number;
            cell: import("@pterror/interact-widgets/grid").i32;
            actions: string | null;
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/grid").GridCommand>[];
            focus: import("@pterror/interact-behavior/view").Ref | null;
            now: number;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/grid").i53;
            told: Readonly<{
                tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
                drawn: readonly import("@pterror/interact-behavior/view").ItemId[];
            }>;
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
                items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                labels: readonly string[];
                texts: readonly string[];
                disabled: readonly boolean[];
                groups: readonly string[];
                ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                unique: boolean;
                moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
            }>;
            count: import("@pterror/interact-widgets/grid").i53;
            selected: readonly Readonly<{
                selected: boolean;
                from: import("@pterror/interact-behavior/range-selection").ItemId | null;
                to: import("@pterror/interact-behavior/range-selection").ItemId | null;
            }>[];
            active: import("@pterror/interact-behavior/view").ItemId | null;
            multiple: boolean;
            layout: Readonly<{
                height: number;
                columns: import("@pterror/interact-behavior/grid-rows").i53;
            }>;
            columnWidth: number;
            start: number;
            end: number;
            width: number;
            overscan: import("@pterror/interact-widgets/grid").i53;
            pause: number;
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
            label: string | null;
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
                intervals: readonly import("@pterror/interact-behavior/range-selection").Interval[];
                drawn: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                queue: readonly import("@pterror/interact-behavior/range-selection").Waiting[];
                known: readonly import("@pterror/interact-behavior/range-selection").Placement[];
                knownExact: boolean;
                knownMerged: readonly import("@pterror/interact-behavior/range-selection").Placement[];
                knownAt: Readonly<Record<string, import("@pterror/interact-behavior/range-selection").i53>>;
                knownPlaces: readonly Readonly<Record<string, import("@pterror/interact-behavior/range-selection").i53>>[];
                asked: import("@pterror/interact-behavior/range-selection").i53;
                askedItems: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                askedOthers: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                unanswered: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                last: import("@pterror/interact-behavior/range-selection").i53;
                extending: import("@pterror/interact-behavior/range-selection").ItemId | null;
                beforeExtending: readonly import("@pterror/interact-behavior/range-selection").Interval[];
                failed: string | null;
            }>;
            chosen: import("@pterror/interact-behavior/optimistic").OptimisticState<import("@pterror/interact-behavior/range-selection").IntervalOp>;
            selected: readonly Readonly<{
                selected: boolean;
                from: import("@pterror/interact-behavior/range-selection").ItemId | null;
                to: import("@pterror/interact-behavior/range-selection").ItemId | null;
            }>[];
            multiple: boolean;
            anchor: import("@pterror/interact-behavior/view").ItemId | null;
            follows: readonly boolean[];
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
            runs: readonly never[];
            count: import("@pterror/interact-widgets/grid").i53;
            layout: Readonly<{
                height: number;
                columns: import("@pterror/interact-behavior/grid-rows").i53;
            }>;
            columnWidth: number;
            start: number;
            end: number;
            width: number;
            cell: import("@pterror/interact-widgets/grid").i32;
            actions: string | null;
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/grid").GridCommand>[];
            focus: import("@pterror/interact-behavior/view").Ref | null;
            now: number;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/grid").i53;
            told: Readonly<{
                tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
                drawn: readonly import("@pterror/interact-behavior/view").ItemId[];
            }>;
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
        cell: (state: Readonly<{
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
                intervals: readonly import("@pterror/interact-behavior/range-selection").Interval[];
                drawn: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                queue: readonly import("@pterror/interact-behavior/range-selection").Waiting[];
                known: readonly import("@pterror/interact-behavior/range-selection").Placement[];
                knownExact: boolean;
                knownMerged: readonly import("@pterror/interact-behavior/range-selection").Placement[];
                knownAt: Readonly<Record<string, import("@pterror/interact-behavior/range-selection").i53>>;
                knownPlaces: readonly Readonly<Record<string, import("@pterror/interact-behavior/range-selection").i53>>[];
                asked: import("@pterror/interact-behavior/range-selection").i53;
                askedItems: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                askedOthers: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                unanswered: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                last: import("@pterror/interact-behavior/range-selection").i53;
                extending: import("@pterror/interact-behavior/range-selection").ItemId | null;
                beforeExtending: readonly import("@pterror/interact-behavior/range-selection").Interval[];
                failed: string | null;
            }>;
            chosen: import("@pterror/interact-behavior/optimistic").OptimisticState<import("@pterror/interact-behavior/range-selection").IntervalOp>;
            selected: readonly Readonly<{
                selected: boolean;
                from: import("@pterror/interact-behavior/range-selection").ItemId | null;
                to: import("@pterror/interact-behavior/range-selection").ItemId | null;
            }>[];
            multiple: boolean;
            anchor: import("@pterror/interact-behavior/view").ItemId | null;
            follows: readonly boolean[];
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
            runs: readonly never[];
            count: import("@pterror/interact-widgets/grid").i53;
            layout: Readonly<{
                height: number;
                columns: import("@pterror/interact-behavior/grid-rows").i53;
            }>;
            columnWidth: number;
            start: number;
            end: number;
            width: number;
            cell: import("@pterror/interact-widgets/grid").i32;
            actions: string | null;
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/grid").GridCommand>[];
            focus: import("@pterror/interact-behavior/view").Ref | null;
            now: number;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/grid").i53;
            told: Readonly<{
                tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
                drawn: readonly import("@pterror/interact-behavior/view").ItemId[];
            }>;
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
        }>) => import("@pterror/interact-widgets/grid").i32;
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
                intervals: readonly import("@pterror/interact-behavior/range-selection").Interval[];
                drawn: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                queue: readonly import("@pterror/interact-behavior/range-selection").Waiting[];
                known: readonly import("@pterror/interact-behavior/range-selection").Placement[];
                knownExact: boolean;
                knownMerged: readonly import("@pterror/interact-behavior/range-selection").Placement[];
                knownAt: Readonly<Record<string, import("@pterror/interact-behavior/range-selection").i53>>;
                knownPlaces: readonly Readonly<Record<string, import("@pterror/interact-behavior/range-selection").i53>>[];
                asked: import("@pterror/interact-behavior/range-selection").i53;
                askedItems: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                askedOthers: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                unanswered: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                last: import("@pterror/interact-behavior/range-selection").i53;
                extending: import("@pterror/interact-behavior/range-selection").ItemId | null;
                beforeExtending: readonly import("@pterror/interact-behavior/range-selection").Interval[];
                failed: string | null;
            }>;
            chosen: import("@pterror/interact-behavior/optimistic").OptimisticState<import("@pterror/interact-behavior/range-selection").IntervalOp>;
            selected: readonly Readonly<{
                selected: boolean;
                from: import("@pterror/interact-behavior/range-selection").ItemId | null;
                to: import("@pterror/interact-behavior/range-selection").ItemId | null;
            }>[];
            multiple: boolean;
            anchor: import("@pterror/interact-behavior/view").ItemId | null;
            follows: readonly boolean[];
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
            runs: readonly never[];
            count: import("@pterror/interact-widgets/grid").i53;
            layout: Readonly<{
                height: number;
                columns: import("@pterror/interact-behavior/grid-rows").i53;
            }>;
            columnWidth: number;
            start: number;
            end: number;
            width: number;
            cell: import("@pterror/interact-widgets/grid").i32;
            actions: string | null;
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/grid").GridCommand>[];
            focus: import("@pterror/interact-behavior/view").Ref | null;
            now: number;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/grid").i53;
            told: Readonly<{
                tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
                drawn: readonly import("@pterror/interact-behavior/view").ItemId[];
            }>;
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
                intervals: readonly import("@pterror/interact-behavior/range-selection").Interval[];
                drawn: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                queue: readonly import("@pterror/interact-behavior/range-selection").Waiting[];
                known: readonly import("@pterror/interact-behavior/range-selection").Placement[];
                knownExact: boolean;
                knownMerged: readonly import("@pterror/interact-behavior/range-selection").Placement[];
                knownAt: Readonly<Record<string, import("@pterror/interact-behavior/range-selection").i53>>;
                knownPlaces: readonly Readonly<Record<string, import("@pterror/interact-behavior/range-selection").i53>>[];
                asked: import("@pterror/interact-behavior/range-selection").i53;
                askedItems: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                askedOthers: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                unanswered: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                last: import("@pterror/interact-behavior/range-selection").i53;
                extending: import("@pterror/interact-behavior/range-selection").ItemId | null;
                beforeExtending: readonly import("@pterror/interact-behavior/range-selection").Interval[];
                failed: string | null;
            }>;
            chosen: import("@pterror/interact-behavior/optimistic").OptimisticState<import("@pterror/interact-behavior/range-selection").IntervalOp>;
            selected: readonly Readonly<{
                selected: boolean;
                from: import("@pterror/interact-behavior/range-selection").ItemId | null;
                to: import("@pterror/interact-behavior/range-selection").ItemId | null;
            }>[];
            multiple: boolean;
            anchor: import("@pterror/interact-behavior/view").ItemId | null;
            follows: readonly boolean[];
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
            runs: readonly never[];
            count: import("@pterror/interact-widgets/grid").i53;
            layout: Readonly<{
                height: number;
                columns: import("@pterror/interact-behavior/grid-rows").i53;
            }>;
            columnWidth: number;
            start: number;
            end: number;
            width: number;
            cell: import("@pterror/interact-widgets/grid").i32;
            actions: string | null;
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/grid").GridCommand>[];
            focus: import("@pterror/interact-behavior/view").Ref | null;
            now: number;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/grid").i53;
            told: Readonly<{
                tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
                drawn: readonly import("@pterror/interact-behavior/view").ItemId[];
            }>;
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
        isSelected: (state: Readonly<{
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
                intervals: readonly import("@pterror/interact-behavior/range-selection").Interval[];
                drawn: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                queue: readonly import("@pterror/interact-behavior/range-selection").Waiting[];
                known: readonly import("@pterror/interact-behavior/range-selection").Placement[];
                knownExact: boolean;
                knownMerged: readonly import("@pterror/interact-behavior/range-selection").Placement[];
                knownAt: Readonly<Record<string, import("@pterror/interact-behavior/range-selection").i53>>;
                knownPlaces: readonly Readonly<Record<string, import("@pterror/interact-behavior/range-selection").i53>>[];
                asked: import("@pterror/interact-behavior/range-selection").i53;
                askedItems: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                askedOthers: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                unanswered: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                last: import("@pterror/interact-behavior/range-selection").i53;
                extending: import("@pterror/interact-behavior/range-selection").ItemId | null;
                beforeExtending: readonly import("@pterror/interact-behavior/range-selection").Interval[];
                failed: string | null;
            }>;
            chosen: import("@pterror/interact-behavior/optimistic").OptimisticState<import("@pterror/interact-behavior/range-selection").IntervalOp>;
            selected: readonly Readonly<{
                selected: boolean;
                from: import("@pterror/interact-behavior/range-selection").ItemId | null;
                to: import("@pterror/interact-behavior/range-selection").ItemId | null;
            }>[];
            multiple: boolean;
            anchor: import("@pterror/interact-behavior/view").ItemId | null;
            follows: readonly boolean[];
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
            runs: readonly never[];
            count: import("@pterror/interact-widgets/grid").i53;
            layout: Readonly<{
                height: number;
                columns: import("@pterror/interact-behavior/grid-rows").i53;
            }>;
            columnWidth: number;
            start: number;
            end: number;
            width: number;
            cell: import("@pterror/interact-widgets/grid").i32;
            actions: string | null;
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/grid").GridCommand>[];
            focus: import("@pterror/interact-behavior/view").Ref | null;
            now: number;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/grid").i53;
            told: Readonly<{
                tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
                drawn: readonly import("@pterror/interact-behavior/view").ItemId[];
            }>;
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
        }>, item: import("@pterror/interact-behavior/view").ItemId) => boolean | null;
        selection: (state: Readonly<{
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
                intervals: readonly import("@pterror/interact-behavior/range-selection").Interval[];
                drawn: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                queue: readonly import("@pterror/interact-behavior/range-selection").Waiting[];
                known: readonly import("@pterror/interact-behavior/range-selection").Placement[];
                knownExact: boolean;
                knownMerged: readonly import("@pterror/interact-behavior/range-selection").Placement[];
                knownAt: Readonly<Record<string, import("@pterror/interact-behavior/range-selection").i53>>;
                knownPlaces: readonly Readonly<Record<string, import("@pterror/interact-behavior/range-selection").i53>>[];
                asked: import("@pterror/interact-behavior/range-selection").i53;
                askedItems: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                askedOthers: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                unanswered: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                last: import("@pterror/interact-behavior/range-selection").i53;
                extending: import("@pterror/interact-behavior/range-selection").ItemId | null;
                beforeExtending: readonly import("@pterror/interact-behavior/range-selection").Interval[];
                failed: string | null;
            }>;
            chosen: import("@pterror/interact-behavior/optimistic").OptimisticState<import("@pterror/interact-behavior/range-selection").IntervalOp>;
            selected: readonly Readonly<{
                selected: boolean;
                from: import("@pterror/interact-behavior/range-selection").ItemId | null;
                to: import("@pterror/interact-behavior/range-selection").ItemId | null;
            }>[];
            multiple: boolean;
            anchor: import("@pterror/interact-behavior/view").ItemId | null;
            follows: readonly boolean[];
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
            runs: readonly never[];
            count: import("@pterror/interact-widgets/grid").i53;
            layout: Readonly<{
                height: number;
                columns: import("@pterror/interact-behavior/grid-rows").i53;
            }>;
            columnWidth: number;
            start: number;
            end: number;
            width: number;
            cell: import("@pterror/interact-widgets/grid").i32;
            actions: string | null;
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/grid").GridCommand>[];
            focus: import("@pterror/interact-behavior/view").Ref | null;
            now: number;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/grid").i53;
            told: Readonly<{
                tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
                drawn: readonly import("@pterror/interact-behavior/view").ItemId[];
            }>;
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
            selected: boolean;
            from: import("@pterror/interact-behavior/range-selection").ItemId | null;
            to: import("@pterror/interact-behavior/range-selection").ItemId | null;
        }>[];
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
                intervals: readonly import("@pterror/interact-behavior/range-selection").Interval[];
                drawn: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                queue: readonly import("@pterror/interact-behavior/range-selection").Waiting[];
                known: readonly import("@pterror/interact-behavior/range-selection").Placement[];
                knownExact: boolean;
                knownMerged: readonly import("@pterror/interact-behavior/range-selection").Placement[];
                knownAt: Readonly<Record<string, import("@pterror/interact-behavior/range-selection").i53>>;
                knownPlaces: readonly Readonly<Record<string, import("@pterror/interact-behavior/range-selection").i53>>[];
                asked: import("@pterror/interact-behavior/range-selection").i53;
                askedItems: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                askedOthers: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                unanswered: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                last: import("@pterror/interact-behavior/range-selection").i53;
                extending: import("@pterror/interact-behavior/range-selection").ItemId | null;
                beforeExtending: readonly import("@pterror/interact-behavior/range-selection").Interval[];
                failed: string | null;
            }>;
            chosen: import("@pterror/interact-behavior/optimistic").OptimisticState<import("@pterror/interact-behavior/range-selection").IntervalOp>;
            selected: readonly Readonly<{
                selected: boolean;
                from: import("@pterror/interact-behavior/range-selection").ItemId | null;
                to: import("@pterror/interact-behavior/range-selection").ItemId | null;
            }>[];
            multiple: boolean;
            anchor: import("@pterror/interact-behavior/view").ItemId | null;
            follows: readonly boolean[];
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
            runs: readonly never[];
            count: import("@pterror/interact-widgets/grid").i53;
            layout: Readonly<{
                height: number;
                columns: import("@pterror/interact-behavior/grid-rows").i53;
            }>;
            columnWidth: number;
            start: number;
            end: number;
            width: number;
            cell: import("@pterror/interact-widgets/grid").i32;
            actions: string | null;
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/grid").GridCommand>[];
            focus: import("@pterror/interact-behavior/view").Ref | null;
            now: number;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/grid").i53;
            told: Readonly<{
                tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
                drawn: readonly import("@pterror/interact-behavior/view").ItemId[];
            }>;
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
                intervals: readonly import("@pterror/interact-behavior/range-selection").Interval[];
                drawn: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                queue: readonly import("@pterror/interact-behavior/range-selection").Waiting[];
                known: readonly import("@pterror/interact-behavior/range-selection").Placement[];
                knownExact: boolean;
                knownMerged: readonly import("@pterror/interact-behavior/range-selection").Placement[];
                knownAt: Readonly<Record<string, import("@pterror/interact-behavior/range-selection").i53>>;
                knownPlaces: readonly Readonly<Record<string, import("@pterror/interact-behavior/range-selection").i53>>[];
                asked: import("@pterror/interact-behavior/range-selection").i53;
                askedItems: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                askedOthers: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                unanswered: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                last: import("@pterror/interact-behavior/range-selection").i53;
                extending: import("@pterror/interact-behavior/range-selection").ItemId | null;
                beforeExtending: readonly import("@pterror/interact-behavior/range-selection").Interval[];
                failed: string | null;
            }>;
            chosen: import("@pterror/interact-behavior/optimistic").OptimisticState<import("@pterror/interact-behavior/range-selection").IntervalOp>;
            selected: readonly Readonly<{
                selected: boolean;
                from: import("@pterror/interact-behavior/range-selection").ItemId | null;
                to: import("@pterror/interact-behavior/range-selection").ItemId | null;
            }>[];
            multiple: boolean;
            anchor: import("@pterror/interact-behavior/view").ItemId | null;
            follows: readonly boolean[];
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
            runs: readonly never[];
            count: import("@pterror/interact-widgets/grid").i53;
            layout: Readonly<{
                height: number;
                columns: import("@pterror/interact-behavior/grid-rows").i53;
            }>;
            columnWidth: number;
            start: number;
            end: number;
            width: number;
            cell: import("@pterror/interact-widgets/grid").i32;
            actions: string | null;
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/grid").GridCommand>[];
            focus: import("@pterror/interact-behavior/view").Ref | null;
            now: number;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/grid").i53;
            told: Readonly<{
                tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
                drawn: readonly import("@pterror/interact-behavior/view").ItemId[];
            }>;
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
                intervals: readonly import("@pterror/interact-behavior/range-selection").Interval[];
                drawn: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                queue: readonly import("@pterror/interact-behavior/range-selection").Waiting[];
                known: readonly import("@pterror/interact-behavior/range-selection").Placement[];
                knownExact: boolean;
                knownMerged: readonly import("@pterror/interact-behavior/range-selection").Placement[];
                knownAt: Readonly<Record<string, import("@pterror/interact-behavior/range-selection").i53>>;
                knownPlaces: readonly Readonly<Record<string, import("@pterror/interact-behavior/range-selection").i53>>[];
                asked: import("@pterror/interact-behavior/range-selection").i53;
                askedItems: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                askedOthers: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                unanswered: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                last: import("@pterror/interact-behavior/range-selection").i53;
                extending: import("@pterror/interact-behavior/range-selection").ItemId | null;
                beforeExtending: readonly import("@pterror/interact-behavior/range-selection").Interval[];
                failed: string | null;
            }>;
            chosen: import("@pterror/interact-behavior/optimistic").OptimisticState<import("@pterror/interact-behavior/range-selection").IntervalOp>;
            selected: readonly Readonly<{
                selected: boolean;
                from: import("@pterror/interact-behavior/range-selection").ItemId | null;
                to: import("@pterror/interact-behavior/range-selection").ItemId | null;
            }>[];
            multiple: boolean;
            anchor: import("@pterror/interact-behavior/view").ItemId | null;
            follows: readonly boolean[];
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
            runs: readonly never[];
            count: import("@pterror/interact-widgets/grid").i53;
            layout: Readonly<{
                height: number;
                columns: import("@pterror/interact-behavior/grid-rows").i53;
            }>;
            columnWidth: number;
            start: number;
            end: number;
            width: number;
            cell: import("@pterror/interact-widgets/grid").i32;
            actions: string | null;
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/grid").GridCommand>[];
            focus: import("@pterror/interact-behavior/view").Ref | null;
            now: number;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/grid").i53;
            told: Readonly<{
                tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
                drawn: readonly import("@pterror/interact-behavior/view").ItemId[];
            }>;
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
            items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
            labels: readonly string[];
            texts: readonly string[];
            disabled: readonly boolean[];
            groups: readonly string[];
            ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
            unique: boolean;
            moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
        }>;
        count: import("@pterror/interact-widgets/grid").i53;
        selected: readonly Readonly<{
            selected: boolean;
            from: import("@pterror/interact-behavior/range-selection").ItemId | null;
            to: import("@pterror/interact-behavior/range-selection").ItemId | null;
        }>[];
        active: import("@pterror/interact-behavior/view").ItemId | null;
        multiple: boolean;
        layout: Readonly<{
            height: number;
            columns: import("@pterror/interact-behavior/grid-rows").i53;
        }>;
        columnWidth: number;
        start: number;
        end: number;
        width: number;
        overscan: import("@pterror/interact-widgets/grid").i53;
        pause: number;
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
        label: string | null;
    }>) => Readonly<{
        root: import("@pterror/interact-behavior/view").Part;
        focus: import("@pterror/interact-behavior/view").Ref | null;
        reveal: import("@pterror/interact-behavior/view").Ref | null;
    }>;
    run: (widget: Readonly<{
        init: (params: Readonly<{
            collection: Readonly<{
                items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                labels: readonly string[];
                texts: readonly string[];
                disabled: readonly boolean[];
                groups: readonly string[];
                ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                unique: boolean;
                moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
            }>;
            count: import("@pterror/interact-widgets/grid").i53;
            selected: readonly Readonly<{
                selected: boolean;
                from: import("@pterror/interact-behavior/range-selection").ItemId | null;
                to: import("@pterror/interact-behavior/range-selection").ItemId | null;
            }>[];
            active: import("@pterror/interact-behavior/view").ItemId | null;
            multiple: boolean;
            layout: Readonly<{
                height: number;
                columns: import("@pterror/interact-behavior/grid-rows").i53;
            }>;
            columnWidth: number;
            start: number;
            end: number;
            width: number;
            overscan: import("@pterror/interact-widgets/grid").i53;
            pause: number;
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
            label: string | null;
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
                intervals: readonly import("@pterror/interact-behavior/range-selection").Interval[];
                drawn: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                queue: readonly import("@pterror/interact-behavior/range-selection").Waiting[];
                known: readonly import("@pterror/interact-behavior/range-selection").Placement[];
                knownExact: boolean;
                knownMerged: readonly import("@pterror/interact-behavior/range-selection").Placement[];
                knownAt: Readonly<Record<string, import("@pterror/interact-behavior/range-selection").i53>>;
                knownPlaces: readonly Readonly<Record<string, import("@pterror/interact-behavior/range-selection").i53>>[];
                asked: import("@pterror/interact-behavior/range-selection").i53;
                askedItems: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                askedOthers: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                unanswered: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                last: import("@pterror/interact-behavior/range-selection").i53;
                extending: import("@pterror/interact-behavior/range-selection").ItemId | null;
                beforeExtending: readonly import("@pterror/interact-behavior/range-selection").Interval[];
                failed: string | null;
            }>;
            chosen: import("@pterror/interact-behavior/optimistic").OptimisticState<import("@pterror/interact-behavior/range-selection").IntervalOp>;
            selected: readonly Readonly<{
                selected: boolean;
                from: import("@pterror/interact-behavior/range-selection").ItemId | null;
                to: import("@pterror/interact-behavior/range-selection").ItemId | null;
            }>[];
            multiple: boolean;
            anchor: import("@pterror/interact-behavior/view").ItemId | null;
            follows: readonly boolean[];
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
            runs: readonly never[];
            count: import("@pterror/interact-widgets/grid").i53;
            layout: Readonly<{
                height: number;
                columns: import("@pterror/interact-behavior/grid-rows").i53;
            }>;
            columnWidth: number;
            start: number;
            end: number;
            width: number;
            cell: import("@pterror/interact-widgets/grid").i32;
            actions: string | null;
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/grid").GridCommand>[];
            focus: import("@pterror/interact-behavior/view").Ref | null;
            now: number;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/grid").i53;
            told: Readonly<{
                tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
                drawn: readonly import("@pterror/interact-behavior/view").ItemId[];
            }>;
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
        }>, import("@pterror/interact-widgets/grid").GridEffect>;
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
                intervals: readonly import("@pterror/interact-behavior/range-selection").Interval[];
                drawn: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                queue: readonly import("@pterror/interact-behavior/range-selection").Waiting[];
                known: readonly import("@pterror/interact-behavior/range-selection").Placement[];
                knownExact: boolean;
                knownMerged: readonly import("@pterror/interact-behavior/range-selection").Placement[];
                knownAt: Readonly<Record<string, import("@pterror/interact-behavior/range-selection").i53>>;
                knownPlaces: readonly Readonly<Record<string, import("@pterror/interact-behavior/range-selection").i53>>[];
                asked: import("@pterror/interact-behavior/range-selection").i53;
                askedItems: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                askedOthers: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                unanswered: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                last: import("@pterror/interact-behavior/range-selection").i53;
                extending: import("@pterror/interact-behavior/range-selection").ItemId | null;
                beforeExtending: readonly import("@pterror/interact-behavior/range-selection").Interval[];
                failed: string | null;
            }>;
            chosen: import("@pterror/interact-behavior/optimistic").OptimisticState<import("@pterror/interact-behavior/range-selection").IntervalOp>;
            selected: readonly Readonly<{
                selected: boolean;
                from: import("@pterror/interact-behavior/range-selection").ItemId | null;
                to: import("@pterror/interact-behavior/range-selection").ItemId | null;
            }>[];
            multiple: boolean;
            anchor: import("@pterror/interact-behavior/view").ItemId | null;
            follows: readonly boolean[];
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
            runs: readonly never[];
            count: import("@pterror/interact-widgets/grid").i53;
            layout: Readonly<{
                height: number;
                columns: import("@pterror/interact-behavior/grid-rows").i53;
            }>;
            columnWidth: number;
            start: number;
            end: number;
            width: number;
            cell: import("@pterror/interact-widgets/grid").i32;
            actions: string | null;
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/grid").GridCommand>[];
            focus: import("@pterror/interact-behavior/view").Ref | null;
            now: number;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/grid").i53;
            told: Readonly<{
                tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
                drawn: readonly import("@pterror/interact-behavior/view").ItemId[];
            }>;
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
        }>, input: import("@pterror/interact-widgets/grid").GridInput<Readonly<{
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
                intervals: readonly import("@pterror/interact-behavior/range-selection").Interval[];
                drawn: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                queue: readonly import("@pterror/interact-behavior/range-selection").Waiting[];
                known: readonly import("@pterror/interact-behavior/range-selection").Placement[];
                knownExact: boolean;
                knownMerged: readonly import("@pterror/interact-behavior/range-selection").Placement[];
                knownAt: Readonly<Record<string, import("@pterror/interact-behavior/range-selection").i53>>;
                knownPlaces: readonly Readonly<Record<string, import("@pterror/interact-behavior/range-selection").i53>>[];
                asked: import("@pterror/interact-behavior/range-selection").i53;
                askedItems: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                askedOthers: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                unanswered: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                last: import("@pterror/interact-behavior/range-selection").i53;
                extending: import("@pterror/interact-behavior/range-selection").ItemId | null;
                beforeExtending: readonly import("@pterror/interact-behavior/range-selection").Interval[];
                failed: string | null;
            }>;
            chosen: import("@pterror/interact-behavior/optimistic").OptimisticState<import("@pterror/interact-behavior/range-selection").IntervalOp>;
            selected: readonly Readonly<{
                selected: boolean;
                from: import("@pterror/interact-behavior/range-selection").ItemId | null;
                to: import("@pterror/interact-behavior/range-selection").ItemId | null;
            }>[];
            multiple: boolean;
            anchor: import("@pterror/interact-behavior/view").ItemId | null;
            follows: readonly boolean[];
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
            runs: readonly never[];
            count: import("@pterror/interact-widgets/grid").i53;
            layout: Readonly<{
                height: number;
                columns: import("@pterror/interact-behavior/grid-rows").i53;
            }>;
            columnWidth: number;
            start: number;
            end: number;
            width: number;
            cell: import("@pterror/interact-widgets/grid").i32;
            actions: string | null;
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/grid").GridCommand>[];
            focus: import("@pterror/interact-behavior/view").Ref | null;
            now: number;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/grid").i53;
            told: Readonly<{
                tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
                drawn: readonly import("@pterror/interact-behavior/view").ItemId[];
            }>;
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
        }>, import("@pterror/interact-widgets/grid").GridEffect>;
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
                intervals: readonly import("@pterror/interact-behavior/range-selection").Interval[];
                drawn: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                queue: readonly import("@pterror/interact-behavior/range-selection").Waiting[];
                known: readonly import("@pterror/interact-behavior/range-selection").Placement[];
                knownExact: boolean;
                knownMerged: readonly import("@pterror/interact-behavior/range-selection").Placement[];
                knownAt: Readonly<Record<string, import("@pterror/interact-behavior/range-selection").i53>>;
                knownPlaces: readonly Readonly<Record<string, import("@pterror/interact-behavior/range-selection").i53>>[];
                asked: import("@pterror/interact-behavior/range-selection").i53;
                askedItems: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                askedOthers: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                unanswered: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                last: import("@pterror/interact-behavior/range-selection").i53;
                extending: import("@pterror/interact-behavior/range-selection").ItemId | null;
                beforeExtending: readonly import("@pterror/interact-behavior/range-selection").Interval[];
                failed: string | null;
            }>;
            chosen: import("@pterror/interact-behavior/optimistic").OptimisticState<import("@pterror/interact-behavior/range-selection").IntervalOp>;
            selected: readonly Readonly<{
                selected: boolean;
                from: import("@pterror/interact-behavior/range-selection").ItemId | null;
                to: import("@pterror/interact-behavior/range-selection").ItemId | null;
            }>[];
            multiple: boolean;
            anchor: import("@pterror/interact-behavior/view").ItemId | null;
            follows: readonly boolean[];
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
            runs: readonly never[];
            count: import("@pterror/interact-widgets/grid").i53;
            layout: Readonly<{
                height: number;
                columns: import("@pterror/interact-behavior/grid-rows").i53;
            }>;
            columnWidth: number;
            start: number;
            end: number;
            width: number;
            cell: import("@pterror/interact-widgets/grid").i32;
            actions: string | null;
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/grid").GridCommand>[];
            focus: import("@pterror/interact-behavior/view").Ref | null;
            now: number;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/grid").i53;
            told: Readonly<{
                tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
                drawn: readonly import("@pterror/interact-behavior/view").ItemId[];
            }>;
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
                items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                labels: readonly string[];
                texts: readonly string[];
                disabled: readonly boolean[];
                groups: readonly string[];
                ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                unique: boolean;
                moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
            }>;
            count: import("@pterror/interact-widgets/grid").i53;
            selected: readonly Readonly<{
                selected: boolean;
                from: import("@pterror/interact-behavior/range-selection").ItemId | null;
                to: import("@pterror/interact-behavior/range-selection").ItemId | null;
            }>[];
            active: import("@pterror/interact-behavior/view").ItemId | null;
            multiple: boolean;
            layout: Readonly<{
                height: number;
                columns: import("@pterror/interact-behavior/grid-rows").i53;
            }>;
            columnWidth: number;
            start: number;
            end: number;
            width: number;
            overscan: import("@pterror/interact-widgets/grid").i53;
            pause: number;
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
            label: string | null;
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
                intervals: readonly import("@pterror/interact-behavior/range-selection").Interval[];
                drawn: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                queue: readonly import("@pterror/interact-behavior/range-selection").Waiting[];
                known: readonly import("@pterror/interact-behavior/range-selection").Placement[];
                knownExact: boolean;
                knownMerged: readonly import("@pterror/interact-behavior/range-selection").Placement[];
                knownAt: Readonly<Record<string, import("@pterror/interact-behavior/range-selection").i53>>;
                knownPlaces: readonly Readonly<Record<string, import("@pterror/interact-behavior/range-selection").i53>>[];
                asked: import("@pterror/interact-behavior/range-selection").i53;
                askedItems: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                askedOthers: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                unanswered: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                last: import("@pterror/interact-behavior/range-selection").i53;
                extending: import("@pterror/interact-behavior/range-selection").ItemId | null;
                beforeExtending: readonly import("@pterror/interact-behavior/range-selection").Interval[];
                failed: string | null;
            }>;
            chosen: import("@pterror/interact-behavior/optimistic").OptimisticState<import("@pterror/interact-behavior/range-selection").IntervalOp>;
            selected: readonly Readonly<{
                selected: boolean;
                from: import("@pterror/interact-behavior/range-selection").ItemId | null;
                to: import("@pterror/interact-behavior/range-selection").ItemId | null;
            }>[];
            multiple: boolean;
            anchor: import("@pterror/interact-behavior/view").ItemId | null;
            follows: readonly boolean[];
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
            runs: readonly never[];
            count: import("@pterror/interact-widgets/grid").i53;
            layout: Readonly<{
                height: number;
                columns: import("@pterror/interact-behavior/grid-rows").i53;
            }>;
            columnWidth: number;
            start: number;
            end: number;
            width: number;
            cell: import("@pterror/interact-widgets/grid").i32;
            actions: string | null;
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/grid").GridCommand>[];
            focus: import("@pterror/interact-behavior/view").Ref | null;
            now: number;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/grid").i53;
            told: Readonly<{
                tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
                drawn: readonly import("@pterror/interact-behavior/view").ItemId[];
            }>;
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
        cell: (state: Readonly<{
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
                intervals: readonly import("@pterror/interact-behavior/range-selection").Interval[];
                drawn: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                queue: readonly import("@pterror/interact-behavior/range-selection").Waiting[];
                known: readonly import("@pterror/interact-behavior/range-selection").Placement[];
                knownExact: boolean;
                knownMerged: readonly import("@pterror/interact-behavior/range-selection").Placement[];
                knownAt: Readonly<Record<string, import("@pterror/interact-behavior/range-selection").i53>>;
                knownPlaces: readonly Readonly<Record<string, import("@pterror/interact-behavior/range-selection").i53>>[];
                asked: import("@pterror/interact-behavior/range-selection").i53;
                askedItems: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                askedOthers: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                unanswered: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                last: import("@pterror/interact-behavior/range-selection").i53;
                extending: import("@pterror/interact-behavior/range-selection").ItemId | null;
                beforeExtending: readonly import("@pterror/interact-behavior/range-selection").Interval[];
                failed: string | null;
            }>;
            chosen: import("@pterror/interact-behavior/optimistic").OptimisticState<import("@pterror/interact-behavior/range-selection").IntervalOp>;
            selected: readonly Readonly<{
                selected: boolean;
                from: import("@pterror/interact-behavior/range-selection").ItemId | null;
                to: import("@pterror/interact-behavior/range-selection").ItemId | null;
            }>[];
            multiple: boolean;
            anchor: import("@pterror/interact-behavior/view").ItemId | null;
            follows: readonly boolean[];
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
            runs: readonly never[];
            count: import("@pterror/interact-widgets/grid").i53;
            layout: Readonly<{
                height: number;
                columns: import("@pterror/interact-behavior/grid-rows").i53;
            }>;
            columnWidth: number;
            start: number;
            end: number;
            width: number;
            cell: import("@pterror/interact-widgets/grid").i32;
            actions: string | null;
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/grid").GridCommand>[];
            focus: import("@pterror/interact-behavior/view").Ref | null;
            now: number;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/grid").i53;
            told: Readonly<{
                tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
                drawn: readonly import("@pterror/interact-behavior/view").ItemId[];
            }>;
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
        }>) => import("@pterror/interact-widgets/grid").i32;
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
                intervals: readonly import("@pterror/interact-behavior/range-selection").Interval[];
                drawn: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                queue: readonly import("@pterror/interact-behavior/range-selection").Waiting[];
                known: readonly import("@pterror/interact-behavior/range-selection").Placement[];
                knownExact: boolean;
                knownMerged: readonly import("@pterror/interact-behavior/range-selection").Placement[];
                knownAt: Readonly<Record<string, import("@pterror/interact-behavior/range-selection").i53>>;
                knownPlaces: readonly Readonly<Record<string, import("@pterror/interact-behavior/range-selection").i53>>[];
                asked: import("@pterror/interact-behavior/range-selection").i53;
                askedItems: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                askedOthers: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                unanswered: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                last: import("@pterror/interact-behavior/range-selection").i53;
                extending: import("@pterror/interact-behavior/range-selection").ItemId | null;
                beforeExtending: readonly import("@pterror/interact-behavior/range-selection").Interval[];
                failed: string | null;
            }>;
            chosen: import("@pterror/interact-behavior/optimistic").OptimisticState<import("@pterror/interact-behavior/range-selection").IntervalOp>;
            selected: readonly Readonly<{
                selected: boolean;
                from: import("@pterror/interact-behavior/range-selection").ItemId | null;
                to: import("@pterror/interact-behavior/range-selection").ItemId | null;
            }>[];
            multiple: boolean;
            anchor: import("@pterror/interact-behavior/view").ItemId | null;
            follows: readonly boolean[];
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
            runs: readonly never[];
            count: import("@pterror/interact-widgets/grid").i53;
            layout: Readonly<{
                height: number;
                columns: import("@pterror/interact-behavior/grid-rows").i53;
            }>;
            columnWidth: number;
            start: number;
            end: number;
            width: number;
            cell: import("@pterror/interact-widgets/grid").i32;
            actions: string | null;
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/grid").GridCommand>[];
            focus: import("@pterror/interact-behavior/view").Ref | null;
            now: number;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/grid").i53;
            told: Readonly<{
                tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
                drawn: readonly import("@pterror/interact-behavior/view").ItemId[];
            }>;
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
                intervals: readonly import("@pterror/interact-behavior/range-selection").Interval[];
                drawn: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                queue: readonly import("@pterror/interact-behavior/range-selection").Waiting[];
                known: readonly import("@pterror/interact-behavior/range-selection").Placement[];
                knownExact: boolean;
                knownMerged: readonly import("@pterror/interact-behavior/range-selection").Placement[];
                knownAt: Readonly<Record<string, import("@pterror/interact-behavior/range-selection").i53>>;
                knownPlaces: readonly Readonly<Record<string, import("@pterror/interact-behavior/range-selection").i53>>[];
                asked: import("@pterror/interact-behavior/range-selection").i53;
                askedItems: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                askedOthers: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                unanswered: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                last: import("@pterror/interact-behavior/range-selection").i53;
                extending: import("@pterror/interact-behavior/range-selection").ItemId | null;
                beforeExtending: readonly import("@pterror/interact-behavior/range-selection").Interval[];
                failed: string | null;
            }>;
            chosen: import("@pterror/interact-behavior/optimistic").OptimisticState<import("@pterror/interact-behavior/range-selection").IntervalOp>;
            selected: readonly Readonly<{
                selected: boolean;
                from: import("@pterror/interact-behavior/range-selection").ItemId | null;
                to: import("@pterror/interact-behavior/range-selection").ItemId | null;
            }>[];
            multiple: boolean;
            anchor: import("@pterror/interact-behavior/view").ItemId | null;
            follows: readonly boolean[];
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
            runs: readonly never[];
            count: import("@pterror/interact-widgets/grid").i53;
            layout: Readonly<{
                height: number;
                columns: import("@pterror/interact-behavior/grid-rows").i53;
            }>;
            columnWidth: number;
            start: number;
            end: number;
            width: number;
            cell: import("@pterror/interact-widgets/grid").i32;
            actions: string | null;
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/grid").GridCommand>[];
            focus: import("@pterror/interact-behavior/view").Ref | null;
            now: number;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/grid").i53;
            told: Readonly<{
                tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
                drawn: readonly import("@pterror/interact-behavior/view").ItemId[];
            }>;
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
        isSelected: (state: Readonly<{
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
                intervals: readonly import("@pterror/interact-behavior/range-selection").Interval[];
                drawn: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                queue: readonly import("@pterror/interact-behavior/range-selection").Waiting[];
                known: readonly import("@pterror/interact-behavior/range-selection").Placement[];
                knownExact: boolean;
                knownMerged: readonly import("@pterror/interact-behavior/range-selection").Placement[];
                knownAt: Readonly<Record<string, import("@pterror/interact-behavior/range-selection").i53>>;
                knownPlaces: readonly Readonly<Record<string, import("@pterror/interact-behavior/range-selection").i53>>[];
                asked: import("@pterror/interact-behavior/range-selection").i53;
                askedItems: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                askedOthers: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                unanswered: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                last: import("@pterror/interact-behavior/range-selection").i53;
                extending: import("@pterror/interact-behavior/range-selection").ItemId | null;
                beforeExtending: readonly import("@pterror/interact-behavior/range-selection").Interval[];
                failed: string | null;
            }>;
            chosen: import("@pterror/interact-behavior/optimistic").OptimisticState<import("@pterror/interact-behavior/range-selection").IntervalOp>;
            selected: readonly Readonly<{
                selected: boolean;
                from: import("@pterror/interact-behavior/range-selection").ItemId | null;
                to: import("@pterror/interact-behavior/range-selection").ItemId | null;
            }>[];
            multiple: boolean;
            anchor: import("@pterror/interact-behavior/view").ItemId | null;
            follows: readonly boolean[];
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
            runs: readonly never[];
            count: import("@pterror/interact-widgets/grid").i53;
            layout: Readonly<{
                height: number;
                columns: import("@pterror/interact-behavior/grid-rows").i53;
            }>;
            columnWidth: number;
            start: number;
            end: number;
            width: number;
            cell: import("@pterror/interact-widgets/grid").i32;
            actions: string | null;
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/grid").GridCommand>[];
            focus: import("@pterror/interact-behavior/view").Ref | null;
            now: number;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/grid").i53;
            told: Readonly<{
                tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
                drawn: readonly import("@pterror/interact-behavior/view").ItemId[];
            }>;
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
        }>, item: import("@pterror/interact-behavior/view").ItemId) => boolean | null;
        selection: (state: Readonly<{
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
                intervals: readonly import("@pterror/interact-behavior/range-selection").Interval[];
                drawn: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                queue: readonly import("@pterror/interact-behavior/range-selection").Waiting[];
                known: readonly import("@pterror/interact-behavior/range-selection").Placement[];
                knownExact: boolean;
                knownMerged: readonly import("@pterror/interact-behavior/range-selection").Placement[];
                knownAt: Readonly<Record<string, import("@pterror/interact-behavior/range-selection").i53>>;
                knownPlaces: readonly Readonly<Record<string, import("@pterror/interact-behavior/range-selection").i53>>[];
                asked: import("@pterror/interact-behavior/range-selection").i53;
                askedItems: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                askedOthers: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                unanswered: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                last: import("@pterror/interact-behavior/range-selection").i53;
                extending: import("@pterror/interact-behavior/range-selection").ItemId | null;
                beforeExtending: readonly import("@pterror/interact-behavior/range-selection").Interval[];
                failed: string | null;
            }>;
            chosen: import("@pterror/interact-behavior/optimistic").OptimisticState<import("@pterror/interact-behavior/range-selection").IntervalOp>;
            selected: readonly Readonly<{
                selected: boolean;
                from: import("@pterror/interact-behavior/range-selection").ItemId | null;
                to: import("@pterror/interact-behavior/range-selection").ItemId | null;
            }>[];
            multiple: boolean;
            anchor: import("@pterror/interact-behavior/view").ItemId | null;
            follows: readonly boolean[];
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
            runs: readonly never[];
            count: import("@pterror/interact-widgets/grid").i53;
            layout: Readonly<{
                height: number;
                columns: import("@pterror/interact-behavior/grid-rows").i53;
            }>;
            columnWidth: number;
            start: number;
            end: number;
            width: number;
            cell: import("@pterror/interact-widgets/grid").i32;
            actions: string | null;
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/grid").GridCommand>[];
            focus: import("@pterror/interact-behavior/view").Ref | null;
            now: number;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/grid").i53;
            told: Readonly<{
                tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
                drawn: readonly import("@pterror/interact-behavior/view").ItemId[];
            }>;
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
            selected: boolean;
            from: import("@pterror/interact-behavior/range-selection").ItemId | null;
            to: import("@pterror/interact-behavior/range-selection").ItemId | null;
        }>[];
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
                intervals: readonly import("@pterror/interact-behavior/range-selection").Interval[];
                drawn: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                queue: readonly import("@pterror/interact-behavior/range-selection").Waiting[];
                known: readonly import("@pterror/interact-behavior/range-selection").Placement[];
                knownExact: boolean;
                knownMerged: readonly import("@pterror/interact-behavior/range-selection").Placement[];
                knownAt: Readonly<Record<string, import("@pterror/interact-behavior/range-selection").i53>>;
                knownPlaces: readonly Readonly<Record<string, import("@pterror/interact-behavior/range-selection").i53>>[];
                asked: import("@pterror/interact-behavior/range-selection").i53;
                askedItems: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                askedOthers: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                unanswered: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                last: import("@pterror/interact-behavior/range-selection").i53;
                extending: import("@pterror/interact-behavior/range-selection").ItemId | null;
                beforeExtending: readonly import("@pterror/interact-behavior/range-selection").Interval[];
                failed: string | null;
            }>;
            chosen: import("@pterror/interact-behavior/optimistic").OptimisticState<import("@pterror/interact-behavior/range-selection").IntervalOp>;
            selected: readonly Readonly<{
                selected: boolean;
                from: import("@pterror/interact-behavior/range-selection").ItemId | null;
                to: import("@pterror/interact-behavior/range-selection").ItemId | null;
            }>[];
            multiple: boolean;
            anchor: import("@pterror/interact-behavior/view").ItemId | null;
            follows: readonly boolean[];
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
            runs: readonly never[];
            count: import("@pterror/interact-widgets/grid").i53;
            layout: Readonly<{
                height: number;
                columns: import("@pterror/interact-behavior/grid-rows").i53;
            }>;
            columnWidth: number;
            start: number;
            end: number;
            width: number;
            cell: import("@pterror/interact-widgets/grid").i32;
            actions: string | null;
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/grid").GridCommand>[];
            focus: import("@pterror/interact-behavior/view").Ref | null;
            now: number;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/grid").i53;
            told: Readonly<{
                tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
                drawn: readonly import("@pterror/interact-behavior/view").ItemId[];
            }>;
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
                intervals: readonly import("@pterror/interact-behavior/range-selection").Interval[];
                drawn: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                queue: readonly import("@pterror/interact-behavior/range-selection").Waiting[];
                known: readonly import("@pterror/interact-behavior/range-selection").Placement[];
                knownExact: boolean;
                knownMerged: readonly import("@pterror/interact-behavior/range-selection").Placement[];
                knownAt: Readonly<Record<string, import("@pterror/interact-behavior/range-selection").i53>>;
                knownPlaces: readonly Readonly<Record<string, import("@pterror/interact-behavior/range-selection").i53>>[];
                asked: import("@pterror/interact-behavior/range-selection").i53;
                askedItems: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                askedOthers: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                unanswered: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                last: import("@pterror/interact-behavior/range-selection").i53;
                extending: import("@pterror/interact-behavior/range-selection").ItemId | null;
                beforeExtending: readonly import("@pterror/interact-behavior/range-selection").Interval[];
                failed: string | null;
            }>;
            chosen: import("@pterror/interact-behavior/optimistic").OptimisticState<import("@pterror/interact-behavior/range-selection").IntervalOp>;
            selected: readonly Readonly<{
                selected: boolean;
                from: import("@pterror/interact-behavior/range-selection").ItemId | null;
                to: import("@pterror/interact-behavior/range-selection").ItemId | null;
            }>[];
            multiple: boolean;
            anchor: import("@pterror/interact-behavior/view").ItemId | null;
            follows: readonly boolean[];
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
            runs: readonly never[];
            count: import("@pterror/interact-widgets/grid").i53;
            layout: Readonly<{
                height: number;
                columns: import("@pterror/interact-behavior/grid-rows").i53;
            }>;
            columnWidth: number;
            start: number;
            end: number;
            width: number;
            cell: import("@pterror/interact-widgets/grid").i32;
            actions: string | null;
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/grid").GridCommand>[];
            focus: import("@pterror/interact-behavior/view").Ref | null;
            now: number;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/grid").i53;
            told: Readonly<{
                tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
                drawn: readonly import("@pterror/interact-behavior/view").ItemId[];
            }>;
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
                intervals: readonly import("@pterror/interact-behavior/range-selection").Interval[];
                drawn: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                queue: readonly import("@pterror/interact-behavior/range-selection").Waiting[];
                known: readonly import("@pterror/interact-behavior/range-selection").Placement[];
                knownExact: boolean;
                knownMerged: readonly import("@pterror/interact-behavior/range-selection").Placement[];
                knownAt: Readonly<Record<string, import("@pterror/interact-behavior/range-selection").i53>>;
                knownPlaces: readonly Readonly<Record<string, import("@pterror/interact-behavior/range-selection").i53>>[];
                asked: import("@pterror/interact-behavior/range-selection").i53;
                askedItems: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                askedOthers: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                unanswered: readonly import("@pterror/interact-behavior/range-selection").ItemId[];
                last: import("@pterror/interact-behavior/range-selection").i53;
                extending: import("@pterror/interact-behavior/range-selection").ItemId | null;
                beforeExtending: readonly import("@pterror/interact-behavior/range-selection").Interval[];
                failed: string | null;
            }>;
            chosen: import("@pterror/interact-behavior/optimistic").OptimisticState<import("@pterror/interact-behavior/range-selection").IntervalOp>;
            selected: readonly Readonly<{
                selected: boolean;
                from: import("@pterror/interact-behavior/range-selection").ItemId | null;
                to: import("@pterror/interact-behavior/range-selection").ItemId | null;
            }>[];
            multiple: boolean;
            anchor: import("@pterror/interact-behavior/view").ItemId | null;
            follows: readonly boolean[];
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
            runs: readonly never[];
            count: import("@pterror/interact-widgets/grid").i53;
            layout: Readonly<{
                height: number;
                columns: import("@pterror/interact-behavior/grid-rows").i53;
            }>;
            columnWidth: number;
            start: number;
            end: number;
            width: number;
            cell: import("@pterror/interact-widgets/grid").i32;
            actions: string | null;
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/grid").GridCommand>[];
            focus: import("@pterror/interact-behavior/view").Ref | null;
            now: number;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/grid").i53;
            told: Readonly<{
                tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
                drawn: readonly import("@pterror/interact-behavior/view").ItemId[];
            }>;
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
            items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
            labels: readonly string[];
            texts: readonly string[];
            disabled: readonly boolean[];
            groups: readonly string[];
            ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
            unique: boolean;
            moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
        }>;
        count: import("@pterror/interact-widgets/grid").i53;
        selected: readonly Readonly<{
            selected: boolean;
            from: import("@pterror/interact-behavior/range-selection").ItemId | null;
            to: import("@pterror/interact-behavior/range-selection").ItemId | null;
        }>[];
        active: import("@pterror/interact-behavior/view").ItemId | null;
        multiple: boolean;
        layout: Readonly<{
            height: number;
            columns: import("@pterror/interact-behavior/grid-rows").i53;
        }>;
        columnWidth: number;
        start: number;
        end: number;
        width: number;
        overscan: import("@pterror/interact-widgets/grid").i53;
        pause: number;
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
        label: string | null;
    }>, host: Readonly<{
        view: (view: import("@pterror/interact-behavior/view").View) => void;
        effect: (effect: unknown) => void;
        implementations: Readonly<{
            [question: string]: import("@pterror/interact-behavior/host").Implementation<import("@pterror/interact-widgets/grid-component").Input>;
        }>;
        tables: readonly Readonly<{
            scope: string;
            bindings: readonly import("@pterror/interact-widgets/listbox-bindings").ListboxBinding<import("@pterror/interact-widgets/grid").GridCommand>[];
        }>[] | undefined;
        now: () => number;
        schedule: (at: number, run: () => void) => () => void;
        mac: boolean;
    }>) => Readonly<{
        input: (input: import("@pterror/interact-dom/input").DomInput) => boolean;
        send: (input: import("@pterror/interact-widgets/grid-component").Input) => void;
        params: (params: Readonly<{
            collection: Readonly<{
                items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                labels: readonly string[];
                texts: readonly string[];
                disabled: readonly boolean[];
                groups: readonly string[];
                ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                unique: boolean;
                moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
            }>;
            count: import("@pterror/interact-widgets/grid").i53;
            selected: readonly Readonly<{
                selected: boolean;
                from: import("@pterror/interact-behavior/range-selection").ItemId | null;
                to: import("@pterror/interact-behavior/range-selection").ItemId | null;
            }>[];
            active: import("@pterror/interact-behavior/view").ItemId | null;
            multiple: boolean;
            layout: Readonly<{
                height: number;
                columns: import("@pterror/interact-behavior/grid-rows").i53;
            }>;
            columnWidth: number;
            start: number;
            end: number;
            width: number;
            overscan: import("@pterror/interact-widgets/grid").i53;
            pause: number;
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
            label: string | null;
        }>) => void;
        stop: () => void;
    }>;
}>;
export type GridProps = PropsOf<typeof ready>;
export type GridElement = ElementOf<typeof ready>;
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
 * As a custom element (`<interact-grid>`): each prop is a property, and those an attribute can give an attribute too,
 * in kebab case. `checked` and `items` and `selected` hold the value now, and a change to one is a cancelable
 * `checkedchange` or `itemschange` or `selectedchange` event (`detail.value` the value after it), which the property
 * takes unless the event is canceled. It draws in a shadow root of its own, or into itself with the `light` attribute;
 * server HTML (`gridHTML`) is hydrated where it draws.
 * @returns {new () => GridElement} The element's class, made anew each call, for the app to define
 */
declare function gridElement(): new () => GridElement;
/**
 * Defines the element in a registry (by default the page's), under a tag (by default `interact-grid`), unless the
 * registry has that tag already
 * @param {CustomElementRegistry} [registry] - The registry
 * @param {string} [tag] - The tag
 * @returns {void}
 */
declare function defineGrid(registry?: CustomElementRegistry, tag?: string): void;
/**
 * The element as a server renders it, from its props: its tag, its attributes (its `id`, `light`, and the props an
 * attribute gives), and its drawing, in a declarative shadow root unless it is in light DOM. The client gives the
 * element the same props, setting those no attribute gives as properties before the element is defined
 * @param {GridProps} props - Its props
 * @param {ServerOptions} [options] - How it is rendered
 * @returns {string} The HTML
 */
declare function gridHTML(props: GridProps, options?: ServerOptions): string;
export { defineGrid, gridElement, gridHTML };
