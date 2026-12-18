import { CHARACTERS } from '../../../data/constants.js';

const getRandomChar = (str) => str[Math.floor(Math.random() * str.length)];

const validateLength = (length) => {
  if (!Number.isInteger(length) || length <= 0) {
    throw new Error('Argument "length" must be a positive integer');
  }
};

// Варіант 1: цикл for
const generateKey = (length, characters) => {
  validateLength(length);
  let result = '';
  for (let i = 0; i < length; i++) {
    result += getRandomChar(characters);
  }
  return result;
};

// Варіант 2: Array.from
const generateKeyArrayFrom = (length, characters) => {
  validateLength(length);
  return Array.from({ length }, () => getRandomChar(characters)).join('');
};

// Варіант 3: рекурсія
function generateKeyRecursive(length, characters) {
  validateLength(length);
  const buildKey = (len) => {
    if (len <= 0) return '';
    return getRandomChar(characters) + buildKey(len - 1);
  };
  return buildKey(length);
}

/** 5.1 Функція generateKey(length, characters). */
function task1(log) {
  log('generateKey:', generateKey(17, CHARACTERS));
  log('generateKeyArrayFrom:', generateKeyArrayFrom(17, CHARACTERS));
  log('generateKeyRecursive:', generateKeyRecursive(17, CHARACTERS));
}

export const homeWork5 = {
  id: 'home-work_5',
  title: 'Домашнє 5',
  tasks: [{ id: '5.1', title: 'Завдання 5.1', run: task1 }],
};
