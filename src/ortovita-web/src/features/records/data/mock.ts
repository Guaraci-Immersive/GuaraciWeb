import type { Evolution } from "../types";

// Dados de demonstração (datas coerentes com "Últimas consultas" do dashboard).
// Serão substituídos pela API do prontuário.
export const mockEvolutions: Evolution[] = [
  {
    id: "e3",
    sessionDate: "2024-05-12T14:30",
    professional: "Dr. Rafael Souza",
    complaint: "Dor lombar leve ao final do dia, sem irradiação.",
    procedure: "Cinesioterapia de estabilização lombar, alongamento global e liberação miofascial.",
    outcome: "Melhora da amplitude de movimento e redução da dor (EVA 2/10).",
    notes: "Manter os exercícios domiciliares 3x por semana.",
    attachments: ["exame_lab.pdf"],
  },
  {
    id: "e2",
    sessionDate: "2024-05-08T10:00",
    professional: "Dr. Rafael Souza",
    complaint: "Dor lombar moderada, pior ao acordar (EVA 5/10).",
    procedure: "Terapia manual, mobilização lombar e exercícios de core.",
    outcome: "Paciente tolerou bem a conduta; redução parcial da rigidez matinal.",
    notes: "",
    attachments: [],
  },
  {
    id: "e1",
    sessionDate: "2024-05-01T16:45",
    professional: "Dr. Rafael Souza",
    complaint: "Dor lombar intensa há duas semanas (EVA 7/10), limitando atividades diárias.",
    procedure: "Avaliação funcional inicial, orientações posturais e eletroterapia analgésica.",
    outcome: "Avaliação concluída. Plano de tratamento definido para 8 sessões.",
    notes: "Paciente relata trabalho sentado por mais de 8 horas.",
    attachments: [],
  },
];
