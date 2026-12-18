import Button from '../../../components/ui/Button.jsx';
import './SmileCard.css';

/**
 * Картка смайлика: смайлик зліва, коротка назва посередині, сердечко з кількістю голосів справа.
 * Якщо передано `onVote`, смайлик є кнопкою голосування, інакше це звичайний елемент.
 *
 * @param {object} props
 * @param {string} props.emoji Смайлик.
 * @param {string} props.name Коротка назва смайлика.
 * @param {number} props.votes Кількість голосів.
 * @param {() => void} [props.onVote] Обробник кліку по смайлику.
 */
export default function SmileCard({ emoji, name, votes, onVote }) {
  return (
    <div className="smile-card">
      {onVote ? (
        <Button
          variant="plain"
          className="smile-card__emoji smile-card__emoji--button"
          aria-label={`Проголосувати: ${name}`}
          onClick={onVote}
        >
          {emoji}
        </Button>
      ) : (
        <span className="smile-card__emoji">{emoji}</span>
      )}

      <span className="smile-card__name">{name}</span>

      <span className="smile-card__heart" role="img" aria-label={`Голосів: ${votes}`}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        </svg>
        <span className="smile-card__count" aria-hidden="true">
          {votes}
        </span>
      </span>
    </div>
  );
}
