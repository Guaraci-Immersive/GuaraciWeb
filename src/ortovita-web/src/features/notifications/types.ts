export type NotificationKind = "appointment" | "patient" | "system";

export interface AppNotification {
  id: string;
  kind: NotificationKind;
  title: string;
  message: string;
  /** ISO 8601 */
  createdAt: string;
  read: boolean;
  /** Rota relacionada (abre ao clicar). */
  link?: string;
}

export const KIND_LABEL: Record<NotificationKind, string> = {
  appointment: "Consulta",
  patient: "Paciente",
  system: "Sistema",
};
