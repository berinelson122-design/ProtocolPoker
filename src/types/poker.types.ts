export type Suit = 'hearts' | 'diamonds' | 'clubs' | 'spades';
export type Rank = '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9' | '10' | 'J' | 'Q' | 'K' | 'A';

export interface Card {
  id: string;
  suit: Suit;
  rank: Rank;
  value: number; // For basic evaluation (2-14)
}

export interface HackCard {
  id: string;
  name: string;
  description: string;
  effectType: 'MULTIPLIER' | 'SUIT_SWAP' | 'FLAT_DAMAGE';
  targetHand?: string; // e.g., 'Flush'
  multiplier?: number;
  flatBonus?: number;
  fromSuit?: Suit;
  toSuit?: Suit;
}

export type HandType = 
  | 'High Card'
  | 'Pair'
  | 'Two Pair'
  | 'Three of a Kind'
  | 'Straight'
  | 'Flush'
  | 'Full House'
  | 'Four of a Kind'
  | 'Straight Flush'
  | 'Royal Flush';

export interface EvaluationResult {
  handType: HandType;
  baseDamage: number;
  finalDamage: number;
  cardsUsed: Card[];
}
