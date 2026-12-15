import { useCallback, useState } from "react";
import { useProfile } from "@/features/profile/ProfileContext";
import { mockEvolutions } from "./data/mock";
import type { Evolution, EvolutionInput } from "./types";

/** Mais recente primeiro. O formato AAAA-MM-DDTHH:mm ordena corretamente como texto. */
function sortNewestFirst(list: Evolution[]): Evolution[] {
  return [...list].sort((a, b) => b.sessionDate.localeCompare(a.sessionDate));
}

/** Evoluções do prontuário. Hoje em memória; trocar por chamadas à API aqui. */
export function useEvolutions() {
  const { profile } = useProfile();
  const [evolutions, setEvolutions] = useState<Evolution[]>(() => sortNewestFirst(mockEvolutions));

  const addEvolution = useCallback((input: EvolutionInput) => {
    const evolution: Evolution = {
      ...input,
      id: crypto.randomUUID?.() ?? String(Date.now()),
      professional: profile.name,
    };
    setEvolutions((current) => sortNewestFirst([evolution, ...current]));
  }, [profile.name]);

  return { evolutions, addEvolution };
}
