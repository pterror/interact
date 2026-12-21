/**
 * The ready widgets beside the listbox as custom elements in real browsers, where the page lays them out: a slider's
 * thumb follows a real pointer pressed and dragged along its measured track, and its keys move it; a checkbox and a
 * button holding the app's content are pressed by a real pointer let go on them (not by one let go elsewhere) and by
 * their keys; a select opens its listbox in the top layer and chooses from it by a real pointer, keeping focus, and by
 * its keys, draws and finds its options by label, passes over a disabled one and is left out of the tab sequence while
 * disabled; a dialog opens modal with focus in it and gives focus back as Escape closes it; axe-core finds no problem
 * with any of them.
 */

import { afterAll, beforeAll, describe, expect, test } from 'bun:test'

import { BROWSERS, BROWSER_SETUP_MS, audit, startBrowsers, stopBrowsers, withPage } from '../../../test/browser.js'

beforeAll(startBrowsers, BROWSER_SETUP_MS)
afterAll(stopBrowsers, BROWSER_SETUP_MS)

/** A slider in light DOM, its track 200 px wide from 0 to 10, styled as an app would */
const SLIDER = `<style>
  [data-part='slider'] { position: relative; inline-size: 200px; block-size: 20px; margin: 40px; }
  [data-part='thumb'] { inline-size: 10px; block-size: 20px; translate: -50% 0; background: black; }
</style>
<interact-slider light id="volume" max="10" label="Volume" default-value="2"></interact-slider>`

describe.each(BROWSERS)('the slider element (%s)', (engine) => {
  const moduleUrl = import.meta.url

  test('follows a pointer along its measured track, and its keys', async () => {
    const { afterDrag, afterKey, afterPress, problems } = await withPage(
      { body: SLIDER, engine, moduleUrl },
      async (page) => {
        await page.evaluate(async () => {
          const slider = await import('../src/slider.js')
          slider.defineSlider()
        })
        const thumb = page.locator('[role="slider"]')
        await thumb.waitFor()
        const track = await page.locator('[data-part="slider"]').boundingBox()
        if (track === null) {
          throw new Error('the track has no box')
        }
        const y = track.y + track.height / 2
        await page.mouse.move(track.x + 150, y)
        await page.mouse.down()
        await page.waitForFunction(() => document.activeElement?.getAttribute('aria-valuenow') === '8')
        const pressed = await thumb.getAttribute('aria-valuenow')
        await page.mouse.move(track.x + 100, y, { steps: 4 })
        await page.mouse.move(track.x + 50, y, { steps: 4 })
        await page.mouse.up()
        const dragged = await thumb.getAttribute('aria-valuenow')
        await page.keyboard.press('ArrowRight')
        const keyed = await thumb.getAttribute('aria-valuenow')
        return {
          afterDrag: dragged,
          afterKey: keyed,
          afterPress: pressed,
          problems: await audit(page, 'interact-slider'),
        }
      },
    )
    expect({ afterDrag, afterKey, afterPress, problems }).toEqual({
      afterDrag: '3',
      afterKey: '4',
      afterPress: '8',
      problems: [],
    })
  }, 30_000)
})

/** A checkbox in light DOM and a button in its own shadow root, each holding the app's content */
const CONTROLS = `<interact-checkbox light id="remember">Remember me</interact-checkbox>
<p>Elsewhere</p>
<interact-button id="save">Save</interact-button>`

describe.each(BROWSERS)('the checkbox and button elements (%s)', (engine) => {
  const moduleUrl = import.meta.url

  test('a button made in a document of its own takes focus, keys and presses once moved into the page', async () => {
    const presses = await withPage({ body: '<p>Elsewhere</p>', engine, moduleUrl }, async (page) => {
      await page.evaluate(async () => {
        const { defineButton } = await import('../src/button.js')
        defineButton()
        const save = document.implementation.createHTMLDocument('').createElement('interact-button')
        save.append('Save')
        save.addEventListener('press', () => {
          document.body.dataset['presses'] = String(Number(document.body.dataset['presses'] ?? '0') + 1)
        })
        document.body.append(save)
      })
      const save = page.locator('interact-button').locator('button')
      await save.click()
      const clicked = await page.evaluate(() => document.body.dataset['presses'])
      await page.keyboard.press('Enter')
      return [clicked, await page.evaluate(() => document.body.dataset['presses'])]
    })
    expect(presses).toEqual(['1', '2'])
  }, 30_000)

  test('are pressed by a pointer let go on them and by their keys', async () => {
    const seen = await withPage({ body: CONTROLS, engine, moduleUrl }, async (page) => {
      await page.evaluate(async () => {
        const [checkbox, button] = await Promise.all([import('../src/checkbox.js'), import('../src/button.js')])
        checkbox.defineCheckbox()
        button.defineButton()
        const save = document.querySelector('interact-button')
        save?.addEventListener('press', () => {
          document.body.dataset['presses'] = String(Number(document.body.dataset['presses'] ?? '0') + 1)
        })
      })
      const box = page.locator('[role="checkbox"]')
      await box.waitFor()
      await box.click()
      const clicked = await box.getAttribute('aria-checked')
      const where = await box.boundingBox()
      const away = await page.locator('p').boundingBox()
      if (where === null || away === null) {
        throw new Error('nothing to press')
      }
      await page.mouse.move(where.x + 5, where.y + 5)
      await page.mouse.down()
      await page.mouse.move(away.x + 5, away.y + 5, { steps: 3 })
      await page.mouse.up()
      const draggedOff = await box.getAttribute('aria-checked')
      await box.focus()
      await page.keyboard.press('Space')
      const spaced = await box.getAttribute('aria-checked')
      const save = page.locator('interact-button').locator('button')
      await save.click()
      await page.keyboard.press('Enter')
      await page.keyboard.press('Space')
      const presses = await page.evaluate(() => document.body.dataset['presses'] ?? '0')
      return {
        clicked,
        draggedOff,
        presses,
        problems: await audit(page, 'interact-checkbox, interact-button'),
        named: await save.evaluate((element) => element.textContent),
        spaced,
      }
    })
    expect(seen).toEqual({
      clicked: 'true',
      draggedOff: 'true',
      named: '',
      presses: '3',
      problems: [],
      spaced: 'false',
    })
  }, 30_000)
})

/** A select in its own shadow root, showing the app's content while nothing is chosen, and something to press outside */
const SELECT = `<interact-select id="fruit" label="Fruit">Pick a fruit</interact-select>
<p>Elsewhere</p>`

describe.each(BROWSERS)('the select element (%s)', (engine) => {
  const moduleUrl = import.meta.url

  test('opens its listbox in the top layer, chooses by a pointer and by keys, and closes on a press outside', async () => {
    const seen = await withPage({ body: SELECT, engine, moduleUrl }, async (page) => {
      await page.evaluate(async () => {
        const { defineSelect } = await import('../src/select.js')
        const fruit = document.querySelector('interact-select')
        if (fruit !== null) {
          Reflect.set(fruit, 'defaultItems', ['apple', 'banana', 'cherry'])
        }
        defineSelect()
      })
      const trigger = page.locator('interact-select').locator('[role="combobox"]')
      const list = page.locator('interact-select').locator('[role="listbox"]')
      await trigger.waitFor()
      const placeholder = await trigger.textContent()
      await trigger.click()
      const openedByPress = await list.evaluate((element) => element.matches(':popover-open'))
      const problems = await audit(page, 'interact-select')
      await list.locator('[role="option"]', { hasText: 'banana' }).click()
      const afterPick = {
        closed: await list.evaluate((element) => !element.matches(':popover-open')),
        focused: await trigger.evaluate(
          (element) =>
            element.getRootNode() instanceof ShadowRoot &&
            element === Reflect.get(element.getRootNode(), 'activeElement'),
        ),
        shown: await trigger.textContent(),
      }
      await page.keyboard.press('ArrowDown')
      await page.keyboard.press('ArrowDown')
      await page.keyboard.press('Enter')
      const byKeys = await trigger.textContent()
      await page.keyboard.press('ArrowDown')
      await page.locator('p').click()
      const outside = await list.evaluate((element) => !element.matches(':popover-open'))
      return { afterPick, byKeys, openedByPress, outside, placeholder, problems }
    })
    expect(seen).toEqual({
      afterPick: { closed: true, focused: true, shown: 'banana' },
      byKeys: 'cherry',
      openedByPress: true,
      outside: true,
      placeholder: '',
      problems: [],
    })
  }, 30_000)
})

/** Two selects in their own shadow roots between two buttons: one with labelled options, one disabled */
const LABELLED_SELECTS = `<button id="before" type="button">Before</button>
<interact-select id="labelled" label="Fruit"></interact-select>
<interact-select id="off" label="Vegetable" disabled></interact-select>
<button id="after" type="button">After</button>`

describe.each(BROWSERS)('the select element’s labels and disabled options (%s)', (engine) => {
  const moduleUrl = import.meta.url

  test('draws and finds options by label, reaches and ignores a disabled one, and a disabled select is skipped', async () => {
    const seen = await withPage({ body: LABELLED_SELECTS, engine, moduleUrl }, async (page) => {
      await page.evaluate(async () => {
        const { defineSelect } = await import('../src/select.js')
        for (const select of document.querySelectorAll('interact-select')) {
          Reflect.set(select, 'defaultItems', ['ap', 'ba', 'ch'])
          Reflect.set(select, 'defaultValue', 'ap')
          Reflect.set(select, 'itemLabels', { ap: 'Apple', ba: 'Banana', ch: 'Cherry' })
          Reflect.set(select, 'disabledItems', ['ba'])
        }
        defineSelect()
      })
      const trigger = page.locator('#labelled').locator('[role="combobox"]')
      const list = page.locator('#labelled').locator('[role="listbox"]')
      await trigger.waitFor()
      const shown = await trigger.textContent()
      await trigger.click()
      const problems = await audit(page, 'interact-select')
      // Forced: Playwright waits for an element ARIA disables to be enabled before it clicks it
      await list.locator('[role="option"]', { hasText: 'Banana' }).click({ force: true })
      const afterDisabledPress = {
        open: await list.evaluate((element) => element.matches(':popover-open')),
        shown: await trigger.textContent(),
      }
      await page.keyboard.press('Escape')
      await page.keyboard.press('c')
      await page.keyboard.press('Enter')
      const typed = await trigger.textContent()
      await page.keyboard.press('ArrowDown')
      await page.keyboard.press('ArrowUp')
      await page.keyboard.press('Enter')
      const onDisabled = await trigger.textContent()
      await page.keyboard.press('ArrowUp')
      await page.keyboard.press('Enter')
      const passedOver = await trigger.textContent()
      await page.locator('#before').focus()
      await page.keyboard.press('Tab')
      await page.keyboard.press('Tab')
      const tabbedTo = await page.evaluate(() => document.activeElement?.id ?? null)
      const off = page.locator('#off').locator('[role="combobox"]')
      const disabled = await off.getAttribute('aria-disabled')
      // Forced, as for the disabled option
      await off.click({ force: true })
      const offOpened = await page
        .locator('#off')
        .locator('[role="listbox"]')
        .evaluate((element) => element.matches(':popover-open'))
      return { afterDisabledPress, disabled, offOpened, onDisabled, passedOver, problems, shown, tabbedTo, typed }
    })
    expect(seen).toEqual({
      afterDisabledPress: { open: true, shown: 'Apple' },
      disabled: 'true',
      offOpened: false,
      onDisabled: 'Cherry',
      passedOver: 'Apple',
      problems: [],
      shown: 'Apple',
      tabbedTo: 'after',
      typed: 'Cherry',
    })
  }, 30_000)
})

/** A dialog in its own shadow root holding a title and two fields, and the button that opens it */
const DIALOG = `<button id="opener" type="button">Settings</button>
<interact-dialog id="settings" titled><h2 slot="title">Settings</h2><input id="name" aria-label="Name"><input
id="mail" aria-label="Mail"></interact-dialog>`

describe.each(BROWSERS)('the dialog element (%s)', (engine) => {
  const moduleUrl = import.meta.url

  test('opens modal with focus on its first field, Tab going round in it, and Escape closes it, giving focus back', async () => {
    const seen = await withPage({ body: DIALOG, engine, moduleUrl }, async (page) => {
      await page.evaluate(async () => {
        const { defineDialog } = await import('../src/dialog.js')
        defineDialog()
        document.querySelector('#opener')?.addEventListener('click', () => {
          const settings = document.querySelector('interact-dialog')
          if (settings !== null) {
            Reflect.set(settings, 'open', true)
          }
        })
      })
      const shown = page.locator('interact-dialog').locator('[role="dialog"]')
      await shown.waitFor({ state: 'attached' })
      await page.locator('#opener').click()
      await shown.waitFor()
      /** @returns {Promise<string | null>} The id of the element with focus */
      const focusedId = () => page.evaluate(() => document.activeElement?.id ?? null)
      const opened = {
        focused: await focusedId(),
        named: await shown.evaluate((element) => {
          /** @type {unknown} */
          const labels = Reflect.get(element, 'ariaLabelledByElements')
          /** @type {unknown} */
          const title = Array.isArray(labels) ? labels[0] : null
          const slot = title instanceof Element ? title.querySelector('slot') : null
          return (
            slot
              ?.assignedElements()
              .map((assigned) => assigned.textContent)
              .join('') ?? null
          )
        }),
        outsideInert: await page
          .locator('#opener')
          .evaluate((element) => element.closest('[inert]') !== null || Reflect.get(element, 'inert') === true),
        problems: await audit(page, 'interact-dialog'),
      }
      /** @type {(string | null)[]} */
      const round = []
      for (const key of ['Tab', 'Tab', 'Shift+Tab', 'Shift+Tab']) {
        // oxlint-disable-next-line no-await-in-loop -- each key lands before the next is pressed
        await page.keyboard.press(key)
        // oxlint-disable-next-line no-await-in-loop -- where focus is after this key
        round.push(await focusedId())
      }
      await page.keyboard.press('Escape')
      await shown.waitFor({ state: 'hidden' })
      const back = await focusedId()
      return { back, opened, round }
    })
    expect(seen).toEqual({
      back: 'opener',
      opened: { focused: 'name', named: 'Settings', outsideInert: true, problems: [] },
      round: ['mail', 'name', 'mail', 'name'],
    })
  }, 30_000)
})

/** A text field in its own shadow root, a multiline one in light DOM, and a field to Tab to */
const FIELDS = `<interact-text-field id="name" label="Name" placeholder="Your name"></interact-text-field>
<interact-text-field id="notes" light multiline label="Notes"></interact-text-field>
<input id="after" aria-label="After">`

describe.each(BROWSERS)('the text field element (%s)', (engine) => {
  const moduleUrl = import.meta.url

  test('takes the keyboard as the platform’s field, tells each edit, and commits on Enter and as focus leaves', async () => {
    const seen = await withPage({ body: FIELDS, engine, moduleUrl }, async (page) => {
      await page.evaluate(async () => {
        const { defineTextField } = await import('../src/text-field.js')
        defineTextField()
        for (const field of document.querySelectorAll('interact-text-field')) {
          /** @type {unknown[]} */
          const heard = []
          Reflect.set(field, 'heard', heard)
          field.addEventListener('valuechange', (event) => {
            heard.push(['change', event instanceof CustomEvent ? Reflect.get(event.detail, 'value') : null])
          })
          field.addEventListener('commit', (event) => {
            heard.push(['commit', event instanceof CustomEvent ? Reflect.get(event.detail, 'value') : null])
          })
        }
      })
      const name = page.locator('interact-text-field#name').locator('input')
      await name.waitFor({ state: 'attached' })
      await name.click()
      await page.keyboard.type('Ada')
      await page.keyboard.press('ArrowLeft')
      await page.keyboard.press('Backspace')
      await page.keyboard.press('Enter')
      const notes = page.locator('interact-text-field#notes').locator('textarea')
      await notes.click()
      await page.keyboard.type('one')
      await page.keyboard.press('Enter')
      await page.keyboard.type('two')
      await page.keyboard.press('Tab')
      return {
        focused: await page.evaluate(() => document.activeElement?.id ?? null),
        heard: await page.evaluate(() =>
          [...document.querySelectorAll('interact-text-field')].map(
            (field) => /** @type {unknown} */ (Reflect.get(field, 'heard')),
          ),
        ),
        name: await name.inputValue(),
        notes: await notes.inputValue(),
        problems: await audit(page, 'interact-text-field'),
        selection: await name.evaluate((element) =>
          element instanceof HTMLInputElement ? [element.selectionStart, element.selectionEnd] : null,
        ),
      }
    })
    expect(seen).toEqual({
      focused: 'after',
      heard: [
        [
          ['change', 'A'],
          ['change', 'Ad'],
          ['change', 'Ada'],
          ['change', 'Aa'],
          ['commit', 'Aa'],
        ],
        [
          ['change', 'o'],
          ['change', 'on'],
          ['change', 'one'],
          ['change', 'one\n'],
          ['change', 'one\nt'],
          ['change', 'one\ntw'],
          ['change', 'one\ntwo'],
          ['commit', 'one\ntwo'],
        ],
      ],
      name: 'Aa',
      notes: 'one\ntwo',
      problems: [],
      selection: [1, 1],
    })
  }, 30_000)

  test('takes a replacement of its whole text, as fill() makes, in place of the text it had', async () => {
    const seen = await withPage({ body: FIELDS, engine, moduleUrl }, async (page) => {
      await page.evaluate(async () => {
        const { defineTextField } = await import('../src/text-field.js')
        for (const field of document.querySelectorAll('interact-text-field')) {
          Reflect.set(field, 'defaultValue', field.id === 'name' ? 'Ada' : 'one\ntwo')
        }
        defineTextField()
      })
      const name = page.locator('interact-text-field#name').locator('input')
      const notes = page.locator('interact-text-field#notes').locator('textarea')
      await name.waitFor({ state: 'attached' })
      await name.fill('Grace')
      await notes.fill('three')
      await name.fill('Grace Hopper')
      await page.keyboard.press('Tab')
      return { name: await name.inputValue(), notes: await notes.inputValue() }
    })
    expect(seen).toEqual({ name: 'Grace Hopper', notes: 'three' })
  }, 30_000)
})

/** A bounded spinbutton with its buttons and no number yet, an unbounded one in light DOM, and a field to Tab to */
const SPINBUTTONS = `<interact-spinbutton id="quantity" label="Quantity" min="0" max="10" buttons>
  <span slot="increase">+</span><span slot="decrease">-</span>
</interact-spinbutton>
<interact-spinbutton id="offset" light label="Offset" step="0.5"></interact-spinbutton>
<input id="after" aria-label="After">`

describe.each(BROWSERS)('the spinbutton element (%s)', (engine) => {
  const moduleUrl = import.meta.url

  test('steps by keys and by its buttons, focus staying on its field, and takes typed text', async () => {
    const seen = await withPage({ body: SPINBUTTONS, engine, moduleUrl }, async (page) => {
      await page.evaluate(async () => {
        const { defineSpinbutton } = await import('../src/spinbutton.js')
        defineSpinbutton()
        for (const spin of document.querySelectorAll('interact-spinbutton')) {
          /** @type {unknown[]} */
          const heard = []
          Reflect.set(spin, 'heard', heard)
          spin.addEventListener('valuechange', (event) => {
            heard.push(event instanceof CustomEvent ? Reflect.get(event.detail, 'value') : null)
          })
        }
      })
      const quantity = page.locator('interact-spinbutton#quantity').locator('input')
      await quantity.waitFor({ state: 'attached' })
      await quantity.click()
      await page.keyboard.press('ArrowUp')
      await page.keyboard.press('PageUp')
      await page.keyboard.press('Home')
      await page.keyboard.press('End')
      await page.keyboard.press('ArrowDown')
      await page.locator('interact-spinbutton#quantity').locator('[part~="decrease"]').click()
      const afterPress = await page.evaluate(() => document.activeElement?.id ?? null)
      const inner = await page.evaluate(
        () =>
          document.querySelector('interact-spinbutton#quantity')?.shadowRoot?.activeElement?.getAttribute('role') ??
          null,
      )
      await page.locator('interact-spinbutton#quantity').locator('[part~="increase"]').click()
      const offset = page.locator('interact-spinbutton#offset').locator('input')
      await offset.click()
      await page.keyboard.type('3.3')
      await page.keyboard.press('Home')
      await page.keyboard.type('-')
      const caretEdited = await offset.inputValue()
      await page.keyboard.press('Tab')
      return {
        focused: await page.evaluate(() => document.activeElement?.id ?? null),
        heard: await page.evaluate(() =>
          [...document.querySelectorAll('interact-spinbutton')].map(
            (spin) => /** @type {unknown} */ (Reflect.get(spin, 'heard')),
          ),
        ),
        afterPress,
        caretEdited,
        inner,
        offset: await offset.inputValue(),
        problems: await audit(page, 'interact-spinbutton'),
        quantity: await quantity.inputValue(),
        valuenow: await quantity.getAttribute('aria-valuenow'),
      }
    })
    expect(seen).toEqual({
      afterPress: 'quantity',
      caretEdited: '-3.3',
      focused: 'after',
      heard: [[0, 10, 0, 10, 9, 8, 9], [-3.5]],
      inner: 'spinbutton',
      offset: '-3.5',
      problems: [],
      quantity: '9',
      valuenow: '9',
    })
  }, 30_000)
})

/**
 * A combobox in its own shadow root, its listbox sized and scrolling as an app styles it (four options tall), and
 * a field after it to Tab to
 */
const COMBOBOX = `<style>
  interact-combobox::part(listbox) { position: relative; overflow: auto; block-size: 128px; inline-size: 200px; }
</style>
<interact-combobox id="fruit" label="Fruit"></interact-combobox>
<input id="after" aria-label="After">`

describe.each(BROWSERS)('the combobox element (%s)', (engine) => {
  const moduleUrl = import.meta.url

  test('filters as text is typed, focus staying in its field, chooses by keys and by a press, and keeps the caret', async () => {
    const seen = await withPage({ body: COMBOBOX, engine, moduleUrl }, async (page) => {
      await page.evaluate(async () => {
        const { defineCombobox } = await import('../src/combobox.js')
        const fruit = document.querySelector('interact-combobox')
        if (fruit !== null) {
          Reflect.set(fruit, 'defaultItems', ['apple', 'apricot', 'banana', 'blackberry', 'cherry'])
          /** @type {unknown[]} */
          const heard = []
          Reflect.set(fruit, 'heard', heard)
          fruit.addEventListener('valuechange', (event) => {
            heard.push(event instanceof CustomEvent ? Reflect.get(event.detail, 'value') : null)
          })
        }
        defineCombobox()
      })
      const field = page.locator('interact-combobox').locator('input')
      const list = page.locator('interact-combobox').locator('[role="listbox"]')
      const options = async () => list.locator('[role="option"]').allTextContents()
      await field.waitFor()
      await field.click()
      await page.keyboard.type('b')
      const typed = { open: await list.evaluate((element) => element.matches(':popover-open')), shown: await options() }
      await page.keyboard.press('ArrowDown')
      const inList = await field.getAttribute('aria-activedescendant')
      await page.keyboard.press('End')
      await page.keyboard.type('l')
      const edited = { active: await field.getAttribute('aria-activedescendant'), text: await field.inputValue() }
      await page.keyboard.press('Enter')
      const byKeys = await field.inputValue()
      await page.keyboard.press('Control+a')
      await page.keyboard.type('ap')
      const problems = await audit(page, 'interact-combobox')
      await list.locator('[role="option"]', { hasText: 'apricot' }).click()
      const afterPress = {
        closed: await list.evaluate((element) => !element.matches(':popover-open')),
        focused: await field.evaluate(
          (element) =>
            element.getRootNode() instanceof ShadowRoot &&
            element === Reflect.get(element.getRootNode(), 'activeElement'),
        ),
        text: await field.inputValue(),
      }
      await page.keyboard.press('Escape')
      const cleared = await field.inputValue()
      await page.keyboard.type('ch')
      await page.keyboard.press('Tab')
      return {
        afterPress,
        byKeys,
        cleared,
        edited,
        heard: await page.evaluate(
          () => /** @type {unknown} */ (Reflect.get(document.querySelector('interact-combobox') ?? {}, 'heard')),
        ),
        inList: inList !== null,
        problems,
        tabbed: await field.inputValue(),
        typed,
      }
    })
    expect(seen).toEqual({
      afterPress: { closed: true, focused: true, text: 'apricot' },
      byKeys: 'blackberry',
      cleared: '',
      edited: { active: null, text: 'bl' },
      heard: ['blackberry', 'apricot', 'cherry'],
      inList: true,
      problems: [],
      tabbed: 'cherry',
      typed: { open: true, shown: ['banana', 'blackberry'] },
    })
  }, 30_000)

  test('draws each group’s options under its header, in rows of their own, and passes an audit', async () => {
    const seen = await withPage({ body: COMBOBOX, engine, moduleUrl }, async (page) => {
      await page.evaluate(async () => {
        const { defineCombobox } = await import('../src/combobox.js')
        const fruit = document.querySelector('interact-combobox')
        if (fruit !== null) {
          Reflect.set(fruit, 'defaultItems', ['any', 'lemon', 'lime', 'cherry'])
          Reflect.set(fruit, 'itemGroups', { cherry: 'berry', lemon: 'citrus', lime: 'citrus' })
          Reflect.set(fruit, 'groupLabels', { berry: 'Berries', citrus: 'Citrus' })
        }
        defineCombobox()
      })
      const field = page.locator('interact-combobox').locator('input')
      const list = page.locator('interact-combobox').locator('[role="listbox"]')
      await field.waitFor()
      await field.click()
      await page.keyboard.press('ArrowDown')
      const problems = await audit(page, 'interact-combobox')
      // Each header and option by its text, with its top and bottom edges from the first one's top
      const rows = await list.evaluate((element) => {
        const placed = [...element.querySelectorAll('[role="option"], [role="group"] > [id]')].toSorted(
          (one, other) => one.getBoundingClientRect().top - other.getBoundingClientRect().top,
        )
        const first = placed[0]?.getBoundingClientRect().top ?? 0
        return placed.map((one) => [
          one.textContent.trim(),
          Math.round(one.getBoundingClientRect().top - first),
          Math.round(one.getBoundingClientRect().bottom - first),
        ])
      })
      const names = await list.evaluate((element) =>
        [...element.querySelectorAll('[role="group"]')].map((group) => {
          const id = group.getAttribute('aria-labelledby') ?? ''
          return (group.querySelector(`[id="${CSS.escape(id)}"]`)?.textContent ?? '').trim()
        }),
      )
      return { names, problems, rows }
    })
    expect(seen).toEqual({
      names: ['Citrus', 'Berries'],
      problems: [],
      rows: [
        ['any', 0, 32],
        ['Citrus', 32, 64],
        ['lemon', 64, 96],
        ['lime', 96, 128],
        ['Berries', 128, 160],
        ['cherry', 160, 192],
      ],
    })
  }, 30_000)
})

/**
 * A single-line rich text field in its own shadow root suggesting words, a multiline one in light DOM styling its
 * lines, and a field to Tab to
 */
const RICH_FIELDS = `<interact-rich-text-field id="note" label="Note"></interact-rich-text-field>
<interact-rich-text-field id="story" light multiline label="Story"></interact-rich-text-field>
<input id="after" aria-label="After">`

describe.each(BROWSERS)('the rich text field element (%s)', (engine) => {
  const moduleUrl = import.meta.url

  test('takes a replacement of its whole text, as fill() makes, in place of the text it had', async () => {
    const seen = await withPage({ body: RICH_FIELDS, engine, moduleUrl }, async (page) => {
      await page.evaluate(async () => {
        const { defineRichTextField } = await import('../src/rich-text-field.js')
        for (const field of document.querySelectorAll('interact-rich-text-field')) {
          Reflect.set(field, 'defaultValue', field.id === 'note' ? 'alpha' : 'one\ntwo')
        }
        defineRichTextField()
      })
      const note = page.locator('interact-rich-text-field#note').locator('[role="textbox"]')
      const story = page.locator('interact-rich-text-field#story').locator('[role="textbox"]')
      await note.waitFor()
      // Playwright's WebKit fills no contenteditable in a shadow root, the platform's own included: it selects nothing
      // there, and inserts nowhere
      const shadowed = engine !== 'webkit'
      if (shadowed) {
        await note.fill('beta')
      }
      await story.fill('three')
      if (shadowed) {
        await note.fill('beta gamma')
      }
      await page.keyboard.press('Tab')
      // A rich field's closing line break holds no text, as innerText would say it does
      const [noted, told] = [await note.textContent(), await story.textContent()]
      return { note: noted, story: told }
    })
    expect(seen).toEqual({ note: engine === 'webkit' ? 'alpha' : 'beta gamma', story: 'three' })
  }, 30_000)

  test('takes typing, deleting, undo and suggestions by the keyboard, and draws its text in runs', async () => {
    const seen = await withPage({ body: RICH_FIELDS, engine, moduleUrl }, async (page) => {
      await page.evaluate(async () => {
        const { defineRichTextField } = await import('../src/rich-text-field.js')
        for (const field of document.querySelectorAll('interact-rich-text-field')) {
          Reflect.set(field, 'words', ['alpha', 'alps', 'beta'])
          Reflect.set(field, 'rules', { Line: ['line'] })
          /** @type {unknown[]} */
          const heard = []
          Reflect.set(field, 'heard', heard)
          field.addEventListener('commit', (event) => {
            heard.push(event instanceof CustomEvent ? Reflect.get(event.detail, 'value') : null)
          })
        }
        defineRichTextField()
      })
      const note = page.locator('interact-rich-text-field#note').locator('[role="textbox"]')
      const list = page.locator('interact-rich-text-field#note').locator('[role="listbox"]')
      await note.waitFor()
      await note.click()
      await page.keyboard.type('al')
      const suggested = {
        active: await note.getAttribute('aria-activedescendant'),
        open: await list.evaluate((element) => element.matches(':popover-open')),
        options: await list.locator('[role="option"]').allTextContents(),
      }
      await page.keyboard.press('ArrowDown')
      const moved = await list.locator('[role="option"][aria-selected="true"]').textContent()
      await page.keyboard.press('Enter')
      const accepted = {
        closed: await list.evaluate((element) => !element.matches(':popover-open')),
        text: await note.textContent(),
      }
      await page.keyboard.type(' bx')
      await page.keyboard.press('Escape')
      await page.keyboard.press('Backspace')
      const deleted = await note.textContent()
      await page.keyboard.press('ControlOrMeta+z')
      const undone = await note.textContent()
      await page.keyboard.press('ArrowLeft')
      await page.keyboard.type('!')
      const caretKept = await note.textContent()
      await page.keyboard.press('Enter')
      const story = page.locator('interact-rich-text-field#story [role="textbox"]')
      await story.click()
      await page.keyboard.type('one')
      await page.keyboard.press('Enter')
      await page.keyboard.type('two')
      const runs = await story.evaluate((element) =>
        [...element.querySelectorAll('[data-part="run"]')].map((run) => [
          run.textContent,
          run instanceof HTMLElement && Object.hasOwn(run.dataset, 'line'),
        ]),
      )
      const problems = await audit(page, 'interact-rich-text-field')
      await page.keyboard.press('Tab')
      return {
        accepted,
        caretKept,
        deleted,
        focused: await page.evaluate(() => document.activeElement?.id ?? null),
        heard: await page.evaluate(() =>
          [...document.querySelectorAll('interact-rich-text-field')].map(
            (field) => /** @type {unknown} */ (Reflect.get(field, 'heard')),
          ),
        ),
        moved,
        problems,
        runs,
        suggested: { ...suggested, active: suggested.active !== null },
        undone,
      }
    })
    expect(seen).toEqual({
      accepted: { closed: true, text: 'alps' },
      caretKept: 'alps b!x',
      deleted: 'alps b',
      focused: 'after',
      heard: [['alps b!x'], ['one\ntwo']],
      moved: 'alps',
      problems: [],
      runs: [
        ['one', true],
        ['\n', false],
        ['two', true],
      ],
      suggested: { active: true, open: true, options: ['alpha', 'alps'] },
      undone: 'alps bx',
    })
  }, 30_000)

  test('shows its placeholder while empty, not as its text, and marks what its overlays find', async () => {
    const seen = await withPage({ body: RICH_FIELDS, engine, moduleUrl }, async (page) => {
      await page.evaluate(async () => {
        const { defineRichTextField } = await import('../src/rich-text-field.js')
        const story = document.querySelector('#story')
        Reflect.set(story ?? {}, 'placeholder', 'Once upon a time')
        Reflect.set(story ?? {}, 'overlays', [{ search: { classes: ['match'], query: 'ab' } }])
        defineRichTextField()
      })
      const story = page.locator('interact-rich-text-field#story [role="textbox"]')
      const placeholder = story.locator('[data-part="placeholder"]')
      await placeholder.waitFor()
      const before = {
        hidden: await placeholder.getAttribute('aria-hidden'),
        text: await placeholder.textContent(),
        visible: await placeholder.isVisible(),
      }
      await story.click()
      await page.keyboard.type('xab')
      const runs = await story.evaluate((element) =>
        [...element.querySelectorAll('[data-part="run"]')].map((run) => [
          run.textContent,
          run instanceof HTMLElement && Object.hasOwn(run.dataset, 'match'),
        ]),
      )
      const problems = await audit(page, 'interact-rich-text-field')
      return { before, placeholders: await placeholder.count(), problems, runs, text: await story.textContent() }
    })
    expect(seen).toEqual({
      before: { hidden: 'true', text: 'Once upon a time', visible: true },
      placeholders: 0,
      problems: [],
      runs: [
        ['x', false],
        ['ab', true],
      ],
      text: 'xab',
    })
  }, 30_000)

  test('an IME’s composition is left to it, then drawn afresh as the widget’s runs', async () => {
    const seen = await withPage({ body: RICH_FIELDS, engine, moduleUrl }, async (page) => {
      await page.evaluate(async () => {
        const { defineRichTextField } = await import('../src/rich-text-field.js')
        defineRichTextField()
      })
      const story = page.locator('interact-rich-text-field#story [role="textbox"]')
      await story.waitFor()
      await story.click()
      await page.keyboard.type('a')
      await story.evaluate((element) => {
        const run = element.querySelector('[data-part="run"]')
        const text = run?.firstChild
        if (!(text instanceof Text)) {
          throw new TypeError('the run holds no text')
        }
        Reflect.set(globalThis, 'composedRun', run)
        element.dispatchEvent(new CompositionEvent('compositionstart', { bubbles: true, data: '' }))
        // What an IME does: it writes into the platform's tree itself, and the edit can't be canceled
        text.data = 'aか'
        element.dispatchEvent(
          new InputEvent('input', { bubbles: true, data: 'か', inputType: 'insertCompositionText', isComposing: true }),
        )
      })
      const during = await story.evaluate((element) => ({
        same: element.querySelector('[data-part="run"]') === Reflect.get(globalThis, 'composedRun'),
        text: element.textContent,
      }))
      await story.evaluate((element) => {
        element.dispatchEvent(new CompositionEvent('compositionend', { bubbles: true, data: 'か' }))
      })
      const after = await story.evaluate((element) => {
        const runs = [...element.querySelectorAll('[data-part="run"]')]
        /** @type {unknown} */
        const before = Reflect.get(globalThis, 'composedRun')
        return {
          renewed: runs.every((one) => one !== before),
          runs: runs.map((one) => one.textContent),
          stray: [...element.childNodes].filter(
            (node) => !(node instanceof Element && (node.matches('[data-part="run"]') || node.localName === 'br')),
          ).length,
        }
      })
      return { ...after, during }
    })
    expect(seen).toEqual({
      during: { same: true, text: 'aか' },
      renewed: true,
      runs: ['aか'],
      stray: 0,
    })
  }, 30_000)
})

/** A toolbar in its own shadow root between two buttons to Tab from and to */
const TOOLBAR = `<button id="before" type="button">Before</button>
<interact-toolbar id="format" label="Format"></interact-toolbar>
<button id="after" type="button">After</button>`

describe.each(BROWSERS)('the toolbar element (%s)', (engine) => {
  const moduleUrl = import.meta.url

  test('is one stop in the tab order, the arrows moving focus in it, and presses its buttons by keys and a pointer', async () => {
    const seen = await withPage({ body: TOOLBAR, engine, moduleUrl }, async (page) => {
      await page.evaluate(async () => {
        const format = document.querySelector('interact-toolbar')
        if (format !== null) {
          Object.assign(format, {
            defaultItems: ['bold', 'italic', 'copy'],
            itemLabels: { bold: 'Bold', copy: 'Copy', italic: 'Italic' },
            toggles: ['bold', 'italic'],
          })
          format.addEventListener('press', () => {
            document.body.dataset['presses'] = String(Number(document.body.dataset['presses'] ?? '0') + 1)
          })
        }
        const { defineToolbar } = await import('../src/toolbar.js')
        defineToolbar()
      })
      const buttons = page.locator('interact-toolbar').locator('button')
      await buttons.first().waitFor()
      /** @returns {Promise<string>} The label of the element with focus, inside the toolbar's shadow root or not */
      const focused = () =>
        page.evaluate(() => {
          const outer = document.activeElement
          const inner = outer?.shadowRoot?.activeElement ?? outer
          return inner?.textContent ?? ''
        })
      await page.locator('#before').focus()
      /** @type {string[]} */
      const path = []
      for (const key of ['Tab', 'ArrowRight', 'ArrowRight', 'ArrowRight', 'End', 'Home', 'Tab', 'Shift+Tab']) {
        // oxlint-disable-next-line no-await-in-loop -- each key lands before the next is pressed
        await page.keyboard.press(key)
        // oxlint-disable-next-line no-await-in-loop -- where focus is after this key
        path.push(await focused())
      }
      await page.keyboard.press('Enter')
      const afterEnter = await buttons.first().getAttribute('aria-pressed')
      await page.keyboard.press('Space')
      const afterSpace = await buttons.first().getAttribute('aria-pressed')
      await buttons.nth(2).click()
      const presses = await page.evaluate(() => document.body.dataset['presses'] ?? '0')
      const tabindexes = await Promise.all([0, 1, 2].map(async (at) => buttons.nth(at).getAttribute('tabindex')))
      return {
        afterEnter,
        afterSpace,
        path,
        presses,
        problems: await audit(page, 'interact-toolbar'),
        tabindexes,
      }
    })
    expect(seen).toEqual({
      afterEnter: 'true',
      afterSpace: 'false',
      path: ['Bold', 'Italic', 'Copy', 'Bold', 'Copy', 'Bold', 'After', 'Bold'],
      presses: '1',
      problems: [],
      tabindexes: ['-1', '-1', '0'],
    })
  }, 30_000)

  test('a disclosure button names the app’s element and says whether it shows it; a menu button opens a menu by Down, against it', async () => {
    const body = `${TOOLBAR}<div id="find-panel">Find</div>`
    const seen = await withPage({ body, engine, moduleUrl }, async (page) => {
      await page.evaluate(async () => {
        const format = document.querySelector('interact-toolbar')
        if (format !== null) {
          Object.assign(format, {
            controls: { find: 'find-panel' },
            defaultItems: ['bold', 'find', 'insert'],
            disclosures: ['find'],
            itemKinds: { wrap: 'checkbox' },
            itemLabels: { bold: 'Bold', find: 'Find', insert: 'Insert' },
            menuItemLabels: { image: 'Image', link: 'Link', wrap: 'Wrap' },
            submenus: { insert: ['image', 'link', 'wrap'] },
            toggles: ['bold'],
          })
          for (const name of ['action', 'expandedchange']) {
            format.addEventListener(name, (event) => {
              /** @type {unknown} */
              const detail = event instanceof CustomEvent ? event.detail : null
              document.body.dataset['told'] = `${document.body.dataset['told'] ?? ''} ${name}:${JSON.stringify(detail)}`
            })
          }
        }
        const { defineToolbar } = await import('../src/toolbar.js')
        defineToolbar()
      })
      const buttons = page.locator('interact-toolbar').locator('[role="toolbar"] > button')
      await buttons.first().waitFor()
      /** @returns {Promise<string>} The text of the element with focus, inside the toolbar's shadow root or not */
      const focused = () =>
        page.evaluate(() => {
          const outer = document.activeElement
          return (outer?.shadowRoot?.activeElement ?? outer)?.textContent.trim() ?? ''
        })
      /** @returns {Promise<boolean>} Whether a menu is shown in the top layer */
      const shown = () =>
        page.evaluate(() =>
          [...(document.querySelector('interact-toolbar')?.shadowRoot?.querySelectorAll('[role="menu"]') ?? [])].some(
            (menu) => menu.matches(':popover-open'),
          ),
        )
      const find = buttons.nth(1)
      const insert = buttons.nth(2)
      const before = {
        controls: await find.evaluate((button) => {
          /** @type {unknown} */
          const reflected = Reflect.get(button, 'ariaControlsElements')
          /** @type {readonly unknown[]} */
          const all = Array.isArray(reflected) ? reflected : []
          return all.map((one) => (one instanceof Element ? one.id : ''))
        }),
        expanded: await find.getAttribute('aria-expanded'),
        haspopup: await insert.getAttribute('aria-haspopup'),
      }
      await page.locator('#before').focus()
      for (const key of ['Tab', 'ArrowRight', 'Enter']) {
        // oxlint-disable-next-line no-await-in-loop -- each key lands before the next is pressed
        await page.keyboard.press(key)
      }
      const disclosed = await find.getAttribute('aria-expanded')
      const closedProblems = await audit(page, 'interact-toolbar')
      await page.keyboard.press('ArrowRight')
      await page.keyboard.press('ArrowDown')
      const opened = {
        expanded: await insert.getAttribute('aria-expanded'),
        focused: await focused(),
        shown: await shown(),
      }
      const openProblems = await audit(page, 'interact-toolbar')
      await page.keyboard.press('ArrowDown')
      await page.keyboard.press('Enter')
      const acted = { focused: await focused(), shown: await shown() }
      await page.keyboard.press('ArrowUp')
      await page.keyboard.press('Escape')
      const escaped = { focused: await focused(), shown: await shown() }
      await insert.click()
      const clicked = await shown()
      await page.mouse.click(400, 5)
      const outside = await shown()
      return {
        acted,
        before,
        clicked,
        disclosed,
        escaped,
        opened,
        outside,
        problems: [...closedProblems, ...openProblems],
        told: await page.evaluate(() => document.body.dataset['told'] ?? ''),
      }
    })
    expect(seen).toEqual({
      acted: { focused: 'Insert', shown: false },
      before: { controls: ['find-panel'], expanded: 'false', haspopup: 'menu' },
      clicked: true,
      disclosed: 'true',
      escaped: { focused: 'Insert', shown: false },
      opened: { expanded: 'true', focused: 'Image', shown: true },
      outside: false,
      problems: [],
      told: ' expandedchange:{"change":{},"value":["find"]} action:{"item":"link","type":"action"}',
    })
  }, 30_000)
})

/** A popup whose dialog holds two fields, between two buttons to Tab from and to */
const POPUP = `<button id="before" type="button">Before</button>
<interact-popup id="filters" label="Filters"><span slot="trigger">Filters</span><input id="from" aria-label="From"><input
id="to" aria-label="To"></interact-popup>
<button id="after" type="button">After</button>`

describe.each(BROWSERS)('the popup element (%s)', (engine) => {
  const moduleUrl = import.meta.url

  test('opens over the page with focus on its first field and nothing inert; Escape, Tab out and a press outside close it', async () => {
    const seen = await withPage({ body: POPUP, engine, moduleUrl }, async (page) => {
      await page.evaluate(async () => {
        const { definePopup } = await import('../src/popup.js')
        definePopup()
      })
      const trigger = page.locator('interact-popup').locator('button')
      const shown = page.locator('interact-popup').locator('[role="dialog"]')
      await trigger.waitFor()
      /** @returns {Promise<string | null>} The id of the element with focus, inside the popup's shadow root or not */
      const focused = () =>
        page.evaluate(() => {
          const outer = document.activeElement
          return (outer?.shadowRoot?.activeElement ?? outer)?.id ?? null
        })
      /** @returns {Promise<boolean>} Whether the dialog is shown */
      const isShown = () => shown.evaluate((element) => element.matches(':popover-open'))
      await trigger.click()
      await shown.waitFor()
      const opened = {
        expanded: await trigger.getAttribute('aria-expanded'),
        focused: await focused(),
        inert: await page.locator('#after').evaluate((element) => element.closest('[inert]') !== null),
        problems: await audit(page, 'interact-popup'),
        topLayer: await isShown(),
      }
      await page.keyboard.press('Tab')
      const inside = await focused()
      await page.keyboard.press('Escape')
      await shown.waitFor({ state: 'hidden' })
      const escaped = { focused: await focused(), shown: await isShown() }
      await page.keyboard.press('Enter')
      await shown.waitFor()
      await page.keyboard.press('Tab')
      await page.keyboard.press('Tab')
      await shown.waitFor({ state: 'hidden' })
      const tabbedOut = { focused: await focused(), shown: await isShown() }
      await trigger.click()
      await shown.waitFor()
      await page.locator('#before').click()
      await shown.waitFor({ state: 'hidden' })
      const pressedOutside = { focused: await focused(), shown: await isShown() }
      return { escaped, inside, opened, pressedOutside, tabbedOut }
    })
    expect(seen).toEqual({
      escaped: { focused: 'filters-trigger', shown: false },
      inside: 'to',
      opened: { expanded: 'true', focused: 'from', inert: false, problems: [], topLayer: true },
      pressedOutside: { focused: 'before', shown: false },
      tabbedOut: { focused: 'after', shown: false },
    })
  }, 30_000)
})

/** A menu button with a checkbox item and a submenu, and a menubar, between buttons to Tab from and to */
const MENUS = `<button id="before" type="button">Before</button>
<interact-menu-button id="actions">Actions</interact-menu-button>
<interact-menubar id="main" label="Main"></interact-menubar>
<button id="after" type="button">After</button>`

describe.each(BROWSERS)('the menu elements (%s)', (engine) => {
  const moduleUrl = import.meta.url

  test('the menu button and the menubar take the APG’s keys, their menus in the top layer, focus going back as they close', async () => {
    const seen = await withPage({ body: MENUS, engine, moduleUrl }, async (page) => {
      await page.evaluate(async () => {
        const labels = {
          bold: 'Bold',
          cut: 'Cut',
          edit: 'Edit',
          file: 'File',
          more: 'More',
          new: 'New',
          open: 'Open',
          undo: 'Undo',
          zoom: 'Zoom',
        }
        Object.assign(document.querySelector('#actions') ?? {}, {
          defaultItems: ['cut', 'bold', 'more'],
          itemKinds: { bold: 'checkbox' },
          itemLabels: labels,
          submenus: { more: ['zoom'] },
        })
        Object.assign(document.querySelector('#main') ?? {}, {
          defaultItems: ['file', 'edit'],
          itemLabels: labels,
          submenus: { edit: ['undo'], file: ['new', 'open'] },
        })
        for (const id of ['actions', 'main']) {
          document.querySelector(`#${id}`)?.addEventListener('action', (event) => {
            /** @type {unknown} */
            const detail = event instanceof CustomEvent ? event.detail : null
            document.body.dataset['actions'] = `${document.body.dataset['actions'] ?? ''} ${JSON.stringify(detail)}`
          })
        }
        const [button, bar] = await Promise.all([import('../src/menu-button.js'), import('../src/menubar.js')])
        button.defineMenuButton()
        bar.defineMenubar()
      })
      const trigger = page.locator('#actions').locator('button')
      await trigger.waitFor()
      /** @returns {Promise<string>} The text of the element with focus, inside a shadow root or not (the menu button's, its host's) */
      const focused = () =>
        page.evaluate(() => {
          const outer = document.activeElement
          const own = (outer?.shadowRoot?.activeElement ?? outer)?.textContent.trim() ?? ''
          return own === '' ? (outer?.textContent.trim() ?? '') : own
        })
      /** @returns {Promise<number>} How many menus are shown in the top layer */
      const shownMenus = () =>
        page.evaluate(
          () =>
            [...document.querySelectorAll('interact-menu-button, interact-menubar')]
              .flatMap((host) => [...(host.shadowRoot ?? host).querySelectorAll('[role="menu"]')])
              .filter((menu) => menu.matches(':popover-open')).length,
        )
      await page.locator('#before').focus()
      /** @type {Readonly<{ key: string, focused: string, menus: number }>[]} */
      const path = []
      /** @type {(keys: readonly string[]) => Promise<void>} */
      const pressAll = async (keys) => {
        for (const key of keys) {
          // oxlint-disable-next-line no-await-in-loop -- each key lands before the next is pressed
          await page.keyboard.press(key)
          // oxlint-disable-next-line no-await-in-loop -- where focus is after this key
          path.push({ focused: await focused(), key, menus: await shownMenus() })
        }
      }
      await pressAll(['Tab', 'Enter', 'ArrowDown', 'Space', 'ArrowDown', 'ArrowRight', 'Escape', 'Escape', 'ArrowDown'])
      await page.keyboard.press('Tab')
      const tabbedOut = { focused: await focused(), menus: await shownMenus() }
      await page.locator('#main').locator('[role="menuitem"]').first().focus()
      await pressAll(['ArrowDown', 'ArrowRight', 'ArrowLeft', 'Escape', 'ArrowDown', 'ArrowDown', 'Enter', 'Tab'])
      await trigger.click()
      // A press on the page outside every widget, where no menu is drawn over it
      await page.mouse.click(400, 5)
      const afterOutside = await shownMenus()
      await trigger.click()
      const problems = [...(await audit(page, 'interact-menu-button')), ...(await audit(page, 'interact-menubar'))]
      const checked = await page.locator('#actions').locator('[role="menuitemcheckbox"]').getAttribute('aria-checked')
      return {
        actions: await page.evaluate(() => document.body.dataset['actions'] ?? ''),
        afterOutside,
        checked,
        path,
        problems,
        tabbedOut,
      }
    })
    expect(seen).toEqual({
      actions: ' {"item":"open","type":"action"}',
      afterOutside: 0,
      checked: 'true',
      path: [
        { focused: 'Actions', key: 'Tab', menus: 0 },
        { focused: 'Cut', key: 'Enter', menus: 1 },
        { focused: 'Bold', key: 'ArrowDown', menus: 1 },
        { focused: 'Bold', key: 'Space', menus: 1 },
        { focused: 'More', key: 'ArrowDown', menus: 1 },
        { focused: 'Zoom', key: 'ArrowRight', menus: 2 },
        { focused: 'More', key: 'Escape', menus: 1 },
        { focused: 'Actions', key: 'Escape', menus: 0 },
        { focused: 'Cut', key: 'ArrowDown', menus: 1 },
        { focused: 'New', key: 'ArrowDown', menus: 1 },
        { focused: 'Undo', key: 'ArrowRight', menus: 1 },
        { focused: 'New', key: 'ArrowLeft', menus: 1 },
        { focused: 'File', key: 'Escape', menus: 0 },
        { focused: 'New', key: 'ArrowDown', menus: 1 },
        { focused: 'Open', key: 'ArrowDown', menus: 1 },
        { focused: 'File', key: 'Enter', menus: 0 },
        { focused: 'After', key: 'Tab', menus: 0 },
      ],
      problems: [],
      // WebKit moves focus from an element in a popover that Tab doesn't reach to the first one Tab does in its tree
      // scope, not on past the popover: here the menu button, which closes its menu all the same
      tabbedOut: { focused: engine === 'webkit' ? 'Actions' : 'File', menus: 0 },
    })
  }, 30_000)
})

/** A tree in its own shadow root, scrolling in a box, between a button to Tab from and a field to Tab to */
const TREE = `<style>
  interact-tree::part(tree) { position: relative; overflow: auto; block-size: 160px; inline-size: 200px; }
  interact-tree::part(toggle) { display: inline-block; inline-size: 16px; block-size: 16px; }
</style>
<button id="before" type="button">Before</button>
<interact-tree id="food" label="Food" row-height="32"></interact-tree>
<input id="after" aria-label="After">`

describe.each(BROWSERS)('the tree element (%s)', (engine) => {
  const moduleUrl = import.meta.url

  test('is one stop in the tab order, opens and closes branches by keys and their toggles, and passes an audit', async () => {
    const seen = await withPage({ body: TREE, engine, moduleUrl }, async (page) => {
      await page.evaluate(async () => {
        const food = document.querySelector('interact-tree')
        if (food !== null) {
          Object.assign(food, {
            defaultItems: ['fruit', 'vegetables', 'grain'],
            disabledItems: ['pea'],
            itemChildren: { fruit: ['apple', 'pear'], vegetables: ['carrot', 'pea'] },
            itemLabels: {
              apple: 'Apple',
              carrot: 'Carrot',
              fruit: 'Fruit',
              grain: 'Grain',
              pea: 'Pea',
              pear: 'Pear',
              vegetables: 'Vegetables',
            },
          })
          food.addEventListener('action', (event) => {
            /** @type {unknown} */
            const detail = event instanceof CustomEvent ? event.detail : null
            document.body.dataset['actions'] = `${document.body.dataset['actions'] ?? ''}${JSON.stringify(detail)};`
          })
        }
        const { defineTree } = await import('../src/tree.js')
        defineTree()
      })
      const tree = page.locator('interact-tree').locator('[role="tree"]')
      await tree.waitFor()
      /** @returns {Promise<string>} The label of the active node, or what has focus outside the tree */
      const where = () =>
        page.evaluate(() => {
          const outer = document.activeElement
          const inner = outer?.shadowRoot?.activeElement ?? outer
          const id = inner?.getAttribute('aria-activedescendant') ?? null
          const node = id === null ? null : (outer?.shadowRoot?.getElementById(id) ?? null)
          return node?.textContent ?? inner?.getAttribute('aria-label') ?? inner?.textContent ?? ''
        })
      /** @returns {Promise<string[]>} The nodes drawn, each its label and level */
      const nodes = () =>
        page
          .locator('interact-tree')
          .locator('[role="treeitem"]')
          .evaluateAll((/** @type {readonly Element[]} */ all) =>
            all.map((one) => `${one.textContent}@${one.getAttribute('aria-level') ?? ''}`),
          )
      await page.locator('#before').focus()
      /** @type {string[]} */
      const path = []
      for (const key of ['Tab', 'ArrowRight', 'ArrowRight', 'Enter', 'ArrowLeft', 'ArrowLeft', 'End']) {
        // oxlint-disable-next-line no-await-in-loop -- each key lands before the next is pressed
        await page.keyboard.press(key)
        // oxlint-disable-next-line no-await-in-loop -- where the tree is after this key
        path.push(await where())
      }
      await page.keyboard.press('Tab')
      await page.keyboard.press('Shift+Tab')
      const closed = await nodes()
      await page.keyboard.press('Tab')
      const after = await where()
      await page.keyboard.press('Shift+Tab')
      const back = await where()
      await page.keyboard.press('*')
      const opened = await nodes()
      const selected = await page.locator('interact-tree').locator('[aria-selected="true"]').allTextContents()
      await page
        .locator('interact-tree')
        .locator('[role="treeitem"][aria-level="1"] [aria-hidden="true"]')
        .first()
        .click()
      const toggled = await nodes()
      await page.keyboard.press('Tab')
      const tabbedAfterPress = await where()
      const problems = await audit(page, 'interact-tree')
      const actions = await page.evaluate(() => document.body.dataset['actions'] ?? '')
      return { actions, after, back, closed, opened, path, problems, selected, tabbedAfterPress, toggled }
    })
    expect(seen).toEqual({
      actions: '{"item":"apple","type":"action"};',
      after: 'After',
      back: 'Grain',
      closed: ['Fruit@1', 'Vegetables@1', 'Grain@1'],
      opened: ['Fruit@1', 'Apple@2', 'Pear@2', 'Vegetables@1', 'Carrot@2', 'Pea@2', 'Grain@1'],
      path: ['Fruit', 'Fruit', 'Apple', 'Apple', 'Fruit', 'Fruit', 'Grain'],
      problems: [],
      selected: ['Apple'],
      // WebKit starts Tab from a node pressed in a shadow root at the focused element itself, so Tab stays there; a
      // plain shadow root with no widget in it does the same
      tabbedAfterPress: engine === 'webkit' ? 'Grain' : 'After',
      toggled: ['Fruit@1', 'Vegetables@1', 'Carrot@2', 'Pea@2', 'Grain@1'],
    })
  }, 30_000)
})

/** A treegrid in its own shadow root, its rows laid out as rows of cells, between a button to Tab from and a field */
const TREEGRID = `<style>
  interact-tree::part(tree) { position: relative; overflow: auto; block-size: 160px; inline-size: 300px; }
  interact-tree::part(row) { display: flex; }
  interact-tree::part(cell) { flex: 1; }
  interact-tree::part(toggle) { display: inline-block; inline-size: 16px; block-size: 16px; }
</style>
<button id="before" type="button">Before</button>
<interact-tree id="files" label="Files" row-height="32"></interact-tree>
<input id="after" aria-label="After">`

describe.each(BROWSERS)('the treegrid element (%s)', (engine) => {
  const moduleUrl = import.meta.url

  test('draws the app’s cells, moves into and along a row by keys and a press, and passes an audit', async () => {
    const seen = await withPage({ body: TREEGRID, engine, moduleUrl }, async (page) => {
      await page.evaluate(async () => {
        const files = document.querySelector('interact-tree')
        if (files !== null) {
          Object.assign(files, {
            columns: ['name', 'size'],
            defaultItems: ['docs', 'readme'],
            item: (/** @type {unknown} */ item, /** @type {unknown} */ collection) =>
              collection === 'size' ? `${String(item).length} kB` : String(item),
            itemChildren: { docs: ['guide'] },
          })
          files.addEventListener('action', (event) => {
            /** @type {unknown} */
            const detail = event instanceof CustomEvent ? event.detail : null
            document.body.dataset['actions'] = `${document.body.dataset['actions'] ?? ''}${JSON.stringify(detail)};`
          })
        }
        const { defineTree } = await import('../src/tree.js')
        defineTree()
      })
      await page.locator('interact-tree').locator('[role="treegrid"]').waitFor()
      /** @returns {Promise<string>} What is active: a row's or a cell's role and text, or what has focus outside */
      const where = () =>
        page.evaluate(() => {
          const outer = document.activeElement
          const inner = outer?.shadowRoot?.activeElement ?? outer
          const id = inner?.getAttribute('aria-activedescendant') ?? null
          const node = id === null ? null : (outer?.shadowRoot?.getElementById(id) ?? null)
          return node === null
            ? (inner?.getAttribute('aria-label') ?? '')
            : `${node.getAttribute('role') ?? ''} ${node.textContent}`
        })
      /** @returns {Promise<string[]>} The rows drawn, each its cells' texts and its level */
      const rows = () =>
        page
          .locator('interact-tree')
          .locator('[role="row"]')
          .evaluateAll((/** @type {readonly Element[]} */ all) =>
            all.map(
              (row) =>
                `${[...row.querySelectorAll('[role="gridcell"]')].map((cell) => cell.textContent).join('|')}@${row.getAttribute('aria-level') ?? ''}`,
            ),
          )
      await page.locator('#before').focus()
      /** @type {string[]} */
      const path = []
      for (const key of [
        'Tab',
        'ArrowRight',
        'ArrowRight',
        'ArrowRight',
        'ArrowDown',
        'Home',
        'Control+End',
        'Enter',
      ]) {
        // oxlint-disable-next-line no-await-in-loop -- each key lands before the next is pressed
        await page.keyboard.press(key)
        // oxlint-disable-next-line no-await-in-loop -- where the treegrid is after this key
        path.push(await where())
      }
      const opened = await rows()
      await page.locator('interact-tree').locator('[role="row"]').nth(1).locator('[role="gridcell"]').nth(1).click()
      const pressed = await where()
      await page.keyboard.press('Shift+Tab')
      await page.keyboard.press('Tab')
      const back = await where()
      const problems = await audit(page, 'interact-tree')
      const actions = await page.evaluate(() => document.body.dataset['actions'] ?? '')
      return { actions, back, opened, path, pressed, problems }
    })
    expect(seen).toEqual({
      actions: '{"column":"name","item":"readme","type":"action"};',
      back: 'gridcell 5 kB',
      opened: ['docs|4 kB@1', 'guide|5 kB@2', 'readme|6 kB@1'],
      path: [
        'row docs4 kB',
        'row docs4 kB',
        'gridcell docs',
        'gridcell 4 kB',
        'gridcell 5 kB',
        'gridcell guide',
        'gridcell readme',
        'gridcell readme',
      ],
      pressed: 'gridcell 5 kB',
      problems: [],
    })
  }, 30_000)

  test('with column headers, draws a header row its rows are placed under, and passes an audit', async () => {
    const seen = await withPage({ body: TREEGRID, engine, moduleUrl }, async (page) => {
      await page.evaluate(async () => {
        const files = document.querySelector('interact-tree')
        if (files !== null) {
          Object.assign(files, {
            columnHeaders: ['Name', 'Size'],
            columns: ['name', 'size'],
            defaultItems: ['docs', 'readme'],
            item: (/** @type {unknown} */ item, /** @type {unknown} */ collection) =>
              collection === 'size' ? `${String(item).length} kB` : String(item),
          })
        }
        const { defineTree } = await import('../src/tree.js')
        defineTree()
      })
      const grid = page.locator('interact-tree').locator('[role="treegrid"]')
      await grid.waitFor()
      const headers = await grid.getByRole('columnheader').allTextContents()
      const header = await grid.getByRole('row').first().boundingBox()
      const first = await grid.getByRole('row').nth(1).boundingBox()
      const under = header !== null && first !== null && first.y >= header.y + header.height - 1
      await grid.getByRole('row').nth(1).locator('[role="gridcell"]').nth(1).click()
      const pressed = await grid.evaluate((element) => {
        const id = element.getAttribute('aria-activedescendant') ?? ''
        const root = element.getRootNode()
        return root instanceof ShadowRoot
          ? (root.querySelector(`#${CSS.escape(id)}`)?.getAttribute('aria-colindex') ?? '')
          : ''
      })
      const problems = await audit(page, 'interact-tree')
      return { headers, pressed, problems, under }
    })
    expect(seen).toEqual({ headers: ['Name', 'Size'], pressed: '2', problems: [], under: true })
  }, 30_000)

  test('with actions, ends each row in a menu button cell that opens the node’s menu, and passes an audit', async () => {
    const seen = await withPage({ body: TREEGRID, engine, moduleUrl }, async (page) => {
      await page.evaluate(async () => {
        const files = document.querySelector('interact-tree')
        if (files !== null) {
          Object.assign(files, {
            actions: 'More',
            columnHeaders: ['Name'],
            columns: ['name'],
            defaultItems: ['docs', 'readme'],
            menuItemLabels: { open: 'Open', remove: 'Remove' },
            submenus: { docs: ['open', 'remove'], readme: ['open'] },
          })
          files.addEventListener('menuAction', (event) => {
            /** @type {unknown} */
            const detail = event instanceof CustomEvent ? event.detail : null
            document.body.dataset['told'] = `${document.body.dataset['told'] ?? ''}${JSON.stringify(detail)};`
          })
        }
        const { defineTree } = await import('../src/tree.js')
        defineTree()
      })
      const grid = page.locator('interact-tree').locator('[role="treegrid"]')
      await grid.waitFor()
      const menus = grid.locator('[role="gridcell"][aria-haspopup="menu"]')
      await page.locator('#before').focus()
      await page.keyboard.press('Tab')
      await page.keyboard.press('ArrowRight')
      await page.keyboard.press('ArrowRight')
      const cells = await menus.allTextContents()
      await page.keyboard.press('Enter')
      const shown = page.locator('interact-tree').locator('[role="menu"]:visible')
      const opened = { expanded: await menus.first().getAttribute('aria-expanded'), menus: await shown.count() }
      const problems = await audit(page, 'interact-tree')
      await page.keyboard.press('ArrowDown')
      await page.keyboard.press('Enter')
      await mouseTo(page, menus.nth(1))
      await page.mouse.down()
      await page.mouse.up()
      const pressed = { expanded: await menus.nth(1).getAttribute('aria-expanded'), menus: await shown.count() }
      await page.locator('interact-tree').locator('[role="menuitem"]', { hasText: 'Open' }).click()
      return {
        cells,
        colcount: await grid.getAttribute('aria-colcount'),
        expanded: await menus.first().getAttribute('aria-expanded'),
        opened,
        pressed,
        problems,
        told: await page.evaluate(() => document.body.dataset['told'] ?? ''),
      }
    })
    expect(seen).toEqual({
      cells: ['More', 'More'],
      colcount: '2',
      expanded: 'false',
      opened: { expanded: 'true', menus: 1 },
      pressed: { expanded: 'true', menus: 1 },
      problems: [],
      told: '{"action":"remove","item":"docs","type":"menuAction"};{"action":"open","item":"readme","type":"menuAction"};',
    })
  }, 30_000)

  test('with branchAction activate, Enter on a parent row tells the app and Right opens it, and passes an audit', async () => {
    const seen = await withPage({ body: TREEGRID, engine, moduleUrl }, async (page) => {
      await page.evaluate(async () => {
        const files = document.querySelector('interact-tree')
        if (files !== null) {
          Object.assign(files, {
            branchAction: 'activate',
            columns: ['name'],
            defaultItems: ['docs', 'readme'],
            itemChildren: { docs: ['guide'] },
          })
          files.addEventListener('action', (event) => {
            /** @type {unknown} */
            const detail = event instanceof CustomEvent ? event.detail : null
            document.body.dataset['told'] = `${document.body.dataset['told'] ?? ''}${JSON.stringify(detail)};`
          })
        }
        const { defineTree } = await import('../src/tree.js')
        defineTree()
      })
      const grid = page.locator('interact-tree').locator('[role="treegrid"]')
      await grid.waitFor()
      await page.locator('#before').focus()
      await page.keyboard.press('Tab')
      await page.keyboard.press('Enter')
      const rows = await grid.getByRole('row').count()
      await page.keyboard.press('ArrowRight')
      const opened = await grid.getByRole('row').count()
      const problems = await audit(page, 'interact-tree')
      return { opened, problems, rows, told: await page.evaluate(() => document.body.dataset['told'] ?? '') }
    })
    expect(seen).toEqual({ opened: 3, problems: [], rows: 2, told: '{"item":"docs","type":"action"};' })
  }, 30_000)
})

/** A feed in its own shadow root, scrolling in a box, each article holding a button, between a button and a field */
const FEED = `<style>
  interact-feed::part(feed) { position: relative; overflow: auto; block-size: 200px; inline-size: 300px; }
</style>
<button id="before" type="button">Before</button>
<interact-feed id="news" label="News" row-height="60" page-size="4"></interact-feed>
<input id="after" aria-label="After">`

describe.each(BROWSERS)('the feed element (%s)', (engine) => {
  const moduleUrl = import.meta.url

  test('moves focus among its articles from a control in one, out of the feed both ways, and passes an audit', async () => {
    const seen = await withPage({ body: FEED, engine, moduleUrl }, async (page) => {
      await page.evaluate(async () => {
        const news = document.querySelector('interact-feed')
        if (news !== null) {
          const items = Array.from({ length: 12 }, (_, at) => `p${String(at)}`)
          Object.assign(news, {
            defaultItems: items,
            item: (/** @type {unknown} */ item) => {
              const body = document.createElement('div')
              const reply = document.createElement('button')
              reply.type = 'button'
              reply.textContent = `Reply to ${String(item)}`
              body.append(`Post ${String(item)} `, reply)
              return body
            },
            itemLabels: Object.fromEntries(items.map((item) => [item, `Post ${item}`])),
          })
        }
        const { defineFeed } = await import('../src/feed.js')
        defineFeed()
      })
      await page.locator('interact-feed').locator('[role="feed"]').waitFor()
      /** @returns {Promise<string>} What has focus: an article's name, a button's text, or a field's label */
      const where = () =>
        page.evaluate(() => {
          const outer = document.activeElement
          const inner = outer?.shadowRoot?.activeElement ?? outer
          return inner?.getAttribute('aria-label') ?? inner?.textContent ?? ''
        })
      await page.locator('#before').focus()
      /** @type {string[]} */
      const path = []
      for (const key of ['Tab', 'Tab', 'PageDown', 'PageDown', 'PageUp', 'Control+End']) {
        // oxlint-disable-next-line no-await-in-loop -- each key lands before the next is pressed
        await page.keyboard.press(key)
        // oxlint-disable-next-line no-await-in-loop -- where focus is after this key
        path.push(await where())
      }
      // Back into the feed, at its last control drawn, and out before it
      await page.keyboard.press('Shift+Tab')
      await page.keyboard.press('Control+Home')
      path.push(await where())
      for (let at = 0; at < 12; at += 1) {
        // oxlint-disable-next-line no-await-in-loop -- each move lands before the next
        await page.keyboard.press(at === 0 ? 'Tab' : 'PageDown')
      }
      const last = await where()
      const sizes = await page
        .locator('interact-feed')
        .locator('[role="article"]')
        .evaluateAll((/** @type {readonly Element[]} */ all) => [
          ...new Set(all.map((one) => one.getAttribute('aria-setsize'))),
        ])
      const problems = await audit(page, 'interact-feed')
      return { last, path, problems, sizes }
    })
    expect(seen).toEqual({
      last: 'Post p11',
      path: ['Post p0', 'Reply to p0', 'Post p1', 'Post p2', 'Post p1', 'After', 'Before'],
      problems: [],
      sizes: ['12'],
    })
  }, 30_000)

  test('names each article by its title, keeps what is in view in place as an article above it grows, and passes an audit', async () => {
    const seen = await withPage({ body: FEED, engine, moduleUrl }, async (page) => {
      await page.evaluate(async () => {
        const news = document.querySelector('interact-feed')
        if (news !== null) {
          const items = Array.from({ length: 12 }, (_, at) => `p${String(at)}`)
          /** @type {Map<unknown, HTMLElement>} */
          const bodies = new Map()
          Reflect.set(news, 'bodies', bodies)
          Object.assign(news, {
            defaultItems: items,
            item: (/** @type {unknown} */ item, /** @type {unknown} */ collection) => {
              if (collection === 'titles') {
                const title = document.createElement('strong')
                title.textContent = `Post ${String(item)}`
                return title
              }
              const body = document.createElement('div')
              body.style.blockSize = '40px'
              bodies.set(item, body)
              return body
            },
            titled: true,
          })
        }
        const { defineFeed } = await import('../src/feed.js')
        defineFeed()
      })
      const feed = page.locator('interact-feed').locator('[role="feed"]')
      await feed.locator('[role="article"]').nth(3).waitFor()
      /** @returns {Promise<void>} When three frames have passed: measurements are reported in the frame after */
      const frames = async () => {
        await page.evaluate(() => {
          Reflect.set(globalThis, 'framesSeen', 0)
        })
        await page.waitForFunction(
          () => {
            const count = Number(Reflect.get(globalThis, 'framesSeen')) + 1
            Reflect.set(globalThis, 'framesSeen', count)
            return count > 3
          },
          undefined,
          { polling: 'raf' },
        )
      }
      await frames()
      const names = {
        labels: await feed
          .locator('[role="article"]')
          .evaluateAll((/** @type {readonly Element[]} */ all) => all.map((one) => one.getAttribute('aria-label'))),
        titled: await Promise.all(
          ['Post p0', 'Post p1'].map((name) => feed.getByRole('article', { exact: true, name }).count()),
        ),
      }
      await feed.evaluate((element) => {
        element.scrollTop = 150
      })
      await frames()
      /** @returns {Promise<number>} Where the fourth article's top is on the screen */
      const top = () =>
        feed
          .locator('[role="article"][aria-posinset="4"]')
          .evaluate((article) => Math.round(article.getBoundingClientRect().top))
      const before = await top()
      await page.evaluate(() => {
        const bodies = /** @type {unknown} */ (Reflect.get(document.querySelector('interact-feed') ?? {}, 'bodies'))
        /** @type {unknown} */
        const body = bodies instanceof Map ? bodies.get('p0') : null
        if (body instanceof HTMLElement) {
          body.style.blockSize = '140px'
        }
      })
      await frames()
      await frames()
      const after = await top()
      const problems = await audit(page, 'interact-feed')
      return { moved: after - before, names: { ...names, labels: [...new Set(names.labels)] }, problems }
    })
    expect(seen).toEqual({
      moved: 0,
      names: { labels: [null], titled: [1, 1] },
      problems: [],
    })
  }, 30_000)
})

/** Tabs in their own shadow root, laid out across the page, each 80 px wide */
const TABS = `<style>
  interact-tabs::part(tablist) { display: flex; }
  interact-tabs::part(tab) { inline-size: 80px; display: flex; justify-content: space-between; }
  interact-tabs::part(close-icon) { display: inline-block; inline-size: 12px; block-size: 12px; }
</style>
<interact-tabs id="docs" label="Documents" removable reorderable>Panel</interact-tabs>`

describe.each(BROWSERS)('the tabs element with close and reordering (%s)', (engine) => {
  const moduleUrl = import.meta.url

  test('closes a tab by its control and by Delete, moves one by Ctrl+Shift with Page Down and by a drag, and passes an audit', async () => {
    const seen = await withPage({ body: TABS, engine, moduleUrl }, async (page) => {
      await page.evaluate(async () => {
        const docs = document.querySelector('interact-tabs')
        if (docs !== null) {
          Object.assign(docs, {
            defaultItems: ['a', 'b', 'c', 'd'],
            defaultValue: 'a',
            itemLabels: { a: 'Alpha', b: 'Beta', c: 'Gamma', d: 'Delta' },
          })
          /** @type {unknown[]} */
          const heard = []
          Reflect.set(docs, 'heard', heard)
          docs.addEventListener('remove', (event) => {
            heard.push(event instanceof CustomEvent ? Reflect.get(event.detail, 'item') : null)
          })
        }
        const { defineTabs } = await import('../src/tabs.js')
        defineTabs()
      })
      const tabs = page.locator('interact-tabs').locator('[role="tab"]')
      await tabs.first().waitFor()
      /** @returns {Promise<readonly string[]>} The tabs' names, in order */
      const names = () => tabs.evaluateAll((/** @type {readonly Element[]} */ all) => all.map((tab) => tab.textContent))
      /** @returns {Promise<string>} The name of the tab with focus */
      const focused = () => page.evaluate(() => document.activeElement?.shadowRoot?.activeElement?.textContent ?? '')
      await tabs.nth(2).locator('[part~="close"]').click()
      const closed = await focused()
      await tabs.first().focus()
      await page.keyboard.press('Control+Shift+PageDown')
      const moved = { focus: await focused(), names: await names() }
      const from = await tabs.nth(3).boundingBox()
      const onto = await tabs.first().boundingBox()
      if (from === null || onto === null) {
        throw new Error('The tabs are not laid out')
      }
      await page.mouse.move(from.x + 20, from.y + from.height / 2)
      await page.mouse.down()
      await page.mouse.move(onto.x + 20, onto.y + onto.height / 2, { steps: 4 })
      const aside = await tabs.evaluateAll((/** @type {readonly Element[]} */ all) =>
        all.map((tab) =>
          tab instanceof HTMLElement ? Number((tab.style.translate.split(' ')[0] ?? '').replace('px', '')) : 0,
        ),
      )
      await page.mouse.up()
      const dragged = {
        names: await names(),
        selected: await page
          .locator('interact-tabs')
          .locator('[role="tab"][aria-selected="true"]')
          .evaluate((tab) => tab.textContent),
      }
      await page.keyboard.press('Delete')
      const problems = await audit(page, 'interact-tabs')
      return {
        aside,
        closed,
        dragged,
        heard: await page.evaluate(
          () => /** @type {unknown} */ (Reflect.get(document.querySelector('interact-tabs') ?? {}, 'heard')),
        ),
        moved,
        problems,
      }
    })
    expect(seen).toEqual({
      aside: [80, 80, 80, -240],
      closed: 'Alpha',
      dragged: { names: ['Delta', 'Beta', 'Alpha', 'Gamma'], selected: 'Alpha' },
      heard: ['c', 'a'],
      moved: { focus: 'Alpha', names: ['Beta', 'Alpha', 'Gamma', 'Delta'] },
      problems: [],
    })
  }, 30_000)
})

/** Two tablists in their own shadow roots, one above the other, each tab 80 px wide */
const SHARED_TABS = `<style>
  interact-tabs { display: block; margin-block-end: 40px; }
  interact-tabs::part(tablist) { display: flex; }
  interact-tabs::part(tab) { inline-size: 80px; }
</style>
<interact-tabs id="left" label="Left" reorderable>Left panel</interact-tabs>
<interact-tabs id="right" label="Right" reorderable>Right panel</interact-tabs>`

/**
 * @param {import('playwright-core').Locator} tabs - Tabs
 * @returns {Promise<readonly (readonly [string | null, number])[]>} Each one's name, and how far it is drawn from its
 *   place across the page
 */
function drawnTabs(tabs) {
  return tabs.evaluateAll((/** @type {readonly Element[]} */ all) =>
    all.map((tab) => [
      tab.textContent,
      tab instanceof HTMLElement ? Number((tab.style.translate.split(' ')[0] ?? '').replace('px', '')) : 0,
    ]),
  )
}

/**
 * @param {import('playwright-core').Locator} tabs - Tabs
 * @returns {Promise<readonly (readonly [string | null, string | null])[]>} Each one's name, and whether it is selected
 */
function selectedTabs(tabs) {
  return tabs.evaluateAll((/** @type {readonly Element[]} */ all) =>
    all.map((tab) => [tab.textContent, tab.getAttribute('aria-selected')]),
  )
}

describe.each(BROWSERS)('two tabs elements sharing a drag context (%s)', (engine) => {
  const moduleUrl = import.meta.url

  test('a tab dragged from one tablist follows the pointer, the other makes room for it, and the drop moves it there, told to the app once', async () => {
    const seen = await withPage({ body: SHARED_TABS, engine, moduleUrl }, async (page) => {
      await page.evaluate(async () => {
        const { dragContext } = await import('@pterror/interact-dom/drag-context')
        const { sharedDrag } = await import('@pterror/interact-behavior/shared-drag')
        /** @type {unknown[]} */
        const moves = []
        Reflect.set(globalThis, 'moves', moves)
        const context = dragContext(sharedDrag, {
          onMove: (move) => {
            moves.push(move)
          },
        })
        const itemLabels = { a: 'Alpha', b: 'Beta', c: 'Gamma', x: 'Xray', y: 'Yankee' }
        for (const [id, items] of /** @type {const} */ ([
          ['left', ['a', 'b', 'c']],
          ['right', ['x', 'y']],
        ])) {
          const tabs = document.querySelector(`#${id}`)
          if (tabs !== null) {
            Object.assign(tabs, {
              container: id,
              defaultItems: items,
              defaultValue: items[0],
              dragContext: context,
              itemLabels,
            })
          }
        }
        const { defineTabs } = await import('../src/tabs.js')
        defineTabs()
      })
      const left = page.locator('#left').locator('[role="tab"]')
      const right = page.locator('#right').locator('[role="tab"]')
      await left.first().waitFor()
      await right.first().waitFor()
      const from = await left.nth(1).boundingBox()
      const onto = await right.first().boundingBox()
      if (from === null || onto === null) {
        throw new Error('The tabs are not laid out')
      }
      await page.mouse.move(from.x + 20, from.y + from.height / 2)
      await page.mouse.down()
      await page.mouse.move(onto.x + 60, onto.y + onto.height / 2, { steps: 6 })
      const during = {
        left: await drawnTabs(left),
        receiving: await page.locator('#right').locator('[part~="tablist"][part~="receiving"]').count(),
        right: await drawnTabs(right),
      }
      await page.mouse.up()
      return {
        after: { left: await selectedTabs(left), right: await selectedTabs(right) },
        during,
        moves: await page.evaluate(() => /** @type {unknown} */ (Reflect.get(globalThis, 'moves'))),
        problems: [...(await audit(page, '#left')), ...(await audit(page, '#right'))],
      }
    })
    expect(seen).toEqual({
      after: {
        left: [
          ['Alpha', 'true'],
          ['Gamma', 'false'],
        ],
        right: [
          ['Xray', 'false'],
          ['Beta', 'true'],
          ['Yankee', 'false'],
        ],
      },
      during: {
        left: [
          ['Alpha', 0],
          ['Beta', expect.any(Number)],
          ['Gamma', -80],
        ],
        receiving: 1,
        right: [
          ['Xray', 0],
          ['Yankee', 80],
        ],
      },
      moves: [{ after: true, from: 'left', item: 'b', target: 'x', to: 'right' }],
      problems: [],
    })
  }, 30_000)
})

/**
 * Moves the mouse to the middle of an element
 * @param {import('playwright-core').Page} page - The page
 * @param {import('playwright-core').Locator} at - The element
 * @returns {Promise<void>}
 */
async function mouseTo(page, at) {
  const box = await at.boundingBox()
  if (box === null) {
    throw new Error('not drawn')
  }
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2, { steps: 2 })
}

/** A grid in its own shadow root, scrolling in a box, between a button to Tab from and a field to Tab to */
const GRID = `<style>
  interact-grid::part(grid) { position: relative; overflow: auto; block-size: 96px; inline-size: 300px; }
  interact-grid::part(row) { display: flex; }
  interact-grid::part(cell), interact-grid::part(actions) { inline-size: 50px; }
</style>
<button id="before" type="button">Before</button>
<interact-grid id="letters" label="Letters" row-height="32" columns="2" actions="More"></interact-grid>
<input id="after" aria-label="After">`

describe.each(BROWSERS)('the grid element (%s)', (engine) => {
  const moduleUrl = import.meta.url

  test('is one stop in the tab order, moves among its cells in two dimensions, opens a menu, and passes an audit', async () => {
    const seen = await withPage({ body: GRID, engine, moduleUrl }, async (page) => {
      await page.evaluate(async () => {
        const letters = document.querySelector('interact-grid')
        if (letters !== null) {
          Object.assign(letters, {
            defaultItems: ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k'],
            disabledItems: ['c'],
            itemLabels: { a: 'Alpha', b: 'Bravo', c: 'Charlie', d: 'Delta', e: 'Echo', k: 'Kilo' },
            menuItemLabels: { rename: 'Rename' },
            // Every item's menu has an item but f's, which has no actions cell
            submenus: Object.fromEntries(
              ['a', 'b', 'c', 'd', 'e', 'g', 'h', 'i', 'j', 'k'].map((id) => [id, ['rename']]),
            ),
          })
          for (const type of ['action', 'menuAction']) {
            letters.addEventListener(type, (event) => {
              /** @type {unknown} */
              const detail = event instanceof CustomEvent ? event.detail : null
              document.body.dataset['told'] = `${document.body.dataset['told'] ?? ''}${JSON.stringify(detail)};`
            })
          }
        }
        const { defineGrid } = await import('../src/grid.js')
        defineGrid()
      })
      const grid = page.locator('interact-grid').locator('[role="grid"]')
      await grid.waitFor()
      /** @returns {Promise<string>} The active cell's text, or what has focus outside the grid */
      const where = () =>
        page.evaluate(() => {
          const outer = document.activeElement
          const inner = outer?.shadowRoot?.activeElement ?? outer
          const id = inner?.getAttribute('aria-activedescendant') ?? null
          const cell = id === null ? null : (outer?.shadowRoot?.getElementById(id) ?? null)
          return cell === null
            ? (inner?.getAttribute('aria-label') ?? '')
            : `${cell.textContent}@${cell.getAttribute('aria-colindex') ?? ''}`
        })
      await page.locator('#before').focus()
      /** @type {string[]} */
      const path = []
      const keys = [
        'Tab',
        'ArrowRight',
        'ArrowRight',
        'ArrowDown',
        'ArrowLeft',
        'End',
        'Home',
        'Control+End',
        'PageUp',
        'k',
      ]
      for (const key of keys) {
        // oxlint-disable-next-line no-await-in-loop -- each key lands before the next is pressed
        await page.keyboard.press(key)
        // oxlint-disable-next-line no-await-in-loop -- where the grid is after this key
        path.push(await where())
      }
      await page.keyboard.press('ArrowRight')
      await page.keyboard.press('Enter')
      const menu = await page.evaluate(() => {
        const inner = document.activeElement?.shadowRoot?.activeElement ?? null
        return `${inner?.getAttribute('role') ?? ''} ${inner?.textContent ?? ''}`
      })
      await page.keyboard.press('Escape')
      const closed = await where()
      await page.keyboard.press('ArrowLeft')
      await page.keyboard.press('Enter')
      // Longer than typeahead's pause: a space typed sooner after `k` is in the prefix typed
      await page.waitForTimeout(600)
      await page.keyboard.press('Space')
      await page.locator('interact-grid').locator('[role="gridcell"][aria-haspopup="menu"]').first().click()
      const selected = await page.locator('interact-grid').locator('[aria-selected="true"]').allTextContents()
      const rows = await page.locator('interact-grid').locator('[role="row"]').count()
      const cells = await page.locator('interact-grid').locator('[role="gridcell"]').count()
      // The press opened the menu of the cell pressed; Shift+Tab in an open menu would close it and stay in the grid
      await page.keyboard.press('Escape')
      await page.keyboard.press('Shift+Tab')
      await page.keyboard.press('Tab')
      const back = await where()
      const problems = await audit(page, 'interact-grid')
      const told = await page.evaluate(() => document.body.dataset['told'] ?? '')
      return { back, cells, closed, menu, path, problems, rows, selected, told }
    })
    expect(seen).toEqual({
      back: 'More@4',
      cells: 21,
      closed: 'More@2',
      menu: 'menuitem Rename',
      path: ['Alpha@1', 'More@2', 'Bravo@3', 'Delta@3', 'More@2', 'More@4', 'Charlie@1', 'More@2', 'More@2', 'Kilo@1'],
      problems: [],
      rows: 6,
      selected: ['Kilo'],
      told: '{"item":"k","type":"action"};',
    })
  }, 30_000)

  test('an actions cell opens its menu on press: a release over an item activates it, on the cell keeps it; and passes an audit', async () => {
    const seen = await withPage({ body: GRID, engine, moduleUrl }, async (page) => {
      await page.evaluate(async () => {
        const letters = document.querySelector('interact-grid')
        if (letters !== null) {
          Object.assign(letters, {
            defaultItems: ['a', 'b', 'c'],
            itemKinds: { pin: 'checkbox' },
            itemLabels: { a: 'Alpha', b: 'Bravo', c: 'Charlie' },
            menuItemLabels: { copy: 'Copy', link: 'Link', pin: 'Pin', rename: 'Rename', share: 'Share' },
            submenus: { a: ['rename', 'pin'], b: ['rename', 'share'], share: ['copy', 'link'] },
          })
          for (const type of ['menuAction', 'checkedchange']) {
            letters.addEventListener(type, (event) => {
              /** @type {unknown} */
              const detail = event instanceof CustomEvent ? event.detail : null
              document.body.dataset['told'] = `${document.body.dataset['told'] ?? ''}${JSON.stringify(detail)};`
            })
          }
        }
        const { defineGrid } = await import('../src/grid.js')
        defineGrid()
      })
      const letters = page.locator('interact-grid')
      await letters.locator('[role="grid"]').waitFor()
      const cells = letters.locator('[role="gridcell"][aria-haspopup="menu"]')
      const menus = letters.locator('[role="menu"]:visible')
      const item = (/** @type {string} */ name) => letters.locator('[role^="menuitem"]', { hasText: name })
      /** @returns {Promise<string>} What has focus in the grid's shadow root: its role and text */
      const focused = () =>
        page.evaluate(() => {
          const inner = document.querySelector('interact-grid')?.shadowRoot?.activeElement ?? null
          const role = inner?.getAttribute('role') ?? ''
          return role.startsWith('menuitem') ? `${role} ${inner?.textContent ?? ''}` : role
        })
      await mouseTo(page, cells.nth(0))
      await page.mouse.down()
      const onDown = { focus: await focused(), menus: await menus.count() }
      await page.mouse.up()
      const onUp = { expanded: await cells.nth(0).getAttribute('aria-expanded'), menus: await menus.count() }
      const problems = await audit(page, 'interact-grid')
      await item('Pin').click()
      const pinned = { focus: await focused(), menus: await menus.count() }
      // A press goes down on b's actions cell and comes up over an item of the menu it opened
      await mouseTo(page, cells.nth(1))
      await page.mouse.down()
      await mouseTo(page, item('Rename'))
      await page.mouse.up()
      const released = { focus: await focused(), menus: await menus.count() }
      await page.keyboard.press('Enter')
      await page.keyboard.press('ArrowDown')
      await page.keyboard.press('ArrowRight')
      const submenu = { focus: await focused(), menus: await menus.count() }
      await page.keyboard.press('Escape')
      await page.keyboard.press('Escape')
      const escaped = { focus: await focused(), menus: await menus.count() }
      await cells.nth(1).click()
      await page.locator('#after').click()
      const outside = await menus.count()
      return {
        escaped,
        onDown,
        onUp,
        outside,
        pinned,
        problems,
        released,
        submenu,
        told: await page.evaluate(() => document.body.dataset['told'] ?? ''),
      }
    })
    expect(seen).toEqual({
      escaped: { focus: 'grid', menus: 0 },
      onDown: { focus: 'menuitem Rename', menus: 1 },
      onUp: { expanded: 'true', menus: 1 },
      outside: 0,
      pinned: { focus: 'grid', menus: 0 },
      problems: [],
      released: { focus: 'grid', menus: 0 },
      submenu: { focus: 'menuitem Copy', menus: 2 },
      told: '{"change":{},"value":["pin"]};{"action":"rename","item":"b","type":"menuAction"};',
    })
  }, 30_000)

  test('activates on a press until something is selected, then toggles; Shift extends, a long touch selects; and passes an audit', async () => {
    const body = GRID.replace('actions="More"', 'multiple')
    const seen = await withPage({ body, engine, moduleUrl }, async (page) => {
      await page.evaluate(async () => {
        const letters = document.querySelector('interact-grid')
        if (letters !== null) {
          Object.assign(letters, { defaultItems: ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'] })
          letters.addEventListener('action', (event) => {
            /** @type {unknown} */
            const detail = event instanceof CustomEvent ? event.detail : null
            document.body.dataset['told'] = `${document.body.dataset['told'] ?? ''}${JSON.stringify(detail)};`
          })
        }
        const { defineGrid } = await import('../src/grid.js')
        defineGrid()
      })
      const grid = page.locator('interact-grid')
      await grid.locator('[role="grid"]').waitFor()
      const cell = (/** @type {string} */ text) => grid.locator('[role="gridcell"]', { hasText: text })
      const selected = () => grid.locator('[aria-selected="true"]').allTextContents()
      await cell('b').click()
      const before = await selected()
      await cell('d').click({ modifiers: ['ControlOrMeta'] })
      await cell('e').click()
      await page.keyboard.press('Shift+ArrowDown')
      const extended = await selected()
      /**
       * @param {'pointerdown' | 'pointerup'} type - Down or up
       * @returns {Promise<void>} When the touch's event is dispatched on the cell
       */
      const touch = (type) =>
        cell('a').evaluate((element, phase) => {
          const at = element.getBoundingClientRect()
          const init = { bubbles: true, button: 0, clientX: at.x + 2, clientY: at.y + 2, composed: true }
          const buttons = phase === 'pointerdown' ? 1 : 0
          element.dispatchEvent(
            new PointerEvent(phase, { ...init, buttons, isPrimary: true, pointerId: 7, pointerType: 'touch' }),
          )
        }, type)
      await touch('pointerdown')
      // A long touch: longer than the bindings' hold delay
      await page.waitForTimeout(700)
      await touch('pointerup')
      const touched = await selected()
      const problems = await audit(page, 'interact-grid')
      const told = await page.evaluate(() => document.body.dataset['told'] ?? '')
      return { before, extended, problems, told, touched }
    })
    expect(seen).toEqual({
      before: [],
      extended: ['d', 'e', 'f', 'g'],
      problems: [],
      told: '{"item":"b","type":"action"};',
      touched: ['a', 'd', 'e', 'f', 'g'],
    })
  }, 30_000)
})
