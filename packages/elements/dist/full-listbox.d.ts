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
            }>, from: import("@pterror/interact-behavior/view").ItemId | null, by: import("@pterror/interact-widgets/full-listbox").i32) => import("@pterror/interact-behavior/view").ItemId | null) | null;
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
            }>, a: import("@pterror/interact-behavior/view").ItemId, b: import("@pterror/interact-behavior/view").ItemId) => import("@pterror/interact-widgets/full-listbox").i32 | null) | null;
            itemsAt: ((collection: Readonly<{
                items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                labels: readonly string[];
                texts: readonly string[];
                disabled: readonly boolean[];
                groups: readonly string[];
                ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                unique: boolean;
                moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
            }>, from: import("@pterror/interact-widgets/full-listbox").i53, to: import("@pterror/interact-widgets/full-listbox").i53) => readonly import("@pterror/interact-behavior/view").ItemId[]) | null;
            locate: ((collection: Readonly<{
                items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                labels: readonly string[];
                texts: readonly string[];
                disabled: readonly boolean[];
                groups: readonly string[];
                ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                unique: boolean;
                moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
            }>, item: import("@pterror/interact-behavior/view").ItemId) => import("@pterror/interact-widgets/full-listbox").i53 | null) | null;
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
            group: (collection: Readonly<{
                items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                labels: readonly string[];
                texts: readonly string[];
                disabled: readonly boolean[];
                groups: readonly string[];
                ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                unique: boolean;
                moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
            }>, item: import("@pterror/interact-behavior/view").ItemId) => string;
            gap: ((rects: readonly import("@pterror/interact-behavior/half-gap").ItemRect[], axis: 'x' | 'y', point: Readonly<{
                x: number;
                y: number;
            }>) => import("@pterror/interact-behavior/half-gap").ListLanding | null) | null;
            drop: ((collection: Readonly<{
                items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                labels: readonly string[];
                texts: readonly string[];
                disabled: readonly boolean[];
                groups: readonly string[];
                ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                unique: boolean;
                moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
            }>, item: import("@pterror/interact-behavior/view").ItemId, landing: Readonly<{
                target: import("@pterror/interact-behavior/half-gap").ItemId;
                after: boolean;
            }>) => import("@pterror/interact-behavior/apply-order").OrderOp | null) | null;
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
            applyOrder: (collection: Readonly<{
                items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                labels: readonly string[];
                texts: readonly string[];
                disabled: readonly boolean[];
                groups: readonly string[];
                ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                unique: boolean;
                moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
            }>, op: import("@pterror/interact-widgets/listbox-order").ItemsOp) => Readonly<{
                items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                labels: readonly string[];
                texts: readonly string[];
                disabled: readonly boolean[];
                groups: readonly string[];
                ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                unique: boolean;
                moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
            }>;
            applySelection: (intervals: readonly import("@pterror/interact-behavior/range-selection").Interval[], op: import("@pterror/interact-behavior/range-selection").IntervalOp) => readonly import("@pterror/interact-behavior/range-selection").Interval[];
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
                count: import("@pterror/interact-widgets/full-listbox").i53;
                selected: readonly Readonly<{
                    selected: boolean;
                    from: import("@pterror/interact-behavior/range-selection").ItemId | null;
                    to: import("@pterror/interact-behavior/range-selection").ItemId | null;
                }>[];
                active: import("@pterror/interact-behavior/view").ItemId | null;
                layout: Readonly<{
                    height: number;
                }>;
                start: number;
                end: number;
                width: number;
                overscan: import("@pterror/interact-widgets/full-listbox").i53;
                pause: number;
                threshold: number;
                label: string | null;
                groupLabels: Readonly<Record<string, string>>;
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
                reorder: Readonly<{
                    asked: import("@pterror/interact-behavior/reorder").i53;
                    move: import("@pterror/interact-behavior/reorder").Queued | null;
                    part: import("@pterror/interact-behavior/reorder").ItemId | null;
                    last: import("@pterror/interact-behavior/reorder").i53;
                    queue: readonly import("@pterror/interact-behavior/reorder").Queued[];
                    failed: string | null;
                }>;
                drag: Readonly<{
                    phase: import("@pterror/interact-behavior/drag").DragPhase;
                    pointer: import("@pterror/interact-behavior/drag").i32;
                    item: import("@pterror/interact-behavior/drag").ItemId | null;
                    from: import("@pterror/interact-behavior/drag").Point | null;
                    point: import("@pterror/interact-behavior/drag").Point | null;
                    landing: Readonly<{
                        target: import("@pterror/interact-behavior/half-gap").ItemId;
                        after: boolean;
                    }> | null;
                    threshold: number;
                    drag: import("@pterror/interact-behavior/drag").i53;
                    asked: import("@pterror/interact-behavior/drag").i53;
                    dropped: import("@pterror/interact-behavior/drag").i53;
                    last: import("@pterror/interact-behavior/drag").i53;
                    failed: string | null;
                }>;
                order: Readonly<{
                    changes: readonly Readonly<{
                        id: import("@pterror/interact-behavior/optimistic").i53;
                        op: Readonly<{
                            type: 'reorder';
                            item: import("@pterror/interact-behavior/apply-order").ItemId;
                            target: import("@pterror/interact-behavior/apply-order").ItemId;
                            after: boolean;
                        }>;
                    }>[];
                    last: import("@pterror/interact-behavior/optimistic").i53;
                }>;
                chosen: import("@pterror/interact-behavior/optimistic").OptimisticState<import("@pterror/interact-behavior/range-selection").IntervalOp>;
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
                count: import("@pterror/interact-widgets/full-listbox").i53;
                selected: readonly Readonly<{
                    selected: boolean;
                    from: import("@pterror/interact-behavior/range-selection").ItemId | null;
                    to: import("@pterror/interact-behavior/range-selection").ItemId | null;
                }>[];
                layout: Readonly<{
                    height: number;
                }>;
                start: number;
                end: number;
                width: number;
                pressStart: number;
                anchor: import("@pterror/interact-behavior/view").ItemId | null;
                follows: readonly boolean[];
                waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/full-listbox").FullListboxCommand>[];
                focus: import("@pterror/interact-behavior/view").Ref | null;
                now: number;
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/full-listbox").i53;
                told: Readonly<{
                    tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                    ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
                    drawn: readonly import("@pterror/interact-behavior/view").ItemId[];
                }>;
            }>, import("@pterror/interact-widgets/full-listbox").FullListboxEffect>;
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
                reorder: Readonly<{
                    asked: import("@pterror/interact-behavior/reorder").i53;
                    move: import("@pterror/interact-behavior/reorder").Queued | null;
                    part: import("@pterror/interact-behavior/reorder").ItemId | null;
                    last: import("@pterror/interact-behavior/reorder").i53;
                    queue: readonly import("@pterror/interact-behavior/reorder").Queued[];
                    failed: string | null;
                }>;
                drag: Readonly<{
                    phase: import("@pterror/interact-behavior/drag").DragPhase;
                    pointer: import("@pterror/interact-behavior/drag").i32;
                    item: import("@pterror/interact-behavior/drag").ItemId | null;
                    from: import("@pterror/interact-behavior/drag").Point | null;
                    point: import("@pterror/interact-behavior/drag").Point | null;
                    landing: Readonly<{
                        target: import("@pterror/interact-behavior/half-gap").ItemId;
                        after: boolean;
                    }> | null;
                    threshold: number;
                    drag: import("@pterror/interact-behavior/drag").i53;
                    asked: import("@pterror/interact-behavior/drag").i53;
                    dropped: import("@pterror/interact-behavior/drag").i53;
                    last: import("@pterror/interact-behavior/drag").i53;
                    failed: string | null;
                }>;
                order: Readonly<{
                    changes: readonly Readonly<{
                        id: import("@pterror/interact-behavior/optimistic").i53;
                        op: Readonly<{
                            type: 'reorder';
                            item: import("@pterror/interact-behavior/apply-order").ItemId;
                            target: import("@pterror/interact-behavior/apply-order").ItemId;
                            after: boolean;
                        }>;
                    }>[];
                    last: import("@pterror/interact-behavior/optimistic").i53;
                }>;
                chosen: import("@pterror/interact-behavior/optimistic").OptimisticState<import("@pterror/interact-behavior/range-selection").IntervalOp>;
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
                count: import("@pterror/interact-widgets/full-listbox").i53;
                selected: readonly Readonly<{
                    selected: boolean;
                    from: import("@pterror/interact-behavior/range-selection").ItemId | null;
                    to: import("@pterror/interact-behavior/range-selection").ItemId | null;
                }>[];
                layout: Readonly<{
                    height: number;
                }>;
                start: number;
                end: number;
                width: number;
                pressStart: number;
                anchor: import("@pterror/interact-behavior/view").ItemId | null;
                follows: readonly boolean[];
                waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/full-listbox").FullListboxCommand>[];
                focus: import("@pterror/interact-behavior/view").Ref | null;
                now: number;
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/full-listbox").i53;
                told: Readonly<{
                    tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                    ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
                    drawn: readonly import("@pterror/interact-behavior/view").ItemId[];
                }>;
            }>, input: import("@pterror/interact-widgets/full-listbox").FullListboxInput<Readonly<{
                items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                labels: readonly string[];
                texts: readonly string[];
                disabled: readonly boolean[];
                groups: readonly string[];
                ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                unique: boolean;
                moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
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
                reorder: Readonly<{
                    asked: import("@pterror/interact-behavior/reorder").i53;
                    move: import("@pterror/interact-behavior/reorder").Queued | null;
                    part: import("@pterror/interact-behavior/reorder").ItemId | null;
                    last: import("@pterror/interact-behavior/reorder").i53;
                    queue: readonly import("@pterror/interact-behavior/reorder").Queued[];
                    failed: string | null;
                }>;
                drag: Readonly<{
                    phase: import("@pterror/interact-behavior/drag").DragPhase;
                    pointer: import("@pterror/interact-behavior/drag").i32;
                    item: import("@pterror/interact-behavior/drag").ItemId | null;
                    from: import("@pterror/interact-behavior/drag").Point | null;
                    point: import("@pterror/interact-behavior/drag").Point | null;
                    landing: Readonly<{
                        target: import("@pterror/interact-behavior/half-gap").ItemId;
                        after: boolean;
                    }> | null;
                    threshold: number;
                    drag: import("@pterror/interact-behavior/drag").i53;
                    asked: import("@pterror/interact-behavior/drag").i53;
                    dropped: import("@pterror/interact-behavior/drag").i53;
                    last: import("@pterror/interact-behavior/drag").i53;
                    failed: string | null;
                }>;
                order: Readonly<{
                    changes: readonly Readonly<{
                        id: import("@pterror/interact-behavior/optimistic").i53;
                        op: Readonly<{
                            type: 'reorder';
                            item: import("@pterror/interact-behavior/apply-order").ItemId;
                            target: import("@pterror/interact-behavior/apply-order").ItemId;
                            after: boolean;
                        }>;
                    }>[];
                    last: import("@pterror/interact-behavior/optimistic").i53;
                }>;
                chosen: import("@pterror/interact-behavior/optimistic").OptimisticState<import("@pterror/interact-behavior/range-selection").IntervalOp>;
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
                count: import("@pterror/interact-widgets/full-listbox").i53;
                selected: readonly Readonly<{
                    selected: boolean;
                    from: import("@pterror/interact-behavior/range-selection").ItemId | null;
                    to: import("@pterror/interact-behavior/range-selection").ItemId | null;
                }>[];
                layout: Readonly<{
                    height: number;
                }>;
                start: number;
                end: number;
                width: number;
                pressStart: number;
                anchor: import("@pterror/interact-behavior/view").ItemId | null;
                follows: readonly boolean[];
                waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/full-listbox").FullListboxCommand>[];
                focus: import("@pterror/interact-behavior/view").Ref | null;
                now: number;
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/full-listbox").i53;
                told: Readonly<{
                    tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                    ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
                    drawn: readonly import("@pterror/interact-behavior/view").ItemId[];
                }>;
            }>, import("@pterror/interact-widgets/full-listbox").FullListboxEffect>;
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
                reorder: Readonly<{
                    asked: import("@pterror/interact-behavior/reorder").i53;
                    move: import("@pterror/interact-behavior/reorder").Queued | null;
                    part: import("@pterror/interact-behavior/reorder").ItemId | null;
                    last: import("@pterror/interact-behavior/reorder").i53;
                    queue: readonly import("@pterror/interact-behavior/reorder").Queued[];
                    failed: string | null;
                }>;
                drag: Readonly<{
                    phase: import("@pterror/interact-behavior/drag").DragPhase;
                    pointer: import("@pterror/interact-behavior/drag").i32;
                    item: import("@pterror/interact-behavior/drag").ItemId | null;
                    from: import("@pterror/interact-behavior/drag").Point | null;
                    point: import("@pterror/interact-behavior/drag").Point | null;
                    landing: Readonly<{
                        target: import("@pterror/interact-behavior/half-gap").ItemId;
                        after: boolean;
                    }> | null;
                    threshold: number;
                    drag: import("@pterror/interact-behavior/drag").i53;
                    asked: import("@pterror/interact-behavior/drag").i53;
                    dropped: import("@pterror/interact-behavior/drag").i53;
                    last: import("@pterror/interact-behavior/drag").i53;
                    failed: string | null;
                }>;
                order: Readonly<{
                    changes: readonly Readonly<{
                        id: import("@pterror/interact-behavior/optimistic").i53;
                        op: Readonly<{
                            type: 'reorder';
                            item: import("@pterror/interact-behavior/apply-order").ItemId;
                            target: import("@pterror/interact-behavior/apply-order").ItemId;
                            after: boolean;
                        }>;
                    }>[];
                    last: import("@pterror/interact-behavior/optimistic").i53;
                }>;
                chosen: import("@pterror/interact-behavior/optimistic").OptimisticState<import("@pterror/interact-behavior/range-selection").IntervalOp>;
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
                count: import("@pterror/interact-widgets/full-listbox").i53;
                selected: readonly Readonly<{
                    selected: boolean;
                    from: import("@pterror/interact-behavior/range-selection").ItemId | null;
                    to: import("@pterror/interact-behavior/range-selection").ItemId | null;
                }>[];
                layout: Readonly<{
                    height: number;
                }>;
                start: number;
                end: number;
                width: number;
                pressStart: number;
                anchor: import("@pterror/interact-behavior/view").ItemId | null;
                follows: readonly boolean[];
                waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/full-listbox").FullListboxCommand>[];
                focus: import("@pterror/interact-behavior/view").Ref | null;
                now: number;
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/full-listbox").i53;
                told: Readonly<{
                    tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                    ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
                    drawn: readonly import("@pterror/interact-behavior/view").ItemId[];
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
                count: import("@pterror/interact-widgets/full-listbox").i53;
                selected: readonly Readonly<{
                    selected: boolean;
                    from: import("@pterror/interact-behavior/range-selection").ItemId | null;
                    to: import("@pterror/interact-behavior/range-selection").ItemId | null;
                }>[];
                active: import("@pterror/interact-behavior/view").ItemId | null;
                layout: Readonly<{
                    height: number;
                }>;
                start: number;
                end: number;
                width: number;
                overscan: import("@pterror/interact-widgets/full-listbox").i53;
                pause: number;
                threshold: number;
                label: string | null;
                groupLabels: Readonly<Record<string, string>>;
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
                reorder: Readonly<{
                    asked: import("@pterror/interact-behavior/reorder").i53;
                    move: import("@pterror/interact-behavior/reorder").Queued | null;
                    part: import("@pterror/interact-behavior/reorder").ItemId | null;
                    last: import("@pterror/interact-behavior/reorder").i53;
                    queue: readonly import("@pterror/interact-behavior/reorder").Queued[];
                    failed: string | null;
                }>;
                drag: Readonly<{
                    phase: import("@pterror/interact-behavior/drag").DragPhase;
                    pointer: import("@pterror/interact-behavior/drag").i32;
                    item: import("@pterror/interact-behavior/drag").ItemId | null;
                    from: import("@pterror/interact-behavior/drag").Point | null;
                    point: import("@pterror/interact-behavior/drag").Point | null;
                    landing: Readonly<{
                        target: import("@pterror/interact-behavior/half-gap").ItemId;
                        after: boolean;
                    }> | null;
                    threshold: number;
                    drag: import("@pterror/interact-behavior/drag").i53;
                    asked: import("@pterror/interact-behavior/drag").i53;
                    dropped: import("@pterror/interact-behavior/drag").i53;
                    last: import("@pterror/interact-behavior/drag").i53;
                    failed: string | null;
                }>;
                order: Readonly<{
                    changes: readonly Readonly<{
                        id: import("@pterror/interact-behavior/optimistic").i53;
                        op: Readonly<{
                            type: 'reorder';
                            item: import("@pterror/interact-behavior/apply-order").ItemId;
                            target: import("@pterror/interact-behavior/apply-order").ItemId;
                            after: boolean;
                        }>;
                    }>[];
                    last: import("@pterror/interact-behavior/optimistic").i53;
                }>;
                chosen: import("@pterror/interact-behavior/optimistic").OptimisticState<import("@pterror/interact-behavior/range-selection").IntervalOp>;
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
                count: import("@pterror/interact-widgets/full-listbox").i53;
                selected: readonly Readonly<{
                    selected: boolean;
                    from: import("@pterror/interact-behavior/range-selection").ItemId | null;
                    to: import("@pterror/interact-behavior/range-selection").ItemId | null;
                }>[];
                layout: Readonly<{
                    height: number;
                }>;
                start: number;
                end: number;
                width: number;
                pressStart: number;
                anchor: import("@pterror/interact-behavior/view").ItemId | null;
                follows: readonly boolean[];
                waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/full-listbox").FullListboxCommand>[];
                focus: import("@pterror/interact-behavior/view").Ref | null;
                now: number;
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/full-listbox").i53;
                told: Readonly<{
                    tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                    ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
                    drawn: readonly import("@pterror/interact-behavior/view").ItemId[];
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
                reorder: Readonly<{
                    asked: import("@pterror/interact-behavior/reorder").i53;
                    move: import("@pterror/interact-behavior/reorder").Queued | null;
                    part: import("@pterror/interact-behavior/reorder").ItemId | null;
                    last: import("@pterror/interact-behavior/reorder").i53;
                    queue: readonly import("@pterror/interact-behavior/reorder").Queued[];
                    failed: string | null;
                }>;
                drag: Readonly<{
                    phase: import("@pterror/interact-behavior/drag").DragPhase;
                    pointer: import("@pterror/interact-behavior/drag").i32;
                    item: import("@pterror/interact-behavior/drag").ItemId | null;
                    from: import("@pterror/interact-behavior/drag").Point | null;
                    point: import("@pterror/interact-behavior/drag").Point | null;
                    landing: Readonly<{
                        target: import("@pterror/interact-behavior/half-gap").ItemId;
                        after: boolean;
                    }> | null;
                    threshold: number;
                    drag: import("@pterror/interact-behavior/drag").i53;
                    asked: import("@pterror/interact-behavior/drag").i53;
                    dropped: import("@pterror/interact-behavior/drag").i53;
                    last: import("@pterror/interact-behavior/drag").i53;
                    failed: string | null;
                }>;
                order: Readonly<{
                    changes: readonly Readonly<{
                        id: import("@pterror/interact-behavior/optimistic").i53;
                        op: Readonly<{
                            type: 'reorder';
                            item: import("@pterror/interact-behavior/apply-order").ItemId;
                            target: import("@pterror/interact-behavior/apply-order").ItemId;
                            after: boolean;
                        }>;
                    }>[];
                    last: import("@pterror/interact-behavior/optimistic").i53;
                }>;
                chosen: import("@pterror/interact-behavior/optimistic").OptimisticState<import("@pterror/interact-behavior/range-selection").IntervalOp>;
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
                count: import("@pterror/interact-widgets/full-listbox").i53;
                selected: readonly Readonly<{
                    selected: boolean;
                    from: import("@pterror/interact-behavior/range-selection").ItemId | null;
                    to: import("@pterror/interact-behavior/range-selection").ItemId | null;
                }>[];
                layout: Readonly<{
                    height: number;
                }>;
                start: number;
                end: number;
                width: number;
                pressStart: number;
                anchor: import("@pterror/interact-behavior/view").ItemId | null;
                follows: readonly boolean[];
                waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/full-listbox").FullListboxCommand>[];
                focus: import("@pterror/interact-behavior/view").Ref | null;
                now: number;
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/full-listbox").i53;
                told: Readonly<{
                    tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                    ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
                    drawn: readonly import("@pterror/interact-behavior/view").ItemId[];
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
                reorder: Readonly<{
                    asked: import("@pterror/interact-behavior/reorder").i53;
                    move: import("@pterror/interact-behavior/reorder").Queued | null;
                    part: import("@pterror/interact-behavior/reorder").ItemId | null;
                    last: import("@pterror/interact-behavior/reorder").i53;
                    queue: readonly import("@pterror/interact-behavior/reorder").Queued[];
                    failed: string | null;
                }>;
                drag: Readonly<{
                    phase: import("@pterror/interact-behavior/drag").DragPhase;
                    pointer: import("@pterror/interact-behavior/drag").i32;
                    item: import("@pterror/interact-behavior/drag").ItemId | null;
                    from: import("@pterror/interact-behavior/drag").Point | null;
                    point: import("@pterror/interact-behavior/drag").Point | null;
                    landing: Readonly<{
                        target: import("@pterror/interact-behavior/half-gap").ItemId;
                        after: boolean;
                    }> | null;
                    threshold: number;
                    drag: import("@pterror/interact-behavior/drag").i53;
                    asked: import("@pterror/interact-behavior/drag").i53;
                    dropped: import("@pterror/interact-behavior/drag").i53;
                    last: import("@pterror/interact-behavior/drag").i53;
                    failed: string | null;
                }>;
                order: Readonly<{
                    changes: readonly Readonly<{
                        id: import("@pterror/interact-behavior/optimistic").i53;
                        op: Readonly<{
                            type: 'reorder';
                            item: import("@pterror/interact-behavior/apply-order").ItemId;
                            target: import("@pterror/interact-behavior/apply-order").ItemId;
                            after: boolean;
                        }>;
                    }>[];
                    last: import("@pterror/interact-behavior/optimistic").i53;
                }>;
                chosen: import("@pterror/interact-behavior/optimistic").OptimisticState<import("@pterror/interact-behavior/range-selection").IntervalOp>;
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
                count: import("@pterror/interact-widgets/full-listbox").i53;
                selected: readonly Readonly<{
                    selected: boolean;
                    from: import("@pterror/interact-behavior/range-selection").ItemId | null;
                    to: import("@pterror/interact-behavior/range-selection").ItemId | null;
                }>[];
                layout: Readonly<{
                    height: number;
                }>;
                start: number;
                end: number;
                width: number;
                pressStart: number;
                anchor: import("@pterror/interact-behavior/view").ItemId | null;
                follows: readonly boolean[];
                waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/full-listbox").FullListboxCommand>[];
                focus: import("@pterror/interact-behavior/view").Ref | null;
                now: number;
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/full-listbox").i53;
                told: Readonly<{
                    tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                    ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
                    drawn: readonly import("@pterror/interact-behavior/view").ItemId[];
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
                reorder: Readonly<{
                    asked: import("@pterror/interact-behavior/reorder").i53;
                    move: import("@pterror/interact-behavior/reorder").Queued | null;
                    part: import("@pterror/interact-behavior/reorder").ItemId | null;
                    last: import("@pterror/interact-behavior/reorder").i53;
                    queue: readonly import("@pterror/interact-behavior/reorder").Queued[];
                    failed: string | null;
                }>;
                drag: Readonly<{
                    phase: import("@pterror/interact-behavior/drag").DragPhase;
                    pointer: import("@pterror/interact-behavior/drag").i32;
                    item: import("@pterror/interact-behavior/drag").ItemId | null;
                    from: import("@pterror/interact-behavior/drag").Point | null;
                    point: import("@pterror/interact-behavior/drag").Point | null;
                    landing: Readonly<{
                        target: import("@pterror/interact-behavior/half-gap").ItemId;
                        after: boolean;
                    }> | null;
                    threshold: number;
                    drag: import("@pterror/interact-behavior/drag").i53;
                    asked: import("@pterror/interact-behavior/drag").i53;
                    dropped: import("@pterror/interact-behavior/drag").i53;
                    last: import("@pterror/interact-behavior/drag").i53;
                    failed: string | null;
                }>;
                order: Readonly<{
                    changes: readonly Readonly<{
                        id: import("@pterror/interact-behavior/optimistic").i53;
                        op: Readonly<{
                            type: 'reorder';
                            item: import("@pterror/interact-behavior/apply-order").ItemId;
                            target: import("@pterror/interact-behavior/apply-order").ItemId;
                            after: boolean;
                        }>;
                    }>[];
                    last: import("@pterror/interact-behavior/optimistic").i53;
                }>;
                chosen: import("@pterror/interact-behavior/optimistic").OptimisticState<import("@pterror/interact-behavior/range-selection").IntervalOp>;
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
                count: import("@pterror/interact-widgets/full-listbox").i53;
                selected: readonly Readonly<{
                    selected: boolean;
                    from: import("@pterror/interact-behavior/range-selection").ItemId | null;
                    to: import("@pterror/interact-behavior/range-selection").ItemId | null;
                }>[];
                layout: Readonly<{
                    height: number;
                }>;
                start: number;
                end: number;
                width: number;
                pressStart: number;
                anchor: import("@pterror/interact-behavior/view").ItemId | null;
                follows: readonly boolean[];
                waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/full-listbox").FullListboxCommand>[];
                focus: import("@pterror/interact-behavior/view").Ref | null;
                now: number;
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/full-listbox").i53;
                told: Readonly<{
                    tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                    ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
                    drawn: readonly import("@pterror/interact-behavior/view").ItemId[];
                }>;
            }>, item: import("@pterror/interact-behavior/view").ItemId) => boolean | null;
            order: (state: Readonly<{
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
                reorder: Readonly<{
                    asked: import("@pterror/interact-behavior/reorder").i53;
                    move: import("@pterror/interact-behavior/reorder").Queued | null;
                    part: import("@pterror/interact-behavior/reorder").ItemId | null;
                    last: import("@pterror/interact-behavior/reorder").i53;
                    queue: readonly import("@pterror/interact-behavior/reorder").Queued[];
                    failed: string | null;
                }>;
                drag: Readonly<{
                    phase: import("@pterror/interact-behavior/drag").DragPhase;
                    pointer: import("@pterror/interact-behavior/drag").i32;
                    item: import("@pterror/interact-behavior/drag").ItemId | null;
                    from: import("@pterror/interact-behavior/drag").Point | null;
                    point: import("@pterror/interact-behavior/drag").Point | null;
                    landing: Readonly<{
                        target: import("@pterror/interact-behavior/half-gap").ItemId;
                        after: boolean;
                    }> | null;
                    threshold: number;
                    drag: import("@pterror/interact-behavior/drag").i53;
                    asked: import("@pterror/interact-behavior/drag").i53;
                    dropped: import("@pterror/interact-behavior/drag").i53;
                    last: import("@pterror/interact-behavior/drag").i53;
                    failed: string | null;
                }>;
                order: Readonly<{
                    changes: readonly Readonly<{
                        id: import("@pterror/interact-behavior/optimistic").i53;
                        op: Readonly<{
                            type: 'reorder';
                            item: import("@pterror/interact-behavior/apply-order").ItemId;
                            target: import("@pterror/interact-behavior/apply-order").ItemId;
                            after: boolean;
                        }>;
                    }>[];
                    last: import("@pterror/interact-behavior/optimistic").i53;
                }>;
                chosen: import("@pterror/interact-behavior/optimistic").OptimisticState<import("@pterror/interact-behavior/range-selection").IntervalOp>;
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
                count: import("@pterror/interact-widgets/full-listbox").i53;
                selected: readonly Readonly<{
                    selected: boolean;
                    from: import("@pterror/interact-behavior/range-selection").ItemId | null;
                    to: import("@pterror/interact-behavior/range-selection").ItemId | null;
                }>[];
                layout: Readonly<{
                    height: number;
                }>;
                start: number;
                end: number;
                width: number;
                pressStart: number;
                anchor: import("@pterror/interact-behavior/view").ItemId | null;
                follows: readonly boolean[];
                waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/full-listbox").FullListboxCommand>[];
                focus: import("@pterror/interact-behavior/view").Ref | null;
                now: number;
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/full-listbox").i53;
                told: Readonly<{
                    tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                    ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
                    drawn: readonly import("@pterror/interact-behavior/view").ItemId[];
                }>;
            }>) => Readonly<{
                items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                labels: readonly string[];
                texts: readonly string[];
                disabled: readonly boolean[];
                groups: readonly string[];
                ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                unique: boolean;
                moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
            }>;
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
                reorder: Readonly<{
                    asked: import("@pterror/interact-behavior/reorder").i53;
                    move: import("@pterror/interact-behavior/reorder").Queued | null;
                    part: import("@pterror/interact-behavior/reorder").ItemId | null;
                    last: import("@pterror/interact-behavior/reorder").i53;
                    queue: readonly import("@pterror/interact-behavior/reorder").Queued[];
                    failed: string | null;
                }>;
                drag: Readonly<{
                    phase: import("@pterror/interact-behavior/drag").DragPhase;
                    pointer: import("@pterror/interact-behavior/drag").i32;
                    item: import("@pterror/interact-behavior/drag").ItemId | null;
                    from: import("@pterror/interact-behavior/drag").Point | null;
                    point: import("@pterror/interact-behavior/drag").Point | null;
                    landing: Readonly<{
                        target: import("@pterror/interact-behavior/half-gap").ItemId;
                        after: boolean;
                    }> | null;
                    threshold: number;
                    drag: import("@pterror/interact-behavior/drag").i53;
                    asked: import("@pterror/interact-behavior/drag").i53;
                    dropped: import("@pterror/interact-behavior/drag").i53;
                    last: import("@pterror/interact-behavior/drag").i53;
                    failed: string | null;
                }>;
                order: Readonly<{
                    changes: readonly Readonly<{
                        id: import("@pterror/interact-behavior/optimistic").i53;
                        op: Readonly<{
                            type: 'reorder';
                            item: import("@pterror/interact-behavior/apply-order").ItemId;
                            target: import("@pterror/interact-behavior/apply-order").ItemId;
                            after: boolean;
                        }>;
                    }>[];
                    last: import("@pterror/interact-behavior/optimistic").i53;
                }>;
                chosen: import("@pterror/interact-behavior/optimistic").OptimisticState<import("@pterror/interact-behavior/range-selection").IntervalOp>;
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
                count: import("@pterror/interact-widgets/full-listbox").i53;
                selected: readonly Readonly<{
                    selected: boolean;
                    from: import("@pterror/interact-behavior/range-selection").ItemId | null;
                    to: import("@pterror/interact-behavior/range-selection").ItemId | null;
                }>[];
                layout: Readonly<{
                    height: number;
                }>;
                start: number;
                end: number;
                width: number;
                pressStart: number;
                anchor: import("@pterror/interact-behavior/view").ItemId | null;
                follows: readonly boolean[];
                waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/full-listbox").FullListboxCommand>[];
                focus: import("@pterror/interact-behavior/view").Ref | null;
                now: number;
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/full-listbox").i53;
                told: Readonly<{
                    tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                    ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
                    drawn: readonly import("@pterror/interact-behavior/view").ItemId[];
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
                reorder: Readonly<{
                    asked: import("@pterror/interact-behavior/reorder").i53;
                    move: import("@pterror/interact-behavior/reorder").Queued | null;
                    part: import("@pterror/interact-behavior/reorder").ItemId | null;
                    last: import("@pterror/interact-behavior/reorder").i53;
                    queue: readonly import("@pterror/interact-behavior/reorder").Queued[];
                    failed: string | null;
                }>;
                drag: Readonly<{
                    phase: import("@pterror/interact-behavior/drag").DragPhase;
                    pointer: import("@pterror/interact-behavior/drag").i32;
                    item: import("@pterror/interact-behavior/drag").ItemId | null;
                    from: import("@pterror/interact-behavior/drag").Point | null;
                    point: import("@pterror/interact-behavior/drag").Point | null;
                    landing: Readonly<{
                        target: import("@pterror/interact-behavior/half-gap").ItemId;
                        after: boolean;
                    }> | null;
                    threshold: number;
                    drag: import("@pterror/interact-behavior/drag").i53;
                    asked: import("@pterror/interact-behavior/drag").i53;
                    dropped: import("@pterror/interact-behavior/drag").i53;
                    last: import("@pterror/interact-behavior/drag").i53;
                    failed: string | null;
                }>;
                order: Readonly<{
                    changes: readonly Readonly<{
                        id: import("@pterror/interact-behavior/optimistic").i53;
                        op: Readonly<{
                            type: 'reorder';
                            item: import("@pterror/interact-behavior/apply-order").ItemId;
                            target: import("@pterror/interact-behavior/apply-order").ItemId;
                            after: boolean;
                        }>;
                    }>[];
                    last: import("@pterror/interact-behavior/optimistic").i53;
                }>;
                chosen: import("@pterror/interact-behavior/optimistic").OptimisticState<import("@pterror/interact-behavior/range-selection").IntervalOp>;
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
                count: import("@pterror/interact-widgets/full-listbox").i53;
                selected: readonly Readonly<{
                    selected: boolean;
                    from: import("@pterror/interact-behavior/range-selection").ItemId | null;
                    to: import("@pterror/interact-behavior/range-selection").ItemId | null;
                }>[];
                layout: Readonly<{
                    height: number;
                }>;
                start: number;
                end: number;
                width: number;
                pressStart: number;
                anchor: import("@pterror/interact-behavior/view").ItemId | null;
                follows: readonly boolean[];
                waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/full-listbox").FullListboxCommand>[];
                focus: import("@pterror/interact-behavior/view").Ref | null;
                now: number;
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/full-listbox").i53;
                told: Readonly<{
                    tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                    ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
                    drawn: readonly import("@pterror/interact-behavior/view").ItemId[];
                }>;
            }>) => boolean;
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
            }>, from: import("@pterror/interact-behavior/view").ItemId | null, by: import("@pterror/interact-widgets/full-listbox").i32) => import("@pterror/interact-behavior/view").ItemId | null) | null;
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
            }>, a: import("@pterror/interact-behavior/view").ItemId, b: import("@pterror/interact-behavior/view").ItemId) => import("@pterror/interact-widgets/full-listbox").i32 | null) | null;
            itemsAt: ((collection: Readonly<{
                items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                labels: readonly string[];
                texts: readonly string[];
                disabled: readonly boolean[];
                groups: readonly string[];
                ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                unique: boolean;
                moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
            }>, from: import("@pterror/interact-widgets/full-listbox").i53, to: import("@pterror/interact-widgets/full-listbox").i53) => readonly import("@pterror/interact-behavior/view").ItemId[]) | null;
            locate: ((collection: Readonly<{
                items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                labels: readonly string[];
                texts: readonly string[];
                disabled: readonly boolean[];
                groups: readonly string[];
                ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                unique: boolean;
                moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
            }>, item: import("@pterror/interact-behavior/view").ItemId) => import("@pterror/interact-widgets/full-listbox").i53 | null) | null;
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
            group: (collection: Readonly<{
                items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                labels: readonly string[];
                texts: readonly string[];
                disabled: readonly boolean[];
                groups: readonly string[];
                ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                unique: boolean;
                moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
            }>, item: import("@pterror/interact-behavior/view").ItemId) => string;
            gap: ((rects: readonly import("@pterror/interact-behavior/half-gap").ItemRect[], axis: 'x' | 'y', point: Readonly<{
                x: number;
                y: number;
            }>) => import("@pterror/interact-behavior/half-gap").ListLanding | null) | null;
            drop: ((collection: Readonly<{
                items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                labels: readonly string[];
                texts: readonly string[];
                disabled: readonly boolean[];
                groups: readonly string[];
                ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                unique: boolean;
                moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
            }>, item: import("@pterror/interact-behavior/view").ItemId, landing: Readonly<{
                target: import("@pterror/interact-behavior/half-gap").ItemId;
                after: boolean;
            }>) => import("@pterror/interact-behavior/apply-order").OrderOp | null) | null;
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
            applyOrder: (collection: Readonly<{
                items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                labels: readonly string[];
                texts: readonly string[];
                disabled: readonly boolean[];
                groups: readonly string[];
                ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                unique: boolean;
                moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
            }>, op: import("@pterror/interact-widgets/listbox-order").ItemsOp) => Readonly<{
                items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                labels: readonly string[];
                texts: readonly string[];
                disabled: readonly boolean[];
                groups: readonly string[];
                ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                unique: boolean;
                moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
            }>;
            applySelection: (intervals: readonly import("@pterror/interact-behavior/range-selection").Interval[], op: import("@pterror/interact-behavior/range-selection").IntervalOp) => readonly import("@pterror/interact-behavior/range-selection").Interval[];
        }>;
        params: (props: Readonly<{
            items?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
            defaultItems?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
            itemLabels?: Readonly<{
                [item: string]: string;
            }> | undefined;
            disabledItems?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
            itemGroups?: Readonly<{
                [item: string]: string;
            }> | undefined;
            groupLabels?: Readonly<{
                [group: string]: string;
            }> | undefined;
            selected?: readonly import("@pterror/interact-behavior/range-selection").Interval[] | undefined;
            defaultSelected?: readonly import("@pterror/interact-behavior/range-selection").Interval[] | undefined;
            active?: import("@pterror/interact-behavior/view").ItemId | null | undefined;
            label?: string | null | undefined;
            rowHeight?: number | undefined;
            rows?: number | undefined;
            width?: number | undefined;
            overscan?: number | undefined;
            pause?: number | undefined;
            threshold?: number | undefined;
            implementations?: Partial<import("@pterror/interact-widgets/full-listbox").FullListboxImplementations<import("@pterror/interact-behavior/indexed-items").IndexedItems, Readonly<{
                height: number;
            }>>> | undefined;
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
            count: import("@pterror/interact-widgets/full-listbox").i53;
            selected: readonly Readonly<{
                selected: boolean;
                from: import("@pterror/interact-behavior/range-selection").ItemId | null;
                to: import("@pterror/interact-behavior/range-selection").ItemId | null;
            }>[];
            active: import("@pterror/interact-behavior/view").ItemId | null;
            layout: Readonly<{
                height: number;
            }>;
            start: number;
            end: number;
            width: number;
            overscan: import("@pterror/interact-widgets/full-listbox").i53;
            pause: number;
            threshold: number;
            label: string | null;
            groupLabels: Readonly<Record<string, string>>;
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
            count: import("@pterror/interact-widgets/full-listbox").i53;
            selected: readonly Readonly<{
                selected: boolean;
                from: import("@pterror/interact-behavior/range-selection").ItemId | null;
                to: import("@pterror/interact-behavior/range-selection").ItemId | null;
            }>[];
            active: import("@pterror/interact-behavior/view").ItemId | null;
            layout: Readonly<{
                height: number;
            }>;
            start: number;
            end: number;
            width: number;
            overscan: import("@pterror/interact-widgets/full-listbox").i53;
            pause: number;
            threshold: number;
            label: string | null;
            groupLabels: Readonly<Record<string, string>>;
        }>) => import("@pterror/interact-widgets/full-listbox-component").Input) | undefined;
        slots?: readonly string[] | undefined;
        itemLabel?: ((props: Readonly<{
            items?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
            defaultItems?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
            itemLabels?: Readonly<{
                [item: string]: string;
            }> | undefined;
            disabledItems?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
            itemGroups?: Readonly<{
                [item: string]: string;
            }> | undefined;
            groupLabels?: Readonly<{
                [group: string]: string;
            }> | undefined;
            selected?: readonly import("@pterror/interact-behavior/range-selection").Interval[] | undefined;
            defaultSelected?: readonly import("@pterror/interact-behavior/range-selection").Interval[] | undefined;
            active?: import("@pterror/interact-behavior/view").ItemId | null | undefined;
            label?: string | null | undefined;
            rowHeight?: number | undefined;
            rows?: number | undefined;
            width?: number | undefined;
            overscan?: number | undefined;
            pause?: number | undefined;
            threshold?: number | undefined;
            implementations?: Partial<import("@pterror/interact-widgets/full-listbox").FullListboxImplementations<import("@pterror/interact-behavior/indexed-items").IndexedItems, Readonly<{
                height: number;
            }>>> | undefined;
        }>, item: import("@pterror/interact-behavior/view").ItemId, collection: string) => string) | undefined;
        container?: ((props: Readonly<{
            items?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
            defaultItems?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
            itemLabels?: Readonly<{
                [item: string]: string;
            }> | undefined;
            disabledItems?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
            itemGroups?: Readonly<{
                [item: string]: string;
            }> | undefined;
            groupLabels?: Readonly<{
                [group: string]: string;
            }> | undefined;
            selected?: readonly import("@pterror/interact-behavior/range-selection").Interval[] | undefined;
            defaultSelected?: readonly import("@pterror/interact-behavior/range-selection").Interval[] | undefined;
            active?: import("@pterror/interact-behavior/view").ItemId | null | undefined;
            label?: string | null | undefined;
            rowHeight?: number | undefined;
            rows?: number | undefined;
            width?: number | undefined;
            overscan?: number | undefined;
            pause?: number | undefined;
            threshold?: number | undefined;
            implementations?: Partial<import("@pterror/interact-widgets/full-listbox").FullListboxImplementations<import("@pterror/interact-behavior/indexed-items").IndexedItems, Readonly<{
                height: number;
            }>>> | undefined;
        }>) => import("@pterror/interact-behavior/view").ItemId | null) | undefined;
        shared?: ((told: import("@pterror/interact-dom/drag-context").SharedDragTold) => import("@pterror/interact-widgets/full-listbox-component").Input) | undefined;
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
            itemGroups?: Readonly<{
                [item: string]: string;
            }> | undefined;
            groupLabels?: Readonly<{
                [group: string]: string;
            }> | undefined;
            selected?: readonly import("@pterror/interact-behavior/range-selection").Interval[] | undefined;
            defaultSelected?: readonly import("@pterror/interact-behavior/range-selection").Interval[] | undefined;
            active?: import("@pterror/interact-behavior/view").ItemId | null | undefined;
            label?: string | null | undefined;
            rowHeight?: number | undefined;
            rows?: number | undefined;
            width?: number | undefined;
            overscan?: number | undefined;
            pause?: number | undefined;
            threshold?: number | undefined;
            implementations?: Partial<import("@pterror/interact-widgets/full-listbox").FullListboxImplementations<import("@pterror/interact-behavior/indexed-items").IndexedItems, Readonly<{
                height: number;
            }>>> | undefined;
        }>) => unknown;
        start: (props: Readonly<{
            items?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
            defaultItems?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
            itemLabels?: Readonly<{
                [item: string]: string;
            }> | undefined;
            disabledItems?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
            itemGroups?: Readonly<{
                [item: string]: string;
            }> | undefined;
            groupLabels?: Readonly<{
                [group: string]: string;
            }> | undefined;
            selected?: readonly import("@pterror/interact-behavior/range-selection").Interval[] | undefined;
            defaultSelected?: readonly import("@pterror/interact-behavior/range-selection").Interval[] | undefined;
            active?: import("@pterror/interact-behavior/view").ItemId | null | undefined;
            label?: string | null | undefined;
            rowHeight?: number | undefined;
            rows?: number | undefined;
            width?: number | undefined;
            overscan?: number | undefined;
            pause?: number | undefined;
            threshold?: number | undefined;
            implementations?: Partial<import("@pterror/interact-widgets/full-listbox").FullListboxImplementations<import("@pterror/interact-behavior/indexed-items").IndexedItems, Readonly<{
                height: number;
            }>>> | undefined;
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
            }>, from: import("@pterror/interact-behavior/view").ItemId | null, by: import("@pterror/interact-widgets/full-listbox").i32) => import("@pterror/interact-behavior/view").ItemId | null) | null;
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
            }>, a: import("@pterror/interact-behavior/view").ItemId, b: import("@pterror/interact-behavior/view").ItemId) => import("@pterror/interact-widgets/full-listbox").i32 | null) | null;
            itemsAt: ((collection: Readonly<{
                items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                labels: readonly string[];
                texts: readonly string[];
                disabled: readonly boolean[];
                groups: readonly string[];
                ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                unique: boolean;
                moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
            }>, from: import("@pterror/interact-widgets/full-listbox").i53, to: import("@pterror/interact-widgets/full-listbox").i53) => readonly import("@pterror/interact-behavior/view").ItemId[]) | null;
            locate: ((collection: Readonly<{
                items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                labels: readonly string[];
                texts: readonly string[];
                disabled: readonly boolean[];
                groups: readonly string[];
                ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                unique: boolean;
                moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
            }>, item: import("@pterror/interact-behavior/view").ItemId) => import("@pterror/interact-widgets/full-listbox").i53 | null) | null;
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
            group: (collection: Readonly<{
                items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                labels: readonly string[];
                texts: readonly string[];
                disabled: readonly boolean[];
                groups: readonly string[];
                ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                unique: boolean;
                moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
            }>, item: import("@pterror/interact-behavior/view").ItemId) => string;
            gap: ((rects: readonly import("@pterror/interact-behavior/half-gap").ItemRect[], axis: 'x' | 'y', point: Readonly<{
                x: number;
                y: number;
            }>) => import("@pterror/interact-behavior/half-gap").ListLanding | null) | null;
            drop: ((collection: Readonly<{
                items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                labels: readonly string[];
                texts: readonly string[];
                disabled: readonly boolean[];
                groups: readonly string[];
                ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                unique: boolean;
                moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
            }>, item: import("@pterror/interact-behavior/view").ItemId, landing: Readonly<{
                target: import("@pterror/interact-behavior/half-gap").ItemId;
                after: boolean;
            }>) => import("@pterror/interact-behavior/apply-order").OrderOp | null) | null;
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
            applyOrder: (collection: Readonly<{
                items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                labels: readonly string[];
                texts: readonly string[];
                disabled: readonly boolean[];
                groups: readonly string[];
                ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                unique: boolean;
                moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
            }>, op: import("@pterror/interact-widgets/listbox-order").ItemsOp) => Readonly<{
                items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                labels: readonly string[];
                texts: readonly string[];
                disabled: readonly boolean[];
                groups: readonly string[];
                ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                unique: boolean;
                moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
            }>;
            applySelection: (intervals: readonly import("@pterror/interact-behavior/range-selection").Interval[], op: import("@pterror/interact-behavior/range-selection").IntervalOp) => readonly import("@pterror/interact-behavior/range-selection").Interval[];
        }>, out: Readonly<{
            send: (input: import("@pterror/interact-widgets/full-listbox-component").Input) => void;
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
                itemGroups?: Readonly<{
                    [item: string]: string;
                }> | undefined;
                groupLabels?: Readonly<{
                    [group: string]: string;
                }> | undefined;
                selected?: readonly import("@pterror/interact-behavior/range-selection").Interval[] | undefined;
                defaultSelected?: readonly import("@pterror/interact-behavior/range-selection").Interval[] | undefined;
                active?: import("@pterror/interact-behavior/view").ItemId | null | undefined;
                label?: string | null | undefined;
                rowHeight?: number | undefined;
                rows?: number | undefined;
                width?: number | undefined;
                overscan?: number | undefined;
                pause?: number | undefined;
                threshold?: number | undefined;
                implementations?: Partial<import("@pterror/interact-widgets/full-listbox").FullListboxImplementations<import("@pterror/interact-behavior/indexed-items").IndexedItems, Readonly<{
                    height: number;
                }>>> | undefined;
            }>) => void;
        }>;
    }>[];
    bindings: Readonly<{
        scope: string;
        bindings: readonly import("@pterror/interact-widgets/listbox-bindings").ListboxBinding<import("@pterror/interact-widgets/full-listbox").FullListboxCommand>[];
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
            count: import("@pterror/interact-widgets/full-listbox").i53;
            selected: readonly Readonly<{
                selected: boolean;
                from: import("@pterror/interact-behavior/range-selection").ItemId | null;
                to: import("@pterror/interact-behavior/range-selection").ItemId | null;
            }>[];
            active: import("@pterror/interact-behavior/view").ItemId | null;
            layout: Readonly<{
                height: number;
            }>;
            start: number;
            end: number;
            width: number;
            overscan: import("@pterror/interact-widgets/full-listbox").i53;
            pause: number;
            threshold: number;
            label: string | null;
            groupLabels: Readonly<Record<string, string>>;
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
            reorder: Readonly<{
                asked: import("@pterror/interact-behavior/reorder").i53;
                move: import("@pterror/interact-behavior/reorder").Queued | null;
                part: import("@pterror/interact-behavior/reorder").ItemId | null;
                last: import("@pterror/interact-behavior/reorder").i53;
                queue: readonly import("@pterror/interact-behavior/reorder").Queued[];
                failed: string | null;
            }>;
            drag: Readonly<{
                phase: import("@pterror/interact-behavior/drag").DragPhase;
                pointer: import("@pterror/interact-behavior/drag").i32;
                item: import("@pterror/interact-behavior/drag").ItemId | null;
                from: import("@pterror/interact-behavior/drag").Point | null;
                point: import("@pterror/interact-behavior/drag").Point | null;
                landing: Readonly<{
                    target: import("@pterror/interact-behavior/half-gap").ItemId;
                    after: boolean;
                }> | null;
                threshold: number;
                drag: import("@pterror/interact-behavior/drag").i53;
                asked: import("@pterror/interact-behavior/drag").i53;
                dropped: import("@pterror/interact-behavior/drag").i53;
                last: import("@pterror/interact-behavior/drag").i53;
                failed: string | null;
            }>;
            order: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        type: 'reorder';
                        item: import("@pterror/interact-behavior/apply-order").ItemId;
                        target: import("@pterror/interact-behavior/apply-order").ItemId;
                        after: boolean;
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
            chosen: import("@pterror/interact-behavior/optimistic").OptimisticState<import("@pterror/interact-behavior/range-selection").IntervalOp>;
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
            count: import("@pterror/interact-widgets/full-listbox").i53;
            selected: readonly Readonly<{
                selected: boolean;
                from: import("@pterror/interact-behavior/range-selection").ItemId | null;
                to: import("@pterror/interact-behavior/range-selection").ItemId | null;
            }>[];
            layout: Readonly<{
                height: number;
            }>;
            start: number;
            end: number;
            width: number;
            pressStart: number;
            anchor: import("@pterror/interact-behavior/view").ItemId | null;
            follows: readonly boolean[];
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/full-listbox").FullListboxCommand>[];
            focus: import("@pterror/interact-behavior/view").Ref | null;
            now: number;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/full-listbox").i53;
            told: Readonly<{
                tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
                drawn: readonly import("@pterror/interact-behavior/view").ItemId[];
            }>;
        }>, import("@pterror/interact-widgets/full-listbox").FullListboxEffect>;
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
            reorder: Readonly<{
                asked: import("@pterror/interact-behavior/reorder").i53;
                move: import("@pterror/interact-behavior/reorder").Queued | null;
                part: import("@pterror/interact-behavior/reorder").ItemId | null;
                last: import("@pterror/interact-behavior/reorder").i53;
                queue: readonly import("@pterror/interact-behavior/reorder").Queued[];
                failed: string | null;
            }>;
            drag: Readonly<{
                phase: import("@pterror/interact-behavior/drag").DragPhase;
                pointer: import("@pterror/interact-behavior/drag").i32;
                item: import("@pterror/interact-behavior/drag").ItemId | null;
                from: import("@pterror/interact-behavior/drag").Point | null;
                point: import("@pterror/interact-behavior/drag").Point | null;
                landing: Readonly<{
                    target: import("@pterror/interact-behavior/half-gap").ItemId;
                    after: boolean;
                }> | null;
                threshold: number;
                drag: import("@pterror/interact-behavior/drag").i53;
                asked: import("@pterror/interact-behavior/drag").i53;
                dropped: import("@pterror/interact-behavior/drag").i53;
                last: import("@pterror/interact-behavior/drag").i53;
                failed: string | null;
            }>;
            order: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        type: 'reorder';
                        item: import("@pterror/interact-behavior/apply-order").ItemId;
                        target: import("@pterror/interact-behavior/apply-order").ItemId;
                        after: boolean;
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
            chosen: import("@pterror/interact-behavior/optimistic").OptimisticState<import("@pterror/interact-behavior/range-selection").IntervalOp>;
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
            count: import("@pterror/interact-widgets/full-listbox").i53;
            selected: readonly Readonly<{
                selected: boolean;
                from: import("@pterror/interact-behavior/range-selection").ItemId | null;
                to: import("@pterror/interact-behavior/range-selection").ItemId | null;
            }>[];
            layout: Readonly<{
                height: number;
            }>;
            start: number;
            end: number;
            width: number;
            pressStart: number;
            anchor: import("@pterror/interact-behavior/view").ItemId | null;
            follows: readonly boolean[];
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/full-listbox").FullListboxCommand>[];
            focus: import("@pterror/interact-behavior/view").Ref | null;
            now: number;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/full-listbox").i53;
            told: Readonly<{
                tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
                drawn: readonly import("@pterror/interact-behavior/view").ItemId[];
            }>;
        }>, input: import("@pterror/interact-widgets/full-listbox").FullListboxInput<Readonly<{
            items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
            labels: readonly string[];
            texts: readonly string[];
            disabled: readonly boolean[];
            groups: readonly string[];
            ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
            unique: boolean;
            moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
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
            reorder: Readonly<{
                asked: import("@pterror/interact-behavior/reorder").i53;
                move: import("@pterror/interact-behavior/reorder").Queued | null;
                part: import("@pterror/interact-behavior/reorder").ItemId | null;
                last: import("@pterror/interact-behavior/reorder").i53;
                queue: readonly import("@pterror/interact-behavior/reorder").Queued[];
                failed: string | null;
            }>;
            drag: Readonly<{
                phase: import("@pterror/interact-behavior/drag").DragPhase;
                pointer: import("@pterror/interact-behavior/drag").i32;
                item: import("@pterror/interact-behavior/drag").ItemId | null;
                from: import("@pterror/interact-behavior/drag").Point | null;
                point: import("@pterror/interact-behavior/drag").Point | null;
                landing: Readonly<{
                    target: import("@pterror/interact-behavior/half-gap").ItemId;
                    after: boolean;
                }> | null;
                threshold: number;
                drag: import("@pterror/interact-behavior/drag").i53;
                asked: import("@pterror/interact-behavior/drag").i53;
                dropped: import("@pterror/interact-behavior/drag").i53;
                last: import("@pterror/interact-behavior/drag").i53;
                failed: string | null;
            }>;
            order: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        type: 'reorder';
                        item: import("@pterror/interact-behavior/apply-order").ItemId;
                        target: import("@pterror/interact-behavior/apply-order").ItemId;
                        after: boolean;
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
            chosen: import("@pterror/interact-behavior/optimistic").OptimisticState<import("@pterror/interact-behavior/range-selection").IntervalOp>;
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
            count: import("@pterror/interact-widgets/full-listbox").i53;
            selected: readonly Readonly<{
                selected: boolean;
                from: import("@pterror/interact-behavior/range-selection").ItemId | null;
                to: import("@pterror/interact-behavior/range-selection").ItemId | null;
            }>[];
            layout: Readonly<{
                height: number;
            }>;
            start: number;
            end: number;
            width: number;
            pressStart: number;
            anchor: import("@pterror/interact-behavior/view").ItemId | null;
            follows: readonly boolean[];
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/full-listbox").FullListboxCommand>[];
            focus: import("@pterror/interact-behavior/view").Ref | null;
            now: number;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/full-listbox").i53;
            told: Readonly<{
                tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
                drawn: readonly import("@pterror/interact-behavior/view").ItemId[];
            }>;
        }>, import("@pterror/interact-widgets/full-listbox").FullListboxEffect>;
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
            reorder: Readonly<{
                asked: import("@pterror/interact-behavior/reorder").i53;
                move: import("@pterror/interact-behavior/reorder").Queued | null;
                part: import("@pterror/interact-behavior/reorder").ItemId | null;
                last: import("@pterror/interact-behavior/reorder").i53;
                queue: readonly import("@pterror/interact-behavior/reorder").Queued[];
                failed: string | null;
            }>;
            drag: Readonly<{
                phase: import("@pterror/interact-behavior/drag").DragPhase;
                pointer: import("@pterror/interact-behavior/drag").i32;
                item: import("@pterror/interact-behavior/drag").ItemId | null;
                from: import("@pterror/interact-behavior/drag").Point | null;
                point: import("@pterror/interact-behavior/drag").Point | null;
                landing: Readonly<{
                    target: import("@pterror/interact-behavior/half-gap").ItemId;
                    after: boolean;
                }> | null;
                threshold: number;
                drag: import("@pterror/interact-behavior/drag").i53;
                asked: import("@pterror/interact-behavior/drag").i53;
                dropped: import("@pterror/interact-behavior/drag").i53;
                last: import("@pterror/interact-behavior/drag").i53;
                failed: string | null;
            }>;
            order: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        type: 'reorder';
                        item: import("@pterror/interact-behavior/apply-order").ItemId;
                        target: import("@pterror/interact-behavior/apply-order").ItemId;
                        after: boolean;
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
            chosen: import("@pterror/interact-behavior/optimistic").OptimisticState<import("@pterror/interact-behavior/range-selection").IntervalOp>;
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
            count: import("@pterror/interact-widgets/full-listbox").i53;
            selected: readonly Readonly<{
                selected: boolean;
                from: import("@pterror/interact-behavior/range-selection").ItemId | null;
                to: import("@pterror/interact-behavior/range-selection").ItemId | null;
            }>[];
            layout: Readonly<{
                height: number;
            }>;
            start: number;
            end: number;
            width: number;
            pressStart: number;
            anchor: import("@pterror/interact-behavior/view").ItemId | null;
            follows: readonly boolean[];
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/full-listbox").FullListboxCommand>[];
            focus: import("@pterror/interact-behavior/view").Ref | null;
            now: number;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/full-listbox").i53;
            told: Readonly<{
                tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
                drawn: readonly import("@pterror/interact-behavior/view").ItemId[];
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
            count: import("@pterror/interact-widgets/full-listbox").i53;
            selected: readonly Readonly<{
                selected: boolean;
                from: import("@pterror/interact-behavior/range-selection").ItemId | null;
                to: import("@pterror/interact-behavior/range-selection").ItemId | null;
            }>[];
            active: import("@pterror/interact-behavior/view").ItemId | null;
            layout: Readonly<{
                height: number;
            }>;
            start: number;
            end: number;
            width: number;
            overscan: import("@pterror/interact-widgets/full-listbox").i53;
            pause: number;
            threshold: number;
            label: string | null;
            groupLabels: Readonly<Record<string, string>>;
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
            reorder: Readonly<{
                asked: import("@pterror/interact-behavior/reorder").i53;
                move: import("@pterror/interact-behavior/reorder").Queued | null;
                part: import("@pterror/interact-behavior/reorder").ItemId | null;
                last: import("@pterror/interact-behavior/reorder").i53;
                queue: readonly import("@pterror/interact-behavior/reorder").Queued[];
                failed: string | null;
            }>;
            drag: Readonly<{
                phase: import("@pterror/interact-behavior/drag").DragPhase;
                pointer: import("@pterror/interact-behavior/drag").i32;
                item: import("@pterror/interact-behavior/drag").ItemId | null;
                from: import("@pterror/interact-behavior/drag").Point | null;
                point: import("@pterror/interact-behavior/drag").Point | null;
                landing: Readonly<{
                    target: import("@pterror/interact-behavior/half-gap").ItemId;
                    after: boolean;
                }> | null;
                threshold: number;
                drag: import("@pterror/interact-behavior/drag").i53;
                asked: import("@pterror/interact-behavior/drag").i53;
                dropped: import("@pterror/interact-behavior/drag").i53;
                last: import("@pterror/interact-behavior/drag").i53;
                failed: string | null;
            }>;
            order: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        type: 'reorder';
                        item: import("@pterror/interact-behavior/apply-order").ItemId;
                        target: import("@pterror/interact-behavior/apply-order").ItemId;
                        after: boolean;
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
            chosen: import("@pterror/interact-behavior/optimistic").OptimisticState<import("@pterror/interact-behavior/range-selection").IntervalOp>;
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
            count: import("@pterror/interact-widgets/full-listbox").i53;
            selected: readonly Readonly<{
                selected: boolean;
                from: import("@pterror/interact-behavior/range-selection").ItemId | null;
                to: import("@pterror/interact-behavior/range-selection").ItemId | null;
            }>[];
            layout: Readonly<{
                height: number;
            }>;
            start: number;
            end: number;
            width: number;
            pressStart: number;
            anchor: import("@pterror/interact-behavior/view").ItemId | null;
            follows: readonly boolean[];
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/full-listbox").FullListboxCommand>[];
            focus: import("@pterror/interact-behavior/view").Ref | null;
            now: number;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/full-listbox").i53;
            told: Readonly<{
                tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
                drawn: readonly import("@pterror/interact-behavior/view").ItemId[];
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
            reorder: Readonly<{
                asked: import("@pterror/interact-behavior/reorder").i53;
                move: import("@pterror/interact-behavior/reorder").Queued | null;
                part: import("@pterror/interact-behavior/reorder").ItemId | null;
                last: import("@pterror/interact-behavior/reorder").i53;
                queue: readonly import("@pterror/interact-behavior/reorder").Queued[];
                failed: string | null;
            }>;
            drag: Readonly<{
                phase: import("@pterror/interact-behavior/drag").DragPhase;
                pointer: import("@pterror/interact-behavior/drag").i32;
                item: import("@pterror/interact-behavior/drag").ItemId | null;
                from: import("@pterror/interact-behavior/drag").Point | null;
                point: import("@pterror/interact-behavior/drag").Point | null;
                landing: Readonly<{
                    target: import("@pterror/interact-behavior/half-gap").ItemId;
                    after: boolean;
                }> | null;
                threshold: number;
                drag: import("@pterror/interact-behavior/drag").i53;
                asked: import("@pterror/interact-behavior/drag").i53;
                dropped: import("@pterror/interact-behavior/drag").i53;
                last: import("@pterror/interact-behavior/drag").i53;
                failed: string | null;
            }>;
            order: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        type: 'reorder';
                        item: import("@pterror/interact-behavior/apply-order").ItemId;
                        target: import("@pterror/interact-behavior/apply-order").ItemId;
                        after: boolean;
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
            chosen: import("@pterror/interact-behavior/optimistic").OptimisticState<import("@pterror/interact-behavior/range-selection").IntervalOp>;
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
            count: import("@pterror/interact-widgets/full-listbox").i53;
            selected: readonly Readonly<{
                selected: boolean;
                from: import("@pterror/interact-behavior/range-selection").ItemId | null;
                to: import("@pterror/interact-behavior/range-selection").ItemId | null;
            }>[];
            layout: Readonly<{
                height: number;
            }>;
            start: number;
            end: number;
            width: number;
            pressStart: number;
            anchor: import("@pterror/interact-behavior/view").ItemId | null;
            follows: readonly boolean[];
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/full-listbox").FullListboxCommand>[];
            focus: import("@pterror/interact-behavior/view").Ref | null;
            now: number;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/full-listbox").i53;
            told: Readonly<{
                tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
                drawn: readonly import("@pterror/interact-behavior/view").ItemId[];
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
            reorder: Readonly<{
                asked: import("@pterror/interact-behavior/reorder").i53;
                move: import("@pterror/interact-behavior/reorder").Queued | null;
                part: import("@pterror/interact-behavior/reorder").ItemId | null;
                last: import("@pterror/interact-behavior/reorder").i53;
                queue: readonly import("@pterror/interact-behavior/reorder").Queued[];
                failed: string | null;
            }>;
            drag: Readonly<{
                phase: import("@pterror/interact-behavior/drag").DragPhase;
                pointer: import("@pterror/interact-behavior/drag").i32;
                item: import("@pterror/interact-behavior/drag").ItemId | null;
                from: import("@pterror/interact-behavior/drag").Point | null;
                point: import("@pterror/interact-behavior/drag").Point | null;
                landing: Readonly<{
                    target: import("@pterror/interact-behavior/half-gap").ItemId;
                    after: boolean;
                }> | null;
                threshold: number;
                drag: import("@pterror/interact-behavior/drag").i53;
                asked: import("@pterror/interact-behavior/drag").i53;
                dropped: import("@pterror/interact-behavior/drag").i53;
                last: import("@pterror/interact-behavior/drag").i53;
                failed: string | null;
            }>;
            order: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        type: 'reorder';
                        item: import("@pterror/interact-behavior/apply-order").ItemId;
                        target: import("@pterror/interact-behavior/apply-order").ItemId;
                        after: boolean;
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
            chosen: import("@pterror/interact-behavior/optimistic").OptimisticState<import("@pterror/interact-behavior/range-selection").IntervalOp>;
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
            count: import("@pterror/interact-widgets/full-listbox").i53;
            selected: readonly Readonly<{
                selected: boolean;
                from: import("@pterror/interact-behavior/range-selection").ItemId | null;
                to: import("@pterror/interact-behavior/range-selection").ItemId | null;
            }>[];
            layout: Readonly<{
                height: number;
            }>;
            start: number;
            end: number;
            width: number;
            pressStart: number;
            anchor: import("@pterror/interact-behavior/view").ItemId | null;
            follows: readonly boolean[];
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/full-listbox").FullListboxCommand>[];
            focus: import("@pterror/interact-behavior/view").Ref | null;
            now: number;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/full-listbox").i53;
            told: Readonly<{
                tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
                drawn: readonly import("@pterror/interact-behavior/view").ItemId[];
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
            reorder: Readonly<{
                asked: import("@pterror/interact-behavior/reorder").i53;
                move: import("@pterror/interact-behavior/reorder").Queued | null;
                part: import("@pterror/interact-behavior/reorder").ItemId | null;
                last: import("@pterror/interact-behavior/reorder").i53;
                queue: readonly import("@pterror/interact-behavior/reorder").Queued[];
                failed: string | null;
            }>;
            drag: Readonly<{
                phase: import("@pterror/interact-behavior/drag").DragPhase;
                pointer: import("@pterror/interact-behavior/drag").i32;
                item: import("@pterror/interact-behavior/drag").ItemId | null;
                from: import("@pterror/interact-behavior/drag").Point | null;
                point: import("@pterror/interact-behavior/drag").Point | null;
                landing: Readonly<{
                    target: import("@pterror/interact-behavior/half-gap").ItemId;
                    after: boolean;
                }> | null;
                threshold: number;
                drag: import("@pterror/interact-behavior/drag").i53;
                asked: import("@pterror/interact-behavior/drag").i53;
                dropped: import("@pterror/interact-behavior/drag").i53;
                last: import("@pterror/interact-behavior/drag").i53;
                failed: string | null;
            }>;
            order: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        type: 'reorder';
                        item: import("@pterror/interact-behavior/apply-order").ItemId;
                        target: import("@pterror/interact-behavior/apply-order").ItemId;
                        after: boolean;
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
            chosen: import("@pterror/interact-behavior/optimistic").OptimisticState<import("@pterror/interact-behavior/range-selection").IntervalOp>;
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
            count: import("@pterror/interact-widgets/full-listbox").i53;
            selected: readonly Readonly<{
                selected: boolean;
                from: import("@pterror/interact-behavior/range-selection").ItemId | null;
                to: import("@pterror/interact-behavior/range-selection").ItemId | null;
            }>[];
            layout: Readonly<{
                height: number;
            }>;
            start: number;
            end: number;
            width: number;
            pressStart: number;
            anchor: import("@pterror/interact-behavior/view").ItemId | null;
            follows: readonly boolean[];
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/full-listbox").FullListboxCommand>[];
            focus: import("@pterror/interact-behavior/view").Ref | null;
            now: number;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/full-listbox").i53;
            told: Readonly<{
                tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
                drawn: readonly import("@pterror/interact-behavior/view").ItemId[];
            }>;
        }>, item: import("@pterror/interact-behavior/view").ItemId) => boolean | null;
        order: (state: Readonly<{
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
            reorder: Readonly<{
                asked: import("@pterror/interact-behavior/reorder").i53;
                move: import("@pterror/interact-behavior/reorder").Queued | null;
                part: import("@pterror/interact-behavior/reorder").ItemId | null;
                last: import("@pterror/interact-behavior/reorder").i53;
                queue: readonly import("@pterror/interact-behavior/reorder").Queued[];
                failed: string | null;
            }>;
            drag: Readonly<{
                phase: import("@pterror/interact-behavior/drag").DragPhase;
                pointer: import("@pterror/interact-behavior/drag").i32;
                item: import("@pterror/interact-behavior/drag").ItemId | null;
                from: import("@pterror/interact-behavior/drag").Point | null;
                point: import("@pterror/interact-behavior/drag").Point | null;
                landing: Readonly<{
                    target: import("@pterror/interact-behavior/half-gap").ItemId;
                    after: boolean;
                }> | null;
                threshold: number;
                drag: import("@pterror/interact-behavior/drag").i53;
                asked: import("@pterror/interact-behavior/drag").i53;
                dropped: import("@pterror/interact-behavior/drag").i53;
                last: import("@pterror/interact-behavior/drag").i53;
                failed: string | null;
            }>;
            order: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        type: 'reorder';
                        item: import("@pterror/interact-behavior/apply-order").ItemId;
                        target: import("@pterror/interact-behavior/apply-order").ItemId;
                        after: boolean;
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
            chosen: import("@pterror/interact-behavior/optimistic").OptimisticState<import("@pterror/interact-behavior/range-selection").IntervalOp>;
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
            count: import("@pterror/interact-widgets/full-listbox").i53;
            selected: readonly Readonly<{
                selected: boolean;
                from: import("@pterror/interact-behavior/range-selection").ItemId | null;
                to: import("@pterror/interact-behavior/range-selection").ItemId | null;
            }>[];
            layout: Readonly<{
                height: number;
            }>;
            start: number;
            end: number;
            width: number;
            pressStart: number;
            anchor: import("@pterror/interact-behavior/view").ItemId | null;
            follows: readonly boolean[];
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/full-listbox").FullListboxCommand>[];
            focus: import("@pterror/interact-behavior/view").Ref | null;
            now: number;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/full-listbox").i53;
            told: Readonly<{
                tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
                drawn: readonly import("@pterror/interact-behavior/view").ItemId[];
            }>;
        }>) => Readonly<{
            items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
            labels: readonly string[];
            texts: readonly string[];
            disabled: readonly boolean[];
            groups: readonly string[];
            ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
            unique: boolean;
            moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
        }>;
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
            reorder: Readonly<{
                asked: import("@pterror/interact-behavior/reorder").i53;
                move: import("@pterror/interact-behavior/reorder").Queued | null;
                part: import("@pterror/interact-behavior/reorder").ItemId | null;
                last: import("@pterror/interact-behavior/reorder").i53;
                queue: readonly import("@pterror/interact-behavior/reorder").Queued[];
                failed: string | null;
            }>;
            drag: Readonly<{
                phase: import("@pterror/interact-behavior/drag").DragPhase;
                pointer: import("@pterror/interact-behavior/drag").i32;
                item: import("@pterror/interact-behavior/drag").ItemId | null;
                from: import("@pterror/interact-behavior/drag").Point | null;
                point: import("@pterror/interact-behavior/drag").Point | null;
                landing: Readonly<{
                    target: import("@pterror/interact-behavior/half-gap").ItemId;
                    after: boolean;
                }> | null;
                threshold: number;
                drag: import("@pterror/interact-behavior/drag").i53;
                asked: import("@pterror/interact-behavior/drag").i53;
                dropped: import("@pterror/interact-behavior/drag").i53;
                last: import("@pterror/interact-behavior/drag").i53;
                failed: string | null;
            }>;
            order: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        type: 'reorder';
                        item: import("@pterror/interact-behavior/apply-order").ItemId;
                        target: import("@pterror/interact-behavior/apply-order").ItemId;
                        after: boolean;
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
            chosen: import("@pterror/interact-behavior/optimistic").OptimisticState<import("@pterror/interact-behavior/range-selection").IntervalOp>;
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
            count: import("@pterror/interact-widgets/full-listbox").i53;
            selected: readonly Readonly<{
                selected: boolean;
                from: import("@pterror/interact-behavior/range-selection").ItemId | null;
                to: import("@pterror/interact-behavior/range-selection").ItemId | null;
            }>[];
            layout: Readonly<{
                height: number;
            }>;
            start: number;
            end: number;
            width: number;
            pressStart: number;
            anchor: import("@pterror/interact-behavior/view").ItemId | null;
            follows: readonly boolean[];
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/full-listbox").FullListboxCommand>[];
            focus: import("@pterror/interact-behavior/view").Ref | null;
            now: number;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/full-listbox").i53;
            told: Readonly<{
                tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
                drawn: readonly import("@pterror/interact-behavior/view").ItemId[];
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
            reorder: Readonly<{
                asked: import("@pterror/interact-behavior/reorder").i53;
                move: import("@pterror/interact-behavior/reorder").Queued | null;
                part: import("@pterror/interact-behavior/reorder").ItemId | null;
                last: import("@pterror/interact-behavior/reorder").i53;
                queue: readonly import("@pterror/interact-behavior/reorder").Queued[];
                failed: string | null;
            }>;
            drag: Readonly<{
                phase: import("@pterror/interact-behavior/drag").DragPhase;
                pointer: import("@pterror/interact-behavior/drag").i32;
                item: import("@pterror/interact-behavior/drag").ItemId | null;
                from: import("@pterror/interact-behavior/drag").Point | null;
                point: import("@pterror/interact-behavior/drag").Point | null;
                landing: Readonly<{
                    target: import("@pterror/interact-behavior/half-gap").ItemId;
                    after: boolean;
                }> | null;
                threshold: number;
                drag: import("@pterror/interact-behavior/drag").i53;
                asked: import("@pterror/interact-behavior/drag").i53;
                dropped: import("@pterror/interact-behavior/drag").i53;
                last: import("@pterror/interact-behavior/drag").i53;
                failed: string | null;
            }>;
            order: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        type: 'reorder';
                        item: import("@pterror/interact-behavior/apply-order").ItemId;
                        target: import("@pterror/interact-behavior/apply-order").ItemId;
                        after: boolean;
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
            chosen: import("@pterror/interact-behavior/optimistic").OptimisticState<import("@pterror/interact-behavior/range-selection").IntervalOp>;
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
            count: import("@pterror/interact-widgets/full-listbox").i53;
            selected: readonly Readonly<{
                selected: boolean;
                from: import("@pterror/interact-behavior/range-selection").ItemId | null;
                to: import("@pterror/interact-behavior/range-selection").ItemId | null;
            }>[];
            layout: Readonly<{
                height: number;
            }>;
            start: number;
            end: number;
            width: number;
            pressStart: number;
            anchor: import("@pterror/interact-behavior/view").ItemId | null;
            follows: readonly boolean[];
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/full-listbox").FullListboxCommand>[];
            focus: import("@pterror/interact-behavior/view").Ref | null;
            now: number;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/full-listbox").i53;
            told: Readonly<{
                tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
                drawn: readonly import("@pterror/interact-behavior/view").ItemId[];
            }>;
        }>) => boolean;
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
        count: import("@pterror/interact-widgets/full-listbox").i53;
        selected: readonly Readonly<{
            selected: boolean;
            from: import("@pterror/interact-behavior/range-selection").ItemId | null;
            to: import("@pterror/interact-behavior/range-selection").ItemId | null;
        }>[];
        active: import("@pterror/interact-behavior/view").ItemId | null;
        layout: Readonly<{
            height: number;
        }>;
        start: number;
        end: number;
        width: number;
        overscan: import("@pterror/interact-widgets/full-listbox").i53;
        pause: number;
        threshold: number;
        label: string | null;
        groupLabels: Readonly<Record<string, string>>;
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
            count: import("@pterror/interact-widgets/full-listbox").i53;
            selected: readonly Readonly<{
                selected: boolean;
                from: import("@pterror/interact-behavior/range-selection").ItemId | null;
                to: import("@pterror/interact-behavior/range-selection").ItemId | null;
            }>[];
            active: import("@pterror/interact-behavior/view").ItemId | null;
            layout: Readonly<{
                height: number;
            }>;
            start: number;
            end: number;
            width: number;
            overscan: import("@pterror/interact-widgets/full-listbox").i53;
            pause: number;
            threshold: number;
            label: string | null;
            groupLabels: Readonly<Record<string, string>>;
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
            reorder: Readonly<{
                asked: import("@pterror/interact-behavior/reorder").i53;
                move: import("@pterror/interact-behavior/reorder").Queued | null;
                part: import("@pterror/interact-behavior/reorder").ItemId | null;
                last: import("@pterror/interact-behavior/reorder").i53;
                queue: readonly import("@pterror/interact-behavior/reorder").Queued[];
                failed: string | null;
            }>;
            drag: Readonly<{
                phase: import("@pterror/interact-behavior/drag").DragPhase;
                pointer: import("@pterror/interact-behavior/drag").i32;
                item: import("@pterror/interact-behavior/drag").ItemId | null;
                from: import("@pterror/interact-behavior/drag").Point | null;
                point: import("@pterror/interact-behavior/drag").Point | null;
                landing: Readonly<{
                    target: import("@pterror/interact-behavior/half-gap").ItemId;
                    after: boolean;
                }> | null;
                threshold: number;
                drag: import("@pterror/interact-behavior/drag").i53;
                asked: import("@pterror/interact-behavior/drag").i53;
                dropped: import("@pterror/interact-behavior/drag").i53;
                last: import("@pterror/interact-behavior/drag").i53;
                failed: string | null;
            }>;
            order: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        type: 'reorder';
                        item: import("@pterror/interact-behavior/apply-order").ItemId;
                        target: import("@pterror/interact-behavior/apply-order").ItemId;
                        after: boolean;
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
            chosen: import("@pterror/interact-behavior/optimistic").OptimisticState<import("@pterror/interact-behavior/range-selection").IntervalOp>;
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
            count: import("@pterror/interact-widgets/full-listbox").i53;
            selected: readonly Readonly<{
                selected: boolean;
                from: import("@pterror/interact-behavior/range-selection").ItemId | null;
                to: import("@pterror/interact-behavior/range-selection").ItemId | null;
            }>[];
            layout: Readonly<{
                height: number;
            }>;
            start: number;
            end: number;
            width: number;
            pressStart: number;
            anchor: import("@pterror/interact-behavior/view").ItemId | null;
            follows: readonly boolean[];
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/full-listbox").FullListboxCommand>[];
            focus: import("@pterror/interact-behavior/view").Ref | null;
            now: number;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/full-listbox").i53;
            told: Readonly<{
                tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
                drawn: readonly import("@pterror/interact-behavior/view").ItemId[];
            }>;
        }>, import("@pterror/interact-widgets/full-listbox").FullListboxEffect>;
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
            reorder: Readonly<{
                asked: import("@pterror/interact-behavior/reorder").i53;
                move: import("@pterror/interact-behavior/reorder").Queued | null;
                part: import("@pterror/interact-behavior/reorder").ItemId | null;
                last: import("@pterror/interact-behavior/reorder").i53;
                queue: readonly import("@pterror/interact-behavior/reorder").Queued[];
                failed: string | null;
            }>;
            drag: Readonly<{
                phase: import("@pterror/interact-behavior/drag").DragPhase;
                pointer: import("@pterror/interact-behavior/drag").i32;
                item: import("@pterror/interact-behavior/drag").ItemId | null;
                from: import("@pterror/interact-behavior/drag").Point | null;
                point: import("@pterror/interact-behavior/drag").Point | null;
                landing: Readonly<{
                    target: import("@pterror/interact-behavior/half-gap").ItemId;
                    after: boolean;
                }> | null;
                threshold: number;
                drag: import("@pterror/interact-behavior/drag").i53;
                asked: import("@pterror/interact-behavior/drag").i53;
                dropped: import("@pterror/interact-behavior/drag").i53;
                last: import("@pterror/interact-behavior/drag").i53;
                failed: string | null;
            }>;
            order: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        type: 'reorder';
                        item: import("@pterror/interact-behavior/apply-order").ItemId;
                        target: import("@pterror/interact-behavior/apply-order").ItemId;
                        after: boolean;
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
            chosen: import("@pterror/interact-behavior/optimistic").OptimisticState<import("@pterror/interact-behavior/range-selection").IntervalOp>;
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
            count: import("@pterror/interact-widgets/full-listbox").i53;
            selected: readonly Readonly<{
                selected: boolean;
                from: import("@pterror/interact-behavior/range-selection").ItemId | null;
                to: import("@pterror/interact-behavior/range-selection").ItemId | null;
            }>[];
            layout: Readonly<{
                height: number;
            }>;
            start: number;
            end: number;
            width: number;
            pressStart: number;
            anchor: import("@pterror/interact-behavior/view").ItemId | null;
            follows: readonly boolean[];
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/full-listbox").FullListboxCommand>[];
            focus: import("@pterror/interact-behavior/view").Ref | null;
            now: number;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/full-listbox").i53;
            told: Readonly<{
                tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
                drawn: readonly import("@pterror/interact-behavior/view").ItemId[];
            }>;
        }>, input: import("@pterror/interact-widgets/full-listbox").FullListboxInput<Readonly<{
            items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
            labels: readonly string[];
            texts: readonly string[];
            disabled: readonly boolean[];
            groups: readonly string[];
            ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
            unique: boolean;
            moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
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
            reorder: Readonly<{
                asked: import("@pterror/interact-behavior/reorder").i53;
                move: import("@pterror/interact-behavior/reorder").Queued | null;
                part: import("@pterror/interact-behavior/reorder").ItemId | null;
                last: import("@pterror/interact-behavior/reorder").i53;
                queue: readonly import("@pterror/interact-behavior/reorder").Queued[];
                failed: string | null;
            }>;
            drag: Readonly<{
                phase: import("@pterror/interact-behavior/drag").DragPhase;
                pointer: import("@pterror/interact-behavior/drag").i32;
                item: import("@pterror/interact-behavior/drag").ItemId | null;
                from: import("@pterror/interact-behavior/drag").Point | null;
                point: import("@pterror/interact-behavior/drag").Point | null;
                landing: Readonly<{
                    target: import("@pterror/interact-behavior/half-gap").ItemId;
                    after: boolean;
                }> | null;
                threshold: number;
                drag: import("@pterror/interact-behavior/drag").i53;
                asked: import("@pterror/interact-behavior/drag").i53;
                dropped: import("@pterror/interact-behavior/drag").i53;
                last: import("@pterror/interact-behavior/drag").i53;
                failed: string | null;
            }>;
            order: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        type: 'reorder';
                        item: import("@pterror/interact-behavior/apply-order").ItemId;
                        target: import("@pterror/interact-behavior/apply-order").ItemId;
                        after: boolean;
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
            chosen: import("@pterror/interact-behavior/optimistic").OptimisticState<import("@pterror/interact-behavior/range-selection").IntervalOp>;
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
            count: import("@pterror/interact-widgets/full-listbox").i53;
            selected: readonly Readonly<{
                selected: boolean;
                from: import("@pterror/interact-behavior/range-selection").ItemId | null;
                to: import("@pterror/interact-behavior/range-selection").ItemId | null;
            }>[];
            layout: Readonly<{
                height: number;
            }>;
            start: number;
            end: number;
            width: number;
            pressStart: number;
            anchor: import("@pterror/interact-behavior/view").ItemId | null;
            follows: readonly boolean[];
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/full-listbox").FullListboxCommand>[];
            focus: import("@pterror/interact-behavior/view").Ref | null;
            now: number;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/full-listbox").i53;
            told: Readonly<{
                tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
                drawn: readonly import("@pterror/interact-behavior/view").ItemId[];
            }>;
        }>, import("@pterror/interact-widgets/full-listbox").FullListboxEffect>;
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
            reorder: Readonly<{
                asked: import("@pterror/interact-behavior/reorder").i53;
                move: import("@pterror/interact-behavior/reorder").Queued | null;
                part: import("@pterror/interact-behavior/reorder").ItemId | null;
                last: import("@pterror/interact-behavior/reorder").i53;
                queue: readonly import("@pterror/interact-behavior/reorder").Queued[];
                failed: string | null;
            }>;
            drag: Readonly<{
                phase: import("@pterror/interact-behavior/drag").DragPhase;
                pointer: import("@pterror/interact-behavior/drag").i32;
                item: import("@pterror/interact-behavior/drag").ItemId | null;
                from: import("@pterror/interact-behavior/drag").Point | null;
                point: import("@pterror/interact-behavior/drag").Point | null;
                landing: Readonly<{
                    target: import("@pterror/interact-behavior/half-gap").ItemId;
                    after: boolean;
                }> | null;
                threshold: number;
                drag: import("@pterror/interact-behavior/drag").i53;
                asked: import("@pterror/interact-behavior/drag").i53;
                dropped: import("@pterror/interact-behavior/drag").i53;
                last: import("@pterror/interact-behavior/drag").i53;
                failed: string | null;
            }>;
            order: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        type: 'reorder';
                        item: import("@pterror/interact-behavior/apply-order").ItemId;
                        target: import("@pterror/interact-behavior/apply-order").ItemId;
                        after: boolean;
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
            chosen: import("@pterror/interact-behavior/optimistic").OptimisticState<import("@pterror/interact-behavior/range-selection").IntervalOp>;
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
            count: import("@pterror/interact-widgets/full-listbox").i53;
            selected: readonly Readonly<{
                selected: boolean;
                from: import("@pterror/interact-behavior/range-selection").ItemId | null;
                to: import("@pterror/interact-behavior/range-selection").ItemId | null;
            }>[];
            layout: Readonly<{
                height: number;
            }>;
            start: number;
            end: number;
            width: number;
            pressStart: number;
            anchor: import("@pterror/interact-behavior/view").ItemId | null;
            follows: readonly boolean[];
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/full-listbox").FullListboxCommand>[];
            focus: import("@pterror/interact-behavior/view").Ref | null;
            now: number;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/full-listbox").i53;
            told: Readonly<{
                tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
                drawn: readonly import("@pterror/interact-behavior/view").ItemId[];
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
            count: import("@pterror/interact-widgets/full-listbox").i53;
            selected: readonly Readonly<{
                selected: boolean;
                from: import("@pterror/interact-behavior/range-selection").ItemId | null;
                to: import("@pterror/interact-behavior/range-selection").ItemId | null;
            }>[];
            active: import("@pterror/interact-behavior/view").ItemId | null;
            layout: Readonly<{
                height: number;
            }>;
            start: number;
            end: number;
            width: number;
            overscan: import("@pterror/interact-widgets/full-listbox").i53;
            pause: number;
            threshold: number;
            label: string | null;
            groupLabels: Readonly<Record<string, string>>;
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
            reorder: Readonly<{
                asked: import("@pterror/interact-behavior/reorder").i53;
                move: import("@pterror/interact-behavior/reorder").Queued | null;
                part: import("@pterror/interact-behavior/reorder").ItemId | null;
                last: import("@pterror/interact-behavior/reorder").i53;
                queue: readonly import("@pterror/interact-behavior/reorder").Queued[];
                failed: string | null;
            }>;
            drag: Readonly<{
                phase: import("@pterror/interact-behavior/drag").DragPhase;
                pointer: import("@pterror/interact-behavior/drag").i32;
                item: import("@pterror/interact-behavior/drag").ItemId | null;
                from: import("@pterror/interact-behavior/drag").Point | null;
                point: import("@pterror/interact-behavior/drag").Point | null;
                landing: Readonly<{
                    target: import("@pterror/interact-behavior/half-gap").ItemId;
                    after: boolean;
                }> | null;
                threshold: number;
                drag: import("@pterror/interact-behavior/drag").i53;
                asked: import("@pterror/interact-behavior/drag").i53;
                dropped: import("@pterror/interact-behavior/drag").i53;
                last: import("@pterror/interact-behavior/drag").i53;
                failed: string | null;
            }>;
            order: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        type: 'reorder';
                        item: import("@pterror/interact-behavior/apply-order").ItemId;
                        target: import("@pterror/interact-behavior/apply-order").ItemId;
                        after: boolean;
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
            chosen: import("@pterror/interact-behavior/optimistic").OptimisticState<import("@pterror/interact-behavior/range-selection").IntervalOp>;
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
            count: import("@pterror/interact-widgets/full-listbox").i53;
            selected: readonly Readonly<{
                selected: boolean;
                from: import("@pterror/interact-behavior/range-selection").ItemId | null;
                to: import("@pterror/interact-behavior/range-selection").ItemId | null;
            }>[];
            layout: Readonly<{
                height: number;
            }>;
            start: number;
            end: number;
            width: number;
            pressStart: number;
            anchor: import("@pterror/interact-behavior/view").ItemId | null;
            follows: readonly boolean[];
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/full-listbox").FullListboxCommand>[];
            focus: import("@pterror/interact-behavior/view").Ref | null;
            now: number;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/full-listbox").i53;
            told: Readonly<{
                tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
                drawn: readonly import("@pterror/interact-behavior/view").ItemId[];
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
            reorder: Readonly<{
                asked: import("@pterror/interact-behavior/reorder").i53;
                move: import("@pterror/interact-behavior/reorder").Queued | null;
                part: import("@pterror/interact-behavior/reorder").ItemId | null;
                last: import("@pterror/interact-behavior/reorder").i53;
                queue: readonly import("@pterror/interact-behavior/reorder").Queued[];
                failed: string | null;
            }>;
            drag: Readonly<{
                phase: import("@pterror/interact-behavior/drag").DragPhase;
                pointer: import("@pterror/interact-behavior/drag").i32;
                item: import("@pterror/interact-behavior/drag").ItemId | null;
                from: import("@pterror/interact-behavior/drag").Point | null;
                point: import("@pterror/interact-behavior/drag").Point | null;
                landing: Readonly<{
                    target: import("@pterror/interact-behavior/half-gap").ItemId;
                    after: boolean;
                }> | null;
                threshold: number;
                drag: import("@pterror/interact-behavior/drag").i53;
                asked: import("@pterror/interact-behavior/drag").i53;
                dropped: import("@pterror/interact-behavior/drag").i53;
                last: import("@pterror/interact-behavior/drag").i53;
                failed: string | null;
            }>;
            order: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        type: 'reorder';
                        item: import("@pterror/interact-behavior/apply-order").ItemId;
                        target: import("@pterror/interact-behavior/apply-order").ItemId;
                        after: boolean;
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
            chosen: import("@pterror/interact-behavior/optimistic").OptimisticState<import("@pterror/interact-behavior/range-selection").IntervalOp>;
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
            count: import("@pterror/interact-widgets/full-listbox").i53;
            selected: readonly Readonly<{
                selected: boolean;
                from: import("@pterror/interact-behavior/range-selection").ItemId | null;
                to: import("@pterror/interact-behavior/range-selection").ItemId | null;
            }>[];
            layout: Readonly<{
                height: number;
            }>;
            start: number;
            end: number;
            width: number;
            pressStart: number;
            anchor: import("@pterror/interact-behavior/view").ItemId | null;
            follows: readonly boolean[];
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/full-listbox").FullListboxCommand>[];
            focus: import("@pterror/interact-behavior/view").Ref | null;
            now: number;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/full-listbox").i53;
            told: Readonly<{
                tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
                drawn: readonly import("@pterror/interact-behavior/view").ItemId[];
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
            reorder: Readonly<{
                asked: import("@pterror/interact-behavior/reorder").i53;
                move: import("@pterror/interact-behavior/reorder").Queued | null;
                part: import("@pterror/interact-behavior/reorder").ItemId | null;
                last: import("@pterror/interact-behavior/reorder").i53;
                queue: readonly import("@pterror/interact-behavior/reorder").Queued[];
                failed: string | null;
            }>;
            drag: Readonly<{
                phase: import("@pterror/interact-behavior/drag").DragPhase;
                pointer: import("@pterror/interact-behavior/drag").i32;
                item: import("@pterror/interact-behavior/drag").ItemId | null;
                from: import("@pterror/interact-behavior/drag").Point | null;
                point: import("@pterror/interact-behavior/drag").Point | null;
                landing: Readonly<{
                    target: import("@pterror/interact-behavior/half-gap").ItemId;
                    after: boolean;
                }> | null;
                threshold: number;
                drag: import("@pterror/interact-behavior/drag").i53;
                asked: import("@pterror/interact-behavior/drag").i53;
                dropped: import("@pterror/interact-behavior/drag").i53;
                last: import("@pterror/interact-behavior/drag").i53;
                failed: string | null;
            }>;
            order: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        type: 'reorder';
                        item: import("@pterror/interact-behavior/apply-order").ItemId;
                        target: import("@pterror/interact-behavior/apply-order").ItemId;
                        after: boolean;
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
            chosen: import("@pterror/interact-behavior/optimistic").OptimisticState<import("@pterror/interact-behavior/range-selection").IntervalOp>;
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
            count: import("@pterror/interact-widgets/full-listbox").i53;
            selected: readonly Readonly<{
                selected: boolean;
                from: import("@pterror/interact-behavior/range-selection").ItemId | null;
                to: import("@pterror/interact-behavior/range-selection").ItemId | null;
            }>[];
            layout: Readonly<{
                height: number;
            }>;
            start: number;
            end: number;
            width: number;
            pressStart: number;
            anchor: import("@pterror/interact-behavior/view").ItemId | null;
            follows: readonly boolean[];
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/full-listbox").FullListboxCommand>[];
            focus: import("@pterror/interact-behavior/view").Ref | null;
            now: number;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/full-listbox").i53;
            told: Readonly<{
                tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
                drawn: readonly import("@pterror/interact-behavior/view").ItemId[];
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
            reorder: Readonly<{
                asked: import("@pterror/interact-behavior/reorder").i53;
                move: import("@pterror/interact-behavior/reorder").Queued | null;
                part: import("@pterror/interact-behavior/reorder").ItemId | null;
                last: import("@pterror/interact-behavior/reorder").i53;
                queue: readonly import("@pterror/interact-behavior/reorder").Queued[];
                failed: string | null;
            }>;
            drag: Readonly<{
                phase: import("@pterror/interact-behavior/drag").DragPhase;
                pointer: import("@pterror/interact-behavior/drag").i32;
                item: import("@pterror/interact-behavior/drag").ItemId | null;
                from: import("@pterror/interact-behavior/drag").Point | null;
                point: import("@pterror/interact-behavior/drag").Point | null;
                landing: Readonly<{
                    target: import("@pterror/interact-behavior/half-gap").ItemId;
                    after: boolean;
                }> | null;
                threshold: number;
                drag: import("@pterror/interact-behavior/drag").i53;
                asked: import("@pterror/interact-behavior/drag").i53;
                dropped: import("@pterror/interact-behavior/drag").i53;
                last: import("@pterror/interact-behavior/drag").i53;
                failed: string | null;
            }>;
            order: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        type: 'reorder';
                        item: import("@pterror/interact-behavior/apply-order").ItemId;
                        target: import("@pterror/interact-behavior/apply-order").ItemId;
                        after: boolean;
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
            chosen: import("@pterror/interact-behavior/optimistic").OptimisticState<import("@pterror/interact-behavior/range-selection").IntervalOp>;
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
            count: import("@pterror/interact-widgets/full-listbox").i53;
            selected: readonly Readonly<{
                selected: boolean;
                from: import("@pterror/interact-behavior/range-selection").ItemId | null;
                to: import("@pterror/interact-behavior/range-selection").ItemId | null;
            }>[];
            layout: Readonly<{
                height: number;
            }>;
            start: number;
            end: number;
            width: number;
            pressStart: number;
            anchor: import("@pterror/interact-behavior/view").ItemId | null;
            follows: readonly boolean[];
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/full-listbox").FullListboxCommand>[];
            focus: import("@pterror/interact-behavior/view").Ref | null;
            now: number;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/full-listbox").i53;
            told: Readonly<{
                tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
                drawn: readonly import("@pterror/interact-behavior/view").ItemId[];
            }>;
        }>, item: import("@pterror/interact-behavior/view").ItemId) => boolean | null;
        order: (state: Readonly<{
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
            reorder: Readonly<{
                asked: import("@pterror/interact-behavior/reorder").i53;
                move: import("@pterror/interact-behavior/reorder").Queued | null;
                part: import("@pterror/interact-behavior/reorder").ItemId | null;
                last: import("@pterror/interact-behavior/reorder").i53;
                queue: readonly import("@pterror/interact-behavior/reorder").Queued[];
                failed: string | null;
            }>;
            drag: Readonly<{
                phase: import("@pterror/interact-behavior/drag").DragPhase;
                pointer: import("@pterror/interact-behavior/drag").i32;
                item: import("@pterror/interact-behavior/drag").ItemId | null;
                from: import("@pterror/interact-behavior/drag").Point | null;
                point: import("@pterror/interact-behavior/drag").Point | null;
                landing: Readonly<{
                    target: import("@pterror/interact-behavior/half-gap").ItemId;
                    after: boolean;
                }> | null;
                threshold: number;
                drag: import("@pterror/interact-behavior/drag").i53;
                asked: import("@pterror/interact-behavior/drag").i53;
                dropped: import("@pterror/interact-behavior/drag").i53;
                last: import("@pterror/interact-behavior/drag").i53;
                failed: string | null;
            }>;
            order: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        type: 'reorder';
                        item: import("@pterror/interact-behavior/apply-order").ItemId;
                        target: import("@pterror/interact-behavior/apply-order").ItemId;
                        after: boolean;
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
            chosen: import("@pterror/interact-behavior/optimistic").OptimisticState<import("@pterror/interact-behavior/range-selection").IntervalOp>;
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
            count: import("@pterror/interact-widgets/full-listbox").i53;
            selected: readonly Readonly<{
                selected: boolean;
                from: import("@pterror/interact-behavior/range-selection").ItemId | null;
                to: import("@pterror/interact-behavior/range-selection").ItemId | null;
            }>[];
            layout: Readonly<{
                height: number;
            }>;
            start: number;
            end: number;
            width: number;
            pressStart: number;
            anchor: import("@pterror/interact-behavior/view").ItemId | null;
            follows: readonly boolean[];
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/full-listbox").FullListboxCommand>[];
            focus: import("@pterror/interact-behavior/view").Ref | null;
            now: number;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/full-listbox").i53;
            told: Readonly<{
                tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
                drawn: readonly import("@pterror/interact-behavior/view").ItemId[];
            }>;
        }>) => Readonly<{
            items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
            labels: readonly string[];
            texts: readonly string[];
            disabled: readonly boolean[];
            groups: readonly string[];
            ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
            unique: boolean;
            moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
        }>;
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
            reorder: Readonly<{
                asked: import("@pterror/interact-behavior/reorder").i53;
                move: import("@pterror/interact-behavior/reorder").Queued | null;
                part: import("@pterror/interact-behavior/reorder").ItemId | null;
                last: import("@pterror/interact-behavior/reorder").i53;
                queue: readonly import("@pterror/interact-behavior/reorder").Queued[];
                failed: string | null;
            }>;
            drag: Readonly<{
                phase: import("@pterror/interact-behavior/drag").DragPhase;
                pointer: import("@pterror/interact-behavior/drag").i32;
                item: import("@pterror/interact-behavior/drag").ItemId | null;
                from: import("@pterror/interact-behavior/drag").Point | null;
                point: import("@pterror/interact-behavior/drag").Point | null;
                landing: Readonly<{
                    target: import("@pterror/interact-behavior/half-gap").ItemId;
                    after: boolean;
                }> | null;
                threshold: number;
                drag: import("@pterror/interact-behavior/drag").i53;
                asked: import("@pterror/interact-behavior/drag").i53;
                dropped: import("@pterror/interact-behavior/drag").i53;
                last: import("@pterror/interact-behavior/drag").i53;
                failed: string | null;
            }>;
            order: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        type: 'reorder';
                        item: import("@pterror/interact-behavior/apply-order").ItemId;
                        target: import("@pterror/interact-behavior/apply-order").ItemId;
                        after: boolean;
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
            chosen: import("@pterror/interact-behavior/optimistic").OptimisticState<import("@pterror/interact-behavior/range-selection").IntervalOp>;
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
            count: import("@pterror/interact-widgets/full-listbox").i53;
            selected: readonly Readonly<{
                selected: boolean;
                from: import("@pterror/interact-behavior/range-selection").ItemId | null;
                to: import("@pterror/interact-behavior/range-selection").ItemId | null;
            }>[];
            layout: Readonly<{
                height: number;
            }>;
            start: number;
            end: number;
            width: number;
            pressStart: number;
            anchor: import("@pterror/interact-behavior/view").ItemId | null;
            follows: readonly boolean[];
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/full-listbox").FullListboxCommand>[];
            focus: import("@pterror/interact-behavior/view").Ref | null;
            now: number;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/full-listbox").i53;
            told: Readonly<{
                tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
                drawn: readonly import("@pterror/interact-behavior/view").ItemId[];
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
            reorder: Readonly<{
                asked: import("@pterror/interact-behavior/reorder").i53;
                move: import("@pterror/interact-behavior/reorder").Queued | null;
                part: import("@pterror/interact-behavior/reorder").ItemId | null;
                last: import("@pterror/interact-behavior/reorder").i53;
                queue: readonly import("@pterror/interact-behavior/reorder").Queued[];
                failed: string | null;
            }>;
            drag: Readonly<{
                phase: import("@pterror/interact-behavior/drag").DragPhase;
                pointer: import("@pterror/interact-behavior/drag").i32;
                item: import("@pterror/interact-behavior/drag").ItemId | null;
                from: import("@pterror/interact-behavior/drag").Point | null;
                point: import("@pterror/interact-behavior/drag").Point | null;
                landing: Readonly<{
                    target: import("@pterror/interact-behavior/half-gap").ItemId;
                    after: boolean;
                }> | null;
                threshold: number;
                drag: import("@pterror/interact-behavior/drag").i53;
                asked: import("@pterror/interact-behavior/drag").i53;
                dropped: import("@pterror/interact-behavior/drag").i53;
                last: import("@pterror/interact-behavior/drag").i53;
                failed: string | null;
            }>;
            order: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        type: 'reorder';
                        item: import("@pterror/interact-behavior/apply-order").ItemId;
                        target: import("@pterror/interact-behavior/apply-order").ItemId;
                        after: boolean;
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
            chosen: import("@pterror/interact-behavior/optimistic").OptimisticState<import("@pterror/interact-behavior/range-selection").IntervalOp>;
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
            count: import("@pterror/interact-widgets/full-listbox").i53;
            selected: readonly Readonly<{
                selected: boolean;
                from: import("@pterror/interact-behavior/range-selection").ItemId | null;
                to: import("@pterror/interact-behavior/range-selection").ItemId | null;
            }>[];
            layout: Readonly<{
                height: number;
            }>;
            start: number;
            end: number;
            width: number;
            pressStart: number;
            anchor: import("@pterror/interact-behavior/view").ItemId | null;
            follows: readonly boolean[];
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/full-listbox").FullListboxCommand>[];
            focus: import("@pterror/interact-behavior/view").Ref | null;
            now: number;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/full-listbox").i53;
            told: Readonly<{
                tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
                drawn: readonly import("@pterror/interact-behavior/view").ItemId[];
            }>;
        }>) => boolean;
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
        count: import("@pterror/interact-widgets/full-listbox").i53;
        selected: readonly Readonly<{
            selected: boolean;
            from: import("@pterror/interact-behavior/range-selection").ItemId | null;
            to: import("@pterror/interact-behavior/range-selection").ItemId | null;
        }>[];
        active: import("@pterror/interact-behavior/view").ItemId | null;
        layout: Readonly<{
            height: number;
        }>;
        start: number;
        end: number;
        width: number;
        overscan: import("@pterror/interact-widgets/full-listbox").i53;
        pause: number;
        threshold: number;
        label: string | null;
        groupLabels: Readonly<Record<string, string>>;
    }>, host: Readonly<{
        view: (view: import("@pterror/interact-behavior/view").View) => void;
        effect: (effect: unknown) => void;
        implementations: Readonly<{
            [question: string]: import("@pterror/interact-behavior/host").Implementation<import("@pterror/interact-widgets/full-listbox-component").Input>;
        }>;
        tables: readonly Readonly<{
            scope: string;
            bindings: readonly import("@pterror/interact-widgets/listbox-bindings").ListboxBinding<import("@pterror/interact-widgets/full-listbox").FullListboxCommand>[];
        }>[] | undefined;
        now: () => number;
        schedule: (at: number, run: () => void) => () => void;
        mac: boolean;
    }>) => Readonly<{
        input: (input: import("@pterror/interact-dom/input").DomInput) => boolean;
        send: (input: import("@pterror/interact-widgets/full-listbox-component").Input) => void;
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
            count: import("@pterror/interact-widgets/full-listbox").i53;
            selected: readonly Readonly<{
                selected: boolean;
                from: import("@pterror/interact-behavior/range-selection").ItemId | null;
                to: import("@pterror/interact-behavior/range-selection").ItemId | null;
            }>[];
            active: import("@pterror/interact-behavior/view").ItemId | null;
            layout: Readonly<{
                height: number;
            }>;
            start: number;
            end: number;
            width: number;
            overscan: import("@pterror/interact-widgets/full-listbox").i53;
            pause: number;
            threshold: number;
            label: string | null;
            groupLabels: Readonly<Record<string, string>>;
        }>) => void;
        stop: () => void;
    }>;
}>;
export type FullListboxProps = PropsOf<typeof ready>;
export type FullListboxElement = ElementOf<typeof ready>;
/**
 * The listbox of the WAI-ARIA APG (https://www.w3.org/WAI/ARIA/apg/patterns/listbox/) with every feature: any number of
 * options selected, with typeahead, range selection, windowing, and reordering by keys and by drag. Its options are drawn by
 * the host, by default as their identities. `items` is the options' identities in order, which a reorder
 * changes, and `selected` the selection, as intervals; each is the app's when its prop is given (a change is told to
 * the app, which settles it), and the component's own otherwise, starting from `defaultItems` or `defaultSelected`.
 *
 * As a custom element (`<interact-full-listbox>`): each prop is a property, and those an attribute can give an
 * attribute too, in kebab case. `items` and `selected` hold the value now, and a change to one is a cancelable
 * `itemschange` or `selectedchange` event (`detail.value` the value after it), which the property takes unless the
 * event is canceled. It draws in a shadow root of its own, or into itself with the `light` attribute; server HTML
 * (`fullListboxHTML`) is hydrated where it draws.
 * @returns {new () => FullListboxElement} The element's class, made anew each call, for the app to define
 */
declare function fullListboxElement(): new () => FullListboxElement;
/**
 * Defines the element in a registry (by default the page's), under a tag (by default `interact-full-listbox`), unless the
 * registry has that tag already
 * @param {CustomElementRegistry} [registry] - The registry
 * @param {string} [tag] - The tag
 * @returns {void}
 */
declare function defineFullListbox(registry?: CustomElementRegistry, tag?: string): void;
/**
 * The element as a server renders it, from its props: its tag, its attributes (its `id`, `light`, and the props an
 * attribute gives), and its drawing, in a declarative shadow root unless it is in light DOM. The client gives the
 * element the same props, setting those no attribute gives as properties before the element is defined
 * @param {FullListboxProps} props - Its props
 * @param {ServerOptions} [options] - How it is rendered
 * @returns {string} The HTML
 */
declare function fullListboxHTML(props: FullListboxProps, options?: ServerOptions): string;
export { defineFullListbox, fullListboxElement, fullListboxHTML };
