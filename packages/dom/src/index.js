/**
 * interact's DOM renderer and input source: views drawn as HTML in light or shadow DOM, on the server or the client,
 * and DOM events as normalized input; the platform's side of drawing, for a framework that draws views itself; and what
 * a ready widget's component runs, in any framework and as a custom element.
 */

export { attributesOf, elementFor, idOf } from './attributes.js'
export { boundValue, initialView, readyWidget, startComponent } from './component.js'
export { hooksOf, hostStates, lightHooks, shadowPart } from './hooks.js'
export { keyInput, onMac, pointerInput, typedText, wheelInput } from './input.js'
export { wording } from './messages.js'
export { domPlatform } from './platform.js'
export { placingStyle } from './placing.js'
export { render } from './render.js'
export { dragContext } from './drag-context.js'
export { declarativeShadowRoot, escapeHtml, renderToString } from './ssr.js'
