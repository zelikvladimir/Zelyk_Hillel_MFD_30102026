import { useState } from 'react';
import Button from '../../../components/ui/Button.jsx';
import OutputBlock from '../../../components/ui/OutputBlock.jsx';
import './GenerateList.css';

const DEFAULT_INPUT = '[1, 2, [1.1, 1.2, 1.3], 3]';

/**
 * Перетворює масив на текст HTML-коду списку з відступами.
 *
 * @param {Array} array Масив чисел та масивів чисел.
 * @param {number} depth Рівень вкладеності.
 * @returns {string} HTML-код як текст.
 */
function listToMarkup(array, depth = 0) {
  const pad = '  '.repeat(depth);
  const lines = [pad + '<ul>'];
  for (const item of array) {
    if (Array.isArray(item)) {
      lines.push(pad + '  <li>');
      lines.push(listToMarkup(item, depth + 2));
      lines.push(pad + '  </li>');
    } else {
      lines.push(pad + '  <li>' + item + '</li>');
    }
  }
  lines.push(pad + '</ul>');
  return lines.join('\n');
}

/**
 * Будує список ul з масиву. Вкладені масиви стають вкладеними списками.
 *
 * @param {Array<number|Array>} array Масив чисел та масивів чисел.
 */
function GeneratedList({ array }) {
  return (
    <ul>
      {array.map((item, index) => (
        <li key={index}>{Array.isArray(item) ? <GeneratedList array={item} /> : item}</li>
      ))}
    </ul>
  );
}

/** Допустиме значення: число або непорожній масив допустимих значень. */
function isValidItem(value) {
  if (typeof value === 'number') {
    return Number.isFinite(value);
  }
  if (Array.isArray(value)) {
    return value.length > 0 && value.every(isValidItem);
  }
  return false;
}

/** Розбирає текст як масив і перевіряє його вміст. */
function parseInput(text) {
  const trimmed = text.trim();
  if (!trimmed) {
    return { ok: false, error: 'Поле порожнє. Введіть масив, наприклад [1, 2, [1.1, 1.2], 3].' };
  }
  let data;
  try {
    data = JSON.parse(trimmed);
  } catch {
    return {
      ok: false,
      error: 'Некоректний формат. Введіть масив у форматі JSON, наприклад [1, 2, [1.1, 1.2], 3].',
    };
  }
  if (!Array.isArray(data)) {
    return { ok: false, error: 'Введене значення має бути масивом.' };
  }
  if (data.length === 0) {
    return { ok: false, error: 'Масив не може бути порожнім.' };
  }
  if (!data.every(isValidItem)) {
    return { ok: false, error: 'Масив може містити лише числа та непорожні масиви чисел.' };
  }
  return { ok: true, data };
}

/** 10.1 Функція generateList. */
export default function GenerateList() {
  const [text, setText] = useState(DEFAULT_INPUT);
  const [error, setError] = useState('');
  const [data, setData] = useState(null);

  const run = () => {
    const result = parseInput(text);
    if (!result.ok) {
      setError(result.error);
      setData(null);
      return;
    }
    setError('');
    setData(result.data);
  };

  const clear = () => {
    setText('');
    setError('');
    setData(null);
  };

  return (
    <>
      <section className="generate-list__form">
        <label htmlFor="array-input" className="generate-list__label">
          Масив (числа та масиви чисел), наприклад [1, 2, [1.1, 1.2, 1.3], 3]:
        </label>
        <textarea
          id="array-input"
          className="generate-list__input"
          rows={3}
          spellCheck={false}
          value={text}
          onChange={(event) => setText(event.target.value)}
        />
        {error && <p className="generate-list__error">{error}</p>}
        <div className="generate-list__actions">
          <Button variant="primary" onClick={run}>
            Виконати
          </Button>
          <Button variant="secondary" onClick={clear}>
            Очистити
          </Button>
        </div>
      </section>
      {data && (
        <OutputBlock>
          <div className="generate-list__columns">
            <div className="generate-list__column">
              <GeneratedList array={data} />
            </div>
            <div className="generate-list__column">
              <pre className="output-block__content generate-list__markup">{listToMarkup(data)}</pre>
            </div>
          </div>
        </OutputBlock>
      )}
    </>
  );
}