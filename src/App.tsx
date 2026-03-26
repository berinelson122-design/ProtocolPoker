import { useEffect } from 'react';
import { TerminalHeader } from './components/layout/TerminalHeader';
import { Board } from './components/layout/Board';
import { Watermark } from './components/common/Watermark';
import { useGameStore } from './store/useGameStore';

function App() {
  const { initializeGame } = useGameStore();

  useEffect(() => {
    initializeGame();
  }, [initializeGame]);

  return (
    <>
      <div className="scanlines"></div>
      <div className="min-h-screen bg-black text-[#39ff14] flex flex-col items-center py-12 px-4 relative z-10 selection:bg-[#ff003c] selection:text-black font-mono">
        <TerminalHeader />
        <Board />
        <Watermark />
      </div>
    </>
  );
}

export default App;
