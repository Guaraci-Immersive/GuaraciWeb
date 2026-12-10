/**
 * Ficha de evolução fisioterapêutica.
 *
 * ATENÇÃO: os campos abaixo são uma proposta inicial (FRONT-F05).
 * Validar com backend/produto quais campos compõem a ficha oficial.
 */
export interface EvolutionInput {
  /** Data e hora da sessão, no formato do <input type="datetime-local"> (AAAA-MM-DDTHH:mm). */
  sessionDate: string;
  /** Queixa atual do paciente. */
  complaint: string;
  /** Conduta aplicada na sessão. */
  procedure: string;
  /** Evolução observada. */
  outcome: string;
  /** Observações adicionais (opcional). */
  notes: string;
  /** Nomes dos arquivos anexados (opcional). Upload real depende do backend. */
  attachments: string[];
}

export interface Evolution extends EvolutionInput {
  id: string;
  /** Profissional responsável pelo registro. */
  professional: string;
}

export type EvolutionErrors = Partial<Record<"sessionDate" | "complaint" | "procedure" | "outcome", string>>;
