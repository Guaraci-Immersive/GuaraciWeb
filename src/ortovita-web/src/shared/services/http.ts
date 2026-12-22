import { env } from "@/shared/config/env";
import { readSession } from "./authSession";

export class HttpError extends Error {
  readonly status: number;

  constructor(status: number, message: string) {
    super(message);
    this.name = "HttpError";
    this.status = status;
  }
}

let unauthorizedHandler: (() => void) | null = null;

/** O AuthProvider registra aqui o que fazer quando a API responde 401 (sessão expirada/inválida). */
export function setUnauthorizedHandler(handler: (() => void) | null): void {
  unauthorizedHandler = handler;
}

/**
 * Wrapper sobre a Fetch API. Usa VITE_API_URL, envia o token da sessão (se houver)
 * e responde JSON quando o content-type for JSON; caso contrário, texto.
 */
export async function http<T>(path: string, init: RequestInit = {}): Promise<T> {
  if (!env.apiUrl) throw new Error("VITE_API_URL não configurada.");

  const token = readSession()?.token;

  const response = await fetch(`${env.apiUrl}${path}`, {
    ...init,
    credentials: env.apiWithCredentials ? "include" : init.credentials,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...init.headers,
    },
  });

  if (response.status === 401) unauthorizedHandler?.();

  if (!response.ok) {
    const body = await response.text().catch(() => "");
    throw new HttpError(response.status, body || `Erro HTTP: ${response.status}`);
  }

  const contentType = response.headers.get("content-type") ?? "";
  return (contentType.includes("application/json") ? response.json() : response.text()) as Promise<T>;
}
