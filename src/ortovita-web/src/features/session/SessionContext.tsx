import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { mockPatient } from "@/features/dashboard/data/mock";
import { LiveSession } from "@/features/live/services/LiveSession";
import { getPatientsByPhysio } from "@/features/patients/services/patientsApi";
import type { Patient, SessionStatus } from "./types";

const ERROR_TIMEOUT_MS = 5000;
const IDLE: SessionStatus = { kind: "idle", message: "" };

interface SessionContextValue {
  /** Paciente exibido no card "Dados do paciente". */
  patient: Patient;
  /** Texto do header (nome, ou aviso de carregamento/erro). */
  headerPatientName: string;
  patientId: string;
  setPatientId: (value: string) => void;
  status: SessionStatus;
  busy: boolean;
  /** true enquanto há uma sessão de transmissão em andamento. */
  liveActive: boolean;
  stream: MediaStream | null;
  joinSession: () => Promise<void>;
}

const SessionContext = createContext<SessionContextValue | null>(null);

function getInitials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]!.toUpperCase())
    .join("");
}

/** Lê o e-mail do fisioterapeuta (?email=... na URL, guardado no localStorage). */
function resolvePhysioEmail(): string | null {
  try {
    const fromQuery = new URLSearchParams(window.location.search).get("email");
    if (fromQuery) localStorage.setItem("fisioEmail", fromQuery);
    return localStorage.getItem("fisioEmail");
  } catch {
    return null;
  }
}

export function SessionProvider({ children }: { children: ReactNode }) {
  const [patient, setPatient] = useState<Patient>(mockPatient);
  const [headerPatientName, setHeaderPatientName] = useState(mockPatient.name);
  const [patientId, setPatientIdState] = useState("");
  const [status, setStatus] = useState<SessionStatus>(IDLE);
  const [busy, setBusy] = useState(false);
  const [liveActive, setLiveActive] = useState(false);
  const [stream, setStream] = useState<MediaStream | null>(null);

  const statusTimer = useRef<number | undefined>(undefined);
  const live = useRef<LiveSession | null>(null);

  const showStatus = useCallback((message: string, isError = false) => {
    window.clearTimeout(statusTimer.current);

    if (!message) {
      setStatus(IDLE);
      return;
    }

    setStatus({ kind: isError ? "error" : "info", message });

    // Erros somem sozinhos para não poluir o header
    if (isError) {
      statusTimer.current = window.setTimeout(() => setStatus(IDLE), ERROR_TIMEOUT_MS);
    }
  }, []);

  /** Só aceita dígitos; ao digitar, a mensagem anterior deixa de fazer sentido. */
  const setPatientId = useCallback(
    (value: string) => {
      setPatientIdState(value.replace(/\D/g, ""));
      showStatus("");
    },
    [showStatus],
  );

  // Carrega o primeiro paciente do fisioterapeuta (js/patient.js)
  useEffect(() => {
    const email = resolvePhysioEmail();
    if (!email) return;

    let cancelled = false;

    getPatientsByPhysio(email)
      .then((patients) => {
        if (cancelled) return;

        const first = Array.isArray(patients) ? patients[0] : null;
        if (!first) {
          setHeaderPatientName("Nenhum paciente encontrado");
          return;
        }

        const name = first.name || first.nome || mockPatient.name;
        const id = first.id ?? first.pacienteId;

        setHeaderPatientName(name);
        setPatient({ ...mockPatient, name, initials: getInitials(name), id: id !== undefined ? String(id) : mockPatient.id });
        if (id !== undefined) setPatientIdState(String(id));
      })
      .catch((error) => {
        if (cancelled) return;
        setHeaderPatientName("Não foi possível carregar o paciente");
        console.error("Não foi possível carregar os pacientes:", error);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const resetLive = useCallback(() => {
    live.current?.stop();
    live.current = null;
    setStream(null);
    setLiveActive(false);
  }, []);

  // Encerra a transmissão ao sair da aplicação
  useEffect(() => () => live.current?.stop(), []);

  const joinSession = useCallback(async () => {
    const id = patientId.trim();

    if (!id) {
      showStatus("Informe o ID do paciente.", true);
      return;
    }

    resetLive();
    setBusy(true);
    showStatus("Iniciando transmissão...");
    setLiveActive(true);

    const session = new LiveSession(id, {
      onStream: setStream,
      onClosed: () => {
        if (live.current === session) resetLive();
      },
    });
    live.current = session;

    try {
      const transmission = await session.start();
      showStatus("Sessão iniciada. Aguardando conexão do dispositivo.");
      console.log("Tópico de sinalização:", transmission.topicoSignaling);
    } catch (error) {
      resetLive();
      showStatus("Não foi possível iniciar a sessão. Verifique o ID e a API.", true);
      console.error("Não foi possível iniciar a transmissão:", error);
    } finally {
      setBusy(false);
    }
  }, [patientId, resetLive, showStatus]);

  const value = useMemo(
    () => ({ patient, headerPatientName, patientId, setPatientId, status, busy, liveActive, stream, joinSession }),
    [patient, headerPatientName, patientId, setPatientId, status, busy, liveActive, stream, joinSession],
  );

  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useSession(): SessionContextValue {
  const context = useContext(SessionContext);
  if (!context) throw new Error("useSession deve ser usado dentro de <SessionProvider>");
  return context;
}
