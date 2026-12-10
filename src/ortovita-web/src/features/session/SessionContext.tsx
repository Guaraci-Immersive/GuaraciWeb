import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import type { Patient, SessionStatus } from "./types";
import { mockPatient } from "@/features/dashboard/data/mock";

interface SessionContextValue {
  patient: Patient;
  status: SessionStatus;
  /** Valida o ID e inicia a sessão do paciente. */
  joinSession: (patientId: string) => Promise<void>;
}

const SessionContext = createContext<SessionContextValue | null>(null);

export function SessionProvider({ children }: { children: ReactNode }) {
  const [patient] = useState<Patient>(mockPatient);
  const [status, setStatus] = useState<SessionStatus>({ kind: "idle", message: "" });

  const joinSession = useCallback(async (patientId: string) => {
    const id = patientId.trim();

    if (!id) {
      setStatus({ kind: "error", message: "Informe o ID do paciente." });
      return;
    }

    if (!/^\d+$/.test(id)) {
      setStatus({ kind: "error", message: "O ID deve conter apenas números." });
      return;
    }

    // TODO: buscar o paciente na API e abrir a sinalização WebRTC
    // (features/live/services/signalingClient.ts) quando o contrato estiver definido.
    setStatus({ kind: "info", message: "Integração com a API ainda não conectada." });
  }, []);

  const value = useMemo(() => ({ patient, status, joinSession }), [patient, status, joinSession]);

  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useSession(): SessionContextValue {
  const context = useContext(SessionContext);
  if (!context) throw new Error("useSession deve ser usado dentro de <SessionProvider>");
  return context;
}
