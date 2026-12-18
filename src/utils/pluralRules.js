/** Підбір форми слова залежно від числа за правилами множини української мови. */

const pluralRules = new Intl.PluralRules('uk-UA');

/** Словник форм слів, згрупований за назвою слова. */
export const pluralForms = {
  year: {
    one: 'рік',
    few: 'роки',
    many: 'років',
    other: 'років',
  },
};

/**
 * Повертає форму слова для заданого числа.
 *
 * @param {{one: string, few: string, many: string, other: string}} forms Форми слова.
 * @param {number} n Число.
 * @returns {string} Форма слова з відповідним закінченням.
 */
export const getWordForm = (forms, n) => forms[pluralRules.select(n)];
