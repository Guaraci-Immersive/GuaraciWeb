// Dados de demonstração do profissional logado.
// Serão substituídos pelos dados do login (loginFisio).
export type Council = "CREFITO" | "CRM";
export type Availability = "online" | "busy" | "offline";

export interface Profile {
  name: string;
  /** Conselho profissional. Público principal: fisioterapeutas (CREFITO). Confirmar com a gestão. */
  council: Council;
  /** Número do registro (ex.: 12345/SP). */
  registration: string;
  email: string;
  /** Foto (data URL já reduzida) ou null para o ícone padrão. */
  photo: string | null;
  availability: Availability;
}

export const defaultProfile: Profile = {
  name: "Dr. Rafael Souza",
  council: "CREFITO",
  registration: "12345/SP",
  email: "rafael.souza@email.com",
  photo: null,
  availability: "online",
};

export const AVAILABILITY_LABEL: Record<Availability, string> = {
  online: "Online",
  busy: "Ocupado",
  offline: "Offline",
};

export const COUNCILS: Council[] = ["CREFITO", "CRM"];
