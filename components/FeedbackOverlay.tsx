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
    <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4">
      <div className="bg-white border-4 border-slate-900 w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] flex flex-col font-mono">

        {/* Header */}
        <div className={`p-6 border-b-4 border-slate-900 ${isCorrect ? 'bg-green-100' : 'bg-red-100'} flex items-center gap-4`}>
          {isCorrect ? <CheckCircle size={48} className="text-green-600" /> : <XCircle size={48} className="text-red-600" />}
          <div>
            <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tighter">
              {isCorrect ? 'DIAGNÓSTICO CORRETO' : 'CONDUTA INCORRETA'}
            </h2>
            <p className="text-slate-500 mt-1 font-bold">CASO: {patient.name.toUpperCase()}</p>
          </div>
        </div>

        {/* Content */}
        <div className="p-8 space-y-6 text-slate-900">

          <div className="bg-slate-50 p-4 border border-slate-200">
            <h3 className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-2">Você Escolheu</h3>
            <p className={`text-xl font-bold ${isCorrect ? 'text-green-600' : 'text-red-600'}`}>{selectedOption}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-yellow-600 font-black text-xl mb-3 flex items-center gap-2 uppercase tracking-tight">
                <span className="w-4 h-4 bg-yellow-400 border-2 border-slate-900 block"></span>
                Diagnóstico
              </h3>
              <p className="text-2xl font-bold text-slate-900 mb-6 border-l-4 border-yellow-400 pl-4 py-2 bg-yellow-50/50">
                {patient.diagnosis}
              </p>

              <h4 className="text-slate-900 font-black text-sm uppercase mb-2">Achados Chave:</h4>
              <ul className="list-disc pl-5 space-y-1 text-slate-700 font-medium">
                {patient.keyFindings.map((finding, idx) => (
                  <li key={idx}>{finding}</li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-blue-600 font-black text-xl mb-3 flex items-center gap-2 uppercase tracking-tight">
                <span className="w-4 h-4 bg-blue-400 border-2 border-slate-900 block"></span>
                Raciocínio Clínico
              </h3>
              <p className="leading-relaxed text-slate-700 text-lg border-l-4 border-blue-400 pl-4 py-2">
                {patient.explanation}
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 bg-slate-50 border-t-4 border-slate-900 flex justify-end">
          <button
            onClick={onNext}
            className="group bg-slate-900 hover:bg-slate-700 text-white px-8 py-3 font-bold text-xl border-4 border-transparent flex items-center gap-2 transition-all shadow-lg active:scale-95"
          >
            PRÓXIMO PACIENTE
            <ArrowRight className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  );
};