import React, { useState } from 'react';
import { GameState, GamePhase } from './types';
import { Smartphone } from 'lucide-react';
import { CASE_DB } from './data/cases';
import { GAME_CONSTANTS } from './constants';
import { MainMenu } from './components/MainMenu';
import { GameInterface } from './components/GameInterface';
import { SummaryScreen } from './components/SummaryScreen';

const INITIAL_STATE: GameState = {
  day: 1,
  money: GAME_CONSTANTS.SALARY_BASE,
  reputation: GAME_CONSTANTS.STARTING_REPUTATION,
  timeCurrent: 0, // Minutes from 07:00
  patientsProcessed: 0,
  correctDiagnoses: 0,
  queue: CASE_DB,
  currentPatientIndex: 0
};

export default function App() {
  const [phase, setPhase] = useState<GamePhase>('MENU');
  const [gameState, setGameState] = useState<GameState>(INITIAL_STATE);

  const startGame = () => {
    // Reset state for a new game, but you could keep money/reputation for "Day 2" logic later
    setGameState({
      ...INITIAL_STATE,
      queue: [...CASE_DB] // In a real app, you'd shuffle or load specific day data
    });
    setPhase('PLAYING');
  };

  const updateGameState = (updates: Partial<GameState>) => {
    setGameState(prev => {
      // Check for Game Over condition during updates
      if (updates.reputation !== undefined && updates.reputation <= 0) {
        setPhase('SUMMARY');
      }
      return { ...prev, ...updates };
    });
  };

  const endDay = () => {
    setPhase('SUMMARY');
  };

  return (
    <div className="w-full h-screen">
      {phase === 'MENU' && <MainMenu onStart={startGame} />}

      {phase === 'PLAYING' && (
        <GameInterface
          gameState={gameState}
          onUpdateState={updateGameState}
          onEndDay={endDay}
        />
      )}

      {phase === 'SUMMARY' && (
        <SummaryScreen
          gameState={gameState}
          onRestart={() => setPhase('MENU')}
        />
      )}

      {/* Mobile Orientation Overlay */}
      <div className="fixed inset-0 z-[9999] bg-slate-900 flex flex-col items-center justify-center p-8 text-center hidden portrait:flex md:hidden">
        <Smartphone size={64} className="text-white mb-6 animate-pulse rotate-90" />
        <h2 className="text-white text-2xl font-bold font-mono uppercase mb-4">Gire seu celular</h2>
        <p className="text-slate-400 font-mono text-sm max-w-xs">
          Para a melhor experiência, este simulador deve ser jogado na horizontal.
        </p>
      </div>
    </div>
  );
}