import React from 'react';
import { PatientCase } from '../types';
import { Monitor, FileText, Activity, X } from 'lucide-react';
import { createPortal } from 'react-dom';
import computadorImage from '../computador.png';

interface DocumentsProps {
  patient: PatientCase | null;
  activeDoc: 'HISTORY' | 'VITALS' | 'EXAMS' | null;
  setActiveDoc: (doc: 'HISTORY' | 'VITALS' | 'EXAMS' | null) => void;
}

export const Documents: React.FC<DocumentsProps> = ({ patient, activeDoc, setActiveDoc }) => {
  if (!patient) return null;

  return (
    <>


      {/* Bottom Left - Computer Monitor (History) */}
      <div className="absolute bottom-2 left-60 z-10 pointer-events-auto">
        <button
          onClick={() => setActiveDoc(activeDoc === 'HISTORY' ? null : 'HISTORY')}
          className="relative transition-transform active:scale-95 hover:scale-105"
        >
          <img
            src={computadorImage}
            alt="Computador - Histórico"
            className="w-[600px] drop-shadow-lg filter hover:brightness-110 transition-all"
          />
        </button>

        {/* Monitor Screen Popup */}
        {activeDoc === 'HISTORY' && createPortal(
          <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[675px] h-[525px] bg-slate-900 border-[6px] border-slate-700 rounded-xl p-6 font-mono text-emerald-500 shadow-[0_20px_50px_rgba(0,0,0,0.5)] z-[100] overflow-y-auto">
            <div className="flex justify-between items-start border-b-2 border-emerald-900 pb-2 mb-4">
              <span className="font-bold text-lg">PRONTUÁRIO: {patient.id.toUpperCase()}</span>
              <button onClick={(e) => { e.stopPropagation(); setActiveDoc(null); }} className="hover:text-white">
                <X size={20} />
              </button>
            </div>
            <div className="space-y-6 text-sm leading-relaxed">
              <div>
                <span className="block text-emerald-700 font-bold mb-1 uppercase tracking-wider">Perfil do Paciente</span>
                <p className="text-white text-lg">{patient.age} anos, {patient.gender === 'M' ? 'Masculino' : 'Feminino'}</p>
              </div>
              <div>
                <span className="block text-emerald-700 font-bold mb-1 uppercase tracking-wider">Antecedentes</span>
                <p className="whitespace-pre-wrap text-emerald-100">{patient.history || "Sem antecedentes relatados."}</p>
              </div>
            </div>
          </div>,
          document.body
        )}
      </div>

      {/* Bottom Right - Papers Stack */}
      <div className="absolute bottom-4 right-4 flex gap-4 z-30 items-end pointer-events-auto">

        {/* Vital Signs Paper */}
        <div className="relative">
          <button
            onClick={() => setActiveDoc(activeDoc === 'VITALS' ? null : 'VITALS')}
            className={`w-32 h-20 bg-[#f7e7ce] border-2 border-slate-900 text-slate-900 shadow-[4px_4px_0px_rgba(0,0,0,1)] transform transition-transform ${activeDoc === 'VITALS' ? '-translate-y-4' : 'hover:-translate-y-2'} flex flex-col items-center justify-center rounded-sm`}
          >
            <Activity size={24} className="mb-1 opacity-70" />
            <span className="font-bold font-mono text-xs uppercase">Sinais Vitais</span>
          </button>

          {activeDoc === 'VITALS' && createPortal(
            <div className="absolute bottom-24 right-4 mb-2 w-[300px] bg-[#fffbf0] border-4 border-slate-900 p-6 shadow-2xl text-slate-900 font-serif z-[100] rotate-1 origin-bottom-right">
              <div className="border-b-4 border-slate-900 pb-2 mb-4 flex justify-between items-center">
                <h3 className="font-bold text-xl uppercase tracking-tighter">Observação</h3>
                <button onClick={(e) => { e.stopPropagation(); setActiveDoc(null); }} className="bg-red-500 text-white rounded-full p-1 hover:bg-red-600"><X size={14} /></button>
              </div>
              <div className="grid grid-cols-2 gap-y-4 gap-x-2 text-lg font-mono">
                <div className="border-b border-slate-300">
                  <span className="text-slate-500 text-xs block uppercase">PA (BP)</span>
                  <span className="font-bold">{patient.vitals.bp}</span>
                </div>
                <div className="border-b border-slate-300">
                  <span className="text-slate-500 text-xs block uppercase">FC (HR)</span>
                  <span className={`font-bold ${parseInt(patient.vitals.hr) > 100 ? 'text-red-600' : ''}`}>{patient.vitals.hr}</span>
                </div>
                <div className="border-b border-slate-300">
                  <span className="text-slate-500 text-xs block uppercase">FR (RR)</span>
                  <span className={`font-bold ${parseInt(patient.vitals.rr) > 20 ? 'text-red-600' : ''}`}>{patient.vitals.rr}</span>
                </div>
                <div className="border-b border-slate-300">
                  <span className="text-slate-500 text-xs block uppercase">Temp</span>
                  <span className="font-bold">{patient.vitals.temp}</span>
                </div>
                <div className="border-b border-slate-300 col-span-2">
                  <span className="text-slate-500 text-xs block uppercase">Saturação (SpO2)</span>
                  <span className={`font-bold ${parseInt(patient.vitals.sat) < 94 ? 'text-red-600' : ''}`}>{patient.vitals.sat}</span>
                </div>
                {patient.vitals.glucose && (
                  <div className="border-b border-slate-300 col-span-2">
                    <span className="text-slate-500 text-xs block uppercase">HGT (Glicemia)</span>
                    <span className="font-bold">{patient.vitals.glucose}</span>
                  </div>
                )}
              </div>
            </div>,
            document.body
          )}
        </div>

        {/* Exams Paper */}
        <div className="relative">
          <button
            onClick={() => setActiveDoc(activeDoc === 'EXAMS' ? null : 'EXAMS')}
            className={`w-32 h-20 bg-[#dbeafe] border-2 border-slate-900 text-slate-900 shadow-[4px_4px_0px_rgba(0,0,0,1)] transform transition-transform ${activeDoc === 'EXAMS' ? '-translate-y-4' : 'hover:-translate-y-2'} flex flex-col items-center justify-center rounded-sm`}
          >
            <FileText size={24} className="mb-1 opacity-70" />
            <span className="font-bold font-mono text-xs uppercase">Exames</span>
          </button>

          {activeDoc === 'EXAMS' && createPortal(
            <div className="absolute bottom-24 right-4 mb-2 w-[400px] bg-white border-4 border-slate-900 p-6 shadow-2xl text-slate-900 font-mono z-[100] -rotate-1 origin-bottom-right">
              <div className="border-b-4 border-slate-900 pb-2 mb-6 flex justify-between items-center">
                <div className="flex flex-col">
                  <h3 className="font-bold text-xl uppercase tracking-tighter">Resultados</h3>
                  <span className="text-[10px] text-slate-500 uppercase tracking-widest">Laboratório Central</span>
                </div>
                <button onClick={(e) => { e.stopPropagation(); setActiveDoc(null); }} className="bg-red-500 text-white rounded-full p-1 hover:bg-red-600"><X size={14} /></button>
              </div>

              <div className="space-y-6 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                <div className="bg-slate-50 p-3 rounded border border-slate-200">
                  <h4 className="font-bold text-xs uppercase text-slate-500 mb-1">Eletrocardiograma</h4>
                  <p className="text-sm font-bold text-slate-800">{patient.exams.ecg || "N/A"}</p>
                </div>

                <div className="bg-slate-50 p-3 rounded border border-slate-200">
                  <h4 className="font-bold text-xs uppercase text-slate-500 mb-1">Laboratório (Sangue)</h4>
                  {patient.exams.labs && patient.exams.labs.length > 0 ? (
                    <ul className="list-disc pl-4 text-sm font-medium space-y-1">
                      {patient.exams.labs.map((lab, i) => <li key={i}>{lab}</li>)}
                    </ul>
                  ) : <span className="text-sm italic text-slate-400">Sem resultados.</span>}
                </div>

                <div className="bg-slate-50 p-3 rounded border border-slate-200">
                  <h4 className="font-bold text-xs uppercase text-slate-500 mb-1">Imagem / Outros</h4>
                  {patient.exams.imaging || patient.exams.other ? (
                    <ul className="list-disc pl-4 text-sm font-medium space-y-1">
                      {patient.exams.imaging?.map((img, i) => <li key={`i-${i}`}>{img}</li>)}
                      {patient.exams.other?.map((oth, i) => <li key={`o-${i}`}>{oth}</li>)}
                    </ul>
                  ) : <span className="text-sm italic text-slate-400">Sem imagens.</span>}
                </div>
              </div>
            </div>,
            document.body
          )}
        </div>

      </div>
    </>
  );
};