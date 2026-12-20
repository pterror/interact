/**
 * Modality in the DOM: while a modal popup is shown, everything outside it is inert, the document doesn't scroll, and
 * Tab and Shift+Tab go round the elements in it (as the WAI-ARIA APG's modal dialog asks), which it gives focus to
 * when it opens, as HTML's dialog focusing steps do.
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

/** What takes focus by Tab, unless disabled, hidden, or taken out of the order */
const FOCUSABLE = 'a[href], area[href], button, input, select, textarea, iframe, summary, [tabindex], [contenteditable]'

/**
 * @param {Element} element - An element
 * @returns {element is HTMLSlotElement} Whether it is a slot (by name: not every DOM has the class as a global)
 */
function isSlot(element) {
  return element.localName === 'slot' && 'assignedElements' in element
}

/**
 * The elements in an element, in the composed tree's order: through shadow roots, and through slots to what is
 * assigned to them (what a slot holds, where nothing is)
 * @param {Element} element - The element
 * @returns {readonly Element[]} The elements in it, not the element itself
 */
function composedElements(element) {
  /** @type {Element[]} */
  const found = []
  /** @param {Element} at - An element whose children are walked */
  const walk = (at) => {
    /** @type {readonly Element[]} */
    let children = [...(at.shadowRoot ?? at).children]
    if (isSlot(at)) {
      const assigned = at.assignedElements({ flatten: true })
      children = assigned.length > 0 ? assigned : children
    }
    for (const child of children) {
      found.push(child)
      walk(child)
    }
  }
  walk(element)
  return found
}

/**
 * @param {Element} element - An element
 * @returns {element is HTMLElement} Whether Tab can reach it: focusable, in the order, enabled, drawn, not inert
 */
function isTabbable(element) {
  if (!(element instanceof HTMLElement) || !element.matches(FOCUSABLE) || element.tabIndex < 0) {
    return false
  }
  if (element.matches(':disabled') || element.closest('[inert]') !== null) {
    return false
  }
  return typeof element.checkVisibility !== 'function' || element.checkVisibility()
}

/**
 * @param {Element} element - A modal element
 * @returns {readonly HTMLElement[]} The elements in it Tab reaches, in order (a positive `tabindex` first, as the
 *   browser goes)
 */
function tabbablesIn(element) {
  const all = composedElements(element).filter((found) => isTabbable(found))
  const ordered = all.filter((found) => found.tabIndex > 0).toSorted((a, b) => a.tabIndex - b.tabIndex)
  return [...ordered, ...all.filter((found) => found.tabIndex === 0)]
}

/**
 * Where focus goes as a modal element opens, as HTML's dialog focusing steps choose: the element in it marked
 * `autofocus`, else the first Tab reaches, else the element itself
 * @param {HTMLElement} element - The modal element
 * @returns {HTMLElement} The element to focus
 */
function focusDelegate(element) {
  const marked = composedElements(element).find(
    (found) => found instanceof HTMLElement && found.hasAttribute('autofocus') && !found.matches(':disabled'),
  )
  if (marked instanceof HTMLElement) {
    return marked
  }
  return tabbablesIn(element)[0] ?? element
}

/**
 * Keeps Tab and Shift+Tab in a modal element: from its last element Tab goes to its first, and from its first (or
 * the element itself) Shift+Tab to its last
 * @param {HTMLElement} element - The modal element
 * @returns {() => void} Letting Tab go (once)
 */
function trapTab(element) {
  /** @param {KeyboardEvent} event - A key going down in it */
  const onKey = (event) => {
    if (event.key !== 'Tab' || event.ctrlKey || event.metaKey || event.altKey || event.defaultPrevented) {
      return
    }
    const tabbables = tabbablesIn(element)
    const [first] = tabbables
    const last = tabbables.at(-1)
    /** @type {unknown} */
    const from = event.composedPath()[0]
    if (first === undefined || last === undefined) {
      event.preventDefault()
      return
    }
    const at = from instanceof HTMLElement ? tabbables.indexOf(from) : -1
    if (event.shiftKey && at <= 0) {
      event.preventDefault()
      last.focus()
    } else if (!event.shiftKey && (at === -1 || at === tabbables.length - 1)) {
      event.preventDefault()
      first.focus()
    }
  }
  element.addEventListener('keydown', onKey)
  return () => {
    element.removeEventListener('keydown', onKey)
  }
}

export { focusDelegate, inertOutside, isShadowRoot, lockScroll, tabbablesIn, trapTab }
