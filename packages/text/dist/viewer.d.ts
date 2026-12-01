/**
 * A text drawn for reading: a walk over its syntax tree into DOM, by the same Rules the editor draws with, leaving the
 * marks out. Text is drawn exactly as written (the app's text class keeps whitespace, `white-space: pre-wrap`, as the
 * editor's does), so each text node is a run of the source and every place in the DOM maps back to a source position.
 * The viewer also leaves out the whitespace that only separates a mark from the text of its line ("# Title",
 * "> quote"), and the line break of a line holding nothing but marks (a code fence).
 */
import { TreeFragment } from '@lezer/common';
export type SyntaxNode = import('@lezer/common').SyntaxNode;
export type Rules = import('./rules.js').Rules;
export type Widget = import('./rules.js').Widget;
export type Rule = import('./rules.js').Rule;
export type Grammar = Readonly<{
    parse: (text: string, fragments?: readonly TreeFragment[]) => import('@lezer/common').Tree;
}>;
export type Range = Readonly<{
    from: number;
    to: number;
    class: string;
    attributes?: Readonly<Record<string, string>>;
}>;
export type OverlayContext = Readonly<{
    slice: import('./rules.js').Slice;
    tree: import('@lezer/common').Tree;
}>;
export type Overlay = Readonly<{
    ranges: (from: number, to: number, context: OverlayContext) => import('./maybe-promise.js').MaybePromise<readonly Range[]>;
    watch: (listener: (range?: Readonly<{
        from: number;
        to: number;
    }>) => void) => () => void;
}>;
export type ViewerOptions = Readonly<{
    grammar: Grammar;
    rules: Rules;
    overlays?: readonly Overlay[];
    textClass: string;
}>;
export type Viewer = Readonly<{
    element: HTMLElement;
    setText: (text: string) => void;
    positionAt: (node: Node, offset: number) => number | undefined;
    stop: () => void;
}>;
export type Part = Readonly<{
    block: SyntaxNode;
    rule: Rule;
} | {
    from: number;
    to: number;
}>;
export type RenderedWidget = Readonly<{
    widget: Widget;
    element: Element;
}>;
export type RenderedBlock = Readonly<{
    key: string;
    from: number;
    to: number;
    nodes: readonly ChildNode[];
    widgets: readonly RenderedWidget[];
}>;
export type Span = Readonly<{
    from: number;
    to: number;
}>;
export type Wrapper = Readonly<{
    from: number;
    to: number;
    element: string;
    class: string | undefined;
    attributes: Readonly<Record<string, string>>;
}>;
/**
 * Draws texts for reading
 * @param {ViewerOptions} options - The grammar, the rules, the overlays drawn on the text, and the class the text takes
 * @returns {Viewer} The element it draws into, showing a text, the source position of a place in the element, and
 *   stopping
 */
declare function viewer({ grammar, rules, overlays, textClass }: ViewerOptions): Viewer;
export { viewer };
