import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { loginFisio } from "@/features/profile/services/authApi";
import { env } from "@/shared/config/env";
import { clearSession, readSession, writeSession, type AuthSession } from "@/shared/services/authSession";
import { HttpError, setUnauthorizedHandler } from "@/shared/services/http";

interface AuthContextValue {
  session: AuthSession | null;
  isAuthenticated: boolean;
  /** Autentica no backend (POST /login). Lança Error com mensagem pronta para exibir. */
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

/** O backend pode devolver o token em campos diferentes (a confirmar com o time de backend). */
function extractToken(result: unknown): string | undefined {
  if (!result || typeof result !== "object") return undefined;

  const data = result as Record<string, unknown>;
  for (const key of ["token", "accessToken", "access_token", "jwt"]) {
    if (typeof data[key] === "string" && data[key]) return data[key] as string;
  }
  return undefined;
}

function toLoginError(error: unknown): Error {
  if (error instanceof HttpError) {
    return new Error(
      error.status >= 400 && error.status < 500
        ? "E-mail ou senha inválidos."
        : "O servidor não respondeu corretamente. Tente novamente em instantes.",
    );
  }
  if (error instanceof TypeError) return new Error("Não foi possível conectar ao servidor.");
  return error instanceof Error ? error : new Error("Não foi possível entrar.");
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<AuthSession | null>(() =>
    readSession() ?? (env.authBypass ? { email: "dev@exemplo.com" } : null),
  );

  const logout = useCallback(() => {
    clearSession();
    setSession(null);
  }, []);

  // 401 em qualquer chamada da API = sessão inválida: encerra e a guarda leva ao login
  useEffect(() => {
    setUnauthorizedHandler(logout);
    return () => setUnauthorizedHandler(null);
  }, [logout]);

  const login = useCallback(async (email: string, password: string) => {
    try {
      const result = await loginFisio(email, password);
      const next: AuthSession = { email, token: extractToken(result) };
      writeSession(next);
      setSession(next);
    } catch (error) {
      throw toLoginError(error);
    }
  }, []);

  const value = useMemo(() => ({ session, isAuthenticated: session !== null, login, logout }), [session, login, logout]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth deve ser usado dentro de <AuthProvider>");
  return context;
}
