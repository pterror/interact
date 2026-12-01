/**
 * Where a point in the viewport is in an element's own coordinates, as a Frame: what a drop at a point or a box drawn
 * by the pointer needs, in a container that is scrolled, scaled, rotated, or inside another such container. A Frame is
 * one question, `toLocal(point)`, asked when the answer is needed, so nothing is measured ahead. Two implementations:
 * `elementFrame(element)` measures an element no transform applies to; `transformed({ frame, matrix })` is the
 * coordinates inside a frame mapped by a matrix, the one the app draws the element with (`transformStyle`), so a canvas
 * that pans, zooms or rotates, and a canvas inside it, map the pointer by what draws them.
 */

/** @typedef {Readonly<{ x: number, y: number }>} Point */

/**
 * An element's coordinates: a point in the viewport, in them
 * @typedef {Readonly<{ toLocal: (point: Point) => Point }>} Frame
 */

/**
 * A 2D affine matrix, as CSS and DOMMatrix have it: a point (x, y) goes to (a x + c y + e, b x + d y + f)
 * @typedef {Readonly<{ a: number, b: number, c: number, d: number, e: number, f: number }>} Matrix
 */

/**
 * The coordinates of an element's content: from its padding box's top left corner, scrolled with it. Right for an
 * element that no transform applies to, its own or an ancestor's; inside a transformed one, use transformed()
 * @param {Element} element - The element
 * @returns {Frame} Its frame
 */
function elementFrame(element) {
  return {
    toLocal(point) {
      const box = element.getBoundingClientRect()
      return {
        x: point.x - box.left - element.clientLeft + element.scrollLeft,
        y: point.y - box.top - element.clientTop + element.scrollTop,
      }
    },
  }
}

/**
 * The coordinates inside a frame mapped by a matrix: a point `p` here is `matrix · p` in the outer frame
 * @param {Readonly<{ frame: Frame, matrix: () => Matrix }>} options - The outer frame, and the matrix now
 * @returns {Frame} The frame inside
 */
function transformed({ frame, matrix }) {
  return {
    toLocal(point) {
      const outer = frame.toLocal(point)
      const { a, b, c, d, e, f } = matrix()
      const determinant = a * d - b * c
      const x = outer.x - e
      const y = outer.y - f
      return { x: (d * x - c * y) / determinant, y: (a * y - b * x) / determinant }
    },
  }
}

/**
 * Draws an element by a matrix, from its top left corner, and again as the matrix changes: the drawing that matches
 * transformed()'s frame
 * @param {Readonly<{ element: HTMLElement, matrix: Readonly<{ get: () => Matrix,
 *   watch: (listener: () => void) => () => void }> }>} options - The element, and its matrix
 * @returns {() => void} Stopping; the element keeps its last transform
 */
function transformStyle({ element, matrix }) {
  const draw = () => {
    const { a, b, c, d, e, f } = matrix.get()
    element.style.transformOrigin = '0 0'
    element.style.transform = `matrix(${[a, b, c, d, e, f].map(String).join(', ')})`
  }
  draw()
  return matrix.watch(draw)
}

export { elementFrame, transformStyle, transformed }
