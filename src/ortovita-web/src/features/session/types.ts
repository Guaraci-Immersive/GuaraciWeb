export interface Patient {
  id: string;
  name: string;
  initials: string;
  age: number;
  gender: string;
  birthDate: string;
  phone: string;
  email: string;
  city: string;
  /** Resumo clínico (bio). Vazio quando o paciente ainda não tem histórico/resumo. */
  bio: string;
  insurance: { provider: string; plan: string; cardNumber: string };
}
