export interface Question {
  id: string;
  buttonText: string;
  answerText: string;
  unlocksQuestions?: string[]; // IDs of questions this unlocks
}

export interface ExamResults {
  labs?: string[];
  imaging?: string[];
  ecg?: string;
  other?: string[];
}

export interface VitalSigns {
  bp: string; // Blood Pressure
  hr: string; // Heart Rate
  rr: string; // Respiratory Rate
  temp: string; // Temperature
  sat: string; // SpO2
  glucose?: string;
}

export interface PatientCase {
  id: string;
  difficulty: 1 | 2 | 3;
  name: string;
  age: number;
  gender: 'M' | 'F';
  avatarSeed: string; // For picsum or distinct visuals
  customImage?: string; // Optional custom image path

  // Initial presentation
  chiefComplaint: string;

  // Information sources
  history: string; // Background info
  vitals: VitalSigns;
  exams: ExamResults;

  // Dialog system
  questions: Question[];

  // Gameplay choices
  options: string[];
  correctOptionIndex: number;

  // Educational feedback
  diagnosis: string;
  explanation: string; // Why X is right and Y is wrong
  keyFindings: string[]; // List of specific clues (e.g. "Elevated Troponin", "ST elevation")
}

export type GamePhase = 'MENU' | 'PLAYING' | 'FEEDBACK' | 'SUMMARY';

export interface GameState {
  day: number;
  money: number;
  reputation: number; // 0-100
  timeCurrent: number; // Minutes from 07:00 (0 = 7:00)
  patientsProcessed: number;
  correctDiagnoses: number;
  queue: PatientCase[];
  currentPatientIndex: number;
}