/**
 * Sessão autenticada do profissional, guardada em sessionStorage (sobrevive ao recarregar
 * a página, some ao fechar a aba). Fica em `shared` porque o cliente HTTP também a consulta.
 *
 * Mecanismo no backend: a confirmar (token no corpo do login ou cookie de sessão do Spring Security).
 * Os dois são suportados: se o login devolver um token, ele vai em `Authorization: Bearer`;
 * se for cookie, ative VITE_API_WITH_CREDENTIALS.
 */
export interface AuthSession {
  email: string;
  token?: string;
}

const KEY = "ortovita.auth";
/** Chave legada usada para carregar os pacientes do fisioterapeuta (SessionContext). */
const PHYSIO_EMAIL_KEY = "fisioEmail";

export function readSession(): AuthSession | null {
  try {
    const raw = sessionStorage.getItem(KEY);
    if (!raw) return null;

    const parsed = JSON.parse(raw) as Partial<AuthSession>;
    return typeof parsed.email === "string" && parsed.email
      ? { email: parsed.email, token: typeof parsed.token === "string" ? parsed.token : undefined }
      : null;
  } catch {
    return null;
  }
}

export function writeSession(session: AuthSession): void {
  try {
    sessionStorage.setItem(KEY, JSON.stringify(session));
    localStorage.setItem(PHYSIO_EMAIL_KEY, session.email);
  } catch {
    // armazenamento bloqueado: a sessão vale só em memória (estado do AuthProvider)
  }
}

export function clearSession(): void {
  try {
    sessionStorage.removeItem(KEY);
    localStorage.removeItem(PHYSIO_EMAIL_KEY);
  } catch {
    // nada a limpar
  }
}
