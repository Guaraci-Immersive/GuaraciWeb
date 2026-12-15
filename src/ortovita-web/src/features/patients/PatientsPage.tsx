import { useMemo, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { calcAge, formatPhone, getInitials, normalize } from "./format";
import { usePatients } from "./PatientsContext";
import { useOpenPatient } from "./useOpenPatient";
import "./patients.css";

interface LocationState {
  createdId?: string;
  createdName?: string;
}

/** Meus Pacientes: listagem com busca e acesso ao Dashboard/Prontuário do paciente. */
export function PatientsPage() {
  const { patients } = usePatients();
  const openPatient = useOpenPatient();
  const state = (useLocation().state ?? {}) as LocationState;
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    const term = normalize(query.trim());
    const digits = query.replace(/\D/g, "");
    if (!term) return patients;

    return patients.filter(
      (patient) =>
        normalize(patient.name).includes(term) ||
        normalize(patient.city).includes(term) ||
        normalize(patient.email).includes(term) ||
        (digits.length > 0 && patient.phone.includes(digits)),
    );
  }, [patients, query]);

  return (
    <div className="patients-page">
      <section className="card patients" aria-labelledby="patients-title">
        <div className="patients__header">
          <div>
            <h1 className="card__title" id="patients-title">
              Meus pacientes
            </h1>
            <p className="patients__count" role="status" aria-live="polite">
              {results.length} {results.length === 1 ? "paciente" : "pacientes"}
              {query.trim() && ` encontrado${results.length === 1 ? "" : "s"}`}
            </p>
          </div>

          <Link to="/pacientes/novo" className="patients__button">
            + Adicionar paciente
          </Link>
        </div>

        {state.createdName && (
          <p className="patients__notice" role="status">
            Paciente <strong>{state.createdName}</strong> cadastrado com sucesso.
          </p>
        )}

        <div className="patients__search">
          <label htmlFor="patient-search" className="sr-only">
            Buscar paciente
          </label>
          <input
            id="patient-search"
            type="search"
            className="patients__search-input"
            placeholder="Buscar por nome, telefone, e-mail ou cidade"
            autoComplete="off"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </div>

        {results.length === 0 ? (
          <p className="patients__empty">
            Nenhum paciente encontrado para “{query.trim()}”.{" "}
            <button type="button" className="patients__link" onClick={() => setQuery("")}>
              Limpar busca
            </button>
          </p>
        ) : (
          <ul className="patient-list">
            {results.map((patient) => {
              const age = calcAge(patient.birthDate);
              const isNew = patient.id === state.createdId;

              return (
                <li className={`patient-row${isNew ? " patient-row--new" : ""}`} key={patient.id}>
                  <div className="patient-row__avatar" aria-hidden="true">
                    {getInitials(patient.name)}
                  </div>

                  <div className="patient-row__main">
                    <strong className="patient-row__name">
                      {patient.name}
                      {isNew && <span className="patient-row__badge">Novo</span>}
                    </strong>
                    <span className="patient-row__meta">
                      {[age !== null ? `${age} anos` : null, patient.sex].filter(Boolean).join(", ")}
                    </span>
                  </div>

                  <div className="patient-row__contact">
                    <span>{patient.phone ? formatPhone(patient.phone) : "—"}</span>
                    <span className="patient-row__meta">{patient.city || "—"}</span>
                  </div>

                  <div className="patient-row__actions">
                    <button
                      type="button"
                      className="patients__button"
                      onClick={() => openPatient(patient.id, "/")}
                      aria-label={`Abrir dashboard de ${patient.name}`}
                    >
                      Dashboard
                    </button>
                    <button
                      type="button"
                      className="patients__button patients__button--secondary"
                      onClick={() => openPatient(patient.id, "/historico")}
                      aria-label={`Abrir prontuário de ${patient.name}`}
                    >
                      Prontuário
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </div>
  );
}
