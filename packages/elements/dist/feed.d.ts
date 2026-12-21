import type { ElementOf, PropsOf, ServerOptions } from './ready.js';
/** @import { ElementOf, PropsOf, ServerOptions } from './ready.js' */
declare const ready: Readonly<{
    description: Readonly<{
        widget: (implementations: Readonly<{
            pages: ((collection: Readonly<{
                items: readonly Readonly<{
                    item: import("@pterror/interact-behavior/view").ItemId;
                    label: string;
                }>[];
                size: import("@pterror/interact-behavior/array-pages").i53;
            }>, from: import("@pterror/interact-behavior/cursor-pages").Cursor | null, count: import("@pterror/interact-widgets/feed").i53) => readonly Readonly<{
                cursor: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                items: readonly Readonly<{
                    item: import("@pterror/interact-behavior/view").ItemId;
                    label: string;
                }>[];
                next: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
            }>[]) | null;
            itemsAt: ((shown: import("@pterror/interact-behavior/indexed-items").IndexedItems, from: import("@pterror/interact-widgets/feed").i53, to: import("@pterror/interact-widgets/feed").i53) => readonly import("@pterror/interact-behavior/view").ItemId[]) | null;
            locate: ((shown: import("@pterror/interact-behavior/indexed-items").IndexedItems, item: import("@pterror/interact-behavior/view").ItemId) => import("@pterror/interact-widgets/feed").i53 | null) | null;
            layout: Readonly<{
                ranksIn: (layout: Readonly<{
                    estimate: number;
                    measured: readonly import("@pterror/interact-behavior/measured-rows").Measured[];
                }>, start: number, end: number, count: import("@pterror/interact-widgets/listbox-windowing").i53) => Readonly<{
                    from: import("@pterror/interact-widgets/listbox-windowing").i53;
                    to: import("@pterror/interact-widgets/listbox-windowing").i53;
                }>;
                place: (layout: Readonly<{
                    estimate: number;
                    measured: readonly import("@pterror/interact-behavior/measured-rows").Measured[];
                }>, rank: import("@pterror/interact-widgets/listbox-windowing").i53) => Readonly<{
                    x: number;
                    y: number;
                    width: number | null;
                    height: number | null;
                }>;
                extent: (layout: Readonly<{
                    estimate: number;
                    measured: readonly import("@pterror/interact-behavior/measured-rows").Measured[];
                }>, count: import("@pterror/interact-widgets/listbox-windowing").i53) => Readonly<{
                    height: number;
                }>;
            }> & Readonly<{
                measure: (layout: Readonly<{
                    estimate: number;
                    measured: readonly import("@pterror/interact-behavior/measured-rows").Measured[];
                }>, item: import("@pterror/interact-behavior/view").ItemId, rank: import("@pterror/interact-widgets/feed").i53, height: number) => Readonly<{
                    estimate: number;
                    measured: readonly import("@pterror/interact-behavior/measured-rows").Measured[];
                }>;
            }>;
        }>) => Readonly<{
            init: (params: Readonly<{
                collection: Readonly<{
                    items: readonly Readonly<{
                        item: import("@pterror/interact-behavior/view").ItemId;
                        label: string;
                    }>[];
                    size: import("@pterror/interact-behavior/array-pages").i53;
                }>;
                active: import("@pterror/interact-behavior/view").ItemId | null;
                layout: Readonly<{
                    estimate: number;
                    measured: readonly import("@pterror/interact-behavior/measured-rows").Measured[];
                }>;
                start: number;
                end: number;
                width: number;
                overscan: import("@pterror/interact-widgets/feed").i53;
                label: string | null;
                titled: boolean;
            }>) => import("@pterror/interact-widgets/routes").Result<Readonly<{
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
                pages: Readonly<{
                    pages: readonly Readonly<{
                        cursor: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                        items: readonly Readonly<{
                            item: import("@pterror/interact-behavior/view").ItemId;
                            label: string;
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
                            item: import("@pterror/interact-behavior/view").ItemId;
                            label: string;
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
                collection: Readonly<{
                    items: readonly Readonly<{
                        item: import("@pterror/interact-behavior/view").ItemId;
                        label: string;
                    }>[];
                    size: import("@pterror/interact-behavior/array-pages").i53;
                }>;
                articles: readonly Readonly<{
                    item: import("@pterror/interact-behavior/view").ItemId;
                    label: string;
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
                runs: readonly never[];
                count: import("@pterror/interact-widgets/feed").i53;
                layout: Readonly<{
                    estimate: number;
                    measured: readonly import("@pterror/interact-behavior/measured-rows").Measured[];
                }>;
                start: number;
                end: number;
                width: number;
                active: import("@pterror/interact-behavior/view").ItemId | null;
                owed: boolean;
                focus: import("@pterror/interact-behavior/view").Ref | null;
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/feed").i53;
                told: Readonly<{
                    tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                    ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
                }>;
            }>, import("@pterror/interact-widgets/feed").FeedEffect>;
            step: (state: Readonly<{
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
                pages: Readonly<{
                    pages: readonly Readonly<{
                        cursor: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                        items: readonly Readonly<{
                            item: import("@pterror/interact-behavior/view").ItemId;
                            label: string;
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
                            item: import("@pterror/interact-behavior/view").ItemId;
                            label: string;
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
                collection: Readonly<{
                    items: readonly Readonly<{
                        item: import("@pterror/interact-behavior/view").ItemId;
                        label: string;
                    }>[];
                    size: import("@pterror/interact-behavior/array-pages").i53;
                }>;
                articles: readonly Readonly<{
                    item: import("@pterror/interact-behavior/view").ItemId;
                    label: string;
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
                runs: readonly never[];
                count: import("@pterror/interact-widgets/feed").i53;
                layout: Readonly<{
                    estimate: number;
                    measured: readonly import("@pterror/interact-behavior/measured-rows").Measured[];
                }>;
                start: number;
                end: number;
                width: number;
                active: import("@pterror/interact-behavior/view").ItemId | null;
                owed: boolean;
                focus: import("@pterror/interact-behavior/view").Ref | null;
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/feed").i53;
                told: Readonly<{
                    tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                    ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
                }>;
            }>, input: import("@pterror/interact-widgets/feed").FeedInput<Readonly<{
                items: readonly Readonly<{
                    item: import("@pterror/interact-behavior/view").ItemId;
                    label: string;
                }>[];
                size: import("@pterror/interact-behavior/array-pages").i53;
            }>, Readonly<{
                estimate: number;
                measured: readonly import("@pterror/interact-behavior/measured-rows").Measured[];
            }>>) => import("@pterror/interact-widgets/routes").Result<Readonly<{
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
                pages: Readonly<{
                    pages: readonly Readonly<{
                        cursor: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                        items: readonly Readonly<{
                            item: import("@pterror/interact-behavior/view").ItemId;
                            label: string;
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
                            item: import("@pterror/interact-behavior/view").ItemId;
                            label: string;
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
                collection: Readonly<{
                    items: readonly Readonly<{
                        item: import("@pterror/interact-behavior/view").ItemId;
                        label: string;
                    }>[];
                    size: import("@pterror/interact-behavior/array-pages").i53;
                }>;
                articles: readonly Readonly<{
                    item: import("@pterror/interact-behavior/view").ItemId;
                    label: string;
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
                runs: readonly never[];
                count: import("@pterror/interact-widgets/feed").i53;
                layout: Readonly<{
                    estimate: number;
                    measured: readonly import("@pterror/interact-behavior/measured-rows").Measured[];
                }>;
                start: number;
                end: number;
                width: number;
                active: import("@pterror/interact-behavior/view").ItemId | null;
                owed: boolean;
                focus: import("@pterror/interact-behavior/view").Ref | null;
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/feed").i53;
                told: Readonly<{
                    tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                    ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
                }>;
            }>, import("@pterror/interact-widgets/feed").FeedEffect>;
            view: (state: Readonly<{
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
                pages: Readonly<{
                    pages: readonly Readonly<{
                        cursor: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                        items: readonly Readonly<{
                            item: import("@pterror/interact-behavior/view").ItemId;
                            label: string;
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
                            item: import("@pterror/interact-behavior/view").ItemId;
                            label: string;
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
                collection: Readonly<{
                    items: readonly Readonly<{
                        item: import("@pterror/interact-behavior/view").ItemId;
                        label: string;
                    }>[];
                    size: import("@pterror/interact-behavior/array-pages").i53;
                }>;
                articles: readonly Readonly<{
                    item: import("@pterror/interact-behavior/view").ItemId;
                    label: string;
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
                runs: readonly never[];
                count: import("@pterror/interact-widgets/feed").i53;
                layout: Readonly<{
                    estimate: number;
                    measured: readonly import("@pterror/interact-behavior/measured-rows").Measured[];
                }>;
                start: number;
                end: number;
                width: number;
                active: import("@pterror/interact-behavior/view").ItemId | null;
                owed: boolean;
                focus: import("@pterror/interact-behavior/view").Ref | null;
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/feed").i53;
                told: Readonly<{
                    tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                    ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
                }>;
            }>, params: Readonly<{
                collection: Readonly<{
                    items: readonly Readonly<{
                        item: import("@pterror/interact-behavior/view").ItemId;
                        label: string;
                    }>[];
                    size: import("@pterror/interact-behavior/array-pages").i53;
                }>;
                active: import("@pterror/interact-behavior/view").ItemId | null;
                layout: Readonly<{
                    estimate: number;
                    measured: readonly import("@pterror/interact-behavior/measured-rows").Measured[];
                }>;
                start: number;
                end: number;
                width: number;
                overscan: import("@pterror/interact-widgets/feed").i53;
                label: string | null;
                titled: boolean;
            }>) => Readonly<{
                root: import("@pterror/interact-behavior/view").Part;
                focus: import("@pterror/interact-behavior/view").Ref | null;
                reveal: import("@pterror/interact-behavior/view").Ref | null;
            }>;
            active: (state: Readonly<{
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
                pages: Readonly<{
                    pages: readonly Readonly<{
                        cursor: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                        items: readonly Readonly<{
                            item: import("@pterror/interact-behavior/view").ItemId;
                            label: string;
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
                            item: import("@pterror/interact-behavior/view").ItemId;
                            label: string;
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
                collection: Readonly<{
                    items: readonly Readonly<{
                        item: import("@pterror/interact-behavior/view").ItemId;
                        label: string;
                    }>[];
                    size: import("@pterror/interact-behavior/array-pages").i53;
                }>;
                articles: readonly Readonly<{
                    item: import("@pterror/interact-behavior/view").ItemId;
                    label: string;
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
                runs: readonly never[];
                count: import("@pterror/interact-widgets/feed").i53;
                layout: Readonly<{
                    estimate: number;
                    measured: readonly import("@pterror/interact-behavior/measured-rows").Measured[];
                }>;
                start: number;
                end: number;
                width: number;
                active: import("@pterror/interact-behavior/view").ItemId | null;
                owed: boolean;
                focus: import("@pterror/interact-behavior/view").Ref | null;
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/feed").i53;
                told: Readonly<{
                    tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                    ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
                }>;
            }>) => import("@pterror/interact-behavior/view").ItemId | null;
            articles: (state: Readonly<{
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
                pages: Readonly<{
                    pages: readonly Readonly<{
                        cursor: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                        items: readonly Readonly<{
                            item: import("@pterror/interact-behavior/view").ItemId;
                            label: string;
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
                            item: import("@pterror/interact-behavior/view").ItemId;
                            label: string;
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
                collection: Readonly<{
                    items: readonly Readonly<{
                        item: import("@pterror/interact-behavior/view").ItemId;
                        label: string;
                    }>[];
                    size: import("@pterror/interact-behavior/array-pages").i53;
                }>;
                articles: readonly Readonly<{
                    item: import("@pterror/interact-behavior/view").ItemId;
                    label: string;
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
                runs: readonly never[];
                count: import("@pterror/interact-widgets/feed").i53;
                layout: Readonly<{
                    estimate: number;
                    measured: readonly import("@pterror/interact-behavior/measured-rows").Measured[];
                }>;
                start: number;
                end: number;
                width: number;
                active: import("@pterror/interact-behavior/view").ItemId | null;
                owed: boolean;
                focus: import("@pterror/interact-behavior/view").Ref | null;
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/feed").i53;
                told: Readonly<{
                    tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                    ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
                }>;
            }>) => readonly import("@pterror/interact-behavior/view").ItemId[];
            drawn: (state: Readonly<{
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
                pages: Readonly<{
                    pages: readonly Readonly<{
                        cursor: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                        items: readonly Readonly<{
                            item: import("@pterror/interact-behavior/view").ItemId;
                            label: string;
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
                            item: import("@pterror/interact-behavior/view").ItemId;
                            label: string;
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
                collection: Readonly<{
                    items: readonly Readonly<{
                        item: import("@pterror/interact-behavior/view").ItemId;
                        label: string;
                    }>[];
                    size: import("@pterror/interact-behavior/array-pages").i53;
                }>;
                articles: readonly Readonly<{
                    item: import("@pterror/interact-behavior/view").ItemId;
                    label: string;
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
                runs: readonly never[];
                count: import("@pterror/interact-widgets/feed").i53;
                layout: Readonly<{
                    estimate: number;
                    measured: readonly import("@pterror/interact-behavior/measured-rows").Measured[];
                }>;
                start: number;
                end: number;
                width: number;
                active: import("@pterror/interact-behavior/view").ItemId | null;
                owed: boolean;
                focus: import("@pterror/interact-behavior/view").Ref | null;
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/feed").i53;
                told: Readonly<{
                    tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                    ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
                }>;
            }>) => readonly Readonly<{
                item: import("@pterror/interact-behavior/windowing").ItemId;
                rank: import("@pterror/interact-behavior/windowing").i53;
            }>[];
            ended: (state: Readonly<{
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
                pages: Readonly<{
                    pages: readonly Readonly<{
                        cursor: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                        items: readonly Readonly<{
                            item: import("@pterror/interact-behavior/view").ItemId;
                            label: string;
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
                            item: import("@pterror/interact-behavior/view").ItemId;
                            label: string;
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
                collection: Readonly<{
                    items: readonly Readonly<{
                        item: import("@pterror/interact-behavior/view").ItemId;
                        label: string;
                    }>[];
                    size: import("@pterror/interact-behavior/array-pages").i53;
                }>;
                articles: readonly Readonly<{
                    item: import("@pterror/interact-behavior/view").ItemId;
                    label: string;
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
                runs: readonly never[];
                count: import("@pterror/interact-widgets/feed").i53;
                layout: Readonly<{
                    estimate: number;
                    measured: readonly import("@pterror/interact-behavior/measured-rows").Measured[];
                }>;
                start: number;
                end: number;
                width: number;
                active: import("@pterror/interact-behavior/view").ItemId | null;
                owed: boolean;
                focus: import("@pterror/interact-behavior/view").Ref | null;
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/feed").i53;
                told: Readonly<{
                    tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                    ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
                }>;
            }>) => boolean;
            failed: (state: Readonly<{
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
                pages: Readonly<{
                    pages: readonly Readonly<{
                        cursor: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                        items: readonly Readonly<{
                            item: import("@pterror/interact-behavior/view").ItemId;
                            label: string;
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
                            item: import("@pterror/interact-behavior/view").ItemId;
                            label: string;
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
                collection: Readonly<{
                    items: readonly Readonly<{
                        item: import("@pterror/interact-behavior/view").ItemId;
                        label: string;
                    }>[];
                    size: import("@pterror/interact-behavior/array-pages").i53;
                }>;
                articles: readonly Readonly<{
                    item: import("@pterror/interact-behavior/view").ItemId;
                    label: string;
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
                runs: readonly never[];
                count: import("@pterror/interact-widgets/feed").i53;
                layout: Readonly<{
                    estimate: number;
                    measured: readonly import("@pterror/interact-behavior/measured-rows").Measured[];
                }>;
                start: number;
                end: number;
                width: number;
                active: import("@pterror/interact-behavior/view").ItemId | null;
                owed: boolean;
                focus: import("@pterror/interact-behavior/view").Ref | null;
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/feed").i53;
                told: Readonly<{
                    tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                    ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
                }>;
            }>) => string | null;
        }>;
        implementations: Readonly<{
            pages: ((collection: Readonly<{
                items: readonly Readonly<{
                    item: import("@pterror/interact-behavior/view").ItemId;
                    label: string;
                }>[];
                size: import("@pterror/interact-behavior/array-pages").i53;
            }>, from: import("@pterror/interact-behavior/cursor-pages").Cursor | null, count: import("@pterror/interact-widgets/feed").i53) => readonly Readonly<{
                cursor: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                items: readonly Readonly<{
                    item: import("@pterror/interact-behavior/view").ItemId;
                    label: string;
                }>[];
                next: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
            }>[]) | null;
            itemsAt: ((shown: import("@pterror/interact-behavior/indexed-items").IndexedItems, from: import("@pterror/interact-widgets/feed").i53, to: import("@pterror/interact-widgets/feed").i53) => readonly import("@pterror/interact-behavior/view").ItemId[]) | null;
            locate: ((shown: import("@pterror/interact-behavior/indexed-items").IndexedItems, item: import("@pterror/interact-behavior/view").ItemId) => import("@pterror/interact-widgets/feed").i53 | null) | null;
            layout: Readonly<{
                ranksIn: (layout: Readonly<{
                    estimate: number;
                    measured: readonly import("@pterror/interact-behavior/measured-rows").Measured[];
                }>, start: number, end: number, count: import("@pterror/interact-widgets/listbox-windowing").i53) => Readonly<{
                    from: import("@pterror/interact-widgets/listbox-windowing").i53;
                    to: import("@pterror/interact-widgets/listbox-windowing").i53;
                }>;
                place: (layout: Readonly<{
                    estimate: number;
                    measured: readonly import("@pterror/interact-behavior/measured-rows").Measured[];
                }>, rank: import("@pterror/interact-widgets/listbox-windowing").i53) => Readonly<{
                    x: number;
                    y: number;
                    width: number | null;
                    height: number | null;
                }>;
                extent: (layout: Readonly<{
                    estimate: number;
                    measured: readonly import("@pterror/interact-behavior/measured-rows").Measured[];
                }>, count: import("@pterror/interact-widgets/listbox-windowing").i53) => Readonly<{
                    height: number;
                }>;
            }> & Readonly<{
                measure: (layout: Readonly<{
                    estimate: number;
                    measured: readonly import("@pterror/interact-behavior/measured-rows").Measured[];
                }>, item: import("@pterror/interact-behavior/view").ItemId, rank: import("@pterror/interact-widgets/feed").i53, height: number) => Readonly<{
                    estimate: number;
                    measured: readonly import("@pterror/interact-behavior/measured-rows").Measured[];
                }>;
            }>;
        }>;
        params: (props: Readonly<{
            items?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
            defaultItems?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
            itemLabels?: Readonly<{
                [item: string]: string;
            }> | undefined;
            titled?: boolean | undefined;
            pageSize?: number | undefined;
            active?: import("@pterror/interact-behavior/view").ItemId | null | undefined;
            label?: string | null | undefined;
            rowHeight?: number | undefined;
            rows?: number | undefined;
            width?: number | undefined;
            overscan?: number | undefined;
            implementations?: Partial<import("@pterror/interact-widgets/feed").FeedImplementations<import("@pterror/interact-behavior/array-pages").ArrayPages<import("@pterror/interact-widgets/feed").FeedArticle>, import("@pterror/interact-behavior/measured-rows").MeasuredRows>> | undefined;
        }>) => Readonly<{
            collection: Readonly<{
                items: readonly Readonly<{
                    item: import("@pterror/interact-behavior/view").ItemId;
                    label: string;
                }>[];
                size: import("@pterror/interact-behavior/array-pages").i53;
            }>;
            active: import("@pterror/interact-behavior/view").ItemId | null;
            layout: Readonly<{
                estimate: number;
                measured: readonly import("@pterror/interact-behavior/measured-rows").Measured[];
            }>;
            start: number;
            end: number;
            width: number;
            overscan: import("@pterror/interact-widgets/feed").i53;
            label: string | null;
            titled: boolean;
        }>;
        paramsChanged?: ((params: Readonly<{
            collection: Readonly<{
                items: readonly Readonly<{
                    item: import("@pterror/interact-behavior/view").ItemId;
                    label: string;
                }>[];
                size: import("@pterror/interact-behavior/array-pages").i53;
            }>;
            active: import("@pterror/interact-behavior/view").ItemId | null;
            layout: Readonly<{
                estimate: number;
                measured: readonly import("@pterror/interact-behavior/measured-rows").Measured[];
            }>;
            start: number;
            end: number;
            width: number;
            overscan: import("@pterror/interact-widgets/feed").i53;
            label: string | null;
            titled: boolean;
        }>) => import("@pterror/interact-widgets/feed-component").Input) | undefined;
        slots?: readonly string[] | undefined;
        itemLabel?: ((props: Readonly<{
            items?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
            defaultItems?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
            itemLabels?: Readonly<{
                [item: string]: string;
            }> | undefined;
            titled?: boolean | undefined;
            pageSize?: number | undefined;
            active?: import("@pterror/interact-behavior/view").ItemId | null | undefined;
            label?: string | null | undefined;
            rowHeight?: number | undefined;
            rows?: number | undefined;
            width?: number | undefined;
            overscan?: number | undefined;
            implementations?: Partial<import("@pterror/interact-widgets/feed").FeedImplementations<import("@pterror/interact-behavior/array-pages").ArrayPages<import("@pterror/interact-widgets/feed").FeedArticle>, import("@pterror/interact-behavior/measured-rows").MeasuredRows>> | undefined;
        }>, item: import("@pterror/interact-behavior/view").ItemId, collection: string) => string) | undefined;
        container?: ((props: Readonly<{
            items?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
            defaultItems?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
            itemLabels?: Readonly<{
                [item: string]: string;
            }> | undefined;
            titled?: boolean | undefined;
            pageSize?: number | undefined;
            active?: import("@pterror/interact-behavior/view").ItemId | null | undefined;
            label?: string | null | undefined;
            rowHeight?: number | undefined;
            rows?: number | undefined;
            width?: number | undefined;
            overscan?: number | undefined;
            implementations?: Partial<import("@pterror/interact-widgets/feed").FeedImplementations<import("@pterror/interact-behavior/array-pages").ArrayPages<import("@pterror/interact-widgets/feed").FeedArticle>, import("@pterror/interact-behavior/measured-rows").MeasuredRows>> | undefined;
        }>) => import("@pterror/interact-behavior/view").ItemId | null) | undefined;
        shared?: ((told: import("@pterror/interact-dom/drag-context").SharedDragTold) => import("@pterror/interact-widgets/feed-component").Input) | undefined;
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
            titled?: boolean | undefined;
            pageSize?: number | undefined;
            active?: import("@pterror/interact-behavior/view").ItemId | null | undefined;
            label?: string | null | undefined;
            rowHeight?: number | undefined;
            rows?: number | undefined;
            width?: number | undefined;
            overscan?: number | undefined;
            implementations?: Partial<import("@pterror/interact-widgets/feed").FeedImplementations<import("@pterror/interact-behavior/array-pages").ArrayPages<import("@pterror/interact-widgets/feed").FeedArticle>, import("@pterror/interact-behavior/measured-rows").MeasuredRows>> | undefined;
        }>) => unknown;
        start: (props: Readonly<{
            items?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
            defaultItems?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
            itemLabels?: Readonly<{
                [item: string]: string;
            }> | undefined;
            titled?: boolean | undefined;
            pageSize?: number | undefined;
            active?: import("@pterror/interact-behavior/view").ItemId | null | undefined;
            label?: string | null | undefined;
            rowHeight?: number | undefined;
            rows?: number | undefined;
            width?: number | undefined;
            overscan?: number | undefined;
            implementations?: Partial<import("@pterror/interact-widgets/feed").FeedImplementations<import("@pterror/interact-behavior/array-pages").ArrayPages<import("@pterror/interact-widgets/feed").FeedArticle>, import("@pterror/interact-behavior/measured-rows").MeasuredRows>> | undefined;
        }>, implementations: Readonly<{
            pages: ((collection: Readonly<{
                items: readonly Readonly<{
                    item: import("@pterror/interact-behavior/view").ItemId;
                    label: string;
                }>[];
                size: import("@pterror/interact-behavior/array-pages").i53;
            }>, from: import("@pterror/interact-behavior/cursor-pages").Cursor | null, count: import("@pterror/interact-widgets/feed").i53) => readonly Readonly<{
                cursor: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                items: readonly Readonly<{
                    item: import("@pterror/interact-behavior/view").ItemId;
                    label: string;
                }>[];
                next: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
            }>[]) | null;
            itemsAt: ((shown: import("@pterror/interact-behavior/indexed-items").IndexedItems, from: import("@pterror/interact-widgets/feed").i53, to: import("@pterror/interact-widgets/feed").i53) => readonly import("@pterror/interact-behavior/view").ItemId[]) | null;
            locate: ((shown: import("@pterror/interact-behavior/indexed-items").IndexedItems, item: import("@pterror/interact-behavior/view").ItemId) => import("@pterror/interact-widgets/feed").i53 | null) | null;
            layout: Readonly<{
                ranksIn: (layout: Readonly<{
                    estimate: number;
                    measured: readonly import("@pterror/interact-behavior/measured-rows").Measured[];
                }>, start: number, end: number, count: import("@pterror/interact-widgets/listbox-windowing").i53) => Readonly<{
                    from: import("@pterror/interact-widgets/listbox-windowing").i53;
                    to: import("@pterror/interact-widgets/listbox-windowing").i53;
                }>;
                place: (layout: Readonly<{
                    estimate: number;
                    measured: readonly import("@pterror/interact-behavior/measured-rows").Measured[];
                }>, rank: import("@pterror/interact-widgets/listbox-windowing").i53) => Readonly<{
                    x: number;
                    y: number;
                    width: number | null;
                    height: number | null;
                }>;
                extent: (layout: Readonly<{
                    estimate: number;
                    measured: readonly import("@pterror/interact-behavior/measured-rows").Measured[];
                }>, count: import("@pterror/interact-widgets/listbox-windowing").i53) => Readonly<{
                    height: number;
                }>;
            }> & Readonly<{
                measure: (layout: Readonly<{
                    estimate: number;
                    measured: readonly import("@pterror/interact-behavior/measured-rows").Measured[];
                }>, item: import("@pterror/interact-behavior/view").ItemId, rank: import("@pterror/interact-widgets/feed").i53, height: number) => Readonly<{
                    estimate: number;
                    measured: readonly import("@pterror/interact-behavior/measured-rows").Measured[];
                }>;
            }>;
        }>, out: Readonly<{
            send: (input: import("@pterror/interact-widgets/feed-component").Input) => void;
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
                titled?: boolean | undefined;
                pageSize?: number | undefined;
                active?: import("@pterror/interact-behavior/view").ItemId | null | undefined;
                label?: string | null | undefined;
                rowHeight?: number | undefined;
                rows?: number | undefined;
                width?: number | undefined;
                overscan?: number | undefined;
                implementations?: Partial<import("@pterror/interact-widgets/feed").FeedImplementations<import("@pterror/interact-behavior/array-pages").ArrayPages<import("@pterror/interact-widgets/feed").FeedArticle>, import("@pterror/interact-behavior/measured-rows").MeasuredRows>> | undefined;
            }>) => void;
        }>;
    }>[];
    bindings: Readonly<{
        scope: string;
        bindings: readonly import("@pterror/interact-widgets/listbox-bindings").ListboxBinding<import("@pterror/interact-widgets/feed").FeedCommand>[];
    }>;
    first: (widget: Readonly<{
        init: (params: Readonly<{
            collection: Readonly<{
                items: readonly Readonly<{
                    item: import("@pterror/interact-behavior/view").ItemId;
                    label: string;
                }>[];
                size: import("@pterror/interact-behavior/array-pages").i53;
            }>;
            active: import("@pterror/interact-behavior/view").ItemId | null;
            layout: Readonly<{
                estimate: number;
                measured: readonly import("@pterror/interact-behavior/measured-rows").Measured[];
            }>;
            start: number;
            end: number;
            width: number;
            overscan: import("@pterror/interact-widgets/feed").i53;
            label: string | null;
            titled: boolean;
        }>) => import("@pterror/interact-widgets/routes").Result<Readonly<{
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
            pages: Readonly<{
                pages: readonly Readonly<{
                    cursor: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                    items: readonly Readonly<{
                        item: import("@pterror/interact-behavior/view").ItemId;
                        label: string;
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
                        item: import("@pterror/interact-behavior/view").ItemId;
                        label: string;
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
            collection: Readonly<{
                items: readonly Readonly<{
                    item: import("@pterror/interact-behavior/view").ItemId;
                    label: string;
                }>[];
                size: import("@pterror/interact-behavior/array-pages").i53;
            }>;
            articles: readonly Readonly<{
                item: import("@pterror/interact-behavior/view").ItemId;
                label: string;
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
            runs: readonly never[];
            count: import("@pterror/interact-widgets/feed").i53;
            layout: Readonly<{
                estimate: number;
                measured: readonly import("@pterror/interact-behavior/measured-rows").Measured[];
            }>;
            start: number;
            end: number;
            width: number;
            active: import("@pterror/interact-behavior/view").ItemId | null;
            owed: boolean;
            focus: import("@pterror/interact-behavior/view").Ref | null;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/feed").i53;
            told: Readonly<{
                tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
            }>;
        }>, import("@pterror/interact-widgets/feed").FeedEffect>;
        step: (state: Readonly<{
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
            pages: Readonly<{
                pages: readonly Readonly<{
                    cursor: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                    items: readonly Readonly<{
                        item: import("@pterror/interact-behavior/view").ItemId;
                        label: string;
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
                        item: import("@pterror/interact-behavior/view").ItemId;
                        label: string;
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
            collection: Readonly<{
                items: readonly Readonly<{
                    item: import("@pterror/interact-behavior/view").ItemId;
                    label: string;
                }>[];
                size: import("@pterror/interact-behavior/array-pages").i53;
            }>;
            articles: readonly Readonly<{
                item: import("@pterror/interact-behavior/view").ItemId;
                label: string;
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
            runs: readonly never[];
            count: import("@pterror/interact-widgets/feed").i53;
            layout: Readonly<{
                estimate: number;
                measured: readonly import("@pterror/interact-behavior/measured-rows").Measured[];
            }>;
            start: number;
            end: number;
            width: number;
            active: import("@pterror/interact-behavior/view").ItemId | null;
            owed: boolean;
            focus: import("@pterror/interact-behavior/view").Ref | null;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/feed").i53;
            told: Readonly<{
                tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
            }>;
        }>, input: import("@pterror/interact-widgets/feed").FeedInput<Readonly<{
            items: readonly Readonly<{
                item: import("@pterror/interact-behavior/view").ItemId;
                label: string;
            }>[];
            size: import("@pterror/interact-behavior/array-pages").i53;
        }>, Readonly<{
            estimate: number;
            measured: readonly import("@pterror/interact-behavior/measured-rows").Measured[];
        }>>) => import("@pterror/interact-widgets/routes").Result<Readonly<{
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
            pages: Readonly<{
                pages: readonly Readonly<{
                    cursor: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                    items: readonly Readonly<{
                        item: import("@pterror/interact-behavior/view").ItemId;
                        label: string;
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
                        item: import("@pterror/interact-behavior/view").ItemId;
                        label: string;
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
            collection: Readonly<{
                items: readonly Readonly<{
                    item: import("@pterror/interact-behavior/view").ItemId;
                    label: string;
                }>[];
                size: import("@pterror/interact-behavior/array-pages").i53;
            }>;
            articles: readonly Readonly<{
                item: import("@pterror/interact-behavior/view").ItemId;
                label: string;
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
            runs: readonly never[];
            count: import("@pterror/interact-widgets/feed").i53;
            layout: Readonly<{
                estimate: number;
                measured: readonly import("@pterror/interact-behavior/measured-rows").Measured[];
            }>;
            start: number;
            end: number;
            width: number;
            active: import("@pterror/interact-behavior/view").ItemId | null;
            owed: boolean;
            focus: import("@pterror/interact-behavior/view").Ref | null;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/feed").i53;
            told: Readonly<{
                tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
            }>;
        }>, import("@pterror/interact-widgets/feed").FeedEffect>;
        view: (state: Readonly<{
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
            pages: Readonly<{
                pages: readonly Readonly<{
                    cursor: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                    items: readonly Readonly<{
                        item: import("@pterror/interact-behavior/view").ItemId;
                        label: string;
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
                        item: import("@pterror/interact-behavior/view").ItemId;
                        label: string;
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
            collection: Readonly<{
                items: readonly Readonly<{
                    item: import("@pterror/interact-behavior/view").ItemId;
                    label: string;
                }>[];
                size: import("@pterror/interact-behavior/array-pages").i53;
            }>;
            articles: readonly Readonly<{
                item: import("@pterror/interact-behavior/view").ItemId;
                label: string;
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
            runs: readonly never[];
            count: import("@pterror/interact-widgets/feed").i53;
            layout: Readonly<{
                estimate: number;
                measured: readonly import("@pterror/interact-behavior/measured-rows").Measured[];
            }>;
            start: number;
            end: number;
            width: number;
            active: import("@pterror/interact-behavior/view").ItemId | null;
            owed: boolean;
            focus: import("@pterror/interact-behavior/view").Ref | null;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/feed").i53;
            told: Readonly<{
                tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
            }>;
        }>, params: Readonly<{
            collection: Readonly<{
                items: readonly Readonly<{
                    item: import("@pterror/interact-behavior/view").ItemId;
                    label: string;
                }>[];
                size: import("@pterror/interact-behavior/array-pages").i53;
            }>;
            active: import("@pterror/interact-behavior/view").ItemId | null;
            layout: Readonly<{
                estimate: number;
                measured: readonly import("@pterror/interact-behavior/measured-rows").Measured[];
            }>;
            start: number;
            end: number;
            width: number;
            overscan: import("@pterror/interact-widgets/feed").i53;
            label: string | null;
            titled: boolean;
        }>) => Readonly<{
            root: import("@pterror/interact-behavior/view").Part;
            focus: import("@pterror/interact-behavior/view").Ref | null;
            reveal: import("@pterror/interact-behavior/view").Ref | null;
        }>;
        active: (state: Readonly<{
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
            pages: Readonly<{
                pages: readonly Readonly<{
                    cursor: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                    items: readonly Readonly<{
                        item: import("@pterror/interact-behavior/view").ItemId;
                        label: string;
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
                        item: import("@pterror/interact-behavior/view").ItemId;
                        label: string;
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
            collection: Readonly<{
                items: readonly Readonly<{
                    item: import("@pterror/interact-behavior/view").ItemId;
                    label: string;
                }>[];
                size: import("@pterror/interact-behavior/array-pages").i53;
            }>;
            articles: readonly Readonly<{
                item: import("@pterror/interact-behavior/view").ItemId;
                label: string;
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
            runs: readonly never[];
            count: import("@pterror/interact-widgets/feed").i53;
            layout: Readonly<{
                estimate: number;
                measured: readonly import("@pterror/interact-behavior/measured-rows").Measured[];
            }>;
            start: number;
            end: number;
            width: number;
            active: import("@pterror/interact-behavior/view").ItemId | null;
            owed: boolean;
            focus: import("@pterror/interact-behavior/view").Ref | null;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/feed").i53;
            told: Readonly<{
                tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
            }>;
        }>) => import("@pterror/interact-behavior/view").ItemId | null;
        articles: (state: Readonly<{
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
            pages: Readonly<{
                pages: readonly Readonly<{
                    cursor: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                    items: readonly Readonly<{
                        item: import("@pterror/interact-behavior/view").ItemId;
                        label: string;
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
                        item: import("@pterror/interact-behavior/view").ItemId;
                        label: string;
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
            collection: Readonly<{
                items: readonly Readonly<{
                    item: import("@pterror/interact-behavior/view").ItemId;
                    label: string;
                }>[];
                size: import("@pterror/interact-behavior/array-pages").i53;
            }>;
            articles: readonly Readonly<{
                item: import("@pterror/interact-behavior/view").ItemId;
                label: string;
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
            runs: readonly never[];
            count: import("@pterror/interact-widgets/feed").i53;
            layout: Readonly<{
                estimate: number;
                measured: readonly import("@pterror/interact-behavior/measured-rows").Measured[];
            }>;
            start: number;
            end: number;
            width: number;
            active: import("@pterror/interact-behavior/view").ItemId | null;
            owed: boolean;
            focus: import("@pterror/interact-behavior/view").Ref | null;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/feed").i53;
            told: Readonly<{
                tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
            }>;
        }>) => readonly import("@pterror/interact-behavior/view").ItemId[];
        drawn: (state: Readonly<{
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
            pages: Readonly<{
                pages: readonly Readonly<{
                    cursor: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                    items: readonly Readonly<{
                        item: import("@pterror/interact-behavior/view").ItemId;
                        label: string;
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
                        item: import("@pterror/interact-behavior/view").ItemId;
                        label: string;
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
            collection: Readonly<{
                items: readonly Readonly<{
                    item: import("@pterror/interact-behavior/view").ItemId;
                    label: string;
                }>[];
                size: import("@pterror/interact-behavior/array-pages").i53;
            }>;
            articles: readonly Readonly<{
                item: import("@pterror/interact-behavior/view").ItemId;
                label: string;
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
            runs: readonly never[];
            count: import("@pterror/interact-widgets/feed").i53;
            layout: Readonly<{
                estimate: number;
                measured: readonly import("@pterror/interact-behavior/measured-rows").Measured[];
            }>;
            start: number;
            end: number;
            width: number;
            active: import("@pterror/interact-behavior/view").ItemId | null;
            owed: boolean;
            focus: import("@pterror/interact-behavior/view").Ref | null;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/feed").i53;
            told: Readonly<{
                tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
            }>;
        }>) => readonly Readonly<{
            item: import("@pterror/interact-behavior/windowing").ItemId;
            rank: import("@pterror/interact-behavior/windowing").i53;
        }>[];
        ended: (state: Readonly<{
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
            pages: Readonly<{
                pages: readonly Readonly<{
                    cursor: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                    items: readonly Readonly<{
                        item: import("@pterror/interact-behavior/view").ItemId;
                        label: string;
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
                        item: import("@pterror/interact-behavior/view").ItemId;
                        label: string;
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
            collection: Readonly<{
                items: readonly Readonly<{
                    item: import("@pterror/interact-behavior/view").ItemId;
                    label: string;
                }>[];
                size: import("@pterror/interact-behavior/array-pages").i53;
            }>;
            articles: readonly Readonly<{
                item: import("@pterror/interact-behavior/view").ItemId;
                label: string;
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
            runs: readonly never[];
            count: import("@pterror/interact-widgets/feed").i53;
            layout: Readonly<{
                estimate: number;
                measured: readonly import("@pterror/interact-behavior/measured-rows").Measured[];
            }>;
            start: number;
            end: number;
            width: number;
            active: import("@pterror/interact-behavior/view").ItemId | null;
            owed: boolean;
            focus: import("@pterror/interact-behavior/view").Ref | null;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/feed").i53;
            told: Readonly<{
                tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
            }>;
        }>) => boolean;
        failed: (state: Readonly<{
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
            pages: Readonly<{
                pages: readonly Readonly<{
                    cursor: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                    items: readonly Readonly<{
                        item: import("@pterror/interact-behavior/view").ItemId;
                        label: string;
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
                        item: import("@pterror/interact-behavior/view").ItemId;
                        label: string;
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
            collection: Readonly<{
                items: readonly Readonly<{
                    item: import("@pterror/interact-behavior/view").ItemId;
                    label: string;
                }>[];
                size: import("@pterror/interact-behavior/array-pages").i53;
            }>;
            articles: readonly Readonly<{
                item: import("@pterror/interact-behavior/view").ItemId;
                label: string;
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
            runs: readonly never[];
            count: import("@pterror/interact-widgets/feed").i53;
            layout: Readonly<{
                estimate: number;
                measured: readonly import("@pterror/interact-behavior/measured-rows").Measured[];
            }>;
            start: number;
            end: number;
            width: number;
            active: import("@pterror/interact-behavior/view").ItemId | null;
            owed: boolean;
            focus: import("@pterror/interact-behavior/view").Ref | null;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/feed").i53;
            told: Readonly<{
                tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
            }>;
        }>) => string | null;
    }>, params: Readonly<{
        collection: Readonly<{
            items: readonly Readonly<{
                item: import("@pterror/interact-behavior/view").ItemId;
                label: string;
            }>[];
            size: import("@pterror/interact-behavior/array-pages").i53;
        }>;
        active: import("@pterror/interact-behavior/view").ItemId | null;
        layout: Readonly<{
            estimate: number;
            measured: readonly import("@pterror/interact-behavior/measured-rows").Measured[];
        }>;
        start: number;
        end: number;
        width: number;
        overscan: import("@pterror/interact-widgets/feed").i53;
        label: string | null;
        titled: boolean;
    }>) => Readonly<{
        root: import("@pterror/interact-behavior/view").Part;
        focus: import("@pterror/interact-behavior/view").Ref | null;
        reveal: import("@pterror/interact-behavior/view").Ref | null;
    }>;
    run: (widget: Readonly<{
        init: (params: Readonly<{
            collection: Readonly<{
                items: readonly Readonly<{
                    item: import("@pterror/interact-behavior/view").ItemId;
                    label: string;
                }>[];
                size: import("@pterror/interact-behavior/array-pages").i53;
            }>;
            active: import("@pterror/interact-behavior/view").ItemId | null;
            layout: Readonly<{
                estimate: number;
                measured: readonly import("@pterror/interact-behavior/measured-rows").Measured[];
            }>;
            start: number;
            end: number;
            width: number;
            overscan: import("@pterror/interact-widgets/feed").i53;
            label: string | null;
            titled: boolean;
        }>) => import("@pterror/interact-widgets/routes").Result<Readonly<{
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
            pages: Readonly<{
                pages: readonly Readonly<{
                    cursor: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                    items: readonly Readonly<{
                        item: import("@pterror/interact-behavior/view").ItemId;
                        label: string;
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
                        item: import("@pterror/interact-behavior/view").ItemId;
                        label: string;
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
            collection: Readonly<{
                items: readonly Readonly<{
                    item: import("@pterror/interact-behavior/view").ItemId;
                    label: string;
                }>[];
                size: import("@pterror/interact-behavior/array-pages").i53;
            }>;
            articles: readonly Readonly<{
                item: import("@pterror/interact-behavior/view").ItemId;
                label: string;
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
            runs: readonly never[];
            count: import("@pterror/interact-widgets/feed").i53;
            layout: Readonly<{
                estimate: number;
                measured: readonly import("@pterror/interact-behavior/measured-rows").Measured[];
            }>;
            start: number;
            end: number;
            width: number;
            active: import("@pterror/interact-behavior/view").ItemId | null;
            owed: boolean;
            focus: import("@pterror/interact-behavior/view").Ref | null;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/feed").i53;
            told: Readonly<{
                tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
            }>;
        }>, import("@pterror/interact-widgets/feed").FeedEffect>;
        step: (state: Readonly<{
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
            pages: Readonly<{
                pages: readonly Readonly<{
                    cursor: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                    items: readonly Readonly<{
                        item: import("@pterror/interact-behavior/view").ItemId;
                        label: string;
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
                        item: import("@pterror/interact-behavior/view").ItemId;
                        label: string;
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
            collection: Readonly<{
                items: readonly Readonly<{
                    item: import("@pterror/interact-behavior/view").ItemId;
                    label: string;
                }>[];
                size: import("@pterror/interact-behavior/array-pages").i53;
            }>;
            articles: readonly Readonly<{
                item: import("@pterror/interact-behavior/view").ItemId;
                label: string;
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
            runs: readonly never[];
            count: import("@pterror/interact-widgets/feed").i53;
            layout: Readonly<{
                estimate: number;
                measured: readonly import("@pterror/interact-behavior/measured-rows").Measured[];
            }>;
            start: number;
            end: number;
            width: number;
            active: import("@pterror/interact-behavior/view").ItemId | null;
            owed: boolean;
            focus: import("@pterror/interact-behavior/view").Ref | null;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/feed").i53;
            told: Readonly<{
                tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
            }>;
        }>, input: import("@pterror/interact-widgets/feed").FeedInput<Readonly<{
            items: readonly Readonly<{
                item: import("@pterror/interact-behavior/view").ItemId;
                label: string;
            }>[];
            size: import("@pterror/interact-behavior/array-pages").i53;
        }>, Readonly<{
            estimate: number;
            measured: readonly import("@pterror/interact-behavior/measured-rows").Measured[];
        }>>) => import("@pterror/interact-widgets/routes").Result<Readonly<{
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
            pages: Readonly<{
                pages: readonly Readonly<{
                    cursor: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                    items: readonly Readonly<{
                        item: import("@pterror/interact-behavior/view").ItemId;
                        label: string;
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
                        item: import("@pterror/interact-behavior/view").ItemId;
                        label: string;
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
            collection: Readonly<{
                items: readonly Readonly<{
                    item: import("@pterror/interact-behavior/view").ItemId;
                    label: string;
                }>[];
                size: import("@pterror/interact-behavior/array-pages").i53;
            }>;
            articles: readonly Readonly<{
                item: import("@pterror/interact-behavior/view").ItemId;
                label: string;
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
            runs: readonly never[];
            count: import("@pterror/interact-widgets/feed").i53;
            layout: Readonly<{
                estimate: number;
                measured: readonly import("@pterror/interact-behavior/measured-rows").Measured[];
            }>;
            start: number;
            end: number;
            width: number;
            active: import("@pterror/interact-behavior/view").ItemId | null;
            owed: boolean;
            focus: import("@pterror/interact-behavior/view").Ref | null;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/feed").i53;
            told: Readonly<{
                tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
            }>;
        }>, import("@pterror/interact-widgets/feed").FeedEffect>;
        view: (state: Readonly<{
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
            pages: Readonly<{
                pages: readonly Readonly<{
                    cursor: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                    items: readonly Readonly<{
                        item: import("@pterror/interact-behavior/view").ItemId;
                        label: string;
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
                        item: import("@pterror/interact-behavior/view").ItemId;
                        label: string;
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
            collection: Readonly<{
                items: readonly Readonly<{
                    item: import("@pterror/interact-behavior/view").ItemId;
                    label: string;
                }>[];
                size: import("@pterror/interact-behavior/array-pages").i53;
            }>;
            articles: readonly Readonly<{
                item: import("@pterror/interact-behavior/view").ItemId;
                label: string;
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
            runs: readonly never[];
            count: import("@pterror/interact-widgets/feed").i53;
            layout: Readonly<{
                estimate: number;
                measured: readonly import("@pterror/interact-behavior/measured-rows").Measured[];
            }>;
            start: number;
            end: number;
            width: number;
            active: import("@pterror/interact-behavior/view").ItemId | null;
            owed: boolean;
            focus: import("@pterror/interact-behavior/view").Ref | null;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/feed").i53;
            told: Readonly<{
                tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
            }>;
        }>, params: Readonly<{
            collection: Readonly<{
                items: readonly Readonly<{
                    item: import("@pterror/interact-behavior/view").ItemId;
                    label: string;
                }>[];
                size: import("@pterror/interact-behavior/array-pages").i53;
            }>;
            active: import("@pterror/interact-behavior/view").ItemId | null;
            layout: Readonly<{
                estimate: number;
                measured: readonly import("@pterror/interact-behavior/measured-rows").Measured[];
            }>;
            start: number;
            end: number;
            width: number;
            overscan: import("@pterror/interact-widgets/feed").i53;
            label: string | null;
            titled: boolean;
        }>) => Readonly<{
            root: import("@pterror/interact-behavior/view").Part;
            focus: import("@pterror/interact-behavior/view").Ref | null;
            reveal: import("@pterror/interact-behavior/view").Ref | null;
        }>;
        active: (state: Readonly<{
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
            pages: Readonly<{
                pages: readonly Readonly<{
                    cursor: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                    items: readonly Readonly<{
                        item: import("@pterror/interact-behavior/view").ItemId;
                        label: string;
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
                        item: import("@pterror/interact-behavior/view").ItemId;
                        label: string;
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
            collection: Readonly<{
                items: readonly Readonly<{
                    item: import("@pterror/interact-behavior/view").ItemId;
                    label: string;
                }>[];
                size: import("@pterror/interact-behavior/array-pages").i53;
            }>;
            articles: readonly Readonly<{
                item: import("@pterror/interact-behavior/view").ItemId;
                label: string;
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
            runs: readonly never[];
            count: import("@pterror/interact-widgets/feed").i53;
            layout: Readonly<{
                estimate: number;
                measured: readonly import("@pterror/interact-behavior/measured-rows").Measured[];
            }>;
            start: number;
            end: number;
            width: number;
            active: import("@pterror/interact-behavior/view").ItemId | null;
            owed: boolean;
            focus: import("@pterror/interact-behavior/view").Ref | null;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/feed").i53;
            told: Readonly<{
                tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
            }>;
        }>) => import("@pterror/interact-behavior/view").ItemId | null;
        articles: (state: Readonly<{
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
            pages: Readonly<{
                pages: readonly Readonly<{
                    cursor: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                    items: readonly Readonly<{
                        item: import("@pterror/interact-behavior/view").ItemId;
                        label: string;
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
                        item: import("@pterror/interact-behavior/view").ItemId;
                        label: string;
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
            collection: Readonly<{
                items: readonly Readonly<{
                    item: import("@pterror/interact-behavior/view").ItemId;
                    label: string;
                }>[];
                size: import("@pterror/interact-behavior/array-pages").i53;
            }>;
            articles: readonly Readonly<{
                item: import("@pterror/interact-behavior/view").ItemId;
                label: string;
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
            runs: readonly never[];
            count: import("@pterror/interact-widgets/feed").i53;
            layout: Readonly<{
                estimate: number;
                measured: readonly import("@pterror/interact-behavior/measured-rows").Measured[];
            }>;
            start: number;
            end: number;
            width: number;
            active: import("@pterror/interact-behavior/view").ItemId | null;
            owed: boolean;
            focus: import("@pterror/interact-behavior/view").Ref | null;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/feed").i53;
            told: Readonly<{
                tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
            }>;
        }>) => readonly import("@pterror/interact-behavior/view").ItemId[];
        drawn: (state: Readonly<{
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
            pages: Readonly<{
                pages: readonly Readonly<{
                    cursor: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                    items: readonly Readonly<{
                        item: import("@pterror/interact-behavior/view").ItemId;
                        label: string;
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
                        item: import("@pterror/interact-behavior/view").ItemId;
                        label: string;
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
            collection: Readonly<{
                items: readonly Readonly<{
                    item: import("@pterror/interact-behavior/view").ItemId;
                    label: string;
                }>[];
                size: import("@pterror/interact-behavior/array-pages").i53;
            }>;
            articles: readonly Readonly<{
                item: import("@pterror/interact-behavior/view").ItemId;
                label: string;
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
            runs: readonly never[];
            count: import("@pterror/interact-widgets/feed").i53;
            layout: Readonly<{
                estimate: number;
                measured: readonly import("@pterror/interact-behavior/measured-rows").Measured[];
            }>;
            start: number;
            end: number;
            width: number;
            active: import("@pterror/interact-behavior/view").ItemId | null;
            owed: boolean;
            focus: import("@pterror/interact-behavior/view").Ref | null;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/feed").i53;
            told: Readonly<{
                tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
            }>;
        }>) => readonly Readonly<{
            item: import("@pterror/interact-behavior/windowing").ItemId;
            rank: import("@pterror/interact-behavior/windowing").i53;
        }>[];
        ended: (state: Readonly<{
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
            pages: Readonly<{
                pages: readonly Readonly<{
                    cursor: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                    items: readonly Readonly<{
                        item: import("@pterror/interact-behavior/view").ItemId;
                        label: string;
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
                        item: import("@pterror/interact-behavior/view").ItemId;
                        label: string;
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
            collection: Readonly<{
                items: readonly Readonly<{
                    item: import("@pterror/interact-behavior/view").ItemId;
                    label: string;
                }>[];
                size: import("@pterror/interact-behavior/array-pages").i53;
            }>;
            articles: readonly Readonly<{
                item: import("@pterror/interact-behavior/view").ItemId;
                label: string;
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
            runs: readonly never[];
            count: import("@pterror/interact-widgets/feed").i53;
            layout: Readonly<{
                estimate: number;
                measured: readonly import("@pterror/interact-behavior/measured-rows").Measured[];
            }>;
            start: number;
            end: number;
            width: number;
            active: import("@pterror/interact-behavior/view").ItemId | null;
            owed: boolean;
            focus: import("@pterror/interact-behavior/view").Ref | null;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/feed").i53;
            told: Readonly<{
                tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
            }>;
        }>) => boolean;
        failed: (state: Readonly<{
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
            pages: Readonly<{
                pages: readonly Readonly<{
                    cursor: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
                    items: readonly Readonly<{
                        item: import("@pterror/interact-behavior/view").ItemId;
                        label: string;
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
                        item: import("@pterror/interact-behavior/view").ItemId;
                        label: string;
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
            collection: Readonly<{
                items: readonly Readonly<{
                    item: import("@pterror/interact-behavior/view").ItemId;
                    label: string;
                }>[];
                size: import("@pterror/interact-behavior/array-pages").i53;
            }>;
            articles: readonly Readonly<{
                item: import("@pterror/interact-behavior/view").ItemId;
                label: string;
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
            runs: readonly never[];
            count: import("@pterror/interact-widgets/feed").i53;
            layout: Readonly<{
                estimate: number;
                measured: readonly import("@pterror/interact-behavior/measured-rows").Measured[];
            }>;
            start: number;
            end: number;
            width: number;
            active: import("@pterror/interact-behavior/view").ItemId | null;
            owed: boolean;
            focus: import("@pterror/interact-behavior/view").Ref | null;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/feed").i53;
            told: Readonly<{
                tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
            }>;
        }>) => string | null;
    }>, params: Readonly<{
        collection: Readonly<{
            items: readonly Readonly<{
                item: import("@pterror/interact-behavior/view").ItemId;
                label: string;
            }>[];
            size: import("@pterror/interact-behavior/array-pages").i53;
        }>;
        active: import("@pterror/interact-behavior/view").ItemId | null;
        layout: Readonly<{
            estimate: number;
            measured: readonly import("@pterror/interact-behavior/measured-rows").Measured[];
        }>;
        start: number;
        end: number;
        width: number;
        overscan: import("@pterror/interact-widgets/feed").i53;
        label: string | null;
        titled: boolean;
    }>, host: Readonly<{
        view: (view: import("@pterror/interact-behavior/view").View) => void;
        effect: (effect: unknown) => void;
        implementations: Readonly<{
            [question: string]: import("@pterror/interact-behavior/host").Implementation<import("@pterror/interact-widgets/feed-component").Input>;
        }>;
        tables: readonly Readonly<{
            scope: string;
            bindings: readonly import("@pterror/interact-widgets/listbox-bindings").ListboxBinding<import("@pterror/interact-widgets/feed").FeedCommand>[];
        }>[] | undefined;
        now: () => number;
        schedule: (at: number, run: () => void) => () => void;
        mac: boolean;
    }>) => Readonly<{
        input: (input: import("@pterror/interact-dom/input").DomInput) => boolean;
        send: (input: import("@pterror/interact-widgets/feed-component").Input) => void;
        params: (params: Readonly<{
            collection: Readonly<{
                items: readonly Readonly<{
                    item: import("@pterror/interact-behavior/view").ItemId;
                    label: string;
                }>[];
                size: import("@pterror/interact-behavior/array-pages").i53;
            }>;
            active: import("@pterror/interact-behavior/view").ItemId | null;
            layout: Readonly<{
                estimate: number;
                measured: readonly import("@pterror/interact-behavior/measured-rows").Measured[];
            }>;
            start: number;
            end: number;
            width: number;
            overscan: import("@pterror/interact-widgets/feed").i53;
            label: string | null;
            titled: boolean;
        }>) => void;
        stop: () => void;
    }>;
}>;
export type FeedProps = PropsOf<typeof ready>;
export type FeedElement = ElementOf<typeof ready>;
/**
 * The feed of the WAI-ARIA APG (https://www.w3.org/WAI/ARIA/apg/patterns/feed/): the app's items as articles in a
 * scrolling feed, each drawn by the host (by default as its label) with any controls it holds, read `pageSize` at a time
 * as the last read comes near the view and only those near the view drawn, each as tall as it is measured. `items` is
 * the articles' identities in order and `itemLabels` each one's accessible name; with `titled`, the host draws each
 * article's title (its drawing of the item in the `titles` collection, by default the label), which names the article
 * instead. What is in view stays in place as articles above it are measured. Articles read from the host instead
 * (`implementations: { pages: null }` and a `pages` host implementation) come a page at a time. Page Down and Page Up
 * move focus to the next article and the one before, Ctrl with End and Home out of the feed. The feed never changes
 * the items.
 *
 * As a custom element (`<interact-feed>`): each prop is a property, and those an attribute can give an attribute too,
 * in kebab case. `items` hold the value now, and a change to one is a cancelable `itemschange` event (`detail.value`
 * the value after it), which the property takes unless the event is canceled. It draws in a shadow root of its own, or
 * into itself with the `light` attribute; server HTML (`feedHTML`) is hydrated where it draws.
 * @returns {new () => FeedElement} The element's class, made anew each call, for the app to define
 */
declare function feedElement(): new () => FeedElement;
/**
 * Defines the element in a registry (by default the page's), under a tag (by default `interact-feed`), unless the
 * registry has that tag already
 * @param {CustomElementRegistry} [registry] - The registry
 * @param {string} [tag] - The tag
 * @returns {void}
 */
declare function defineFeed(registry?: CustomElementRegistry, tag?: string): void;
/**
 * The element as a server renders it, from its props: its tag, its attributes (its `id`, `light`, and the props an
 * attribute gives), and its drawing, in a declarative shadow root unless it is in light DOM. The client gives the
 * element the same props, setting those no attribute gives as properties before the element is defined
 * @param {FeedProps} props - Its props
 * @param {ServerOptions} [options] - How it is rendered
 * @returns {string} The HTML
 */
declare function feedHTML(props: FeedProps, options?: ServerOptions): string;
export { defineFeed, feedElement, feedHTML };
