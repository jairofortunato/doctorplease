import React from 'react';
import { Activity } from 'lucide-react';

interface MainMenuProps {
  onStart: () => void;
}

export const MainMenu: React.FC<MainMenuProps> = ({ onStart }) => {
  return (
    <div className="min-h-screen bg-[#f0fdf4] bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:16px_16px] flex items-center justify-center p-4">
      <div className="max-w-md w-full text-center space-y-8 bg-white border-4 border-slate-900 p-8 shadow-[12px_12px_0px_0px_rgba(0,0,0,1)]">
        <div className="flex justify-center mb-6">
          <div className="p-4 bg-red-600 rounded-full border-4 border-slate-900 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
            <Activity size={64} className="text-white" />
          </div>
        </div>

        <h1 className="text-6xl font-black text-slate-900 font-mono tracking-tighter mb-2 leading-none">DOUTOR,<br />POR FAVOR.</h1>
        <p className="text-slate-500 text-lg font-bold font-mono uppercase tracking-widest border-t-4 border-b-4 border-slate-900 py-2">
          Simulador de Pronto-Socorro
        </p>

        <div className="space-y-4 pt-8">
          <div className="bg-yellow-50 p-4 text-left border-4 border-slate-900 text-sm text-slate-900 font-mono shadow-[4px_4px_0px_0px_rgba(0,0,0,0.1)]">
            <p className="mb-2"><span className="text-red-600 font-black uppercase">AVISO:</span> O plantão é em tempo real.</p>
            <ul className="list-decimal pl-5 space-y-1 font-bold">
              <li>DIAGNOSTIQUE antes do tempo acabar.</li>
              <li>REVISE história, vitais e exames.</li>
              <li>ERROS custam sua licença.</li>
            </ul>
          </div>

          <button
            onClick={onStart}
            className="w-full bg-slate-900 hover:bg-slate-800 text-white font-black text-2xl py-4 border-4 border-transparent hover:border-black rounded-none transition-all active:scale-95 shadow-[8px_8px_0px_0px_#94a3b8] hover:shadow-[4px_4px_0px_0px_#94a3b8] hover:translate-x-1 hover:translate-y-1"
          >
            INICIAR PLANTÃO (07:00)
          </button>
        </div>

        <p className="text-xs text-slate-400 mt-8 font-bold">v1.0.0 // REACT-TYPESCRIPT-TAILWIND</p>
      </div>
    </div>
  );
};