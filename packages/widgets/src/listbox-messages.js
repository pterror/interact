/**
 * The listbox's default messages, in English, by the message ids of its announcements. An option is named by its
 * identity; an app whose options have other names words them with its own messages.
 */

/**
 * @typedef {Readonly<{ [message: string]: (values: Readonly<{ [field: string]: unknown }>) => string }>} Messages
 */

/** @type {Messages} */
const listboxMessages = {
  moved: (values) =>
    `${String(values['item'])} moved ${values['after'] === true ? 'after' : 'before'} ${String(values['target'])}`,
  selectedAll: (values) => `All ${String(values['count'])} options selected`,
}

export { listboxMessages }
