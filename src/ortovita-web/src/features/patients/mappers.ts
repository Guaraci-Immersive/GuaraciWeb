import type { Patient } from "@/features/session/types";
import { calcAge, formatBirthDate, formatPhone, getInitials } from "./format";
import type { PatientRecord } from "./types";

/** Converte o cadastro para o formato exibido no Dashboard (card "Dados do paciente"). */
export function toSessionPatient(record: PatientRecord): Patient {
  return {
    id: record.id,
    name: record.name,
    initials: getInitials(record.name),
    age: calcAge(record.birthDate) ?? 0,
    gender: record.sex,
    birthDate: formatBirthDate(record.birthDate),
    phone: record.phone ? formatPhone(record.phone) : "—",
    email: record.email || "—",
    city: record.city || "—",
    bio: record.notes,
    // O cadastro desta etapa não coleta convênio.
    insurance: { provider: "Não informado", plan: "—", cardNumber: "—" },
  };
}
