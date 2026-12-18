/**
 * Повертає випадкове ціле число від min до max включно.
 *
 * @param {number} min Найменше можливе значення (включно).
 * @param {number} max Найбільше можливе значення (включно).
 * @returns {number} Ціле число в діапазоні [min, max].
 */
export function getRandomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
