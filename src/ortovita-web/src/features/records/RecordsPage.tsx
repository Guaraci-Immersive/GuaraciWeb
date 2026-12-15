import { useEffect, useRef, useState } from "react";
import { useProfile } from "@/features/profile/ProfileContext";
import { useSession } from "@/features/session/SessionContext";
import { EvolutionDialog } from "./components/EvolutionDialog";
import { EvolutionTimeline } from "./components/EvolutionTimeline";
import { useEvolutions } from "./hooks";
import type { EvolutionInput } from "./types";
import "./RecordsPage.css";

const NOTICE_TIMEOUT_MS = 4000;

/** Prontuário médico e evolução (menu: Histórico). */
export function RecordsPage() {
  const { patient } = useSession();
  const { profile } = useProfile();
  const { evolutions, addEvolution } = useEvolutions();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [notice, setNotice] = useState("");
  const noticeTimer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(noticeTimer.current), []);

  function handleSubmit(input: EvolutionInput) {
    addEvolution(input);
    setDialogOpen(false);

    setNotice("Evolução registrada.");
    window.clearTimeout(noticeTimer.current);
    noticeTimer.current = window.setTimeout(() => setNotice(""), NOTICE_TIMEOUT_MS);
  }

  return (
    <div className="records-page">
      <section className="card records" aria-labelledby="records-title">
        <div className="records__header">
          <div className="records__heading">
            <h1 className="card__title" id="records-title">
              Prontuário e evolução
            </h1>
            <p className="records__patient">
              Paciente: <strong>{patient.name}</strong>
            </p>
          </div>

          <div className="records__actions">
            <span className="records__notice" role="status" aria-live="polite">
              {notice}
            </span>
            <button type="button" className="records__button" onClick={() => setDialogOpen(true)}>
              + Nova evolução
            </button>
          </div>
        </div>

        <EvolutionTimeline evolutions={evolutions} />
      </section>

      <EvolutionDialog
        open={dialogOpen}
        professional={profile.name}
        onClose={() => setDialogOpen(false)}
        onSubmit={handleSubmit}
      />
    </div>
  );
}
