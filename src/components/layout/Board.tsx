import React from 'react';
import { useGameStore } from '../../store/useGameStore';
import { Card } from '../common/Card';

export const Board: React.FC = () => {
  const { hand, selectedCards, toggleCardSelection, executeHand, discardSelected, activeHacks } = useGameStore();

  return (
    <div className="w-full max-w-4xl flex flex-col items-center">
      {/* Hacks Area */}
      <div className="w-full border border-dashed border-gray-800 p-4 mb-8 text-center min-h-[80px] flex flex-col justify-center bg-[#050505]">
        {activeHacks.length === 0 ? (
           <span className="text-gray-600 uppercase tracking-widest text-sm">No Active Hacks</span>
        ) : (
           <div className="flex justify-center gap-4 flex-wrap">
               {activeHacks.map(hack => (
                   <div key={hack.id} className="text-[#39ff14] text-xs border border-[#39ff14]/50 px-3 py-2 bg-[#001100] shadow-[0_0_8px_rgba(57,255,20,0.2)] flex items-center gap-2">
                      <span className="font-bold">[{hack.name}]</span>
                      <span className="opacity-80">{hack.description}</span>
                   </div>
               ))}
           </div>
        )}
      </div>

      {/* Hand Output */}
      <div className="w-full border border-gray-800 p-8 mb-8 bg-[#020202] relative shadow-[inset_0_0_20px_rgba(0,0,0,1)]">
         <div className="absolute top-[-10px] left-1/2 transform -translate-x-1/2 bg-black px-4 text-gray-500 text-xs tracking-widest font-bold">
            SELECT CARDS TO INITIALIZE SEQUENCE
         </div>
         
         <div className="flex flex-wrap justify-center gap-4 min-h-[160px]">
            {hand.map((card) => (
                <Card 
                  key={card.id} 
                  card={card} 
                  isSelected={selectedCards.some(sc => sc.id === card.id)} 
                  onClick={() => toggleCardSelection(card)}
                />
            ))}
         </div>
      </div>

      {/* Action Controls */}
      <div className="flex gap-6 w-full justify-center mt-4">
         <button 
           onClick={executeHand}
           disabled={selectedCards.length === 0}
           className="px-8 py-4 bg-[#050000] border-2 border-[#ff003c] text-[#ff003c] font-bold tracking-widest uppercase hover:bg-[#ff003c] hover:text-black hover:shadow-[0_0_20px_#ff003c] transition-all duration-300 disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:bg-[#050000] disabled:hover:text-[#ff003c] disabled:hover:shadow-none min-w-[220px]"
         >
             Execute_Hand
         </button>
         <button 
           onClick={discardSelected}
           disabled={selectedCards.length === 0}
           className="px-8 py-4 bg-[#000508] border-2 border-[rgba(255,255,255,0.2)] text-[rgba(255,255,255,0.5)] tracking-widest uppercase hover:border-[rgba(255,255,255,0.8)] hover:text-white transition-all duration-300 disabled:opacity-30 disabled:cursor-not-allowed min-w-[220px]"
         >
             Discard [{selectedCards.length}]
         </button>
      </div>
    </div>
  );
};
