/**
 * Modality in the DOM: while a modal popup is shown, everything outside it is inert and the document doesn't scroll.
 */

/**
 * The document's scroll lock: how many modal popups hold it, and the root's style from before the first. Kept on the
 * root element, so every renderer in the document (and every copy of this package) shares it
 */
const LOCK = Symbol.for('@pterror/interact-dom/scroll-lock')

/**
 * @typedef {{ count: number, overflow: string, paddingRight: string }} Lock
 */

/**
 * @param {unknown} value - A value
 * @returns {value is Lock} Whether it is a lock
 */
function isLock(value) {
  return typeof value === 'object' && value !== null && 'count' in value
}

/**
 * Keeps a document from scrolling, its scrollbar's width kept as padding so nothing moves, until the last lock is let go
 * @param {Document} document - The document
 * @returns {() => void} Letting go of this lock (once)
 */
function lockScroll(document) {
  const root = document.documentElement
  /** @type {unknown} */
  const held = Reflect.get(root, LOCK)
  if (isLock(held)) {
    held.count += 1
  } else {
    const scrollbar = (document.defaultView?.innerWidth ?? root.clientWidth) - root.clientWidth
    Reflect.set(root, LOCK, { count: 1, overflow: root.style.overflow, paddingRight: root.style.paddingRight })
    root.style.overflow = 'hidden'
    if (scrollbar > 0) {
      root.style.paddingRight = `${String(scrollbar)}px`
    }
  }
  let holding = true
  return () => {
    /** @type {unknown} */
    const lock = Reflect.get(root, LOCK)
    if (!holding || !isLock(lock)) {
      return
    }
    holding = false
    lock.count -= 1
    if (lock.count === 0) {
      root.style.overflow = lock.overflow
      root.style.paddingRight = lock.paddingRight
      Reflect.deleteProperty(root, LOCK)
    }
  }
}

/**
 * @param {Node | null} node - A node
 * @returns {node is ShadowRoot} Whether it is a shadow root (by type: a class test fails across realms)
 */
function isShadowRoot(node) {
  return node !== null && node.nodeType === node.DOCUMENT_FRAGMENT_NODE && 'host' in node
}

/**
 * Makes everything outside an element inert, up to the document's body and out through shadow roots, except what is
 * spared (a live region keeps speaking)
 * @param {Element} element - The modal element
 * @param {ReadonlySet<Element>} spared - Elements left as they are
 * @returns {() => void} Giving back what was made inert (once)
 */
function inertOutside(element, spared) {
  /** @type {Element[]} */
  const made = []
  const body = element.ownerDocument.body
  for (let at = element; at !== body;) {
    const parent = at.parentNode
    const siblings = isShadowRoot(parent) ? [...parent.children] : [...(at.parentElement?.children ?? [])]
    for (const sibling of siblings) {
      if (sibling !== at && !spared.has(sibling) && !sibling.hasAttribute('inert')) {
        sibling.setAttribute('inert', '')
        made.push(sibling)
      }
    }
    const outer = isShadowRoot(parent) ? parent.host : at.parentElement
    if (outer === null) {
      break
    }
    at = outer
  }
  return () => {
    for (const sibling of made.splice(0)) {
      sibling.removeAttribute('inert')
    }
  }
}

export { inertOutside, isShadowRoot, lockScroll }
