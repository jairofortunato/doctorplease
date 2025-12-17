import React, { useState, useEffect, useRef } from 'react';
import { GameState, PatientCase } from '../types';
import { Clock } from './Clock';
import { Documents } from './Documents';
import { FeedbackOverlay } from './FeedbackOverlay';
import { GAME_CONSTANTS, GAME_MINUTES_PER_SECOND } from '../constants';
import { MessageSquare, ArrowRight } from 'lucide-react';
import bgImage from '../bg.png';
import mesaImage from '../mesa.png';

interface GameInterfaceProps {
  gameState: GameState;
  onUpdateState: (newState: Partial<GameState>) => void;
  onEndDay: () => void;
}

export const GameInterface: React.FC<GameInterfaceProps> = ({ gameState, onUpdateState, onEndDay }) => {
  const [activeDoc, setActiveDoc] = useState<'HISTORY' | 'VITALS' | 'EXAMS' | null>(null);
  const [currentPatient, setCurrentPatient] = useState<PatientCase | null>(null);
  const [dialogText, setDialogText] = useState<string>('');
  const [displayedText, setDisplayedText] = useState<string>('');
  const [isBubbleVisible, setIsBubbleVisible] = useState<boolean>(false);
  const [dialogMode, setDialogMode] = useState<'TEXT' | 'QUESTIONS' | 'SOLVE'>('TEXT');
  const [feedbackData, setFeedbackData] = useState<{ isCorrect: boolean, option: string } | null>(null);

  // Timer Logic
  useEffect(() => {
    if (feedbackData) return; // Pause time during feedback

    const interval = setInterval(() => {
      onUpdateState({
        timeCurrent: gameState.timeCurrent + (GAME_MINUTES_PER_SECOND * (GAME_CONSTANTS.TICK_RATE_MS / 1000))
      });
    }, GAME_CONSTANTS.TICK_RATE_MS);

    return () => clearInterval(interval);
    return () => clearInterval(interval);
  }, [gameState.timeCurrent, onUpdateState, feedbackData]);

  // Typewriter Effect
  useEffect(() => {
    if (dialogMode !== 'TEXT') return;

    setDisplayedText('');
    let i = -1;
    const text = dialogText;

    const startTimeout = setTimeout(() => {
      const intervalId = setInterval(() => {
        i++;
        if (i < text.length) {
          setDisplayedText(prev => text.slice(0, i + 1));
        } else {
          clearInterval(intervalId);
        }
      }, 40);

      return () => clearInterval(intervalId);
    }, 300);

    return () => clearTimeout(startTimeout);
  }, [dialogText, dialogMode]);

  // Initialize patient
  useEffect(() => {
    if (gameState.queue.length > 0 && gameState.currentPatientIndex < gameState.queue.length) {
      const patient = gameState.queue[gameState.currentPatientIndex];
      if (currentPatient?.id !== patient.id) {
        setCurrentPatient(patient);
        setDialogText(patient.chiefComplaint);
        setIsBubbleVisible(false);
        setTimeout(() => setIsBubbleVisible(true), 100);
        setDialogMode('TEXT');
      }
    } else if (gameState.currentPatientIndex >= gameState.queue.length) {
      setCurrentPatient(null);
    }
  }, [gameState.currentPatientIndex, gameState.queue, currentPatient]);

  // Check end of day
  useEffect(() => {
    const minutesPassed = gameState.timeCurrent;
    const endMinutes = (GAME_CONSTANTS.END_HOUR - GAME_CONSTANTS.START_HOUR) * 60;

    if (minutesPassed >= endMinutes) {
      onEndDay();
    }
  }, [gameState.timeCurrent, onEndDay]);

  // Hide bubble when viewing docs
  useEffect(() => {
    if (activeDoc) {
      setIsBubbleVisible(false);
    }
  }, [activeDoc]);

  const handleAskQuestion = (qId: string) => {
    if (!currentPatient) return;
    const q = currentPatient.questions.find(quest => quest.id === qId);
    if (q) {
      setDialogText(`"${q.answerText}"`);
      setDialogMode('TEXT');
    }
  };

  const handleDecision = (optionIndex: number, optionText: string) => {
    if (!currentPatient) return;

    const isCorrect = optionIndex === currentPatient.correctOptionIndex;

    let moneyChange = isCorrect ? GAME_CONSTANTS.REWARD_CORRECT : -GAME_CONSTANTS.PENALTY_WRONG;
    let repChange = isCorrect ? 0 : -GAME_CONSTANTS.REPUTATION_PENALTY_MINOR;

    onUpdateState({
      money: gameState.money + moneyChange,
      reputation: Math.max(0, gameState.reputation + repChange),
      correctDiagnoses: isCorrect ? gameState.correctDiagnoses + 1 : gameState.correctDiagnoses,
      patientsProcessed: gameState.patientsProcessed + 1
    });
    setFeedbackData({ isCorrect, option: optionText });
    setDialogMode('TEXT');
  };

  const handleNextPatient = () => {
    setFeedbackData(null);
    setActiveDoc(null);
    setDialogText('');
    setDialogMode('TEXT');
    onUpdateState({
      currentPatientIndex: gameState.currentPatientIndex + 1
    });
  };

  if (!currentPatient && gameState.currentPatientIndex >= gameState.queue.length) {
    return (
      <div className="flex flex-col items-center justify-center h-screen bg-slate-200 text-slate-900 font-mono">
        <h1 className="text-4xl mb-4 font-bold">PLANTÃO FINALIZADO</h1>
        <p className="mb-8">Todos os pacientes da fila foram atendidos.</p>
        <button onClick={onEndDay} className="px-8 py-4 bg-slate-900 text-white hover:bg-slate-700 font-bold text-xl uppercase shadow-lg">
          Bater Ponto (Encerrar)
        </button>
      </div>
    )
  }

  return (
    <div
      className="relative w-full h-screen bg-cover bg-center bg-no-repeat overflow-hidden font-mono text-slate-900 selection:bg-yellow-200"
      style={{ backgroundImage: `url(${bgImage})` }}
    >


      {/* Table Layer (Mesa) */}
      <div
        className="absolute inset-0 pointer-events-none z-[5]"
        style={{
          backgroundImage: `url(${mesaImage})`,
          backgroundPosition: 'bottom center',
          backgroundSize: '100% auto',
          backgroundRepeat: 'no-repeat'
        }}
      />

      {/* --- TOP LEFT: WAITING QUEUE --- */}
      <div className="absolute top-4 left-4 w-64 bg-white border-4 border-slate-900 p-2 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] z-50">
        <h3 className="font-bold border-b-2 border-slate-900 mb-2 text-sm uppercase">Fila de Espera</h3>
        <ul className="space-y-1 text-sm">
          {gameState.queue.slice(gameState.currentPatientIndex, gameState.currentPatientIndex + 4).map((p, i) => (
            <li key={p.id} className={`flex items-center gap-2 ${i === 0 ? 'font-bold bg-yellow-100' : 'text-slate-500'}`}>
              <span className="w-4">{i + 1}.</span>
              <span>{p.name}</span>
              {i === 0 && <span className="ml-auto text-xs bg-slate-900 text-white px-1">ATUAL</span>}
            </li>
          ))}
          {gameState.queue.length - gameState.currentPatientIndex > 4 && (
            <li className="text-xs italic text-slate-400 pl-6">...mais {gameState.queue.length - gameState.currentPatientIndex - 4} na fila</li>
          )}
          {gameState.queue.length - gameState.currentPatientIndex === 0 && (
            <li className="text-xs italic text-slate-400">Fila vazia.</li>
          )}
        </ul>
      </div>

      {/* --- TOP RIGHT: TIME --- */}
      <div className="absolute top-4 right-4 flex flex-col items-end gap-4 z-50 w-80">

        {/* Time */}
        <Clock minutesFromStart={gameState.timeCurrent} />
      </div>

      {/* --- CENTER: PATIENT AVATAR (Centered) --- */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-1">


        {currentPatient && (
          <div
            onClick={() => {
              setIsBubbleVisible(!isBubbleVisible);
              if (!isBubbleVisible) setDialogMode('TEXT');
            }}
            className="w-[600px] h-[600px] -translate-y-4 transition-all duration-500 ease-out animate-in fade-in zoom-in-95 pointer-events-auto cursor-pointer hover:scale-105 active:scale-95"
            title="Clique para mostrar/ocultar fala"
          >
            <img
              src={currentPatient.customImage || `https://api.dicebear.com/9.x/micah/svg?seed=${currentPatient.avatarSeed}&backgroundColor=transparent`}
              alt="Patient Cartoon"
              className="w-full h-full object-contain drop-shadow-xl"
            />
          </div>
        )}
      </div>

      {/* --- SPEECH BUBBLE OVERLAY (Below char) --- */}
      <div className="absolute inset-x-0 bottom-36 flex flex-col items-center pointer-events-none z-20">
        {currentPatient && (
          <div className={`flex flex-col items-center transition-all duration-300 ${isBubbleVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'}`}>


            {/* The Bubble Itself */}
            <div className="bg-white border-4 border-black p-6 rounded-2xl max-w-2xl w-[600px] shadow-[8px_8px_0px_rgba(0,0,0,0.2)] pointer-events-auto min-h-[120px] flex items-center justify-center text-center z-50 mb-2 relative">
              {/* Speech Triangle */}
              <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[15px] border-l-transparent border-r-[15px] border-r-transparent border-b-[24px] border-b-black"></div>
              <div className="absolute -top-[18px] left-1/2 -translate-x-1/2 w-0 h-0 border-l-[11px] border-l-transparent border-r-[11px] border-r-transparent border-b-[20px] border-b-white"></div>

              {dialogMode === 'TEXT' ? (
                <p className="font-serif text-xl md:text-2xl font-medium text-slate-900 leading-snug min-h-[3rem]">
                  {displayedText}
                  <span className="animate-pulse">|</span>
                </p>
              ) : dialogMode === 'QUESTIONS' ? (
                <div className="w-full animate-in fade-in slide-in-from-bottom-2">
                  <h3 className="text-xs font-bold uppercase text-slate-400 mb-2">Selecione uma pergunta:</h3>
                  <div className="grid grid-cols-1 gap-2 max-h-[200px] overflow-y-auto p-1 custom-scrollbar">
                    {currentPatient.questions.map((q) => (
                      <button
                        key={q.id}
                        onClick={() => handleAskQuestion(q.id)}
                        className="w-full text-left p-3 border-2 border-slate-200 hover:border-slate-900 hover:bg-yellow-50 text-sm font-bold leading-tight transition-all group rounded"
                      >
                        <span className="text-slate-400 group-hover:text-slate-900 mr-2">➜</span>
                        {q.buttonText}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="w-full animate-in fade-in slide-in-from-bottom-2">
                  <h3 className="text-xs font-bold uppercase text-slate-400 mb-2">Diagnóstico:</h3>
                  <div className="grid grid-cols-1 gap-2 max-h-[200px] overflow-y-auto p-1 custom-scrollbar">
                    {currentPatient.options.map((opt, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleDecision(idx, opt)}
                        className="w-full text-left p-3 border-2 border-slate-200 hover:border-slate-900 hover:bg-green-50 text-sm font-bold leading-tight transition-all group rounded"
                      >
                        <span className="text-slate-400 group-hover:text-slate-900 mr-2">➜</span>
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Action Buttons Below Bubble */}
            <div className="flex flex-row gap-4 pointer-events-auto z-50 items-center justify-center mt-4">
              {dialogMode === 'TEXT' && (
                <>
                  <button
                    onClick={() => setDialogMode('QUESTIONS')}
                    className="bg-slate-900 text-white px-8 py-3 font-bold uppercase text-lg border-4 border-slate-900 hover:bg-slate-700 shadow-[4px_4px_0px_0px_rgba(0,0,0,0.2)] flex items-center gap-3 w-64 justify-center transition-transform active:scale-95"
                  >
                    <MessageSquare size={20} />
                    Perguntar
                  </button>
                  <button
                    onClick={() => setDialogMode('SOLVE')}
                    className="bg-red-600 text-white px-8 py-3 border-4 border-slate-900 shadow-[4px_4px_0px_0px_rgba(0,0,0,0.2)] font-bold text-lg uppercase tracking-wider hover:bg-red-500 w-64 flex items-center justify-center gap-3 transition-transform active:scale-95"
                  >
                    Solucionar
                  </button>
                </>
              )}
              {(dialogMode === 'QUESTIONS' || dialogMode === 'SOLVE') && (
                <button
                  onClick={() => setDialogMode('TEXT')}
                  className="bg-white text-slate-900 px-8 py-3 font-bold uppercase text-lg border-4 border-slate-900 hover:bg-slate-100 shadow-[4px_4px_0px_0px_rgba(0,0,0,0.2)] w-64 transition-transform active:scale-95"
                >
                  Cancelar
                </button>
              )}
            </div>
          </div>
        )}
      </div>



      {/* --- BOTTOM: DOCUMENTS (Fixed Position) --- */}
      <div className="absolute bottom-0 left-0 right-0 h-24 z-10 pointer-events-none">
        {/* Documents component handles the interactions */}
        <div className="pointer-events-auto w-full h-full">
          <Documents
            patient={currentPatient}
            activeDoc={activeDoc}
            setActiveDoc={setActiveDoc}
          />
        </div>
      </div>

      {/* --- FEEDBACK OVERLAY --- */}
      {
        feedbackData && currentPatient && (
          <FeedbackOverlay
            patient={currentPatient}
            isCorrect={feedbackData.isCorrect}
            selectedOption={feedbackData.option}
            onNext={handleNextPatient}
          />
        )
      }

    </div >
  );
};