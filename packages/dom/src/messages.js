/**
 * Announcements are message ids with values; the host words them. An app passes its words for each message id, in its
 * language; a message nothing words is said as its id.
 */

/**
 * @typedef {Readonly<{ [message: string]: (values: Readonly<{ [field: string]: unknown }>) => string }>} Messages
 */

/**
 * An announcement a widget makes
 * @typedef {Readonly<{ type: 'announce', message: string, values: Readonly<{ [field: string]: unknown }> }>} Announce
 */

/**
 * @param {Announce} announce - The announcement
 * @param {Messages} messages - The host's words
 * @returns {string} What to say
 */
function wording(announce, messages) {
  const word = messages[announce.message]
  return word === undefined ? announce.message : word(announce.values)
}

export { wording }
