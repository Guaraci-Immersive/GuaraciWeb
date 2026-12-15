import type { PatientRecord } from "@/features/patients/types";
import { addDays, startOfWeek, toDateTime } from "./dates";
import type { Appointment, AppointmentStatus } from "./types";

// Dados de demonstração: agendamentos distribuídos na semana anterior, atual e seguinte,
// sempre relativos a hoje para a tela nunca abrir vazia. Substituir pela API da agenda.
// [semana (-1, 0, 1), dia (0 = segunda), hora, minuto, índice do paciente, tipo]
const TEMPLATE: Array<[number, number, number, number, number, string]> = [
  [-1, 1, 9, 0, 1, "Consulta de retorno"],
  [-1, 3, 15, 30, 2, "Avaliação inicial"],
  [0, 0, 8, 30, 0, "Consulta de retorno"],
  [0, 0, 10, 0, 3, "Reabilitação funcional"],
  [0, 1, 9, 0, 1, "Consulta de retorno"],
  [0, 1, 14, 30, 4, "Avaliação inicial"],
  [0, 2, 8, 0, 5, "Consulta de retorno"],
  [0, 2, 11, 0, 2, "Fisioterapia ortopédica"],
  [0, 2, 16, 0, 7, "Reabilitação de tornozelo"],
  [0, 3, 10, 30, 6, "Consulta de retorno"],
  [0, 3, 15, 0, 3, "Reabilitação funcional"],
  [0, 4, 9, 30, 0, "Consulta de retorno"],
  [0, 4, 13, 30, 5, "Fisioterapia postural"],
  [0, 5, 9, 0, 4, "Consulta de retorno"],
  [1, 0, 9, 0, 1, "Consulta de retorno"],
  [1, 1, 14, 0, 7, "Reabilitação de tornozelo"],
  [1, 3, 10, 0, 2, "Fisioterapia ortopédica"],
];

export function buildMockAppointments(patients: PatientRecord[], now = new Date()): Appointment[] {
  const monday = startOfWeek(now);
  const nowKey = toDateTime(now, now.getHours(), now.getMinutes());

  return TEMPLATE.flatMap(([week, day, hour, minute, patientIndex, type], index) => {
    const patient = patients[patientIndex];
    if (!patient) return [];

    const dateTime = toDateTime(addDays(monday, week * 7 + day), hour, minute);
    const past = dateTime < nowKey;

    let status: AppointmentStatus = past ? "done" : index % 2 === 0 ? "confirmed" : "scheduled";
    if (index === 3 || index === 12) status = "cancelled"; // exemplos de cancelamento

    return [{ id: `a${index}`, patientId: patient.id, patientName: patient.name, dateTime, type, status }];
  });
}
