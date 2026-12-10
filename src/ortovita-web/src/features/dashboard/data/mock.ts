import type { Patient } from "@/features/session/types";
import type { Consultation, Note, TimelineEvent } from "../types";

// Dados de demonstração (os mesmos da tela estática anterior).
// Serão substituídos pela resposta da API do backend.

export const mockPatient: Patient = {
  id: "1",
  name: "Carlos Lima",
  initials: "CL",
  age: 35,
  gender: "Masculino",
  birthDate: "01/01/1989",
  phone: "(11) 98765-4321",
  email: "carlos.lima@email.com",
  city: "São Paulo - SP",
  bio:
    "Dor lombar mecânica há cerca de 5 semanas, em tratamento fisioterapêutico (3 sessões realizadas). " +
    "Boa resposta à cinesioterapia e à terapia manual, com redução da dor de 7/10 para 2/10 (EVA). " +
    "Trabalha sentado por mais de 8 horas por dia; mantém exercícios domiciliares 3x por semana. " +
    "Retorno previsto para 15/06.",
  insurance: { provider: "Saúde Vida", plan: "Premium", cardNumber: "123456789" },
};

export const mockConsultations: Consultation[] = [
  { id: "c3", dateTime: "12/05/2024 - 14:30", type: "Consulta de retorno", status: "Realizada" },
  { id: "c2", dateTime: "08/05/2024 - 10:00", type: "Consulta inicial", status: "Realizada" },
  { id: "c1", dateTime: "01/05/2024 - 16:45", type: "Consulta de retorno", status: "Realizada" },
];

export const mockTimeline: TimelineEvent[] = [
  { id: "t1", time: "14:30", kind: "success", label: "Paciente entrou na sala" },
  { id: "t2", time: "14:31", kind: "primary", label: "Início da consulta" },
  {
    id: "t3",
    time: "14:35",
    kind: "icon",
    icon: "↗",
    label: "Arquivo compartilhado:",
    highlight: "exame_lab.pdf",
    downloadable: true,
  },
  { id: "t4", time: "14:40", kind: "icon", icon: "◇", label: "Prescrição enviada" },
  { id: "t5", time: "14:45", kind: "icon", icon: "⚑", label: "Consulta finalizada" },
];

export const mockNotes: Note[] = [
  { id: "n1", time: "14:35", text: "Paciente relatou melhora dos sintomas." },
  { id: "n2", time: "14:40", text: "Orientado a manter medicação por mais 30 dias." },
  { id: "n3", time: "14:45", text: "Retorno agendado para 15/06." },
];
