import { PatientCase } from '../types';

export const CASE_DB: PatientCase[] = [
  {
    id: 'c1',
    difficulty: 1,
    name: 'João Silva',
    age: 55,
    gender: 'M',
    avatarSeed: 'john',
    customImage: '/Joao.png',
    chiefComplaint: "Doutor, estou com um peso no peito desde o café da manhã. Não passa de jeito nenhum.",
    history: "HAS, DM2, Tabagista (20 maços-ano). Pai faleceu de IM aos 50 anos.\nMedicamentos: Metformina, Lisinopril (admite má adesão).",
    vitals: {
      bp: "150/92",
      hr: "98",
      rr: "18",
      temp: "37.0°C",
      sat: "96% AA",
      glucose: "180 mg/dL"
    },
    exams: {
      ecg: "Ritmo sinusal com supradesnivelamento do segmento ST em DII, DIII, aVF.",
      labs: ["Troponina I: <0.01 (aguardando repetição)"],
      imaging: ["RX Tórax: Campos limpos"]
    },
    questions: [
      {
        id: 'q1',
        buttonText: "A dor irradia para algum lugar?",
        answerText: "Sim, na verdade. Desce um pouco pelo meu braço esquerdo. Isso é ruim?",
        unlocksQuestions: ['q2']
      },
      {
        id: 'q2',
        buttonText: "Sente náuseas ou suor frio?",
        answerText: "Comecei a suar frio assim que a dor começou. Senti vontade de vomitar."
      },
      {
        id: 'q3',
        buttonText: "Comeu algo apimentado?",
        answerText: "Só torrada e café. Olha doutor, não é azia. Eu conheço azia."
      }
    ],
    options: [
      "Prescrever Omeprazol e alta (Suspeita de DRGE)",
      "Internar para observação e troponinas seriadas (Investigação de IAMSST)",
      "Ativar Hemodinâmica imediatamente (Protocolo de IAM com Supra)",
      "Encaminhar ao cardiologista para teste ergométrico"
    ],
    correctOptionIndex: 2,
    diagnosis: "IAM com Supradesnivelamento de ST (Inferior)",
    explanation: "O ECG mostra supradesnivelamento de ST em DII, DIII e aVF, diagnóstico de IAM de parede inferior. Embora as troponinas estejam negativas (provavelmente muito cedo), as alterações no ECG exigem terapia de reperfusão imediata (Cateterismo). Esperar troponinas causa perda irreversível de músculo cardíaco.",
    keyFindings: ["Supra de ST em II, III, aVF", "Irradiação para braço esquerdo", "Sudorese/Diaforese", "Fatores de risco (Tabagismo, DM, HAS)"]
  },
  {
    id: 'c2',
    difficulty: 1,
    name: 'Sara Santos',
    age: 24,
    gender: 'F',
    avatarSeed: 'sarah',
    customImage: '/Sara.png',
    chiefComplaint: "Minha cabeça está explodindo, a pior dor da minha vida. Começou há 20 minutos de repente, como um raio.",
    history: "Nenhum. Sem medicamentos. Sem alergias.\nSocial: Álcool ocasionalmente.",
    vitals: {
      bp: "110/70",
      hr: "80",
      rr: "14",
      temp: "36.8°C",
      sat: "99%",
    },
    exams: {
      labs: ["Hemograma: Normal", "Bioquímica: Normal"],
      other: ["Exame Neuro: Rigidez de nuca leve. Sem déficits focais."]
    },
    questions: [
      {
        id: 'q1',
        buttonText: "Teve enxaquecas antes?",
        answerText: "Tenho dores de cabeça quando estresso, mas nada assim. Pareceu que levei uma tacada de beisebol na nuca."
      },
      {
        id: 'q2',
        buttonText: "Sensibilidade à luz?",
        answerText: "Sim, essas luzes estão me matando. Pode diminuir?"
      },
      {
        id: 'q3',
        buttonText: "Tomou algo para dor?",
        answerText: "Tomei dois ibuprofenos, não fez nem cócegas."
      }
    ],
    options: [
      "Administrar Cetorolaco e alta",
      "TC de Crânio sem contraste imediatamente (Descartar HSA)",
      "Ressonância Magnética com contraste (Descartar Tumor)",
      "Iniciar antibióticos IV (Descartar Meningite)"
    ],
    correctOptionIndex: 1,
    diagnosis: "Hemorragia Subaracnoidea (HSA)",
    explanation: "O início súbito ou 'em trovoada' (pior dor da vida, intensidade máxima em segundos) é a marca registrada de aneurisma roto (HSA). É uma emergência neurocirúrgica. TC sem contraste é o exame inicial para detectar sangue agudo. Enxaquecas são graduais; HSA é instantânea.",
    keyFindings: ["Cefaleia em trovoada", "Rigidez de nuca (meningismo)", "Fotofobia", "Paciente jovem sem histórico"]
  },
  {
    id: 'c3',
    difficulty: 2,
    name: 'Roberto Melo',
    age: 72,
    gender: 'M',
    avatarSeed: 'robert',
    customImage: '/roberto.png',
    chiefComplaint: "Tenho me sentido muito fraco há alguns dias. E minhas fezes parecem pretas.",
    history: "Fibrilação Atrial, Osteoartrite.\nMedicações: Varfarina, Ibuprofeno (diário para dor no joelho).",
    vitals: {
      bp: "90/60",
      hr: "115",
      rr: "20",
      temp: "36.5°C",
      sat: "95%"
    },
    exams: {
      labs: ["Hgb: 6.8 g/dL (Basal 13.0)", "INR: 4.2"],
      other: ["Toque Retal: Positivo para melena (fezes pretas tipo piche)"]
    },
    questions: [
      {
        id: 'q1',
        buttonText: "Há quanto tempo toma Ibuprofeno?",
        answerText: "Umas 3 semanas. Meus joelhos estão incomodando com esse tempo úmido."
      },
      {
        id: 'q2',
        buttonText: "Tem dor abdominal?",
        answerText: "Um pouco de queimação na boca do estômago, principalmente à noite."
      }
    ],
    options: [
      "Agendar colonoscopia ambulatorial",
      "Dar suplemento de ferro oral e alta",
      "Fluidos IV imediatos, reversão de Varfarina, Transfusão, Consultar Gastro",
      "Iniciar antibióticos para diarreia infecciosa"
    ],
    correctOptionIndex: 2,
    diagnosis: "Hemorragia Digestiva Alta com Instabilidade",
    explanation: "O paciente está em choque hemorrágico (Hipotenso, Taquicárdico) devido a HDA (Melena). A causa provável é úlcera por AINEs exacerbada por anticoagulação supraterapêutica (INR 4.2). Precisa de ressuscitação volêmica imediata e endoscopia, não tratamento ambulatorial.",
    keyFindings: ["Hipotensão e Taquicardia (Choque)", "Melena", "Hgb 6.8 (Anemia severa)", "Uso de AINEs + Varfarina"]
  },
  {
    id: 'c4',
    difficulty: 2,
    name: 'Emília Costa',
    age: 7,
    gender: 'F',
    avatarSeed: 'emily',
    customImage: '/Emilia.png',
    chiefComplaint: "Mãe: Ela está respirando muito rápido e chiando desde que brincou no parque.",
    history: "Asma intermitente leve. \nMeds: Bombinha de Salbutamol se necessário.",
    vitals: {
      bp: "100/60",
      hr: "130",
      rr: "38",
      temp: "37.1°C",
      sat: "88% AA"
    },
    exams: {
      other: ["Ausculta Pulmonar: Sibilos difusos, retrações subcostais.", "Geral: Falando frases de 1-2 palavras."]
    },
    questions: [
      {
        id: 'q1',
        buttonText: "Usou a bombinha?",
        answerText: "Mãe: Usamos 4 vezes em casa, mas não ajudou nada. Por isso viemos correndo."
      },
      {
        id: 'q2',
        buttonText: "Esteve doente recentemente?",
        answerText: "Mãe: Só um nariz escorrendo ontem, nada demais."
      }
    ],
    options: [
      "Nebulização com Salbutamol + Ipratrópio e Corticoide Oral imediatamente",
      "Prescrever antibióticos para pneumonia",
      "Dar xarope para tosse e alta",
      "Intubar imediatamente"
    ],
    correctOptionIndex: 0,
    diagnosis: "Exacerbação Grave de Asma (Status Asthmaticus)",
    explanation: "Saturação baixa (88%), taquipneia (FR 38) e retrações indicam ataque grave não responsivo a medicação domiciliar. Primeira linha é nebulização contínua (dupla) e corticoides sistêmicos. Intubação é último recurso se fatigar, mas o manejo clínico vem primeiro.",
    keyFindings: ["SpO2 88%", "Retrações/Tiragem", "Falha do broncodilatador domiciliar", "Taquipneia"]
  }
];