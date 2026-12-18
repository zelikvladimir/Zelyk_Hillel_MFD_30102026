import { getRandomInt } from '../../../utils/random.js';

/** 2.1 Привітання через prompt і alert. */
function task1() {
  let userName = prompt('Enter your name, please...');
  if (!userName) {
    userName = 'Anonymous';
  }
  alert(`Hello, ${userName}! How are you?`);
}

/** 2.2 Складання, віднімання, множення та поділ двох чисел. */
function task2(log) {
  const allowedOperators = ['+', '-', '*', '/'];

  function parseNumber(text) {
    if (text === null || text.trim() === '') {
      return NaN;
    }
    return Number(text);
  }

  function readInputs() {
    const firstText = prompt('Введіть перше число:');
    if (firstText === null) {
      return null;
    }
    const secondText = prompt('Введіть друге число:');
    if (secondText === null) {
      return null;
    }
    const operatorText = prompt('Введіть операцію: + (додавання), - (віднімання), * (множення), / (ділення)');
    if (operatorText === null) {
      return null;
    }
    return {
      firstNumber: parseNumber(firstText),
      secondNumber: parseNumber(secondText),
      operator: operatorText.trim(),
    };
  }

  let inputs = readInputs();
  while (inputs !== null) {
    const { firstNumber, secondNumber, operator } = inputs;
    if (!Number.isFinite(firstNumber) || !Number.isFinite(secondNumber)) {
      alert('Потрібно ввести два числа.');
    } else if (!allowedOperators.includes(operator)) {
      alert('Невідома операція. Введіть +, -, * або /.');
    } else if (operator === '/' && secondNumber === 0) {
      alert('Ділення на нуль неможливе. Введіть інші числа.');
    } else {
      break;
    }
    inputs = readInputs();
  }

  if (inputs === null) {
    alert('Введення скасовано.');
    return;
  }

  const { firstNumber, secondNumber, operator } = inputs;
  let result;
  switch (operator) {
    case '+':
      result = firstNumber + secondNumber;
      break;
    case '-':
      result = firstNumber - secondNumber;
      break;
    case '*':
      result = firstNumber * secondNumber;
      break;
    case '/':
      result = firstNumber / secondNumber;
      break;
  }
  log(`${firstNumber} ${operator} ${secondNumber} = ${result}`);
  alert(`${firstNumber} ${operator} ${secondNumber} = ${result}`);
}

/** 2.3 Порівняння двох значень. */
function task3(log) {
  function readValues() {
    const firstText = prompt('Введіть перше значення:');
    if (firstText === null) {
      return null;
    }
    const secondText = prompt('Введіть друге значення:');
    if (secondText === null) {
      return null;
    }
    return { firstValue: firstText.trim(), secondValue: secondText.trim() };
  }

  let values = readValues();
  while (values !== null) {
    if (values.firstValue === '' || values.secondValue === '') {
      alert('Потрібно ввести обидва значення.');
    } else {
      break;
    }
    values = readValues();
  }

  if (values === null) {
    alert('Введення скасовано.');
    return;
  }

  const areEqual = values.firstValue === values.secondValue;
  log(areEqual);
  alert(`Значення рівні: ${areEqual}`);
}

/** 2.4 Середнє арифметичне трьох чисел. */
function task4(log) {
  const numbers = [getRandomInt(1, 100), getRandomInt(1, 100), getRandomInt(1, 100)];
  const average = (numbers[0] + numbers[1] + numbers[2]) / 3;
  log(`Випадкові числа: ${numbers.join(', ')}`);
  log(`Середнє арифметичне: ${average}`);
}

/** 2.5 Розкладання п'ятизначного числа по цифрах. */
function task5(log) {
  const number = getRandomInt(10000, 99999);
  let rest = number;
  let result = '';
  while (rest > 0) {
    const digit = rest % 10;
    result = digit + (result ? ' ' + result : '');
    rest = Math.floor(rest / 10);
  }
  log(`Розподіл числа ${number} по модулю (%): ${result}`);
  log(`Інший варіант (toString + split + join): ${number.toString().split('').join(' ')}`);
}

export const homeWork2 = {
  id: 'home-work_2',
  title: 'Домашнє 2',
  tasks: [
    { id: '2.1', title: 'Завдання 2.1', run: task1 },
    { id: '2.2', title: 'Завдання 2.2', run: task2 },
    { id: '2.3', title: 'Завдання 2.3', run: task3 },
    { id: '2.4', title: 'Завдання 2.4', run: task4 },
    { id: '2.5', title: 'Завдання 2.5', run: task5 },
  ],
};
