import React from 'react';
import { useGameStore } from '../../store/useGameStore';

export const TerminalHeader: React.FC = () => {
  const { currentDamage, targetDamage, systemLevel, deck } = useGameStore();
  const percentage = Math.min((currentDamage / targetDamage) * 100, 100);

  return (
    <div className="w-full max-w-4xl border border-[#e056fd] p-5 font-mono mb-8 bg-black/80 shadow-[0_0_20px_rgba(224,86,253,0.15)] relative">
      <div className="flex justify-between items-end mb-4">
        <div>
          <h1 className="text-[#e056fd] text-2xl font-bold tracking-widest uppercase mb-2">SYSTEM_LEVEL // {systemLevel}</h1>
          <p className="text-gray-500 text-xs uppercase mb-1">Hands Executed: {useGameStore.getState().systemLevel - 1}</p>
          <p className="text-gray-500 text-xs uppercase">Deck Remaining: {deck.length}</p>
        </div>
        <div className="text-right">
          <div className="text-5xl font-bold text-[#39ff14] drop-shadow-[0_0_8px_rgba(57,255,20,0.8)]">
            {currentDamage} <span className="text-gray-600 text-3xl">/ {targetDamage}</span>
          </div>
          <div className="text-[#ff003c] text-sm tracking-widest mt-2 font-bold select-none cursor-default">TARGET_DAMAGE</div>
        </div>
      </div>
      
      {/* Progress Bar */}
      <div className="h-2 w-full border border-gray-700 bg-[#0a0a0a] relative overflow-hidden mt-4">
         <div 
           className="h-full bg-[#39ff14] transition-all duration-500 ease-out"
           style={{ width: `${percentage}%`, boxShadow: '0 0 10px #39ff14' }}
         ></div>
      </div>
      
      {/* Cyber Decor */}
      <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-[#e056fd] m-1"></div>
      <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-[#e056fd] m-1"></div>
    </div>
  );
};
