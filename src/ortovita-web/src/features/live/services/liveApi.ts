import { http } from "@/shared/services/http";

export interface Transmission {
  topicoSignaling?: string;
  [key: string]: unknown;
}

/** POST /live/{id}/entrar */
export function enterTransmission(patientId: string) {
  return http<Transmission>(`/live/${patientId}/entrar`, { method: "POST" });
}
