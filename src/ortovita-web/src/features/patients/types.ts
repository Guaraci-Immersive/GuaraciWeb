/**
 * Cadastro de paciente (FRONT-F06).
 * Campos = os do card: nome, nascimento, sexo, telefone, e-mail, cidade e observações iniciais.
 * Validar com backend/produto o contrato oficial (POST /cadastrar) antes de integrar.
 */
export const SEX_OPTIONS = ["Feminino", "Masculino", "Outro", "Prefiro não informar"] as const;
export type Sex = (typeof SEX_OPTIONS)[number];

export interface PatientInput {
  name: string;
  /** AAAA-MM-DD */
  birthDate: string;
  sex: Sex | "";
  /** Somente dígitos (DDD + número). */
  phone: string;
  email: string;
  city: string;
  /** Observações clínicas iniciais (aparecem como "Resumo clínico" no Dashboard). */
  notes: string;
}

export interface PatientRecord extends Omit<PatientInput, "sex"> {
  id: string;
  sex: Sex;
}

export type PatientErrors = Partial<Record<"name" | "birthDate" | "sex" | "phone" | "email" | "city", string>>;
