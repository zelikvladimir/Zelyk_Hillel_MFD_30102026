import { describe, expect, it } from 'vitest';
import { getWinners } from './BestSmileVote.jsx';

const emptyVotes = () => Array(9).fill(0);

describe('getWinners', () => {
  it('повертає нульовий максимум, якщо ніхто не голосував', () => {
    const { max, winners } = getWinners(emptyVotes());

    expect(max).toBe(0);
    expect(winners).toHaveLength(9);
    expect(winners.every((winner) => winner.votes === 0)).toBe(true);
  });

  it('знаходить одного переможця', () => {
    const votes = emptyVotes();
    votes[5] = 4;

    expect(getWinners(votes)).toEqual({
      max: 4,
      winners: [{ emoji: '😍', name: 'Захоплення', votes: 4 }],
    });
  });

  it('повертає всіх лідерів за однакової кількості голосів', () => {
    const votes = emptyVotes();
    votes[0] = 3;
    votes[6] = 3;

    expect(getWinners(votes)).toEqual({
      max: 3,
      winners: [
        { emoji: '😀', name: 'Радість', votes: 3 },
        { emoji: '😂', name: 'Сміх', votes: 3 },
      ],
    });
  });
});
