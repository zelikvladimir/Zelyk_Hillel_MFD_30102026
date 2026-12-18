/**
 * Перетворює аргументи console.log у рядок для блоку результату.
 *
 * @param {unknown[]} args Аргументи, як у console.log.
 * @returns {string} Рядок для виводу.
 */
export function formatLogArgs(args) {
  return args
    .map((arg) => (arg !== null && typeof arg === 'object' ? JSON.stringify(arg) : String(arg)))
    .join(' ');
}
