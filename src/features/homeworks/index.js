import { homeWork2 } from './tasks/homeWork2.js';
import { homeWork3 } from './tasks/homeWork3.js';
import { homeWork4 } from './tasks/homeWork4.js';
import { homeWork5 } from './tasks/homeWork5.js';
import { homeWork6 } from './tasks/homeWork6.js';
import { homeWork7 } from './tasks/homeWork7.js';
import { homeWork8 } from './tasks/homeWork8.js';
import VoteEmoji from './components/VoteEmoji.jsx';
import BestSmileVote from './components/BestSmileVote.jsx';
import GenerateList from './components/GenerateList.jsx';

/**
 * Список домашніх завдань для бічної навігації.
 * Завдання з `run(log)` виводять результат у блок «Результат»,
 * завдання з `Component` відображають власний інтерфейс.
 */
export const homeWorks = [
  homeWork2,
  homeWork3,
  homeWork4,
  homeWork5,
  homeWork6,
  homeWork7,
  homeWork8,
  {
    id: 'home-work_9',
    title: 'Домашнє 9',
    tasks: [{ id: '9.1', title: 'Завдання 9.1', Component: VoteEmoji }],
  },
  {
    id: 'home-work_10',
    title: 'Домашнє 10',
    tasks: [{ id: '10.1', title: 'Завдання 10.1', Component: GenerateList }],
  },
  {
    id: 'home-work_12',
    title: 'Домашнє 12',
    tasks: [{ id: '12.1', title: 'Завдання 12.1', Component: BestSmileVote }],
  },
];
