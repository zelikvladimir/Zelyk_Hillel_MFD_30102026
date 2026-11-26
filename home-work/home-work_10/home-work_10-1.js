/**
 * ДЗ 10. Функція generateList
 *
 * Написати функцію generateList(array), яка приймає масив із чисел та масивів чисел
 * (наприклад [1,2,3]) і генерує список з елементів.
 * Якщо у масиві зустрічається масив (наприклад, [1,2, [1.1,1.2,1.3], 3]), то робити вкладений список.
 * Для перевірки масиву використовувати Array.isArray().
 *
 * На сторінці:
 *  - текстове поле, куди користувач вводить масив у форматі JSON;
 *  - кнопка «Виконати»;
 *  - перевірка введених даних;
 *  - блок, де виводиться список, побудований з масиву.
 *
 * @file
 * Сторінка: home-work/home-work_10/index.html.
 */

'use strict';

// Елементи сторінки
const arrayInput = document.getElementById('array-input');
const runButton = document.getElementById('run-button');
const clearButton = document.getElementById('clear-button');
const inputError = document.getElementById('input-error');
const listOutput = document.getElementById('list-output');
const markupOutput = document.getElementById('markup-output');
const outputBlock = document.getElementById('output-block');

// Побудова списку

/**
 * Створює елемент ul зі списком елементів масиву.
 * Вкладені масиви перетворюються на вкладені списки ul.
 *
 * @param {Array<number|Array>} array Масив чисел та масивів чисел.
 * @returns {HTMLUListElement} Елемент ul зі списком.
 */
function generateList(array) {
    const list = document.createElement('ul');

    array.forEach((item) => {
        const li = document.createElement('li');

        if (Array.isArray(item)) {
            li.appendChild(generateList(item));
        } else {
            li.textContent = item;
        }

        list.appendChild(li);
    });

    return list;
}

/**
 * Перетворює елемент ul на текст HTML-коду з відступами.
 * Вкладені ul виводяться всередині відповідного li.
 *
 * @param {HTMLUListElement} list Елемент ul, створений функцією generateList.
 * @param {number} depth Рівень вкладеності для відступів.
 * @returns {string} HTML-код списку як текст.
 */
function listToMarkup(list, depth = 0) {
    const pad = '  '.repeat(depth);
    const lines = [pad + '<ul>'];

    for (const li of list.children) {
        const nested = li.querySelector(':scope > ul');

        if (nested) {
            lines.push(pad + '  <li>');
            lines.push(listToMarkup(nested, depth + 2));
            lines.push(pad + '  </li>');
        } else {
            lines.push(pad + '  <li>' + li.textContent + '</li>');
        }
    }

    lines.push(pad + '</ul>');

    return lines.join('\n');
}

// Перевірка введення

/**
 * Перевіряє, що значення є числом або непорожнім масивом таких самих значень.
 * Вкладеність масивів може бути будь-якою.
 *
 * @param {*} value Значення для перевірки.
 * @returns {boolean} true, якщо значення допустиме.
 */
function isValidItem(value) {
    if (typeof value === 'number') {
        return Number.isFinite(value);
    }

    if (Array.isArray(value)) {
        return value.length > 0 && value.every(isValidItem);
    }

    return false;
}

/**
 * Перевіряє текст з поля вводу і розбирає його як масив.
 *
 * @param {string} text Текст із поля вводу.
 * @returns {{ok: true, data: Array}|{ok: false, error: string}} Розібраний масив або текст помилки.
 */
function parseInput(text) {
    const trimmed = text.trim();

    if (!trimmed) {
        return { ok: false, error: 'Поле порожнє. Введіть масив, наприклад [1, 2, [1.1, 1.2], 3].' };
    }

    let data;
    try {
        data = JSON.parse(trimmed);
    } catch (error) {
        return { ok: false, error: 'Некоректний формат. Введіть масив у форматі JSON, наприклад [1, 2, [1.1, 1.2], 3].' };
    }

    if (!Array.isArray(data)) {
        return { ok: false, error: 'Введене значення має бути масивом.' };
    }

    if (data.length === 0) {
        return { ok: false, error: 'Масив не може бути порожнім.' };
    }

    if (!data.every(isValidItem)) {
        return { ok: false, error: 'Масив може містити лише числа та непорожні масиви чисел.' };
    }

    return { ok: true, data };
}

// Обробка кнопок

/**
 * Читає поле вводу, показує помилку або будує список і його теги у блоках результату.
 *
 * @returns {void}
 */
function runGenerateList() {
    const result = parseInput(arrayInput.value);

    if (!result.ok) {
        inputError.textContent = result.error;
        inputError.hidden = false;
        listOutput.replaceChildren();
        markupOutput.textContent = '';
        outputBlock.hidden = true;
        return;
    }

    const list = generateList(result.data);

    inputError.textContent = '';
    inputError.hidden = true;
    listOutput.replaceChildren(list);
    markupOutput.textContent = listToMarkup(list);
    outputBlock.hidden = false;
}

/**
 * Очищає поле вводу, повідомлення про помилку та обидва блоки результату.
 *
 * @returns {void}
 */
function clearArrayInput() {
    arrayInput.value = '';
    inputError.textContent = '';
    inputError.hidden = true;
    listOutput.replaceChildren();
    markupOutput.textContent = '';
    outputBlock.hidden = true;
    arrayInput.focus();
}

// Підписка на події
runButton.addEventListener('click', runGenerateList);
clearButton.addEventListener('click', clearArrayInput);
