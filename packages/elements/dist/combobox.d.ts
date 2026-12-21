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
            }>, from: import("@pterror/interact-behavior/view").ItemId | null, by: import("@pterror/interact-widgets/combobox").i32) => import("@pterror/interact-behavior/view").ItemId | null) | null;
            itemsAt: ((collection: Readonly<{
                items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                labels: readonly string[];
                texts: readonly string[];
                disabled: readonly boolean[];
                groups: readonly string[];
                ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                unique: boolean;
                moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
            }>, from: import("@pterror/interact-widgets/combobox").i53, to: import("@pterror/interact-widgets/combobox").i53) => readonly import("@pterror/interact-behavior/view").ItemId[]) | null;
            locate: ((collection: Readonly<{
                items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                labels: readonly string[];
                texts: readonly string[];
                disabled: readonly boolean[];
                groups: readonly string[];
                ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                unique: boolean;
                moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
            }>, item: import("@pterror/interact-behavior/view").ItemId) => import("@pterror/interact-widgets/combobox").i53 | null) | null;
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
            filter: ((collection: Readonly<{
                items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                labels: readonly string[];
                texts: readonly string[];
                disabled: readonly boolean[];
                groups: readonly string[];
                ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                unique: boolean;
                moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
            }>, query: string) => Readonly<{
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
                count: import("@pterror/interact-widgets/combobox").i53;
            }>) | null;
            text: (collection: Readonly<{
                items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                labels: readonly string[];
                texts: readonly string[];
                disabled: readonly boolean[];
                groups: readonly string[];
                ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                unique: boolean;
                moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
            }>, item: import("@pterror/interact-behavior/view").ItemId) => string;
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
            applySelection: (items: readonly import("@pterror/interact-behavior/view").ItemId[], op: import("@pterror/interact-behavior/selection").SetOp) => readonly import("@pterror/interact-behavior/view").ItemId[];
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
                count: import("@pterror/interact-widgets/combobox").i53;
                value: import("@pterror/interact-behavior/view").ItemId | null;
                layout: Readonly<{
                    height: number;
                }>;
                start: number;
                end: number;
                width: number;
                overscan: import("@pterror/interact-widgets/combobox").i53;
                label: string | null;
                groupLabels: Readonly<Record<string, string>>;
                placeholder: string | null;
                disabled: boolean;
                readOnly: boolean;
                required: boolean;
                invalid: boolean;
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
                selected: readonly import("@pterror/interact-behavior/view").ItemId[];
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
                total: import("@pterror/interact-widgets/combobox").i53;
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
                count: import("@pterror/interact-widgets/combobox").i53;
                text: string;
                textSelection: import("@pterror/interact-behavior/view").TextSelection | null;
                typed: boolean;
                query: string;
                asked: import("@pterror/interact-widgets/combobox").i53;
                open: boolean;
                inList: boolean;
                layout: Readonly<{
                    height: number;
                }>;
                start: number;
                end: number;
                width: number;
                focus: import("@pterror/interact-behavior/view").Ref | null;
                waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/combobox").ComboboxCommand>[];
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/combobox").i53;
                told: Readonly<{
                    tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                    ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
                }>;
                params: Readonly<{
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
                    count: import("@pterror/interact-widgets/combobox").i53;
                    value: import("@pterror/interact-behavior/view").ItemId | null;
                    layout: Readonly<{
                        height: number;
                    }>;
                    start: number;
                    end: number;
                    width: number;
                    overscan: import("@pterror/interact-widgets/combobox").i53;
                    label: string | null;
                    groupLabels: Readonly<Record<string, string>>;
                    placeholder: string | null;
                    disabled: boolean;
                    readOnly: boolean;
                    required: boolean;
                    invalid: boolean;
                }>;
            }>, import("@pterror/interact-widgets/combobox").ComboboxEffect>;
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
                selected: readonly import("@pterror/interact-behavior/view").ItemId[];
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
                total: import("@pterror/interact-widgets/combobox").i53;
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
                count: import("@pterror/interact-widgets/combobox").i53;
                text: string;
                textSelection: import("@pterror/interact-behavior/view").TextSelection | null;
                typed: boolean;
                query: string;
                asked: import("@pterror/interact-widgets/combobox").i53;
                open: boolean;
                inList: boolean;
                layout: Readonly<{
                    height: number;
                }>;
                start: number;
                end: number;
                width: number;
                focus: import("@pterror/interact-behavior/view").Ref | null;
                waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/combobox").ComboboxCommand>[];
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/combobox").i53;
                told: Readonly<{
                    tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                    ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
                }>;
                params: Readonly<{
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
                    count: import("@pterror/interact-widgets/combobox").i53;
                    value: import("@pterror/interact-behavior/view").ItemId | null;
                    layout: Readonly<{
                        height: number;
                    }>;
                    start: number;
                    end: number;
                    width: number;
                    overscan: import("@pterror/interact-widgets/combobox").i53;
                    label: string | null;
                    groupLabels: Readonly<Record<string, string>>;
                    placeholder: string | null;
                    disabled: boolean;
                    readOnly: boolean;
                    required: boolean;
                    invalid: boolean;
                }>;
            }>, input: import("@pterror/interact-widgets/combobox").ComboboxInput<Readonly<{
                items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                labels: readonly string[];
                texts: readonly string[];
                disabled: readonly boolean[];
                groups: readonly string[];
                ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                unique: boolean;
                moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
            }>, Readonly<{
                height: number;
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
                selected: readonly import("@pterror/interact-behavior/view").ItemId[];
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
                total: import("@pterror/interact-widgets/combobox").i53;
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
                count: import("@pterror/interact-widgets/combobox").i53;
                text: string;
                textSelection: import("@pterror/interact-behavior/view").TextSelection | null;
                typed: boolean;
                query: string;
                asked: import("@pterror/interact-widgets/combobox").i53;
                open: boolean;
                inList: boolean;
                layout: Readonly<{
                    height: number;
                }>;
                start: number;
                end: number;
                width: number;
                focus: import("@pterror/interact-behavior/view").Ref | null;
                waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/combobox").ComboboxCommand>[];
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/combobox").i53;
                told: Readonly<{
                    tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                    ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
                }>;
                params: Readonly<{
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
                    count: import("@pterror/interact-widgets/combobox").i53;
                    value: import("@pterror/interact-behavior/view").ItemId | null;
                    layout: Readonly<{
                        height: number;
                    }>;
                    start: number;
                    end: number;
                    width: number;
                    overscan: import("@pterror/interact-widgets/combobox").i53;
                    label: string | null;
                    groupLabels: Readonly<Record<string, string>>;
                    placeholder: string | null;
                    disabled: boolean;
                    readOnly: boolean;
                    required: boolean;
                    invalid: boolean;
                }>;
            }>, import("@pterror/interact-widgets/combobox").ComboboxEffect>;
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
                selected: readonly import("@pterror/interact-behavior/view").ItemId[];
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
                total: import("@pterror/interact-widgets/combobox").i53;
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
                count: import("@pterror/interact-widgets/combobox").i53;
                text: string;
                textSelection: import("@pterror/interact-behavior/view").TextSelection | null;
                typed: boolean;
                query: string;
                asked: import("@pterror/interact-widgets/combobox").i53;
                open: boolean;
                inList: boolean;
                layout: Readonly<{
                    height: number;
                }>;
                start: number;
                end: number;
                width: number;
                focus: import("@pterror/interact-behavior/view").Ref | null;
                waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/combobox").ComboboxCommand>[];
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/combobox").i53;
                told: Readonly<{
                    tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                    ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
                }>;
                params: Readonly<{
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
                    count: import("@pterror/interact-widgets/combobox").i53;
                    value: import("@pterror/interact-behavior/view").ItemId | null;
                    layout: Readonly<{
                        height: number;
                    }>;
                    start: number;
                    end: number;
                    width: number;
                    overscan: import("@pterror/interact-widgets/combobox").i53;
                    label: string | null;
                    groupLabels: Readonly<Record<string, string>>;
                    placeholder: string | null;
                    disabled: boolean;
                    readOnly: boolean;
                    required: boolean;
                    invalid: boolean;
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
                count: import("@pterror/interact-widgets/combobox").i53;
                value: import("@pterror/interact-behavior/view").ItemId | null;
                layout: Readonly<{
                    height: number;
                }>;
                start: number;
                end: number;
                width: number;
                overscan: import("@pterror/interact-widgets/combobox").i53;
                label: string | null;
                groupLabels: Readonly<Record<string, string>>;
                placeholder: string | null;
                disabled: boolean;
                readOnly: boolean;
                required: boolean;
                invalid: boolean;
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
                selected: readonly import("@pterror/interact-behavior/view").ItemId[];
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
                total: import("@pterror/interact-widgets/combobox").i53;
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
                count: import("@pterror/interact-widgets/combobox").i53;
                text: string;
                textSelection: import("@pterror/interact-behavior/view").TextSelection | null;
                typed: boolean;
                query: string;
                asked: import("@pterror/interact-widgets/combobox").i53;
                open: boolean;
                inList: boolean;
                layout: Readonly<{
                    height: number;
                }>;
                start: number;
                end: number;
                width: number;
                focus: import("@pterror/interact-behavior/view").Ref | null;
                waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/combobox").ComboboxCommand>[];
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/combobox").i53;
                told: Readonly<{
                    tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                    ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
                }>;
                params: Readonly<{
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
                    count: import("@pterror/interact-widgets/combobox").i53;
                    value: import("@pterror/interact-behavior/view").ItemId | null;
                    layout: Readonly<{
                        height: number;
                    }>;
                    start: number;
                    end: number;
                    width: number;
                    overscan: import("@pterror/interact-widgets/combobox").i53;
                    label: string | null;
                    groupLabels: Readonly<Record<string, string>>;
                    placeholder: string | null;
                    disabled: boolean;
                    readOnly: boolean;
                    required: boolean;
                    invalid: boolean;
                }>;
            }>) => import("@pterror/interact-behavior/view").ItemId | null;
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
                selected: readonly import("@pterror/interact-behavior/view").ItemId[];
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
                total: import("@pterror/interact-widgets/combobox").i53;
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
                count: import("@pterror/interact-widgets/combobox").i53;
                text: string;
                textSelection: import("@pterror/interact-behavior/view").TextSelection | null;
                typed: boolean;
                query: string;
                asked: import("@pterror/interact-widgets/combobox").i53;
                open: boolean;
                inList: boolean;
                layout: Readonly<{
                    height: number;
                }>;
                start: number;
                end: number;
                width: number;
                focus: import("@pterror/interact-behavior/view").Ref | null;
                waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/combobox").ComboboxCommand>[];
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/combobox").i53;
                told: Readonly<{
                    tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                    ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
                }>;
                params: Readonly<{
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
                    count: import("@pterror/interact-widgets/combobox").i53;
                    value: import("@pterror/interact-behavior/view").ItemId | null;
                    layout: Readonly<{
                        height: number;
                    }>;
                    start: number;
                    end: number;
                    width: number;
                    overscan: import("@pterror/interact-widgets/combobox").i53;
                    label: string | null;
                    groupLabels: Readonly<Record<string, string>>;
                    placeholder: string | null;
                    disabled: boolean;
                    readOnly: boolean;
                    required: boolean;
                    invalid: boolean;
                }>;
            }>) => boolean;
            query: (state: Readonly<{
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
                selected: readonly import("@pterror/interact-behavior/view").ItemId[];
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
                total: import("@pterror/interact-widgets/combobox").i53;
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
                count: import("@pterror/interact-widgets/combobox").i53;
                text: string;
                textSelection: import("@pterror/interact-behavior/view").TextSelection | null;
                typed: boolean;
                query: string;
                asked: import("@pterror/interact-widgets/combobox").i53;
                open: boolean;
                inList: boolean;
                layout: Readonly<{
                    height: number;
                }>;
                start: number;
                end: number;
                width: number;
                focus: import("@pterror/interact-behavior/view").Ref | null;
                waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/combobox").ComboboxCommand>[];
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/combobox").i53;
                told: Readonly<{
                    tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                    ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
                }>;
                params: Readonly<{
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
                    count: import("@pterror/interact-widgets/combobox").i53;
                    value: import("@pterror/interact-behavior/view").ItemId | null;
                    layout: Readonly<{
                        height: number;
                    }>;
                    start: number;
                    end: number;
                    width: number;
                    overscan: import("@pterror/interact-widgets/combobox").i53;
                    label: string | null;
                    groupLabels: Readonly<Record<string, string>>;
                    placeholder: string | null;
                    disabled: boolean;
                    readOnly: boolean;
                    required: boolean;
                    invalid: boolean;
                }>;
            }>) => string;
            text: (state: Readonly<{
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
                selected: readonly import("@pterror/interact-behavior/view").ItemId[];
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
                total: import("@pterror/interact-widgets/combobox").i53;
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
                count: import("@pterror/interact-widgets/combobox").i53;
                text: string;
                textSelection: import("@pterror/interact-behavior/view").TextSelection | null;
                typed: boolean;
                query: string;
                asked: import("@pterror/interact-widgets/combobox").i53;
                open: boolean;
                inList: boolean;
                layout: Readonly<{
                    height: number;
                }>;
                start: number;
                end: number;
                width: number;
                focus: import("@pterror/interact-behavior/view").Ref | null;
                waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/combobox").ComboboxCommand>[];
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/combobox").i53;
                told: Readonly<{
                    tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                    ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
                }>;
                params: Readonly<{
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
                    count: import("@pterror/interact-widgets/combobox").i53;
                    value: import("@pterror/interact-behavior/view").ItemId | null;
                    layout: Readonly<{
                        height: number;
                    }>;
                    start: number;
                    end: number;
                    width: number;
                    overscan: import("@pterror/interact-widgets/combobox").i53;
                    label: string | null;
                    groupLabels: Readonly<Record<string, string>>;
                    placeholder: string | null;
                    disabled: boolean;
                    readOnly: boolean;
                    required: boolean;
                    invalid: boolean;
                }>;
            }>) => string;
            value: (state: Readonly<{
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
                selected: readonly import("@pterror/interact-behavior/view").ItemId[];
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
                total: import("@pterror/interact-widgets/combobox").i53;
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
                count: import("@pterror/interact-widgets/combobox").i53;
                text: string;
                textSelection: import("@pterror/interact-behavior/view").TextSelection | null;
                typed: boolean;
                query: string;
                asked: import("@pterror/interact-widgets/combobox").i53;
                open: boolean;
                inList: boolean;
                layout: Readonly<{
                    height: number;
                }>;
                start: number;
                end: number;
                width: number;
                focus: import("@pterror/interact-behavior/view").Ref | null;
                waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/combobox").ComboboxCommand>[];
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/combobox").i53;
                told: Readonly<{
                    tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                    ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
                }>;
                params: Readonly<{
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
                    count: import("@pterror/interact-widgets/combobox").i53;
                    value: import("@pterror/interact-behavior/view").ItemId | null;
                    layout: Readonly<{
                        height: number;
                    }>;
                    start: number;
                    end: number;
                    width: number;
                    overscan: import("@pterror/interact-widgets/combobox").i53;
                    label: string | null;
                    groupLabels: Readonly<Record<string, string>>;
                    placeholder: string | null;
                    disabled: boolean;
                    readOnly: boolean;
                    required: boolean;
                    invalid: boolean;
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
            }>, from: import("@pterror/interact-behavior/view").ItemId | null, by: import("@pterror/interact-widgets/combobox").i32) => import("@pterror/interact-behavior/view").ItemId | null) | null;
            itemsAt: ((collection: Readonly<{
                items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                labels: readonly string[];
                texts: readonly string[];
                disabled: readonly boolean[];
                groups: readonly string[];
                ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                unique: boolean;
                moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
            }>, from: import("@pterror/interact-widgets/combobox").i53, to: import("@pterror/interact-widgets/combobox").i53) => readonly import("@pterror/interact-behavior/view").ItemId[]) | null;
            locate: ((collection: Readonly<{
                items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                labels: readonly string[];
                texts: readonly string[];
                disabled: readonly boolean[];
                groups: readonly string[];
                ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                unique: boolean;
                moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
            }>, item: import("@pterror/interact-behavior/view").ItemId) => import("@pterror/interact-widgets/combobox").i53 | null) | null;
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
            filter: ((collection: Readonly<{
                items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                labels: readonly string[];
                texts: readonly string[];
                disabled: readonly boolean[];
                groups: readonly string[];
                ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                unique: boolean;
                moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
            }>, query: string) => Readonly<{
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
                count: import("@pterror/interact-widgets/combobox").i53;
            }>) | null;
            text: (collection: Readonly<{
                items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                labels: readonly string[];
                texts: readonly string[];
                disabled: readonly boolean[];
                groups: readonly string[];
                ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                unique: boolean;
                moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
            }>, item: import("@pterror/interact-behavior/view").ItemId) => string;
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
            applySelection: (items: readonly import("@pterror/interact-behavior/view").ItemId[], op: import("@pterror/interact-behavior/selection").SetOp) => readonly import("@pterror/interact-behavior/view").ItemId[];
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
            value?: import("@pterror/interact-behavior/view").ItemId | null | undefined;
            defaultValue?: import("@pterror/interact-behavior/view").ItemId | null | undefined;
            label?: string | null | undefined;
            placeholder?: string | null | undefined;
            disabled?: boolean | undefined;
            readOnly?: boolean | undefined;
            required?: boolean | undefined;
            invalid?: boolean | undefined;
            rowHeight?: number | undefined;
            implementations?: Partial<import("@pterror/interact-widgets/combobox").ComboboxImplementations<import("@pterror/interact-behavior/indexed-items").IndexedItems, import("@pterror/interact-widgets/combobox-component").Rows>> | undefined;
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
            count: import("@pterror/interact-widgets/combobox").i53;
            value: import("@pterror/interact-behavior/view").ItemId | null;
            layout: Readonly<{
                height: number;
            }>;
            start: number;
            end: number;
            width: number;
            overscan: import("@pterror/interact-widgets/combobox").i53;
            label: string | null;
            groupLabels: Readonly<Record<string, string>>;
            placeholder: string | null;
            disabled: boolean;
            readOnly: boolean;
            required: boolean;
            invalid: boolean;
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
            count: import("@pterror/interact-widgets/combobox").i53;
            value: import("@pterror/interact-behavior/view").ItemId | null;
            layout: Readonly<{
                height: number;
            }>;
            start: number;
            end: number;
            width: number;
            overscan: import("@pterror/interact-widgets/combobox").i53;
            label: string | null;
            groupLabels: Readonly<Record<string, string>>;
            placeholder: string | null;
            disabled: boolean;
            readOnly: boolean;
            required: boolean;
            invalid: boolean;
        }>) => import("@pterror/interact-widgets/combobox-component").Input) | undefined;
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
            value?: import("@pterror/interact-behavior/view").ItemId | null | undefined;
            defaultValue?: import("@pterror/interact-behavior/view").ItemId | null | undefined;
            label?: string | null | undefined;
            placeholder?: string | null | undefined;
            disabled?: boolean | undefined;
            readOnly?: boolean | undefined;
            required?: boolean | undefined;
            invalid?: boolean | undefined;
            rowHeight?: number | undefined;
            implementations?: Partial<import("@pterror/interact-widgets/combobox").ComboboxImplementations<import("@pterror/interact-behavior/indexed-items").IndexedItems, import("@pterror/interact-widgets/combobox-component").Rows>> | undefined;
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
            value?: import("@pterror/interact-behavior/view").ItemId | null | undefined;
            defaultValue?: import("@pterror/interact-behavior/view").ItemId | null | undefined;
            label?: string | null | undefined;
            placeholder?: string | null | undefined;
            disabled?: boolean | undefined;
            readOnly?: boolean | undefined;
            required?: boolean | undefined;
            invalid?: boolean | undefined;
            rowHeight?: number | undefined;
            implementations?: Partial<import("@pterror/interact-widgets/combobox").ComboboxImplementations<import("@pterror/interact-behavior/indexed-items").IndexedItems, import("@pterror/interact-widgets/combobox-component").Rows>> | undefined;
        }>) => import("@pterror/interact-behavior/view").ItemId | null) | undefined;
        shared?: ((told: import("@pterror/interact-dom/drag-context").SharedDragTold) => import("@pterror/interact-widgets/combobox-component").Input) | undefined;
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
            value?: import("@pterror/interact-behavior/view").ItemId | null | undefined;
            defaultValue?: import("@pterror/interact-behavior/view").ItemId | null | undefined;
            label?: string | null | undefined;
            placeholder?: string | null | undefined;
            disabled?: boolean | undefined;
            readOnly?: boolean | undefined;
            required?: boolean | undefined;
            invalid?: boolean | undefined;
            rowHeight?: number | undefined;
            implementations?: Partial<import("@pterror/interact-widgets/combobox").ComboboxImplementations<import("@pterror/interact-behavior/indexed-items").IndexedItems, import("@pterror/interact-widgets/combobox-component").Rows>> | undefined;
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
            value?: import("@pterror/interact-behavior/view").ItemId | null | undefined;
            defaultValue?: import("@pterror/interact-behavior/view").ItemId | null | undefined;
            label?: string | null | undefined;
            placeholder?: string | null | undefined;
            disabled?: boolean | undefined;
            readOnly?: boolean | undefined;
            required?: boolean | undefined;
            invalid?: boolean | undefined;
            rowHeight?: number | undefined;
            implementations?: Partial<import("@pterror/interact-widgets/combobox").ComboboxImplementations<import("@pterror/interact-behavior/indexed-items").IndexedItems, import("@pterror/interact-widgets/combobox-component").Rows>> | undefined;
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
            }>, from: import("@pterror/interact-behavior/view").ItemId | null, by: import("@pterror/interact-widgets/combobox").i32) => import("@pterror/interact-behavior/view").ItemId | null) | null;
            itemsAt: ((collection: Readonly<{
                items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                labels: readonly string[];
                texts: readonly string[];
                disabled: readonly boolean[];
                groups: readonly string[];
                ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                unique: boolean;
                moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
            }>, from: import("@pterror/interact-widgets/combobox").i53, to: import("@pterror/interact-widgets/combobox").i53) => readonly import("@pterror/interact-behavior/view").ItemId[]) | null;
            locate: ((collection: Readonly<{
                items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                labels: readonly string[];
                texts: readonly string[];
                disabled: readonly boolean[];
                groups: readonly string[];
                ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                unique: boolean;
                moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
            }>, item: import("@pterror/interact-behavior/view").ItemId) => import("@pterror/interact-widgets/combobox").i53 | null) | null;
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
            filter: ((collection: Readonly<{
                items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                labels: readonly string[];
                texts: readonly string[];
                disabled: readonly boolean[];
                groups: readonly string[];
                ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                unique: boolean;
                moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
            }>, query: string) => Readonly<{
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
                count: import("@pterror/interact-widgets/combobox").i53;
            }>) | null;
            text: (collection: Readonly<{
                items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                labels: readonly string[];
                texts: readonly string[];
                disabled: readonly boolean[];
                groups: readonly string[];
                ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                unique: boolean;
                moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
            }>, item: import("@pterror/interact-behavior/view").ItemId) => string;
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
            applySelection: (items: readonly import("@pterror/interact-behavior/view").ItemId[], op: import("@pterror/interact-behavior/selection").SetOp) => readonly import("@pterror/interact-behavior/view").ItemId[];
        }>, out: Readonly<{
            send: (input: import("@pterror/interact-widgets/combobox-component").Input) => void;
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
                value?: import("@pterror/interact-behavior/view").ItemId | null | undefined;
                defaultValue?: import("@pterror/interact-behavior/view").ItemId | null | undefined;
                label?: string | null | undefined;
                placeholder?: string | null | undefined;
                disabled?: boolean | undefined;
                readOnly?: boolean | undefined;
                required?: boolean | undefined;
                invalid?: boolean | undefined;
                rowHeight?: number | undefined;
                implementations?: Partial<import("@pterror/interact-widgets/combobox").ComboboxImplementations<import("@pterror/interact-behavior/indexed-items").IndexedItems, import("@pterror/interact-widgets/combobox-component").Rows>> | undefined;
            }>) => void;
        }>;
    }>[];
    bindings: Readonly<{
        scope: string;
        bindings: readonly import("@pterror/interact-widgets/listbox-bindings").ListboxBinding<import("@pterror/interact-widgets/combobox").ComboboxCommand>[];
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
            count: import("@pterror/interact-widgets/combobox").i53;
            value: import("@pterror/interact-behavior/view").ItemId | null;
            layout: Readonly<{
                height: number;
            }>;
            start: number;
            end: number;
            width: number;
            overscan: import("@pterror/interact-widgets/combobox").i53;
            label: string | null;
            groupLabels: Readonly<Record<string, string>>;
            placeholder: string | null;
            disabled: boolean;
            readOnly: boolean;
            required: boolean;
            invalid: boolean;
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
            selected: readonly import("@pterror/interact-behavior/view").ItemId[];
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
            total: import("@pterror/interact-widgets/combobox").i53;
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
            count: import("@pterror/interact-widgets/combobox").i53;
            text: string;
            textSelection: import("@pterror/interact-behavior/view").TextSelection | null;
            typed: boolean;
            query: string;
            asked: import("@pterror/interact-widgets/combobox").i53;
            open: boolean;
            inList: boolean;
            layout: Readonly<{
                height: number;
            }>;
            start: number;
            end: number;
            width: number;
            focus: import("@pterror/interact-behavior/view").Ref | null;
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/combobox").ComboboxCommand>[];
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/combobox").i53;
            told: Readonly<{
                tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
            }>;
            params: Readonly<{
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
                count: import("@pterror/interact-widgets/combobox").i53;
                value: import("@pterror/interact-behavior/view").ItemId | null;
                layout: Readonly<{
                    height: number;
                }>;
                start: number;
                end: number;
                width: number;
                overscan: import("@pterror/interact-widgets/combobox").i53;
                label: string | null;
                groupLabels: Readonly<Record<string, string>>;
                placeholder: string | null;
                disabled: boolean;
                readOnly: boolean;
                required: boolean;
                invalid: boolean;
            }>;
        }>, import("@pterror/interact-widgets/combobox").ComboboxEffect>;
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
            selected: readonly import("@pterror/interact-behavior/view").ItemId[];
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
            total: import("@pterror/interact-widgets/combobox").i53;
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
            count: import("@pterror/interact-widgets/combobox").i53;
            text: string;
            textSelection: import("@pterror/interact-behavior/view").TextSelection | null;
            typed: boolean;
            query: string;
            asked: import("@pterror/interact-widgets/combobox").i53;
            open: boolean;
            inList: boolean;
            layout: Readonly<{
                height: number;
            }>;
            start: number;
            end: number;
            width: number;
            focus: import("@pterror/interact-behavior/view").Ref | null;
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/combobox").ComboboxCommand>[];
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/combobox").i53;
            told: Readonly<{
                tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
            }>;
            params: Readonly<{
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
                count: import("@pterror/interact-widgets/combobox").i53;
                value: import("@pterror/interact-behavior/view").ItemId | null;
                layout: Readonly<{
                    height: number;
                }>;
                start: number;
                end: number;
                width: number;
                overscan: import("@pterror/interact-widgets/combobox").i53;
                label: string | null;
                groupLabels: Readonly<Record<string, string>>;
                placeholder: string | null;
                disabled: boolean;
                readOnly: boolean;
                required: boolean;
                invalid: boolean;
            }>;
        }>, input: import("@pterror/interact-widgets/combobox").ComboboxInput<Readonly<{
            items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
            labels: readonly string[];
            texts: readonly string[];
            disabled: readonly boolean[];
            groups: readonly string[];
            ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
            unique: boolean;
            moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
        }>, Readonly<{
            height: number;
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
            selected: readonly import("@pterror/interact-behavior/view").ItemId[];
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
            total: import("@pterror/interact-widgets/combobox").i53;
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
            count: import("@pterror/interact-widgets/combobox").i53;
            text: string;
            textSelection: import("@pterror/interact-behavior/view").TextSelection | null;
            typed: boolean;
            query: string;
            asked: import("@pterror/interact-widgets/combobox").i53;
            open: boolean;
            inList: boolean;
            layout: Readonly<{
                height: number;
            }>;
            start: number;
            end: number;
            width: number;
            focus: import("@pterror/interact-behavior/view").Ref | null;
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/combobox").ComboboxCommand>[];
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/combobox").i53;
            told: Readonly<{
                tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
            }>;
            params: Readonly<{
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
                count: import("@pterror/interact-widgets/combobox").i53;
                value: import("@pterror/interact-behavior/view").ItemId | null;
                layout: Readonly<{
                    height: number;
                }>;
                start: number;
                end: number;
                width: number;
                overscan: import("@pterror/interact-widgets/combobox").i53;
                label: string | null;
                groupLabels: Readonly<Record<string, string>>;
                placeholder: string | null;
                disabled: boolean;
                readOnly: boolean;
                required: boolean;
                invalid: boolean;
            }>;
        }>, import("@pterror/interact-widgets/combobox").ComboboxEffect>;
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
            selected: readonly import("@pterror/interact-behavior/view").ItemId[];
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
            total: import("@pterror/interact-widgets/combobox").i53;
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
            count: import("@pterror/interact-widgets/combobox").i53;
            text: string;
            textSelection: import("@pterror/interact-behavior/view").TextSelection | null;
            typed: boolean;
            query: string;
            asked: import("@pterror/interact-widgets/combobox").i53;
            open: boolean;
            inList: boolean;
            layout: Readonly<{
                height: number;
            }>;
            start: number;
            end: number;
            width: number;
            focus: import("@pterror/interact-behavior/view").Ref | null;
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/combobox").ComboboxCommand>[];
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/combobox").i53;
            told: Readonly<{
                tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
            }>;
            params: Readonly<{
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
                count: import("@pterror/interact-widgets/combobox").i53;
                value: import("@pterror/interact-behavior/view").ItemId | null;
                layout: Readonly<{
                    height: number;
                }>;
                start: number;
                end: number;
                width: number;
                overscan: import("@pterror/interact-widgets/combobox").i53;
                label: string | null;
                groupLabels: Readonly<Record<string, string>>;
                placeholder: string | null;
                disabled: boolean;
                readOnly: boolean;
                required: boolean;
                invalid: boolean;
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
            count: import("@pterror/interact-widgets/combobox").i53;
            value: import("@pterror/interact-behavior/view").ItemId | null;
            layout: Readonly<{
                height: number;
            }>;
            start: number;
            end: number;
            width: number;
            overscan: import("@pterror/interact-widgets/combobox").i53;
            label: string | null;
            groupLabels: Readonly<Record<string, string>>;
            placeholder: string | null;
            disabled: boolean;
            readOnly: boolean;
            required: boolean;
            invalid: boolean;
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
            selected: readonly import("@pterror/interact-behavior/view").ItemId[];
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
            total: import("@pterror/interact-widgets/combobox").i53;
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
            count: import("@pterror/interact-widgets/combobox").i53;
            text: string;
            textSelection: import("@pterror/interact-behavior/view").TextSelection | null;
            typed: boolean;
            query: string;
            asked: import("@pterror/interact-widgets/combobox").i53;
            open: boolean;
            inList: boolean;
            layout: Readonly<{
                height: number;
            }>;
            start: number;
            end: number;
            width: number;
            focus: import("@pterror/interact-behavior/view").Ref | null;
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/combobox").ComboboxCommand>[];
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/combobox").i53;
            told: Readonly<{
                tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
            }>;
            params: Readonly<{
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
                count: import("@pterror/interact-widgets/combobox").i53;
                value: import("@pterror/interact-behavior/view").ItemId | null;
                layout: Readonly<{
                    height: number;
                }>;
                start: number;
                end: number;
                width: number;
                overscan: import("@pterror/interact-widgets/combobox").i53;
                label: string | null;
                groupLabels: Readonly<Record<string, string>>;
                placeholder: string | null;
                disabled: boolean;
                readOnly: boolean;
                required: boolean;
                invalid: boolean;
            }>;
        }>) => import("@pterror/interact-behavior/view").ItemId | null;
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
            selected: readonly import("@pterror/interact-behavior/view").ItemId[];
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
            total: import("@pterror/interact-widgets/combobox").i53;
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
            count: import("@pterror/interact-widgets/combobox").i53;
            text: string;
            textSelection: import("@pterror/interact-behavior/view").TextSelection | null;
            typed: boolean;
            query: string;
            asked: import("@pterror/interact-widgets/combobox").i53;
            open: boolean;
            inList: boolean;
            layout: Readonly<{
                height: number;
            }>;
            start: number;
            end: number;
            width: number;
            focus: import("@pterror/interact-behavior/view").Ref | null;
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/combobox").ComboboxCommand>[];
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/combobox").i53;
            told: Readonly<{
                tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
            }>;
            params: Readonly<{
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
                count: import("@pterror/interact-widgets/combobox").i53;
                value: import("@pterror/interact-behavior/view").ItemId | null;
                layout: Readonly<{
                    height: number;
                }>;
                start: number;
                end: number;
                width: number;
                overscan: import("@pterror/interact-widgets/combobox").i53;
                label: string | null;
                groupLabels: Readonly<Record<string, string>>;
                placeholder: string | null;
                disabled: boolean;
                readOnly: boolean;
                required: boolean;
                invalid: boolean;
            }>;
        }>) => boolean;
        query: (state: Readonly<{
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
            selected: readonly import("@pterror/interact-behavior/view").ItemId[];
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
            total: import("@pterror/interact-widgets/combobox").i53;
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
            count: import("@pterror/interact-widgets/combobox").i53;
            text: string;
            textSelection: import("@pterror/interact-behavior/view").TextSelection | null;
            typed: boolean;
            query: string;
            asked: import("@pterror/interact-widgets/combobox").i53;
            open: boolean;
            inList: boolean;
            layout: Readonly<{
                height: number;
            }>;
            start: number;
            end: number;
            width: number;
            focus: import("@pterror/interact-behavior/view").Ref | null;
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/combobox").ComboboxCommand>[];
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/combobox").i53;
            told: Readonly<{
                tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
            }>;
            params: Readonly<{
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
                count: import("@pterror/interact-widgets/combobox").i53;
                value: import("@pterror/interact-behavior/view").ItemId | null;
                layout: Readonly<{
                    height: number;
                }>;
                start: number;
                end: number;
                width: number;
                overscan: import("@pterror/interact-widgets/combobox").i53;
                label: string | null;
                groupLabels: Readonly<Record<string, string>>;
                placeholder: string | null;
                disabled: boolean;
                readOnly: boolean;
                required: boolean;
                invalid: boolean;
            }>;
        }>) => string;
        text: (state: Readonly<{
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
            selected: readonly import("@pterror/interact-behavior/view").ItemId[];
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
            total: import("@pterror/interact-widgets/combobox").i53;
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
            count: import("@pterror/interact-widgets/combobox").i53;
            text: string;
            textSelection: import("@pterror/interact-behavior/view").TextSelection | null;
            typed: boolean;
            query: string;
            asked: import("@pterror/interact-widgets/combobox").i53;
            open: boolean;
            inList: boolean;
            layout: Readonly<{
                height: number;
            }>;
            start: number;
            end: number;
            width: number;
            focus: import("@pterror/interact-behavior/view").Ref | null;
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/combobox").ComboboxCommand>[];
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/combobox").i53;
            told: Readonly<{
                tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
            }>;
            params: Readonly<{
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
                count: import("@pterror/interact-widgets/combobox").i53;
                value: import("@pterror/interact-behavior/view").ItemId | null;
                layout: Readonly<{
                    height: number;
                }>;
                start: number;
                end: number;
                width: number;
                overscan: import("@pterror/interact-widgets/combobox").i53;
                label: string | null;
                groupLabels: Readonly<Record<string, string>>;
                placeholder: string | null;
                disabled: boolean;
                readOnly: boolean;
                required: boolean;
                invalid: boolean;
            }>;
        }>) => string;
        value: (state: Readonly<{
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
            selected: readonly import("@pterror/interact-behavior/view").ItemId[];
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
            total: import("@pterror/interact-widgets/combobox").i53;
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
            count: import("@pterror/interact-widgets/combobox").i53;
            text: string;
            textSelection: import("@pterror/interact-behavior/view").TextSelection | null;
            typed: boolean;
            query: string;
            asked: import("@pterror/interact-widgets/combobox").i53;
            open: boolean;
            inList: boolean;
            layout: Readonly<{
                height: number;
            }>;
            start: number;
            end: number;
            width: number;
            focus: import("@pterror/interact-behavior/view").Ref | null;
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/combobox").ComboboxCommand>[];
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/combobox").i53;
            told: Readonly<{
                tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
            }>;
            params: Readonly<{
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
                count: import("@pterror/interact-widgets/combobox").i53;
                value: import("@pterror/interact-behavior/view").ItemId | null;
                layout: Readonly<{
                    height: number;
                }>;
                start: number;
                end: number;
                width: number;
                overscan: import("@pterror/interact-widgets/combobox").i53;
                label: string | null;
                groupLabels: Readonly<Record<string, string>>;
                placeholder: string | null;
                disabled: boolean;
                readOnly: boolean;
                required: boolean;
                invalid: boolean;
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
        count: import("@pterror/interact-widgets/combobox").i53;
        value: import("@pterror/interact-behavior/view").ItemId | null;
        layout: Readonly<{
            height: number;
        }>;
        start: number;
        end: number;
        width: number;
        overscan: import("@pterror/interact-widgets/combobox").i53;
        label: string | null;
        groupLabels: Readonly<Record<string, string>>;
        placeholder: string | null;
        disabled: boolean;
        readOnly: boolean;
        required: boolean;
        invalid: boolean;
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
            count: import("@pterror/interact-widgets/combobox").i53;
            value: import("@pterror/interact-behavior/view").ItemId | null;
            layout: Readonly<{
                height: number;
            }>;
            start: number;
            end: number;
            width: number;
            overscan: import("@pterror/interact-widgets/combobox").i53;
            label: string | null;
            groupLabels: Readonly<Record<string, string>>;
            placeholder: string | null;
            disabled: boolean;
            readOnly: boolean;
            required: boolean;
            invalid: boolean;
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
            selected: readonly import("@pterror/interact-behavior/view").ItemId[];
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
            total: import("@pterror/interact-widgets/combobox").i53;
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
            count: import("@pterror/interact-widgets/combobox").i53;
            text: string;
            textSelection: import("@pterror/interact-behavior/view").TextSelection | null;
            typed: boolean;
            query: string;
            asked: import("@pterror/interact-widgets/combobox").i53;
            open: boolean;
            inList: boolean;
            layout: Readonly<{
                height: number;
            }>;
            start: number;
            end: number;
            width: number;
            focus: import("@pterror/interact-behavior/view").Ref | null;
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/combobox").ComboboxCommand>[];
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/combobox").i53;
            told: Readonly<{
                tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
            }>;
            params: Readonly<{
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
                count: import("@pterror/interact-widgets/combobox").i53;
                value: import("@pterror/interact-behavior/view").ItemId | null;
                layout: Readonly<{
                    height: number;
                }>;
                start: number;
                end: number;
                width: number;
                overscan: import("@pterror/interact-widgets/combobox").i53;
                label: string | null;
                groupLabels: Readonly<Record<string, string>>;
                placeholder: string | null;
                disabled: boolean;
                readOnly: boolean;
                required: boolean;
                invalid: boolean;
            }>;
        }>, import("@pterror/interact-widgets/combobox").ComboboxEffect>;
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
            selected: readonly import("@pterror/interact-behavior/view").ItemId[];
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
            total: import("@pterror/interact-widgets/combobox").i53;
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
            count: import("@pterror/interact-widgets/combobox").i53;
            text: string;
            textSelection: import("@pterror/interact-behavior/view").TextSelection | null;
            typed: boolean;
            query: string;
            asked: import("@pterror/interact-widgets/combobox").i53;
            open: boolean;
            inList: boolean;
            layout: Readonly<{
                height: number;
            }>;
            start: number;
            end: number;
            width: number;
            focus: import("@pterror/interact-behavior/view").Ref | null;
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/combobox").ComboboxCommand>[];
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/combobox").i53;
            told: Readonly<{
                tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
            }>;
            params: Readonly<{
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
                count: import("@pterror/interact-widgets/combobox").i53;
                value: import("@pterror/interact-behavior/view").ItemId | null;
                layout: Readonly<{
                    height: number;
                }>;
                start: number;
                end: number;
                width: number;
                overscan: import("@pterror/interact-widgets/combobox").i53;
                label: string | null;
                groupLabels: Readonly<Record<string, string>>;
                placeholder: string | null;
                disabled: boolean;
                readOnly: boolean;
                required: boolean;
                invalid: boolean;
            }>;
        }>, input: import("@pterror/interact-widgets/combobox").ComboboxInput<Readonly<{
            items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
            labels: readonly string[];
            texts: readonly string[];
            disabled: readonly boolean[];
            groups: readonly string[];
            ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
            unique: boolean;
            moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
        }>, Readonly<{
            height: number;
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
            selected: readonly import("@pterror/interact-behavior/view").ItemId[];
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
            total: import("@pterror/interact-widgets/combobox").i53;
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
            count: import("@pterror/interact-widgets/combobox").i53;
            text: string;
            textSelection: import("@pterror/interact-behavior/view").TextSelection | null;
            typed: boolean;
            query: string;
            asked: import("@pterror/interact-widgets/combobox").i53;
            open: boolean;
            inList: boolean;
            layout: Readonly<{
                height: number;
            }>;
            start: number;
            end: number;
            width: number;
            focus: import("@pterror/interact-behavior/view").Ref | null;
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/combobox").ComboboxCommand>[];
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/combobox").i53;
            told: Readonly<{
                tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
            }>;
            params: Readonly<{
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
                count: import("@pterror/interact-widgets/combobox").i53;
                value: import("@pterror/interact-behavior/view").ItemId | null;
                layout: Readonly<{
                    height: number;
                }>;
                start: number;
                end: number;
                width: number;
                overscan: import("@pterror/interact-widgets/combobox").i53;
                label: string | null;
                groupLabels: Readonly<Record<string, string>>;
                placeholder: string | null;
                disabled: boolean;
                readOnly: boolean;
                required: boolean;
                invalid: boolean;
            }>;
        }>, import("@pterror/interact-widgets/combobox").ComboboxEffect>;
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
            selected: readonly import("@pterror/interact-behavior/view").ItemId[];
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
            total: import("@pterror/interact-widgets/combobox").i53;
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
            count: import("@pterror/interact-widgets/combobox").i53;
            text: string;
            textSelection: import("@pterror/interact-behavior/view").TextSelection | null;
            typed: boolean;
            query: string;
            asked: import("@pterror/interact-widgets/combobox").i53;
            open: boolean;
            inList: boolean;
            layout: Readonly<{
                height: number;
            }>;
            start: number;
            end: number;
            width: number;
            focus: import("@pterror/interact-behavior/view").Ref | null;
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/combobox").ComboboxCommand>[];
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/combobox").i53;
            told: Readonly<{
                tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
            }>;
            params: Readonly<{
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
                count: import("@pterror/interact-widgets/combobox").i53;
                value: import("@pterror/interact-behavior/view").ItemId | null;
                layout: Readonly<{
                    height: number;
                }>;
                start: number;
                end: number;
                width: number;
                overscan: import("@pterror/interact-widgets/combobox").i53;
                label: string | null;
                groupLabels: Readonly<Record<string, string>>;
                placeholder: string | null;
                disabled: boolean;
                readOnly: boolean;
                required: boolean;
                invalid: boolean;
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
            count: import("@pterror/interact-widgets/combobox").i53;
            value: import("@pterror/interact-behavior/view").ItemId | null;
            layout: Readonly<{
                height: number;
            }>;
            start: number;
            end: number;
            width: number;
            overscan: import("@pterror/interact-widgets/combobox").i53;
            label: string | null;
            groupLabels: Readonly<Record<string, string>>;
            placeholder: string | null;
            disabled: boolean;
            readOnly: boolean;
            required: boolean;
            invalid: boolean;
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
            selected: readonly import("@pterror/interact-behavior/view").ItemId[];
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
            total: import("@pterror/interact-widgets/combobox").i53;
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
            count: import("@pterror/interact-widgets/combobox").i53;
            text: string;
            textSelection: import("@pterror/interact-behavior/view").TextSelection | null;
            typed: boolean;
            query: string;
            asked: import("@pterror/interact-widgets/combobox").i53;
            open: boolean;
            inList: boolean;
            layout: Readonly<{
                height: number;
            }>;
            start: number;
            end: number;
            width: number;
            focus: import("@pterror/interact-behavior/view").Ref | null;
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/combobox").ComboboxCommand>[];
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/combobox").i53;
            told: Readonly<{
                tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
            }>;
            params: Readonly<{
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
                count: import("@pterror/interact-widgets/combobox").i53;
                value: import("@pterror/interact-behavior/view").ItemId | null;
                layout: Readonly<{
                    height: number;
                }>;
                start: number;
                end: number;
                width: number;
                overscan: import("@pterror/interact-widgets/combobox").i53;
                label: string | null;
                groupLabels: Readonly<Record<string, string>>;
                placeholder: string | null;
                disabled: boolean;
                readOnly: boolean;
                required: boolean;
                invalid: boolean;
            }>;
        }>) => import("@pterror/interact-behavior/view").ItemId | null;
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
            selected: readonly import("@pterror/interact-behavior/view").ItemId[];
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
            total: import("@pterror/interact-widgets/combobox").i53;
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
            count: import("@pterror/interact-widgets/combobox").i53;
            text: string;
            textSelection: import("@pterror/interact-behavior/view").TextSelection | null;
            typed: boolean;
            query: string;
            asked: import("@pterror/interact-widgets/combobox").i53;
            open: boolean;
            inList: boolean;
            layout: Readonly<{
                height: number;
            }>;
            start: number;
            end: number;
            width: number;
            focus: import("@pterror/interact-behavior/view").Ref | null;
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/combobox").ComboboxCommand>[];
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/combobox").i53;
            told: Readonly<{
                tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
            }>;
            params: Readonly<{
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
                count: import("@pterror/interact-widgets/combobox").i53;
                value: import("@pterror/interact-behavior/view").ItemId | null;
                layout: Readonly<{
                    height: number;
                }>;
                start: number;
                end: number;
                width: number;
                overscan: import("@pterror/interact-widgets/combobox").i53;
                label: string | null;
                groupLabels: Readonly<Record<string, string>>;
                placeholder: string | null;
                disabled: boolean;
                readOnly: boolean;
                required: boolean;
                invalid: boolean;
            }>;
        }>) => boolean;
        query: (state: Readonly<{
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
            selected: readonly import("@pterror/interact-behavior/view").ItemId[];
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
            total: import("@pterror/interact-widgets/combobox").i53;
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
            count: import("@pterror/interact-widgets/combobox").i53;
            text: string;
            textSelection: import("@pterror/interact-behavior/view").TextSelection | null;
            typed: boolean;
            query: string;
            asked: import("@pterror/interact-widgets/combobox").i53;
            open: boolean;
            inList: boolean;
            layout: Readonly<{
                height: number;
            }>;
            start: number;
            end: number;
            width: number;
            focus: import("@pterror/interact-behavior/view").Ref | null;
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/combobox").ComboboxCommand>[];
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/combobox").i53;
            told: Readonly<{
                tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
            }>;
            params: Readonly<{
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
                count: import("@pterror/interact-widgets/combobox").i53;
                value: import("@pterror/interact-behavior/view").ItemId | null;
                layout: Readonly<{
                    height: number;
                }>;
                start: number;
                end: number;
                width: number;
                overscan: import("@pterror/interact-widgets/combobox").i53;
                label: string | null;
                groupLabels: Readonly<Record<string, string>>;
                placeholder: string | null;
                disabled: boolean;
                readOnly: boolean;
                required: boolean;
                invalid: boolean;
            }>;
        }>) => string;
        text: (state: Readonly<{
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
            selected: readonly import("@pterror/interact-behavior/view").ItemId[];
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
            total: import("@pterror/interact-widgets/combobox").i53;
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
            count: import("@pterror/interact-widgets/combobox").i53;
            text: string;
            textSelection: import("@pterror/interact-behavior/view").TextSelection | null;
            typed: boolean;
            query: string;
            asked: import("@pterror/interact-widgets/combobox").i53;
            open: boolean;
            inList: boolean;
            layout: Readonly<{
                height: number;
            }>;
            start: number;
            end: number;
            width: number;
            focus: import("@pterror/interact-behavior/view").Ref | null;
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/combobox").ComboboxCommand>[];
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/combobox").i53;
            told: Readonly<{
                tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
            }>;
            params: Readonly<{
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
                count: import("@pterror/interact-widgets/combobox").i53;
                value: import("@pterror/interact-behavior/view").ItemId | null;
                layout: Readonly<{
                    height: number;
                }>;
                start: number;
                end: number;
                width: number;
                overscan: import("@pterror/interact-widgets/combobox").i53;
                label: string | null;
                groupLabels: Readonly<Record<string, string>>;
                placeholder: string | null;
                disabled: boolean;
                readOnly: boolean;
                required: boolean;
                invalid: boolean;
            }>;
        }>) => string;
        value: (state: Readonly<{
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
            selected: readonly import("@pterror/interact-behavior/view").ItemId[];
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
            total: import("@pterror/interact-widgets/combobox").i53;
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
            count: import("@pterror/interact-widgets/combobox").i53;
            text: string;
            textSelection: import("@pterror/interact-behavior/view").TextSelection | null;
            typed: boolean;
            query: string;
            asked: import("@pterror/interact-widgets/combobox").i53;
            open: boolean;
            inList: boolean;
            layout: Readonly<{
                height: number;
            }>;
            start: number;
            end: number;
            width: number;
            focus: import("@pterror/interact-behavior/view").Ref | null;
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/combobox").ComboboxCommand>[];
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/combobox").i53;
            told: Readonly<{
                tracked: readonly import("@pterror/interact-behavior/view").ItemId[];
                ranks: import("@pterror/interact-widgets/listbox-windowing").Ranks;
            }>;
            params: Readonly<{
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
                count: import("@pterror/interact-widgets/combobox").i53;
                value: import("@pterror/interact-behavior/view").ItemId | null;
                layout: Readonly<{
                    height: number;
                }>;
                start: number;
                end: number;
                width: number;
                overscan: import("@pterror/interact-widgets/combobox").i53;
                label: string | null;
                groupLabels: Readonly<Record<string, string>>;
                placeholder: string | null;
                disabled: boolean;
                readOnly: boolean;
                required: boolean;
                invalid: boolean;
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
        count: import("@pterror/interact-widgets/combobox").i53;
        value: import("@pterror/interact-behavior/view").ItemId | null;
        layout: Readonly<{
            height: number;
        }>;
        start: number;
        end: number;
        width: number;
        overscan: import("@pterror/interact-widgets/combobox").i53;
        label: string | null;
        groupLabels: Readonly<Record<string, string>>;
        placeholder: string | null;
        disabled: boolean;
        readOnly: boolean;
        required: boolean;
        invalid: boolean;
    }>, host: Readonly<{
        view: (view: import("@pterror/interact-behavior/view").View) => void;
        effect: (effect: unknown) => void;
        implementations: Readonly<{
            [question: string]: import("@pterror/interact-behavior/host").Implementation<import("@pterror/interact-widgets/combobox-component").Input>;
        }>;
        tables: readonly Readonly<{
            scope: string;
            bindings: readonly import("@pterror/interact-widgets/listbox-bindings").ListboxBinding<import("@pterror/interact-widgets/combobox").ComboboxCommand>[];
        }>[] | undefined;
        now: () => number;
        schedule: (at: number, run: () => void) => () => void;
        mac: boolean;
    }>) => Readonly<{
        input: (input: import("@pterror/interact-dom/input").DomInput) => boolean;
        send: (input: import("@pterror/interact-widgets/combobox-component").Input) => void;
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
            count: import("@pterror/interact-widgets/combobox").i53;
            value: import("@pterror/interact-behavior/view").ItemId | null;
            layout: Readonly<{
                height: number;
            }>;
            start: number;
            end: number;
            width: number;
            overscan: import("@pterror/interact-widgets/combobox").i53;
            label: string | null;
            groupLabels: Readonly<Record<string, string>>;
            placeholder: string | null;
            disabled: boolean;
            readOnly: boolean;
            required: boolean;
            invalid: boolean;
        }>) => void;
        stop: () => void;
    }>;
}>;
export type ComboboxProps = PropsOf<typeof ready>;
export type ComboboxElement = ElementOf<typeof ready>;
/**
 * The editable combobox of the WAI-ARIA APG with list autocomplete (combobox.js) as a component: a field and a
 * listbox of the options what is typed finds, in a popup against it, drawn windowed in rows of `rowHeight` pixels.
 * Options are drawn by the host, by default as their identities, which are also their text. `items` is the options'
 * identities in order, and `value` the option chosen (`null`: none); each is the app's when its prop is given, and the
 * component's own otherwise, starting from `defaultItems` or `defaultValue`. A choice is told to the app, which
 * settles it; the combobox never changes the options. Each new query (the text typed) is the `query` event, its `query`
 * the text, for an app that offers what was typed as an option of its own, one whose text the query finds.
 *
 * As a custom element (`<interact-combobox>`): each prop is a property, and those an attribute can give an attribute
 * too, in kebab case. `items` and `value` hold the value now, and a change to one is a cancelable `itemschange` or
 * `valuechange` event (`detail.value` the value after it), which the property takes unless the event is canceled. It
 * draws in a shadow root of its own, or into itself with the `light` attribute; server HTML (`comboboxHTML`) is
 * hydrated where it draws.
 * @returns {new () => ComboboxElement} The element's class, made anew each call, for the app to define
 */
declare function comboboxElement(): new () => ComboboxElement;
/**
 * Defines the element in a registry (by default the page's), under a tag (by default `interact-combobox`), unless the
 * registry has that tag already
 * @param {CustomElementRegistry} [registry] - The registry
 * @param {string} [tag] - The tag
 * @returns {void}
 */
declare function defineCombobox(registry?: CustomElementRegistry, tag?: string): void;
/**
 * The element as a server renders it, from its props: its tag, its attributes (its `id`, `light`, and the props an
 * attribute gives), and its drawing, in a declarative shadow root unless it is in light DOM. The client gives the
 * element the same props, setting those no attribute gives as properties before the element is defined
 * @param {ComboboxProps} props - Its props
 * @param {ServerOptions} [options] - How it is rendered
 * @returns {string} The HTML
 */
declare function comboboxHTML(props: ComboboxProps, options?: ServerOptions): string;
export { defineCombobox, comboboxElement, comboboxHTML };
