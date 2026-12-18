const ARRAY = [1, 2, 3, 4, 5, 6, 7];
const ARRAY_DUPLICATES = [1, 5, 2, 5, 3, 5, 4];

// Варіант 1: видаляє перший знайдений елемент (змінює масив на місці).
const removeElement = (array, item) => {
  const index = array.indexOf(item);
  if (index !== -1) {
    array.splice(index, 1);
  }
  return array;
};

// Варіант 2: видаляє всі входження item (змінює масив на місці).
const removeAllElementsLoop = (array, item) => {
  // Йдемо з кінця, щоб видалення не зсувало індекси ще не перевірених елементів.
  for (let i = array.length - 1; i >= 0; i--) {
    if (array[i] === item) {
      array.splice(i, 1);
    }
  }
  return array;
};

// Варіант 3: видаляє всі входження item (повертає новий масив).
const removeAllElements = (array, item) => array.filter((element) => element !== item);

/** 7.1 Функція removeElement(array, item). */
function task1(log) {
  const printResult = (arrayBefore, arrayAfter) => {
    log('Array Before:', arrayBefore);
    log('Array After:', arrayAfter);
    log('=================================');
  };

  printResult(ARRAY, removeElement([...ARRAY], 5));
  printResult(ARRAY_DUPLICATES, removeAllElementsLoop([...ARRAY_DUPLICATES], 5));
  printResult(ARRAY_DUPLICATES, removeAllElements([...ARRAY_DUPLICATES], 5));
}

export const homeWork7 = {
  id: 'home-work_7',
  title: 'Домашнє 7',
  tasks: [{ id: '7.1', title: 'Завдання 7.1', run: task1 }],
};
