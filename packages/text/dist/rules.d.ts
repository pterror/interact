/**
 * How each syntax node is drawn, looked up the same way by the editor and the viewer. Rules map a selector to a Rule,
 * or to a function giving the Rule for one node. A selector is a node name, or `Parent/Name` for a node directly inside
 * a parent of that name, which wins over the plain name.
 */
export type Surface = 'editor' | 'viewer';
export type Slice = (from: number, to: number) => string;
export type SyntaxNode = import('@lezer/common').SyntaxNode;
export type Widget = Readonly<{
    eq: (other: Widget) => boolean;
    toDOM: () => HTMLElement;
    destroy?: (element: Element) => void;
}>;
export type Rule = Readonly<{
    element?: string;
    class?: string;
    attributes?: (node: SyntaxNode, slice: Slice) => Readonly<Record<string, string>>;
    block?: boolean;
    mark?: boolean;
    widget?: (node: SyntaxNode, slice: Slice, surface: Surface) => Widget | undefined;
    source?: 'replaced' | 'beside';
    surface?: Surface;
}>;
export type Rules = Readonly<Record<string, Rule | ((node: SyntaxNode, slice: Slice) => Rule | undefined)>>;
/**
 * Where something is drawn
 * @typedef {'editor' | 'viewer'} Surface
 */
/**
 * The source between two positions of the text being drawn
 * @typedef {(from: number, to: number) => string} Slice
 */
/**
 * A node of the syntax tree: its name, its range in the text, and the nodes around it
 * @typedef {import('@lezer/common').SyntaxNode} SyntaxNode
 */
/**
 * Something drawn for a node instead of, or after, its source. `eq` says whether another widget draws the same, so an
 * unchanged widget keeps its element. A widget whose content changes later keeps its own element up to date; `destroy` is
 * called when its element is no longer drawn.
 * @typedef {Readonly<{
 *   eq: (other: Widget) => boolean,
 *   toDOM: () => HTMLElement,
 *   destroy?: (element: Element) => void,
 * }>} Widget
 */
/**
 * How a node is drawn.
 * - `element` and `class`: the element it is drawn as, and its classes; `attributes` gives the element's attributes.
 * - `block`: the element wraps whole lines.
 * - `mark`: a formatting mark. The editor draws it with `class`; the viewer leaves it out.
 * - `widget`: a Widget for the node on a surface, or none to draw the node by its other fields. With `source` `replaced`
 *   the widget stands for the source on both surfaces, and in the editor Backspace deletes it whole. With `beside` the
 *   editor draws the source with `class` and the widget after it; the viewer draws the widget alone.
 * - `surface`: the one surface the rule applies on; on the other, the node is drawn as if it had no rule.
 * @typedef {Readonly<{
 *   element?: string,
 *   class?: string,
 *   attributes?: (node: SyntaxNode, slice: Slice) => Readonly<Record<string, string>>,
 *   block?: boolean,
 *   mark?: boolean,
 *   widget?: (node: SyntaxNode, slice: Slice, surface: Surface) => Widget | undefined,
 *   source?: 'replaced' | 'beside',
 *   surface?: Surface,
 * }>} Rule
 */
/**
 * The selectors and their rules
 * @typedef {Readonly<Record<string, Rule | ((node: SyntaxNode, slice: Slice) => Rule | undefined)>>} Rules
 */
/**
 * The rule a node is drawn by on a surface
 * @param {Rules} rules - The rules
 * @param {SyntaxNode} node - The node
 * @param {Slice} slice - The source
 * @param {Surface} surface - Where it is drawn
 * @returns {Rule | undefined} Its rule, or none
 */
declare function ruleOf(rules: Rules, node: SyntaxNode, slice: Slice, surface: Surface): Rule | undefined;
export { ruleOf };
