/**
 * The buttons for a list of tools, kept in step with the editor's state: `aria-pressed` while a tool's `isPressed` holds,
 * `aria-disabled` while its `isEnabled` doesn't. A press keeps the editor's selection and focus, and runs the tool's
 * command on the editor.
 */

/**
 * @typedef {import('@codemirror/view').EditorView} EditorView
 * @typedef {import('@codemirror/state').EditorState} EditorState
 */

/**
 * One thing a person can do to the text from a button
 * @typedef {Readonly<{
 *   id: string,
 *   label: string,
 *   icon?: () => Element,
 *   run: (view: EditorView) => boolean,
 *   isPressed?: (state: EditorState) => boolean,
 *   isEnabled?: (state: EditorState) => boolean,
 * }>} Tool
 */

/**
 * A button for a tool
 * @param {EditorView} view - The editor
 * @param {Tool} tool - The tool
 * @returns {HTMLElement} The button
 */
function buttonFor(view, tool) {
  const button = view.dom.ownerDocument.createElement('button')
  button.type = 'button'
  button.dataset['tool'] = tool.id
  button.title = tool.label
  if (tool.icon === undefined) {
    button.textContent = tool.label
  } else {
    button.setAttribute('aria-label', tool.label)
    button.append(tool.icon())
  }
  button.addEventListener('mousedown', (event) => {
    event.preventDefault()
  })
  button.addEventListener('click', () => {
    if (tool.isEnabled?.(view.state) === false) {
      return
    }
    tool.run(view)
    view.focus()
  })
  return button
}

/**
 * Sets a button's state from the editor's
 * @param {HTMLElement} button - The button
 * @param {Tool} tool - Its tool
 * @param {EditorState} state - The editor's state
 * @returns {void}
 */
function showState(button, tool, state) {
  if (tool.isPressed === undefined) {
    button.removeAttribute('aria-pressed')
  } else {
    button.setAttribute('aria-pressed', String(tool.isPressed(state)))
  }
  if (tool.isEnabled === undefined || tool.isEnabled(state)) {
    button.removeAttribute('aria-disabled')
  } else {
    button.setAttribute('aria-disabled', 'true')
  }
}

/**
 * A tool and the button drawn for it
 * @typedef {Readonly<{ button: HTMLElement, tool: Tool }>} ToolButton
 */

/**
 * Draws the buttons for tools into an element, replacing what it held
 * @param {Element} into - The element
 * @param {EditorView} view - The editor
 * @param {readonly Tool[]} tools - The tools
 * @returns {readonly ToolButton[]} The buttons
 */
function renderButtons(into, view, tools) {
  /** @type {readonly ToolButton[]} */
  const buttons = tools.map((tool) => {
    const button = buttonFor(view, tool)
    showState(button, tool, view.state)
    return { button, tool }
  })
  into.replaceChildren(...buttons.map(({ button }) => button))
  return buttons
}

export { renderButtons, showState }
