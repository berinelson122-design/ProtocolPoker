import React from 'react';
import type { Card as CardType } from '../../types/poker.types';
import { Heart, Diamond, Club, Spade } from 'lucide-react';

interface CardProps {
  card: CardType;
  isSelected: boolean;
  onClick: () => void;
}

export const Card: React.FC<CardProps> = ({ card, isSelected, onClick }) => {
  const isRed = card.suit === 'hearts' || card.suit === 'diamonds';
  const colorClass = isRed ? 'text-[#ff003c]' : 'text-white';
  const borderClass = isSelected ? 'border-[#39ff14] shadow-[0_0_15px_rgba(57,255,20,0.5)] border-2 -translate-y-4' : 'border-gray-800 border bg-[#0a0a0a]';

  const SuitIcon = {
    hearts: Heart,
    diamonds: Diamond,
    clubs: Club,
    spades: Spade,
  }[card.suit];

  return (
    <div 
      onClick={onClick}
      className={`relative w-24 h-36 flex flex-col justify-between p-2 cursor-pointer transition-all duration-150 ease-out
      hover:-translate-y-2 hover:border-[#e056fd] select-none uppercase ${borderClass} ${colorClass}`}
      style={{
        clipPath: 'polygon(0 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%)',
        background: isSelected ? '#111' : '#050505',
      }}
    >
      <div className="flex justify-between items-start">
        <span className="text-xl font-bold font-mono tracking-tighter">{card.rank}</span>
        <div className="w-[8px] h-[8px] border border-current opacity-60" />
      </div>
      
      <div className="flex-grow flex items-center justify-center -ml-2">
        <SuitIcon size={32} strokeWidth={1} fill={isRed ? "#ff003c" : "#fff"} className="opacity-80" />
      </div>

      <div className="absolute bottom-2 right-2 flex space-x-[2px] items-end">
         <div className="h-4 w-[2px] bg-current opacity-40"></div>
         <div className="h-4 w-6 border border-current opacity-40 flex items-center justify-center font-mono text-[10px] leading-none">
             {card.value < 10 ? card.value : card.rank}
         </div>
      </div>
      
      {/* Floppy notch */}
      <div className="absolute bottom-0 right-0 w-3 h-3 border-t border-l border-current opacity-30"></div>
    </div>
  );
};
