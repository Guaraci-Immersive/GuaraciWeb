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
  insurance: { provider: string; plan: string; cardNumber: string };
}

export type SessionStatus =
  | { kind: "idle"; message: "" }
  | { kind: "info"; message: string }
  | { kind: "error"; message: string };
