import type { PatientRecord } from "../types";

// Dados de demonstração. Serão substituídos pela API do backend.
export const mockPatients: PatientRecord[] = [
  { id: "1", name: "Carlos Lima", birthDate: "1989-01-01", sex: "Masculino", phone: "11987654321", email: "carlos.lima@email.com", city: "São Paulo - SP", notes: "" },
  { id: "2", name: "Ana Beatriz Moura", birthDate: "1978-06-14", sex: "Feminino", phone: "84991234567", email: "ana.moura@email.com", city: "Natal - RN", notes: "Pós-operatório de joelho direito. Em fase de ganho de amplitude de movimento." },
  { id: "3", name: "João Pedro Alves", birthDate: "2001-11-30", sex: "Masculino", phone: "84988776655", email: "", city: "Parnamirim - RN", notes: "Lesão de ombro durante prática de esporte." },
  { id: "4", name: "Maria das Graças Silva", birthDate: "1954-03-22", sex: "Feminino", phone: "8432125544", email: "", city: "Natal - RN", notes: "Reabilitação funcional, histórico de osteoartrose." },
  { id: "5", name: "Rafaela Nunes", birthDate: "1995-09-08", sex: "Feminino", phone: "84999887766", email: "rafaela.nunes@email.com", city: "Natal - RN", notes: "" },
  { id: "6", name: "Tiago Fernandes", birthDate: "1983-12-02", sex: "Masculino", phone: "84997001122", email: "tiago.f@email.com", city: "São Gonçalo do Amarante - RN", notes: "Dor cervical relacionada a trabalho em escritório." },
  { id: "7", name: "Luciana Prado", birthDate: "1969-05-19", sex: "Feminino", phone: "84996554433", email: "", city: "Natal - RN", notes: "" },
  { id: "8", name: "Henrique Dantas", birthDate: "2008-02-27", sex: "Masculino", phone: "84995443322", email: "", city: "Macaíba - RN", notes: "Reabilitação de tornozelo (entorse grau II)." },
];
