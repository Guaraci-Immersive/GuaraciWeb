import { useState } from "react";
import type { Note } from "./types";
import { mockConsultations, mockNotes, mockTimeline } from "./data/mock";

/** Dados do dashboard. Hoje vêm de mocks; trocar por chamadas à API aqui. */
export function useDashboardData() {
  const [notes, setNotes] = useState<Note[]>(mockNotes);

  function addNote(text: string) {
    const trimmed = text.trim();
    if (!trimmed) return;

    const now = new Date();
    const time = now.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
    setNotes((current) => [...current, { id: crypto.randomUUID(), time, text: trimmed }]);
  }

  return { consultations: mockConsultations, timeline: mockTimeline, notes, addNote };
}
