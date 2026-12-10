import { useState, type FormEvent } from "react";
import { useSession } from "@/features/session/SessionContext";
import "./Header.css";

export function Header() {
  const { patient, status, joinSession } = useSession();
  const [patientId, setPatientId] = useState("");

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    void joinSession(patientId);
  }

  return (
    <header className="header">
      <div className="header__patient">
        <span className="header__patient-label">Paciente:</span>
        <strong className="header__patient-name" id="current-patient-name">
          {patient.name}
        </strong>
      </div>

      <form className="session-form" id="session-form" onSubmit={handleSubmit}>
        <label htmlFor="patient-id" className="session-form__label">
          ID do Paciente
        </label>

        <input
          type="text"
          id="patient-id"
          name="patient-id"
          className="session-form__input"
          placeholder="Digite o ID único do paciente"
          inputMode="numeric"
          autoComplete="off"
          value={patientId}
          onChange={(event) => setPatientId(event.target.value)}
        />

        <button type="submit" className="session-form__button">
          Entrar na sessão
        </button>

        <p
          className={`session-form__status${status.kind === "error" ? " session-form__status--error" : ""}`}
          id="session-status"
          aria-live="polite"
        >
          {status.message}
        </p>
      </form>

      <div className="header__actions">
        <button type="button" className="header__action" aria-label="Notificações">
          <img src="/assets/icons/notificacao.png" alt="" aria-hidden="true" />
        </button>
        <button type="button" className="header__action" aria-label="Configurações">
          <img src="/assets/icons/config.png" alt="" aria-hidden="true" />
        </button>
      </div>
    </header>
  );
}
