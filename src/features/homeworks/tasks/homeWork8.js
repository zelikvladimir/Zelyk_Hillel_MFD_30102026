import { getValidString, getValidNumber } from '../../../utils/prompts.js';
import { pluralForms, getWordForm } from '../../../utils/pluralRules.js';

/** Людина з ім'ям і віком. */
class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  showInfo(log) {
    const pluralWord = getWordForm(pluralForms.year, this.age);
    log(`Власник: ${this.name}, Вік: ${this.age} ${pluralWord}`);
  }
}

/** Автомобіль з характеристиками та власником. */
class Car {
  constructor(brand, model, year, licensePlate) {
    this.brand = brand;
    this.model = model;
    this.year = year;
    this.licensePlate = licensePlate;
    this.owner = null;
  }

  assignOwner(person) {
    if (person instanceof Person) {
      this.owner = person;
    } else {
      throw new Error('Власник має бути екземпляром класу Person');
    }
  }

  showInfo(log) {
    log(`Марка: ${this.brand}, \nМодель: ${this.model}, \nРік: ${this.year}, \nНомерний знак: ${this.licensePlate}`);
    if (this.owner) {
      this.owner.showInfo(log);
    } else {
      log('Власник: не призначено');
    }
  }
}

/** Запитує ім'я та вік власника. Вік більше 18 і не більше 107. */
function createPersonFromInput() {
  const name = getValidString('Введіть ім`я власника:');
  if (!name) return null;
  const age = getValidNumber('Введіть вік власника:', 18, 107);
  if (!age) return null;
  return new Person(name, age);
}

/** Запитує дані автомобіля. Рік випуску більше 1900 і не більше поточного. */
function createCarFromInput() {
  const brand = getValidString('Введіть марку автомобіля:');
  if (!brand) return null;
  const model = getValidString('Введіть модель автомобіля:');
  if (!model) return null;
  const year = getValidNumber('Введіть рік випуску:', 1900, new Date().getFullYear());
  if (!year) return null;
  const licensePlate = getValidString('Введіть державний номер автомобіля:');
  if (!licensePlate) return null;
  return new Car(brand, model, year, licensePlate);
}

/** 8.1 Людина і автомобіль. */
function task1(log) {
  const person = createPersonFromInput();
  if (!person) {
    log('Створення власника скасовано.');
    return;
  }
  const car = createCarFromInput();
  if (!car) {
    log('Створення автомобіля скасовано.');
    return;
  }
  car.assignOwner(person);
  car.showInfo(log);
}

export const homeWork8 = {
  id: 'home-work_8',
  title: 'Домашнє 8',
  tasks: [{ id: '8.1', title: 'Завдання 8.1', run: task1 }],
};
