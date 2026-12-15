import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { mockPatient } from "@/features/dashboard/data/mock";
import { LiveSession } from "@/features/live/services/LiveSession";
import { getPatientsByPhysio } from "@/features/patients/services/patientsApi";
import type { Patient } from "./types";

interface SessionContextValue {
  /** Paciente exibido no card "Dados do paciente". */
  patient: Patient;
  /** Texto do header (nome, ou aviso de carregamento/erro). */
  headerPatientName: string;
  /** true enquanto há uma sessão de transmissão em andamento. */
  liveActive: boolean;
  stream: MediaStream | null;
  /**
   * Inicia a transmissão do paciente (WebRTC + sinalização). Retorna false se falhar.
   * FRONT-03: o campo "ID do Paciente" saiu do cabeçalho, então hoje nenhuma tela chama
   * esta função. Definir com produto/backend como a sessão passa a ser iniciada.
   */
  joinSession: (patientId: string) => Promise<boolean>;
  /** Atualiza o resumo clínico (bio) do paciente. Por enquanto só em memória, até existir endpoint. */
  updatePatientBio: (bio: string) => void;
  /** Define o paciente exibido no Dashboard/Prontuário (usado por "Meus Pacientes" e pela Agenda). */
  selectPatient: (patient: Patient) => void;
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
  const [liveActive, setLiveActive] = useState(false);
  const [stream, setStream] = useState<MediaStream | null>(null);

  const live = useRef<LiveSession | null>(null);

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

  const selectPatient = useCallback((selected: Patient) => {
    setPatient(selected);
    setHeaderPatientName(selected.name);
  }, []);

  const updatePatientBio = useCallback((bio: string) => {
    setPatient((current) => ({ ...current, bio }));
  }, []);

  const resetLive = useCallback(() => {
    live.current?.stop();
    live.current = null;
    setStream(null);
    setLiveActive(false);
  }, []);

  // Encerra a transmissão ao sair da aplicação
  useEffect(() => () => live.current?.stop(), []);

  const joinSession = useCallback(
    async (patientId: string) => {
      const id = patientId.trim();
      if (!id) return false;

      resetLive();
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
        console.log("Tópico de sinalização:", transmission.topicoSignaling);
        return true;
      } catch (error) {
        resetLive();
        console.error("Não foi possível iniciar a transmissão:", error);
        return false;
      }
    },
    [resetLive],
  );

  const value = useMemo(
    () => ({ patient, headerPatientName, liveActive, stream, joinSession, updatePatientBio, selectPatient }),
    [patient, headerPatientName, liveActive, stream, joinSession, updatePatientBio, selectPatient],
  );

  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useSession(): SessionContextValue {
  const context = useContext(SessionContext);
  if (!context) throw new Error("useSession deve ser usado dentro de <SessionProvider>");
  return context;
}
