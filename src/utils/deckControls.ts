import type { Card, Rank, Suit } from '../types/poker.types';

const SUITS: Suit[] = ['hearts', 'diamonds', 'clubs', 'spades'];
const RANKS: Rank[] = ['2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K', 'A'];

const getValue = (rank: Rank): number => {
  if (rank === 'A') return 14;
  if (['K', 'Q', 'J'].includes(rank)) return { K: 13, Q: 12, J: 11 }[rank as string]!;
  return parseInt(rank, 10);
};

export const createStandardDeck = (): Card[] => {
  const deck: Card[] = [];
  let idCounter = 1;

  for (const suit of SUITS) {
    for (const rank of RANKS) {
      deck.push({
        id: `card_${idCounter++}`,
        suit,
        rank,
        value: getValue(rank),
      });
    }
  }

  return deck;
};

export const shuffleDeck = (deck: Card[]): Card[] => {
  const shuffled = [...deck];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};
