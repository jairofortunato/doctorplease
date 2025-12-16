import React from 'react';
import { GameState } from '../types';
import { DollarSign, UserCheck, AlertOctagon } from 'lucide-react';
import { GAME_CONSTANTS } from '../constants';

interface SummaryScreenProps {
  gameState: GameState;
  onRestart: () => void;
}

export const SummaryScreen: React.FC<SummaryScreenProps> = ({ gameState, onRestart }) => {
  const baseSalary = GAME_CONSTANTS.SALARY_BASE;
  const incorrectCount = gameState.patientsProcessed - gameState.correctDiagnoses;
  
  // Quick logic: penalty calculation display
  const totalEarned = gameState.money; // Already calculated during game
  
  const passed = gameState.reputation > 0 && gameState.money > 0;

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center font-mono">
      <div className="bg-slate-800 p-8 border-4 border-slate-600 shadow-2xl max-w-2xl w-full">
        <h2 className="text-4xl text-white font-bold mb-8 text-center uppercase tracking-widest border-b-2 border-slate-600 pb-4">
          Relatório do Plantão
        </h2>
        
        <div className="space-y-6 text-lg">
          <div className="flex justify-between items-center text-slate-300">
            <span>Pacientes Atendidos</span>
            <span className="font-bold text-white">{gameState.patientsProcessed}</span>
          </div>
          
          <div className="flex justify-between items-center text-green-400">
            <span className="flex items-center gap-2"><UserCheck size={20}/> Diagnósticos Corretos</span>
            <span className="font-bold">{gameState.correctDiagnoses}</span>
          </div>
          
          <div className="flex justify-between items-center text-red-400">
             <span className="flex items-center gap-2"><AlertOctagon size={20}/> Erros Médicos</span>
             <span className="font-bold">{incorrectCount}</span>
          </div>

           <div className="my-6 border-t border-slate-600 border-dashed"></div>

          <div className="flex justify-between items-center text-slate-300">
             <span>Salário Base</span>
             <span>${baseSalary}</span>
          </div>
          
          <div className="flex justify-between items-center text-slate-300">
             <span>Bônus/Penalidades</span>
             <span className={gameState.money - baseSalary >= 0 ? 'text-green-400' : 'text-red-400'}>
               {gameState.money - baseSalary >= 0 ? '+' : ''}${gameState.money - baseSalary}
             </span>
          </div>

          <div className="bg-black p-4 mt-6 flex justify-between items-center border border-slate-500">
             <span className="text-xl font-bold text-white">TOTAL RECEBIDO</span>
             <span className="text-3xl font-bold text-green-500 flex items-center">
               <DollarSign size={24}/> {gameState.money}
             </span>
          </div>
          
          <div className="mt-4 text-center">
            {gameState.reputation <= 0 ? (
                <div className="text-red-500 font-bold border border-red-500 p-2">
                    CRM CASSADO por Negligência.
                </div>
            ) : (
                <div className="text-slate-500 text-sm">Reputação Restante: {gameState.reputation}%</div>
            )}
          </div>

        </div>

        <button 
          onClick={onRestart}
          className="w-full mt-8 bg-slate-200 hover:bg-white text-slate-900 font-bold py-4 rounded-sm text-xl uppercase tracking-widest transition-colors"
        >
          {passed ? 'Próximo Plantão' : 'Tentar Novamente'}
        </button>
      </div>
    </div>
  );
};