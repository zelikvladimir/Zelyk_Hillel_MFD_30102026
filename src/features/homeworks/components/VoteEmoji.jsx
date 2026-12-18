import { useState } from 'react';
import Button from '../../../components/ui/Button.jsx';
import './VoteEmoji.css';

// Щоб додати смайлик, достатньо додати його в цей масив.
const EMOJIS = ['😀', '🙂', '😐', '🙁', '😡', '😍', '😂', '🤔', '😢'];

/** 9.1 Голосування за смайлики. */
export default function VoteEmoji() {
  const [votes, setVotes] = useState(() => EMOJIS.map(() => 0));

  const vote = (index) => {
    setVotes((prev) => prev.map((count, i) => (i === index ? count + 1 : count)));
  };

  return (
    <section className="vote-emoji">
      <p className="vote-emoji__hint">
        Натисніть на смайлик, щоб проголосувати. Число під ним показує кількість голосів.
      </p>
      <div className="vote-emoji__list">
        {EMOJIS.map((emoji, index) => (
          <div className="vote-emoji__item" key={emoji}>
            <Button variant="plain" className="vote-emoji__button" onClick={() => vote(index)}>
              {emoji}
            </Button>
            <span className="vote-emoji__count">{votes[index]}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
