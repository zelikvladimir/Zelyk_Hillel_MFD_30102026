import { useState } from 'react';
import Button from '../../components/ui/Button.jsx';
import SmileCard from './SmileCard.jsx';
import './BestSmileVote.css';

// Щоб додати смайлик, достатньо додати його в цей масив.
const EMOJIS = [
  { emoji: '😀', name: 'Радість' },
  { emoji: '🙂', name: 'Усмішка' },
  { emoji: '😐', name: 'Байдужість' },
  { emoji: '🙁', name: 'Смуток' },
  { emoji: '😡', name: 'Злість' },
  { emoji: '😍', name: 'Захоплення' },
  { emoji: '😂', name: 'Сміх' },
  { emoji: '🤔', name: 'Роздуми' },
  { emoji: '😢', name: 'Сльози' },
];

const RESULTS_ID = 'best-smile-results';

/**
 * Знаходить смайлики з найбільшою кількістю голосів.
 *
 * @param {number[]} votes Голоси за кожен смайлик (за індексом у EMOJIS).
 * @returns {{max: number, winners: {emoji: string, name: string, votes: number}[]}} Максимум і всі лідери.
 */
export function getWinners(votes) {
  const max = Math.max(...votes);
  const winners = EMOJIS.map((item, index) => ({ ...item, votes: votes[index] })).filter(
    (item) => item.votes === max
  );
  return { max, winners };
}

/** 12.1 Голосування за найкращий смайлик. */
export default function BestSmileVote() {
  const [votes, setVotes] = useState(() => EMOJIS.map(() => 0));
  // Результат фіксується під час натискання «Показати результати».
  const [results, setResults] = useState(null);

  const vote = (index) => {
    setVotes((prev) => prev.map((count, i) => (i === index ? count + 1 : count)));
    // Після нового голосу попередній результат уже неактуальний.
    setResults(null);
  };

  const showResults = () => setResults(getWinners(votes));

  return (
    <section className="best-smile">
      <p className="best-smile__hint">
        Натисніть на смайлик, щоб проголосувати. Поруч показано кількість голосів.
      </p>

      <div className="best-smile__list">
        {EMOJIS.map(({ emoji, name }, index) => (
          <SmileCard
            key={emoji}
            emoji={emoji}
            name={name}
            votes={votes[index]}
            onVote={() => vote(index)}
          />
        ))}
      </div>

      <Button className="best-smile__show" onClick={showResults} aria-controls={RESULTS_ID}>
        Показати результати
      </Button>

      <div id={RESULTS_ID} aria-live="polite" aria-atomic="true">
        {results && (
          <div className="best-smile__results">
            {results.max === 0 ? (
              <p className="best-smile__empty">Ще ніхто не проголосував.</p>
            ) : (
              <>
                <h3 className="best-smile__results-title">
                  {results.winners.length > 1 ? 'Переможці (однакова кількість голосів):' : 'Переміг:'}
                </h3>
                <div className="best-smile__winners">
                  {results.winners.map((winner) => (
                    <SmileCard
                      key={winner.emoji}
                      emoji={winner.emoji}
                      name={winner.name}
                      votes={winner.votes}
                    />
                  ))}
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
