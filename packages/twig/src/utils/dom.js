/**
 * Creates a finder for elements marked with `data-<prefix>-<name>`
 *
 * @param {string} prefix - The data attribute prefix, e.g. "meganav"
 * @returns {Function} (root, name) => the first matching element or null
 */
export function createDataFinder(prefix) {
  return (root, name) =>
    root?.querySelector(`[data-${prefix}-${name}]`) ?? null;
}

/**
 * Sets or removes `aria-hidden` on an element
 *
 * @param {HTMLElement} element - The element to update
 * @param {boolean} hidden - Whether the element is hidden
 */
export function setHidden(element, hidden) {
  if (hidden) {
    element.setAttribute("aria-hidden", "true");
  } else {
    element.removeAttribute("aria-hidden");
  }
}
