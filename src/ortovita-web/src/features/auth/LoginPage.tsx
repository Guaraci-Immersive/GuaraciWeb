import { useState, type FormEvent } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { brand } from "@/shared/config/brand";
import { useAuth } from "./AuthContext";
import "./login.css";

/** Rota pública. Depois de entrar, volta para a página que o usuário tentou abrir (ou para o início). */
export function LoginPage() {
  const { isAuthenticated, login } = useAuth();
  const from = (useLocation().state as { from?: string } | null)?.from ?? "/";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  if (isAuthenticated) return <Navigate to={from} replace />;

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();

    if (!email.trim() || !password) {
      setError("Informe o e-mail e a senha.");
      return;
    }

    setBusy(true);
    setError("");

    try {
      await login(email.trim(), password);
      // a mudança de sessão redireciona sozinha (Navigate acima)
    } catch (failure) {
      setError(failure instanceof Error ? failure.message : "Não foi possível entrar.");
      setBusy(false);
    }
  }

  return (
    <main className="auth-page">
      <form className="auth-card card" onSubmit={handleSubmit} noValidate>
        <img className="auth-card__logo" src={brand.logo} alt={brand.clinicName} />

        <h1 className="auth-card__title">Entrar</h1>
        <p className="auth-card__subtitle">Acesse com o e-mail e a senha do profissional.</p>

        <div className="auth-card__field">
          <label htmlFor="login-email" className="auth-card__label">
            E-mail
          </label>
          <input
            id="login-email"
            className="auth-card__control"
            type="email"
            autoComplete="username"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            aria-invalid={error ? true : undefined}
          />
        </div>

        <div className="auth-card__field">
          <label htmlFor="login-password" className="auth-card__label">
            Senha
          </label>
          <input
            id="login-password"
            className="auth-card__control"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            aria-invalid={error ? true : undefined}
          />
        </div>

        <p className="auth-card__error" role="alert">
          {error}
        </p>

        <button type="submit" className="auth-card__button" disabled={busy}>
          {busy ? "Entrando..." : "Entrar"}
        </button>
      </form>
    </main>
  );
}
