import { env } from "@/shared/config/env";

export class HttpError extends Error {
  readonly status: number;

  constructor(status: number, message: string) {
    super(message);
    this.name = "HttpError";
    this.status = status;
  }
}

/** Wrapper fino sobre a Fetch API, tipado e com a URL base da API. */
export async function http<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${env.apiUrl}${path}`, {
    headers: { "Content-Type": "application/json", ...init?.headers },
    ...init,
  });

  if (!response.ok) {
    throw new HttpError(response.status, response.statusText);
  }

  return (await response.json()) as T;
}
