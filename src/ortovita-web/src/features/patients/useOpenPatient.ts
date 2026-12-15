import { useNavigate } from "react-router-dom";
import { useSession } from "@/features/session/SessionContext";
import { toSessionPatient } from "./mappers";
import { usePatients } from "./PatientsContext";

/** Carrega os dados do paciente escolhido no Dashboard/Prontuário e navega até lá. */
export function useOpenPatient() {
  const navigate = useNavigate();
  const { selectPatient } = useSession();
  const { getPatient } = usePatients();

  return (patientId: string, destination: "/" | "/historico" = "/") => {
    const record = getPatient(patientId);
    if (!record) return false;

    selectPatient(toSessionPatient(record));
    navigate(destination);
    return true;
  };
}
