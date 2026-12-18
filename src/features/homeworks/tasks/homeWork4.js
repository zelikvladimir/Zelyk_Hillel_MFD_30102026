import { getRandomInt } from '../../../utils/random.js';

/** 4.1 Числа від 20 до 30 з кроком 0,5. */
function task1(log) {
  // Варіант 1: конкатенація рядка
  let result = '';
  for (let i = 20; i <= 30; i += 0.5) {
    result += i + ' ';
  }
  log(result.trim());

  // Варіант 2: методи масиву
  const numbers = [];
  for (let i = 20; i <= 30; i += 0.5) {
    numbers.push(i);
  }
  log(numbers.join(' '));
}

/** 4.2 Вартість 10, 20, ... 100 доларів. */
function task2(log) {
  const rate = 40;
  for (let dollars = 10; dollars <= 100; dollars += 10) {
    log(`${dollars} доларів = ${dollars * rate} грн`);
  }
}

/** 4.3 Числа від 1 до 100, квадрат яких не перевищує N. */
function task3(log) {
  const N = 50;
  for (let i = 1; i <= 100; i++) {
    if (i * i > N) break;
    log(i);
  }
}

/** 4.4 Чи є число простим. */
function task4(log) {
  const n = getRandomInt(1, 100);
  let isPrime = n > 1;
  for (let i = 2; i * i <= n; i++) {
    if (n % i === 0) {
      isPrime = false;
      break;
    }
  }
  log(isPrime ? `${n} є простим` : `${n} не є простим`);
}

/** 4.5 Чи є число натуральним степенем трійки. */
function task5(log) {
  const targetNumber = getRandomInt(0, 30);
  if (!Number.isInteger(targetNumber) || targetNumber < 1) {
    log(`${targetNumber} не є натуральним числом`);
    return;
  }
  let currentPower = 3;
  while (currentPower < targetNumber) {
    currentPower *= 3;
  }
  const isPowerOfThree = currentPower === targetNumber;
  log(
    isPowerOfThree
      ? `${targetNumber} можна отримати піднесенням 3 до степеня`
      : `${targetNumber} не можна отримати піднесенням 3 до степеня`
  );
}

export const homeWork4 = {
  id: 'home-work_4',
  title: 'Домашнє 4',
  tasks: [
    { id: '4.1', title: 'Завдання 4.1', run: task1 },
    { id: '4.2', title: 'Завдання 4.2', run: task2 },
    { id: '4.3', title: 'Завдання 4.3', run: task3 },
    { id: '4.4', title: 'Завдання 4.4', run: task4 },
    { id: '4.5', title: 'Завдання 4.5', run: task5 },
  ],
};
