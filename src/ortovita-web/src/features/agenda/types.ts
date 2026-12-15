export type AppointmentStatus = "scheduled" | "confirmed" | "done" | "cancelled";

export interface Appointment {
  id: string;
  patientId: string;
  patientName: string;
  /** AAAA-MM-DDTHH:mm (horário local) */
  dateTime: string;
  type: string;
  status: AppointmentStatus;
}

export const STATUS_LABEL: Record<AppointmentStatus, string> = {
  scheduled: "Agendada",
  confirmed: "Confirmada",
  done: "Realizada",
  cancelled: "Cancelada",
};
