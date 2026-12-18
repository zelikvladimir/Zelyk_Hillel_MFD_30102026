import { USERS } from '../../../data/constants.js';

const MIN_BALANCE = 2000;
const MIN_BALANCE_CENTS = MIN_BALANCE * 100;
const BALANCE_PATTERN = /^\$(\d{1,3}(?:,\d{3})*)\.(\d{2})$/;

// Перетворює рядок "$2,226.60" на число 2226.6.
const parseBalance = (balance) => Number(balance.replace(/[$,]/g, ''));

// Підсумовує в центах, щоб уникнути похибки дробових чисел.
const toCents = (amount) => Math.round(amount * 100);

// Перетворює рядок "$2,226.60" на цілі центи 222660 з перевіркою формату.
const parseBalanceToCents = (balance) => {
  const match = BALANCE_PATTERN.exec(balance);
  if (!match) {
    throw new Error(`Invalid balance format: "${balance}"`);
  }
  const [, dollars, cents] = match;
  return Number(dollars.replaceAll(',', '')) * 100 + Number(cents);
};

// Форматує суму в центах як грошове значення.
const formatCents = (cents, currency, locale = 'en-US') =>
  new Intl.NumberFormat(locale, { style: 'currency', currency }).format(cents / 100);

/** 6.1 Телефони користувачів з балансом більше $2000 і сума всіх балансів. */
function task1(log) {
  const users = USERS;
  const printResult = (phones, totalBalance) => {
    log('Телефони (баланс > $2000):', phones);
    log('Сума всіх балансів:', totalBalance);
    log('=================================');
  };

  // Варіант 1: цикл for...of
  const phonesLoop = [];
  let totalCentsLoop = 0;
  for (const user of users) {
    const balance = parseBalance(user.balance);
    if (balance > MIN_BALANCE) {
      phonesLoop.push(user.phone);
    }
    totalCentsLoop += toCents(balance);
  }
  log('=== Варіант 1: цикл for...of');
  printResult(phonesLoop, (totalCentsLoop / 100).toFixed(2));

  // Варіант 2: filter, map, reduce
  const phones = users.filter((user) => parseBalance(user.balance) > MIN_BALANCE).map((user) => user.phone);
  const totalReduce = users.reduce((sum, user) => sum + toCents(parseBalance(user.balance)), 0) / 100;
  log('=== Варіант 2: filter, map, reduce');
  printResult(phones, totalReduce.toFixed(2));

  // Варіант 3: парсинг у цілі центи з перевіркою формату
  const phonesStrict = [];
  let totalCentsStrict = 0;
  for (const user of users) {
    const balanceCents = parseBalanceToCents(user.balance);
    if (balanceCents > MIN_BALANCE_CENTS) {
      phonesStrict.push(user.phone);
    }
    totalCentsStrict += balanceCents;
  }
  log('=== Варіант 3: парсинг у цілі центи з перевіркою формату');
  printResult(phonesStrict, formatCents(totalCentsStrict, 'USD'));
}

export const homeWork6 = {
  id: 'home-work_6',
  title: 'Домашнє 6',
  tasks: [{ id: '6.1', title: 'Завдання 6.1', run: task1 }],
};
