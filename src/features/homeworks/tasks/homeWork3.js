import { getRandomInt } from '../../../utils/random.js';

/** 3.1 Яке з двох чисел більше. */
function task1(log) {
  const a = getRandomInt(10, 9999);
  const b = getRandomInt(10, 9999);
  if (a > b) {
    log(`Більше число: ${a} > Менше число: ${b}`);
  } else {
    log(`Більше число: ${b} < Менше число: ${a}`);
  }
}

/** 3.2 Яка відстань менша: кілометри чи фути. */
function task2(log) {
  const km = getRandomInt(1, 25);
  const feet = getRandomInt(1000, 99999);
  const kmInMeters = km * 1000;
  const feetInMeters = feet * 0.305;
  if (kmInMeters < feetInMeters) {
    log(`${km} km vs ${feet} feet = Менша відстань: ${km} km`);
  } else if (kmInMeters > feetInMeters) {
    log(`${km} km vs ${feet} feet = Менша відстань: ${feet} feet`);
  } else {
    log(`${km} km vs ${feet} feet = Відстані рівні`);
  }
}

/** 3.3 Чи є число дільником іншого. */
function task3(log) {
  const a = getRandomInt(1, 30);
  const b = getRandomInt(1, 30);
  const isADivisorOfB = b % a === 0;
  const isBDivisorOfA = a % b === 0;
  if (isADivisorOfB) {
    log(`Число ${a} є дільником числа ${b}`);
  } else {
    log(`Число ${a} не є дільником числа ${b}`);
  }
  if (isBDivisorOfA) {
    log(`Число ${b} є дільником числа ${a}`);
  } else {
    log(`Число ${b} не є дільником числа ${a}`);
  }
}

/** 3.4 Парність останньої цифри. */
function task4(log) {
  const number = getRandomInt(10, 999);
  const lastDigit = number % 10;
  if (lastDigit % 2 === 0) {
    log(`Число ${number} закінчується парною цифрою: ${lastDigit}`);
  } else {
    log(`Число ${number} закінчується непарною цифрою: ${lastDigit}`);
  }
  log(`Остання цифра: ${lastDigit}`);
}

/** 3.5 Яка цифра двозначного числа більша. */
function task5(log) {
  const number = getRandomInt(10, 99);
  const firstDigit = Math.floor(number / 10);
  const secondDigit = number % 10;
  if (firstDigit > secondDigit) {
    log(`Число ${number}: більша перша цифра ${firstDigit}`);
  } else if (firstDigit < secondDigit) {
    log(`Число ${number}: більша друга цифра ${secondDigit}`);
  } else {
    log(`Число ${number}: цифри рівні`);
  }
}

/** 3.6 Сума та добуток цифр тризначного числа. */
function task6(log) {
  const number = getRandomInt(100, 999);
  const hundreds = Math.floor(number / 100);
  const tens = Math.floor(number / 10) % 10;
  const units = number % 10;
  const digitsSum = hundreds + tens + units;
  const digitsProduct = hundreds * tens * units;
  log(`Число: ${number}, цифри: ${hundreds}, ${tens}, ${units}`);
  if (digitsSum % 2 === 0) {
    log(`Сума цифр ${digitsSum} парна`);
  } else {
    log(`Сума цифр ${digitsSum} непарна`);
  }
  if (digitsSum % 5 === 0) {
    log(`Сума цифр ${digitsSum} кратна 5`);
  } else {
    log(`Сума цифр ${digitsSum} не кратна 5`);
  }
  if (digitsProduct > 100) {
    log(`Добуток цифр ${digitsProduct} більше 100`);
  } else {
    log(`Добуток цифр ${digitsProduct} не більше 100`);
  }
}

/** 3.7 Однакові цифри тризначного числа. */
function task7(log) {
  const number = getRandomInt(100, 999);
  const hundreds = Math.floor(number / 100);
  const tens = Math.floor(number / 10) % 10;
  const units = number % 10;
  log(`Число: ${number}, цифри: ${hundreds}, ${tens}, ${units}`);
  if (hundreds === tens && tens === units) {
    log('Усі цифри однакові: так');
  } else {
    log('Усі цифри однакові: ні');
  }
  if (hundreds === tens || tens === units || hundreds === units) {
    log('Серед цифр є однакові: так');
  } else {
    log('Серед цифр є однакові: ні');
  }
}

/** 3.8 Чи є шестизначне число дзеркальним. */
function task8(log) {
  // Варіант 1: цифри записуються в шість констант, пари порівнюються напряму.
  let number = 123321;
  const digit1 = Math.floor(number / 100000);
  const digit2 = Math.floor(number / 10000) % 10;
  const digit3 = Math.floor(number / 1000) % 10;
  const digit4 = Math.floor(number / 100) % 10;
  const digit5 = Math.floor(number / 10) % 10;
  const digit6 = number % 10;
  const isMirror = digit1 === digit6 && digit2 === digit5 && digit3 === digit4;
  log(`Варіант 1, число: ${number}`);
  log(isMirror ? 'Число дзеркальне: так' : 'Число дзеркальне: ні');

  // Варіант 2: число перетворюється в рядок, символи порівнюються через for.
  number = getRandomInt(100000, 999999);
  const text = String(number);
  let isMirrorText = true;
  for (let i = 0; i < text.length / 2; i++) {
    if (text[i] !== text[text.length - 1 - i]) {
      isMirrorText = false;
    }
  }
  log(`Варіант 2, число: ${text}`);
  log(isMirrorText ? 'Число дзеркальне: так' : 'Число дзеркальне: ні');
}

export const homeWork3 = {
  id: 'home-work_3',
  title: 'Домашнє 3',
  tasks: [
    { id: '3.1', title: 'Завдання 3.1', run: task1 },
    { id: '3.2', title: 'Завдання 3.2', run: task2 },
    { id: '3.3', title: 'Завдання 3.3', run: task3 },
    { id: '3.4', title: 'Завдання 3.4', run: task4 },
    { id: '3.5', title: 'Завдання 3.5', run: task5 },
    { id: '3.6', title: 'Завдання 3.6', run: task6 },
    { id: '3.7', title: 'Завдання 3.7', run: task7 },
    { id: '3.8', title: 'Завдання 3.8', run: task8 },
  ],
};
