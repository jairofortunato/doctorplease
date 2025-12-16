import React from 'react';
import { Activity } from 'lucide-react';

interface MainMenuProps {
  onStart: () => void;
}

export const MainMenu: React.FC<MainMenuProps> = ({ onStart }) => {
  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
      <div className="max-w-md w-full text-center space-y-8">
        <div className="flex justify-center mb-6">
          <div className="p-4 bg-red-600 rounded-full shadow-[0_0_20px_rgba(220,38,38,0.5)]">
             <Activity size={64} className="text-white" />
          </div>
        </div>
        
        <h1 className="text-6xl font-bold text-white font-mono tracking-tighter mb-2">DOUTOR,<br/>POR FAVOR.</h1>
        <p className="text-slate-400 text-lg font-mono uppercase tracking-widest border-t border-b border-slate-700 py-2">
          Simulador de Pronto-Socorro
        </p>
        
        <div className="space-y-4 pt-8">
          <div className="bg-slate-800 p-4 text-left border border-slate-700 text-sm text-slate-300 font-mono">
            <p className="mb-2"><span className="text-red-500 font-bold">AVISO:</span> O plantão é em tempo real. Não pare.</p>
            <p className="mb-2">1. DIAGNOSTIQUE os pacientes antes do tempo acabar.</p>
            <p className="mb-2">2. REVISE história, vitais e exames.</p>
            <p>3. ERROS resultarão em processos médicos.</p>
          </div>
          
          <button 
            onClick={onStart}
            className="w-full bg-slate-200 hover:bg-white text-slate-900 font-bold text-2xl py-4 rounded-sm transition-transform active:scale-95 shadow-[4px_4px_0px_0px_rgba(255,255,255,0.2)]"
          >
            INICIAR PLANTÃO (07:00)
          </button>
        </div>
        
        <p className="text-xs text-slate-600 mt-8">v1.0.0 // REACT-TYPESCRIPT-TAILWIND</p>
      </div>
    </div>
  );
};