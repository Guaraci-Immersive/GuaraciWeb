import { http } from "@/shared/services/http";

/** POST /login */
export function loginFisio(email: string, senha: string) {
  return http<unknown>("/login", {
    method: "POST",
    body: JSON.stringify({ email, senha }),
  });
}
