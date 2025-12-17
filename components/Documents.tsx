import React from 'react';
import { PatientCase } from '../types';
import { Monitor, FileText, Activity, X } from 'lucide-react';
import { createPortal } from 'react-dom';
import computadorImage from '../computador.png';
import examesImage from '../exames.png';
import sinaisVitaisImage from '../sinaisvitais.png';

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
          <div className="fixed inset-0 bg-black/60 z-[100] flex items-center justify-center p-4" onClick={() => setActiveDoc(null)}>
            <div className="relative w-[900px] h-[700px] bg-white border-4 border-slate-900 p-8 font-mono text-slate-900 shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] overflow-y-auto" onClick={e => e.stopPropagation()}>
              <div className="flex justify-between items-start border-b-4 border-slate-900 pb-4 mb-6">
                <div className="flex flex-col">
                  <span className="font-bold text-4xl uppercase tracking-tighter">Prontuário</span>
                  <span className="text-sm text-slate-500 uppercase tracking-widest">ID: {patient.id.toUpperCase()}</span>
                </div>
                <button onClick={() => setActiveDoc(null)} className="bg-red-500 text-white rounded-full p-2 hover:bg-red-600 transition-colors border-2 border-slate-900 shadow-md">
                  <X size={24} />
                </button>
              </div>
              <div className="space-y-8 text-base leading-relaxed">
                <div className="bg-slate-50 p-6 border-2 border-slate-200">
                  <span className="block text-slate-500 font-bold mb-2 uppercase tracking-wider border-b-2 border-slate-200 pb-1">Perfil do Paciente</span>
                  <p className="text-slate-900 text-2xl font-bold">{patient.age} anos, {patient.gender === 'M' ? 'Masculino' : 'Feminino'}</p>
                </div>
                <div className="bg-slate-50 p-6 border-2 border-slate-200">
                  <span className="block text-slate-500 font-bold mb-2 uppercase tracking-wider border-b-2 border-slate-200 pb-1">Histórico & Antecedentes</span>
                  <p className="whitespace-pre-wrap text-slate-800 text-lg">{patient.history || "Sem antecedentes relatados."}</p>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
      </div>

      {/* Bottom Right - Papers Stack */}
      <div className="absolute bottom-4 right-4 flex gap-4 z-30 items-end pointer-events-auto">

        {/* Vital Signs Paper */}
        <div className="relative mb-12 -mr-32">
          <button
            onClick={() => setActiveDoc(activeDoc === 'VITALS' ? null : 'VITALS')}
            className="relative transition-transform active:scale-95 hover:scale-105"
          >
            <img
              src={sinaisVitaisImage}
              alt="Sinais Vitais"
              className="w-[400px] drop-shadow-lg filter hover:brightness-110 transition-all"
            />
          </button>

          {activeDoc === 'VITALS' && createPortal(
            <div className="fixed inset-0 bg-black/60 z-[100] flex items-center justify-center p-4" onClick={() => setActiveDoc(null)}>
              <div className="relative w-[800px] max-h-[90vh] bg-white border-4 border-slate-900 p-8 shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] text-slate-900 font-mono overflow-y-auto" onClick={e => e.stopPropagation()}>
                <div className="border-b-4 border-slate-900 pb-4 mb-8 flex justify-between items-center">
                  <h3 className="font-bold text-4xl uppercase tracking-tighter">Sinais Vitais</h3>
                  <button onClick={() => setActiveDoc(null)} className="bg-red-500 text-white rounded-full p-2 hover:bg-red-600 transition-colors border-2 border-slate-900 shadow-md">
                    <X size={24} />
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-8 text-xl font-mono">
                  <div className="bg-slate-50 p-4 border-2 border-slate-200">
                    <span className="text-slate-500 text-sm block uppercase font-bold mb-1">PA (Pressão Arterial)</span>
                    <span className="font-bold text-4xl">{patient.vitals.bp}</span>
                  </div>
                  <div className="bg-slate-50 p-4 border-2 border-slate-200">
                    <span className="text-slate-500 text-sm block uppercase font-bold mb-1">FC (Frequência Cardíaca)</span>
                    <span className={`font-bold text-4xl ${parseInt(patient.vitals.hr) > 100 ? 'text-red-600' : ''}`}>{patient.vitals.hr} <span className="text-base text-slate-400">bpm</span></span>
                  </div>
                  <div className="bg-slate-50 p-4 border-2 border-slate-200">
                    <span className="text-slate-500 text-sm block uppercase font-bold mb-1">FR (Frequência Respiratória)</span>
                    <span className={`font-bold text-4xl ${parseInt(patient.vitals.rr) > 20 ? 'text-red-600' : ''}`}>{patient.vitals.rr} <span className="text-base text-slate-400">irpm</span></span>
                  </div>
                  <div className="bg-slate-50 p-4 border-2 border-slate-200">
                    <span className="text-slate-500 text-sm block uppercase font-bold mb-1">Temperatura</span>
                    <span className="font-bold text-4xl">{patient.vitals.temp}</span>
                  </div>
                  <div className="bg-slate-50 p-4 border-2 border-slate-200 col-span-2">
                    <span className="text-slate-500 text-sm block uppercase font-bold mb-1">Saturação (SpO2)</span>
                    <span className={`font-bold text-4xl ${parseInt(patient.vitals.sat) < 94 ? 'text-red-600' : ''}`}>{patient.vitals.sat}</span>
                  </div>
                  {patient.vitals.glucose && (
                    <div className="bg-slate-50 p-4 border-2 border-slate-200 col-span-2">
                      <span className="text-slate-500 text-sm block uppercase font-bold mb-1">HGT (Glicemia)</span>
                      <span className="font-bold text-4xl">{patient.vitals.glucose}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>,
            document.body
          )}
        </div>

        {/* Exams Paper */}
        <div className="relative mr-16">
          <button
            onClick={() => setActiveDoc(activeDoc === 'EXAMS' ? null : 'EXAMS')}
            className="relative transition-transform active:scale-95 hover:scale-105"
          >
            <img
              src={examesImage}
              alt="Exames"
              className="w-[400px] drop-shadow-lg filter hover:brightness-110 transition-all"
            />
          </button>

          {activeDoc === 'EXAMS' && createPortal(
            <div className="fixed inset-0 bg-black/60 z-[100] flex items-center justify-center p-4" onClick={() => setActiveDoc(null)}>
              <div className="relative w-[800px] h-[700px] bg-white border-4 border-slate-900 p-8 shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] text-slate-900 font-mono overflow-y-auto" onClick={e => e.stopPropagation()}>
                <div className="border-b-4 border-slate-900 pb-4 mb-8 flex justify-between items-center">
                  <div className="flex flex-col">
                    <h3 className="font-bold text-2xl uppercase tracking-tighter">Resultados de Exames</h3>
                    <span className="text-xs text-slate-500 uppercase tracking-widest">Laboratório Central</span>
                  </div>
                  <button onClick={() => setActiveDoc(null)} className="bg-red-500 text-white rounded-full p-2 hover:bg-red-600 transition-colors border-2 border-slate-900 shadow-md">
                    <X size={24} />
                  </button>
                </div>

                <div className="space-y-8">
                  <div className="bg-slate-50 p-6 rounded border-2 border-slate-200">
                    <h4 className="font-bold text-sm uppercase text-slate-500 mb-2">Eletrocardiograma</h4>
                    <p className="text-xl font-bold text-slate-800">{patient.exams.ecg || "N/A"}</p>
                  </div>

                  <div className="bg-slate-50 p-6 rounded border-2 border-slate-200">
                    <h4 className="font-bold text-sm uppercase text-slate-500 mb-2">Laboratório (Sangue)</h4>
                    {patient.exams.labs && patient.exams.labs.length > 0 ? (
                      <ul className="list-disc pl-5 text-lg font-medium space-y-2">
                        {patient.exams.labs.map((lab, i) => <li key={i}>{lab}</li>)}
                      </ul>
                    ) : <span className="text-lg italic text-slate-400">Sem resultados.</span>}
                  </div>

                  <div className="bg-slate-50 p-6 rounded border-2 border-slate-200">
                    <h4 className="font-bold text-sm uppercase text-slate-500 mb-2">Imagem / Outros</h4>
                    {patient.exams.imaging || patient.exams.other ? (
                      <ul className="list-disc pl-5 text-lg font-medium space-y-2">
                        {patient.exams.imaging?.map((img, i) => <li key={`i-${i}`}>{img}</li>)}
                        {patient.exams.other?.map((oth, i) => <li key={`o-${i}`}>{oth}</li>)}
                      </ul>
                    ) : <span className="text-lg italic text-slate-400">Sem imagens.</span>}
                  </div>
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