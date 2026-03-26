import { create } from 'zustand';
import type { Card, HackCard } from '../types/poker.types';
import { createStandardDeck, shuffleDeck } from '../utils/deckControls';
import { evaluateHand } from '../utils/handEvaluator';

interface GameState {
  deck: Card[];
  hand: Card[];
  selectedCards: Card[];
  activeHacks: HackCard[];
  targetDamage: number;
  currentDamage: number;
  systemLevel: number;

  initializeGame: () => void;
  drawCards: (count: number) => void;
  toggleCardSelection: (card: Card) => void;
  executeHand: () => void;
  discardSelected: () => void;
  applyHack: (hack: HackCard) => void;
}

export const useGameStore = create<GameState>((set, get) => ({
  deck: [],
  hand: [],
  selectedCards: [],
  activeHacks: [],
  targetDamage: 300,
  currentDamage: 0,
  systemLevel: 1,

  initializeGame: () => {
    const freshDeck = shuffleDeck(createStandardDeck());
    const startingHand = freshDeck.slice(0, 8);
    const remainingDeck = freshDeck.slice(8);
    
    set({
      deck: remainingDeck,
      hand: startingHand,
      selectedCards: [],
      currentDamage: 0,
      systemLevel: 1,
      targetDamage: 300,
      activeHacks: [],
    });
  },

  drawCards: (count: number) => {
    set((state) => {
      const drawn = state.deck.slice(0, count);
      const remaining = state.deck.slice(count);
      return {
        deck: remaining,
        hand: [...state.hand, ...drawn]
      };
    });
  },

  toggleCardSelection: (card: Card) => {
    set((state) => {
      const isSelected = state.selectedCards.some((c) => c.id === card.id);
      if (isSelected) {
        return { selectedCards: state.selectedCards.filter((c) => c.id !== card.id) };
      } else {
        if (state.selectedCards.length >= 5) return state;
        return { selectedCards: [...state.selectedCards, card] };
      }
    });
  },

  executeHand: () => {
    const { selectedCards, activeHacks, currentDamage, targetDamage } = get();
    if (selectedCards.length === 0) return;

    const result = evaluateHand(selectedCards, activeHacks);
    const newDamage = currentDamage + result.finalDamage;

    console.log(`%c[SYSTEM WIZARD]%c Executing ${result.handType} for ${result.finalDamage} DMG.`, 'color: #39ff14; font-weight: bold;', 'color: inherit;');

    set((state) => ({
      currentDamage: Math.min(newDamage, state.targetDamage),
      hand: state.hand.filter((c) => !selectedCards.some((sc) => sc.id === c.id)),
      selectedCards: [],
    }));

    if (newDamage >= targetDamage) {
      set((state) => ({
        systemLevel: state.systemLevel + 1,
        targetDamage: Math.floor(state.targetDamage * 1.5),
        currentDamage: 0,
      }));
      // Reset Deck for new level
      const freshDeck = shuffleDeck(createStandardDeck());
      set({ deck: freshDeck, hand: [] });
      get().drawCards(8);
    } else {
      const { hand } = get();
      const needed = 8 - hand.length;
      if (needed > 0) {
        get().drawCards(needed);
      }
    }
  },

  discardSelected: () => {
    const { selectedCards } = get();
    if (selectedCards.length === 0) return;

    set((state) => ({
      hand: state.hand.filter((c) => !selectedCards.some((sc) => sc.id === c.id)),
      selectedCards: [],
    }));

    const { hand } = get();
    const needed = 8 - hand.length;
    if (needed > 0) {
      get().drawCards(needed);
    }
  },

  applyHack: (hack: HackCard) => {
    set((state) => ({ activeHacks: [...state.activeHacks, hack] }));
  },
}));
