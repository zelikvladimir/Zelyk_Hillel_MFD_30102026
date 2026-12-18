# Hillel: домашні завдання

Навчальний проєкт курсу Hillel з JavaScript. Це React-додаток (Vite), який збирає домашні завдання 2–10 і 12 в одному інтерфейсі.

## Макет

- **Header:** заголовок додатка.
- **Sidebar:** вкладки домашніх завдань (Домашнє 2 … Домашнє 10, Домашнє 12) і кнопка RESET.
- **Content:** вкладки завдань обраної домашки і блок «Результат» з виводом `console.log` завдання. Домашні 9, 10 і 12 відображають власний інтерфейс.

## Технології

- React 19
- Vite
- ESLint з `eslint-plugin-react-hooks`

## Запуск

Потрібен Node.js.

```
npm install
npm run dev      # dev-сервер
npm run build    # збірка у dist/
npm run preview  # перегляд збірки
npm run lint     # перевірка ESLint
```

## Структура

```
index.html
vite.config.js
eslint.config.js
src/
  main.jsx, App.jsx
  components/
    ui/        — Button (варіанти primary, secondary, outline, danger, tab, subtab, plain), OutputBlock
    layout/    — Header, Sidebar, Content
  features/        — кожне домашнє завдання є окремою фічею
    index.js       — список домашок для навігації
    homeWork2/ … homeWork8/   — index.js з завданнями (homeWork5 і homeWork6 мають свої constants.js, homeWork8 — pluralRules.js)
    homeWork9/     — VoteEmoji
    homeWork10/    — GenerateList
    homeWork12/    — BestSmileVote, SmileCard
  hooks/       — useTaskRunner (запуск завдання і збір виводу)
  utils/       — random.js, prompts.js, format.js
  styles/      — variables.css, global.css
lesson_2/      — заглушка уроку 2
home-work/     — попередня версія: статична сторінка на чистому JS (ДЗ 2–10)
```

## Як працюють завдання

1. Користувач обирає домашнє в Sidebar, потім завдання у вкладках у Content.
2. Для завдань з функцією `run(log)` хук `useTaskRunner` запускає її, збирає все, що завдання виводить через `log`, показує це в блоці «Результат» і дублює в Console браузера. Кнопка «Запустити ще раз» запускає завдання повторно.
3. Завдання 2.1, 2.2, 2.3 і 8.1 використовують `prompt` та `alert`.
4. Для завдань з `Component` (ДЗ 9, 10 і 12) у Content рендериться React-компонент.

## Як додати завдання

1. Створи папку фічі `src/features/homeWorkN/` з `index.js`, який експортує домашнє: `{ id, title, tasks }`.
2. Кожне завдання в `tasks` має функцію `run(log)` або React-компонент `Component` (файли компонента лежать у тій самій папці).
3. Додай домашнє в масив у `src/features/index.js`.

## Попередня версія (home-work/)

Перший варіант проєкту: статична сторінка на чистому JavaScript без збірки. Лежить у папці `home-work/` і залишена для порівняння.

```
home-work/
  index.html      — сторінка домашніх завдань
  index.js        — вибір групи і завдання, запуск скрипта
  constants.js    — константи та їх гетери
  utils.js        — спільні утиліти (getRandomInt, getValidString, getValidNumber, mirrorConsoleTo)
  pluralRules.js  — підбір форми слова за числом
  styles.css      — стилі сторінки
  home-work_2/ … home-work_8/   — файли завдань
  home-work_9/, home-work_10/   — окремі сторінки (index.html + css + js)
```

Як працювала:
1. Користувач обирає групу (Домашнє 2–10), потім завдання. Сторінка перезавантажується з параметром `tab` в адресі.
2. `index.js` додає на сторінку тег `<script>` з файлом завдання, наприклад `home-work_4/home-work_4-5.js`.
3. Завдання зі списку `CONSILE_HINT_TABS` у `constants.js` виводять результат у Console, і сторінка показує підказку. Для групи з `OUTPUT_BLOCK_GROUPS` (ДЗ 8) вивід дублюється в блок «Результат».
4. Домашні 9 і 10 відкриваються окремими сторінками.
5. Кнопка RESET відкриває сторінку без параметрів.

Запуск: відкрити `home-work/index.html` у браузері, для виводу в Console відкрити консоль розробника (F12, вкладка Console).
