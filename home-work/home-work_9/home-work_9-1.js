/**
 * ДЗ 9. Голосування за смайлики
 *
 * Створити програму для відображення результатів голосування. Як варіанти відповіді — смайлики.
 * За замовчуванням 5 шт.
 * Виведення даних — смайлики в один рядок, під ними — кількість тих, хто проголосував за кожен смайл.
 * При натисканні на смайл — під ним змінюється значення лічильника.
 * Реалізувати так, щоб додавання нових варіантів відповіді не призводило до додавання нових функцій.
 *
 * @file
 * Сторінка: home-work/home-work_9/index.html.
 */

'use strict';

// Щоб додати смайлик, достатньо додати об'єкт у цей масив.
const voteOptions = [
    { emoji: '😀', votes: 0 },
    { emoji: '🙂', votes: 0 },
    { emoji: '😐', votes: 0 },
    { emoji: '🙁', votes: 0 },
    { emoji: '😡', votes: 0 },
    { emoji: '😍', votes: 0 },
    { emoji: '😂', votes: 0 },
    { emoji: '🤔', votes: 0 },
    { emoji: '😢', votes: 0 },
];

const voteContainer = document.getElementById('vote-container');

/**
 * Створює блок одного варіанта: смайлик і лічильник голосів під ним.
 *
 * @param {{emoji: string, votes: number}} option Варіант відповіді.
 * @param {number} index Індекс варіанта в масиві.
 * @returns {HTMLDivElement} Елемент блока варіанта.
 */
function createVoteItem(option, index) {
    const item = document.createElement('div');
    item.className = 'vote-item';

    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'vote-button';
    button.dataset.index = index;
    button.textContent = option.emoji;

    const count = document.createElement('span');
    count.className = 'vote-count';
    count.textContent = option.votes;

    item.append(button, count);

    return item;
}

/**
 * Виводить усі варіанти в контейнер в одному рядку.
 *
 * @param {HTMLElement} container Контейнер для варіантів.
 * @param {Array<{emoji: string, votes: number}>} options Масив варіантів.
 * @returns {void}
 */
function renderVoteOptions(container, options) {
    container.replaceChildren(...options.map(createVoteItem));
}

/**
 * Додає один голос за варіант і оновлює його лічильник.
 *
 * @param {number} index Індекс варіанта в масиві voteOptions.
 * @returns {void}
 */
function vote(index) {
    const option = voteOptions[index];
    option.votes += 1;

    const count = voteContainer.children[index].querySelector('.vote-count');
    count.textContent = option.votes;
}

voteContainer.addEventListener('click', (event) => {
    const button = event.target.closest('.vote-button');

    if (!button) return;

    vote(Number(button.dataset.index));
});

renderVoteOptions(voteContainer, voteOptions);
