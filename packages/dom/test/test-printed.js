/**
 * The test widget's server HTML, rendered by test-ssr-print.js in a process of its own, where there is no DOM.
 */

const PRINT = new URL('test-ssr-print.js', import.meta.url).pathname

/**
 * @param {'light' | 'shadow'} mode - Where it goes
 * @param {readonly string[]} flags - The widget's parameters over the defaults, as test-ssr-print.js takes them
 * @returns {Promise<string>} The HTML
 * @throws {Error} If rendering failed
 */
async function printed(mode, flags) {
  const run = Bun.spawn([process.execPath, PRINT, mode, ...flags], { stderr: 'pipe', stdout: 'pipe' })
  const [html, errors, code] = await Promise.all([
    new Response(run.stdout).text(),
    new Response(run.stderr).text(),
    run.exited,
  ])
  if (code !== 0) {
    throw new Error(errors)
  }
  return html
}

export { printed }
