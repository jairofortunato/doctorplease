import React from 'react';
import { PatientCase } from '../types';
import { XCircle, CheckCircle, ArrowRight } from 'lucide-react';

interface FeedbackOverlayProps {
  patient: PatientCase;
  isCorrect: boolean;
  selectedOption: string;
  onNext: () => void;
}

export const FeedbackOverlay: React.FC<FeedbackOverlayProps> = ({ 
  patient, 
  isCorrect, 
  selectedOption, 
  onNext 
}) => {
  return (
    <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4">
      <div className="bg-slate-800 border-4 border-slate-600 w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-sm shadow-2xl flex flex-col">
        
        {/* Header */}
        <div className={`p-6 border-b-4 ${isCorrect ? 'border-green-600 bg-green-900/20' : 'border-red-600 bg-red-900/20'} flex items-center gap-4`}>
          {isCorrect ? <CheckCircle size={48} className="text-green-500" /> : <XCircle size={48} className="text-red-500" />}
          <div>
            <h2 className={`text-3xl font-bold ${isCorrect ? 'text-green-400' : 'text-red-400'}`}>
              {isCorrect ? 'DIAGNÓSTICO CORRETO' : 'CONDUTA INCORRETA'}
            </h2>
            <p className="text-slate-300 mt-1 font-mono">CASO: {patient.name.toUpperCase()}</p>
          </div>
        </div>

        {/* Content */}
        <div className="p-8 space-y-6 font-serif text-slate-200">
          
          <div className="bg-slate-900 p-4 rounded border border-slate-700">
            <h3 className="text-slate-400 text-sm uppercase tracking-wider mb-2">Você Escolheu</h3>
            <p className={`text-lg ${isCorrect ? 'text-green-300' : 'text-red-300'}`}>{selectedOption}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-yellow-500 font-bold text-xl mb-2 flex items-center gap-2">
                <span className="w-2 h-8 bg-yellow-500 block"></span>
                Diagnóstico
              </h3>
              <p className="text-2xl font-bold text-white mb-4">{patient.diagnosis}</p>
              
              <h4 className="text-slate-400 font-bold mb-2">Achados Chave:</h4>
              <ul className="list-disc pl-5 space-y-1 text-slate-300">
                {patient.keyFindings.map((finding, idx) => (
                  <li key={idx}>{finding}</li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-blue-400 font-bold text-xl mb-2 flex items-center gap-2">
                <span className="w-2 h-8 bg-blue-400 block"></span>
                Raciocínio Clínico
              </h3>
              <p className="leading-relaxed text-slate-300 text-lg">
                {patient.explanation}
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 bg-slate-900 border-t border-slate-700 flex justify-end">
          <button 
            onClick={onNext}
            className="group bg-slate-200 hover:bg-white text-slate-900 px-8 py-3 font-bold text-xl rounded-sm flex items-center gap-2 transition-all"
          >
            PRÓXIMO PACIENTE
            <ArrowRight className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  );
};