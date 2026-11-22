/**
 * How markdown is drawn, as three Rules an app composes to match its grammar: `markdownRules` for CommonMark,
 * `gfmRules` for GFM's syntax, `htmlRules` for HTML inside markdown (`htmlInMarkdown`). Every mark (`#`, `*`, `[`, a
 * link's address, a table's pipes) is a `mark`; emphasis, strong, strikethrough, code and links are elements;
 * headings, quotes, lists and code blocks are blocks; tables are drawn as tables by the viewer only, since a table
 * can't be drawn over the editor's lines. Images are widgets beside their source. A rule line, an escape, an entity, a
 * hard break and a task's box are drawn by the viewer as what they stand for, and as their source in the editor.
 *
 * Every element with attributes from the text (an HTML tag, a link, an image) goes through the app's policy,
 * `html(name, attributes, content)`: what is allowed, and how classes and styles are rewritten. It answers the
 * element to draw, or none to draw the source as text. `content` is the text of an element whose content is raw text
 * (`style`, `script`, `textarea`, `title`). The editor can't put a block element inside a line, so it draws only
 * phrasing HTML elements, and the viewer draws the rest. A close tag that closes nothing is hidden, as browsers ignore
 * it.
 */
export type SyntaxNode = import('@lezer/common').SyntaxNode;
export type Rules = import('@pterror/interact-editor/rules').Rules;
export type Widget = import('@pterror/interact-editor/rules').Widget;
export type Slice = import('@pterror/interact-editor/rules').Slice;
export type Rule = import('@pterror/interact-editor/rules').Rule;
export type HtmlElement = Readonly<{
    name: string;
    attributes: Readonly<Record<string, string>>;
    content?: string;
}>;
export type Html = (name: string, attributes: Readonly<Record<string, string>>, content: string | undefined) => HtmlElement | undefined;
/**
 * The definition a reference link or image refers to: by its label (`[text][label]`), or by its text (`[text][]`,
 * `[text]`). A link or image with its own URL refers to none.
 * @param {SyntaxNode} node - The link or image
 * @param {Slice} slice - The source
 * @returns {SyntaxNode | undefined} The link reference definition, or none when nothing defines it
 */
declare function definitionOf(node: SyntaxNode, slice: Slice): SyntaxNode | undefined;
/**
 * How CommonMark is drawn
 * @param {Html} html - The app's policy for elements whose attributes come from the text
 * @returns {Rules} The rules
 */
declare function markdownRules(html: Html): Rules;
/**
 * How GFM's syntax is drawn: strikethrough, task boxes, bare URLs as links, and tables
 * @param {Html} html - The app's policy for elements whose attributes come from the text
 * @returns {Rules} The rules
 */
declare function gfmRules(html: Html): Rules;
/**
 * How HTML inside markdown (`htmlInMarkdown`) is drawn
 * @param {Html} html - The app's policy
 * @returns {Rules} The rules
 */
declare function htmlRules(html: Html): Rules;
export { definitionOf, gfmRules, htmlRules, markdownRules };
