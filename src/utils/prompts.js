/**
 * Запитує рядок у користувача через prompt. Повторює запит, поки введено порожній рядок.
 *
 * @param {string} promptText Текст діалогу prompt.
 * @returns {string|null} Введений рядок без крайніх пробілів або null, якщо користувач натиснув «Скасувати».
 */
export function getValidString(promptText) {
  let value;
  do {
    value = prompt(promptText);
    if (value === null) return null;
    value = value.trim();
    if (!value) {
      alert('Рядок не може бути порожнім! Спробуйте ще раз.');
    }
  } while (!value);
  return value;
}

/**
 * Запитує число у користувача через prompt. Значення має бути більше за `min` і не більше за `max`.
 *
 * @param {string} promptText Текст діалогу prompt.
 * @param {number} [min=0] Нижня межа (не включно).
 * @param {number} [max=Infinity] Верхня межа (включно).
 * @returns {number|null} Введене число або null, якщо користувач натиснув «Скасувати».
 */
export function getValidNumber(promptText, min = 0, max = Infinity) {
  let value;
  let num;
  do {
    value = prompt(promptText);
    if (value === null) return null;
    num = Number(value.trim());
    if (isNaN(num) || !value.trim() || num <= min || num > max) {
      alert(`Введіть коректне число ( від ${min} до ${max})!`);
      num = NaN;
    }
  } while (isNaN(num));
  return num;
}
