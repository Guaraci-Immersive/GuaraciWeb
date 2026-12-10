import { http } from "@/shared/services/http";

/** Formato retornado pela API (os campos variam: name/nome, id/pacienteId). */
export interface ApiPatient {
  id?: number | string;
  pacienteId?: number | string;
  name?: string;
  nome?: string;
}

/** GET /{email}/meus-pacientes */
export function getPatientsByPhysio(physioEmail: string) {
  return http<ApiPatient[]>(`/${encodeURIComponent(physioEmail)}/meus-pacientes`);
}

/** POST /cadastrar */
export function registerPatient(patientData: Record<string, unknown>) {
  return http<unknown>("/cadastrar", {
    method: "POST",
    body: JSON.stringify(patientData),
  });
}
