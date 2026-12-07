/**
 * The listbox's default messages, in English, by the message ids of its announcements. A feature composed into a
 * listbox that announces brings its own messages (`listbox-<feature>-messages.js`), and a composed listbox's messages
 * list them with these (full-listbox-messages.js).
 */

/**
 * @typedef {Readonly<{ [message: string]: (values: Readonly<{ [field: string]: unknown }>) => string }>} Messages
 */

/** @type {Messages} */
const listboxMessages = {
  selectedAll: (values) => `All ${String(values['count'])} options selected`,
}

export { listboxMessages }
