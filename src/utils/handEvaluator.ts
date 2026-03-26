import type { Card, EvaluationResult, HandType, HackCard } from '../types/poker.types';

const HAND_BASE_DAMAGE: Record<HandType, number> = {
  'High Card': 5,
  'Pair': 10,
  'Two Pair': 20,
  'Three of a Kind': 30,
  'Straight': 40,
  'Flush': 50,
  'Full House': 60,
  'Four of a Kind': 80,
  'Straight Flush': 100,
  'Royal Flush': 150,
};

export const evaluateHand = (
  cards: Card[],
  activeHacks: HackCard[] = []
): EvaluationResult => {
  // Apply suit swaps
  let modifiedCards = cards.map(c => ({...c}));
  
  activeHacks.filter(h => h.effectType === 'SUIT_SWAP').forEach(hack => {
    modifiedCards.forEach(c => {
      if (c.suit === hack.fromSuit) {
        c.suit = hack.toSuit!;
      }
    });
  });

  // Evaluate the hand
  const handType = determineBestHand(modifiedCards);
  let baseDamage = HAND_BASE_DAMAGE[handType] || 0;
  
  // Add values of played cards
  const cardsValue = modifiedCards.reduce((acc, c) => acc + c.value, 0);
  baseDamage += cardsValue;

  let multiplier = 1;
  let flatBonus = 0;

  // Apply other hacks
  activeHacks.forEach(hack => {
    if (hack.targetHand === handType || !hack.targetHand) {
      if (hack.effectType === 'MULTIPLIER' && hack.multiplier) {
        multiplier *= hack.multiplier;
      }
      if (hack.effectType === 'FLAT_DAMAGE' && hack.flatBonus) {
        flatBonus += hack.flatBonus;
      }
    }
  });

  const finalDamage = Math.floor((baseDamage + flatBonus) * multiplier);

  return {
    handType,
    baseDamage,
    finalDamage,
    cardsUsed: cards, // Simplified: use all inputted cards
  };
};

const determineBestHand = (cards: Card[]): HandType => {
  if (cards.length === 0) return 'High Card';
  if (cards.length === 1) return 'High Card';

  const counts: Record<number, number> = {};
  const suits: Record<string, number> = {};
  
  cards.forEach(c => {
    counts[c.value] = (counts[c.value] || 0) + 1;
    suits[c.suit] = (suits[c.suit] || 0) + 1;
  });

  const countValues = Object.values(counts).sort((a, b) => b - a);
  const isFlush = Object.values(suits).some(c => c >= 5);

  const uniqueValues = Object.keys(counts).map(Number).sort((a, b) => b - a);
  let isStraight = false;
  
  if (uniqueValues.length >= 5) {
    for (let i = 0; i <= uniqueValues.length - 5; i++) {
        if (uniqueValues[i] - uniqueValues[i+4] === 4) {
            isStraight = true;
            break;
        }
    }
    // Check A, 2, 3, 4, 5
    if (!isStraight && uniqueValues.includes(14)) {
       const lowStraight = [14, 5, 4, 3, 2];
       if (lowStraight.every(v => uniqueValues.includes(v))) {
           isStraight = true;
       }
    }
  }

  if (isFlush && isStraight) {
      if (uniqueValues.includes(14) && uniqueValues.includes(13) && uniqueValues.includes(12) && uniqueValues.includes(11) && uniqueValues.includes(10)) {
          return 'Royal Flush';
      }
      return 'Straight Flush';
  }

  if (countValues[0] === 4) return 'Four of a Kind';
  if (countValues[0] === 3 && countValues[1] >= 2) return 'Full House';
  if (isFlush) return 'Flush';
  if (isStraight) return 'Straight';
  if (countValues[0] === 3) return 'Three of a Kind';
  if (countValues[0] === 2 && countValues[1] === 2) return 'Two Pair';
  if (countValues[0] === 2) return 'Pair';

  return 'High Card';
};
