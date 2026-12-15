import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import { mockPatients } from "./data/mock";
import type { PatientInput, PatientRecord, Sex } from "./types";

interface PatientsContextValue {
  patients: PatientRecord[];
  getPatient: (id: string) => PatientRecord | undefined;
  /** Cadastra um paciente. Por enquanto só em memória, até o contrato da API ser definido. */
  addPatient: (input: PatientInput) => PatientRecord;
}

const PatientsContext = createContext<PatientsContextValue | null>(null);

const byName = (a: PatientRecord, b: PatientRecord) => a.name.localeCompare(b.name, "pt-BR");

export function PatientsProvider({ children }: { children: ReactNode }) {
  // TODO: carregar de GET /{email}/meus-pacientes (hoje a API só devolve id e nome).
  const [patients, setPatients] = useState<PatientRecord[]>(() => [...mockPatients].sort(byName));

  const getPatient = useCallback((id: string) => patients.find((patient) => patient.id === id), [patients]);

  const addPatient = useCallback((input: PatientInput) => {
    const record: PatientRecord = {
      ...input,
      sex: input.sex as Sex,
      id: crypto.randomUUID?.() ?? String(Date.now()),
    };
    // TODO: POST /cadastrar (registerPatient) quando o payload for validado.
    setPatients((current) => [...current, record].sort(byName));
    return record;
  }, []);

  const value = useMemo(() => ({ patients, getPatient, addPatient }), [patients, getPatient, addPatient]);

  return <PatientsContext.Provider value={value}>{children}</PatientsContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function usePatients(): PatientsContextValue {
  const context = useContext(PatientsContext);
  if (!context) throw new Error("usePatients deve ser usado dentro de <PatientsProvider>");
  return context;
}
