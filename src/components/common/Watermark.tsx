import React from 'react';

export const Watermark: React.FC = () => {
    return (
        <div className="fixed bottom-4 right-6 text-[#e056fd] text-xs font-mono font-bold tracking-[0.2em] opacity-80 pointer-events-none z-[10000] select-none text-right shadow-black drop-shadow-[0_2px_4px_rgba(0,0,0,1)]">
            ARCHITECT // VOID_WEAVER
        </div>
    );
};
