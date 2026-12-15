import { useRef, useState, type FormEvent, type ReactNode } from "react";
import { Link, useNavigate } from "react-router-dom";
import { formatPhone, todayIso } from "./format";
import { usePatients } from "./PatientsContext";
import { SEX_OPTIONS, type PatientErrors, type PatientInput } from "./types";
import "./patients.css";

const EMPTY: PatientInput = { name: "", birthDate: "", sex: "", phone: "", email: "", city: "", notes: "" };
const NOTES_MAX = 500;

function validate(values: PatientInput): PatientErrors {
  const errors: PatientErrors = {};

  if (values.name.trim().length < 3) errors.name = "Informe o nome completo do paciente.";

  if (!values.birthDate) {
    errors.birthDate = "Informe a data de nascimento.";
  } else if (values.birthDate > todayIso()) {
    errors.birthDate = "A data de nascimento não pode ser futura.";
  } else if (values.birthDate < "1900-01-01") {
    errors.birthDate = "Data de nascimento inválida.";
  }

  if (!values.sex) errors.sex = "Selecione o sexo.";

  if (values.phone.length < 10) errors.phone = "Informe um telefone com DDD (10 ou 11 dígitos).";

  if (values.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) {
    errors.email = "Informe um e-mail válido.";
  }

  if (!values.city.trim()) errors.city = "Informe a cidade.";

  return errors;
}

/** Cadastro de paciente: dados pessoais e clínicos iniciais, com validação visual. */
export function AddPatientPage() {
  const { addPatient } = usePatients();
  const navigate = useNavigate();
  const [values, setValues] = useState<PatientInput>(EMPTY);
  const [errors, setErrors] = useState<PatientErrors>({});
  const formRef = useRef<HTMLFormElement>(null);

  function setField<K extends keyof PatientInput>(field: K, value: PatientInput[K]) {
    setValues((current) => ({ ...current, [field]: value }));
    if (field in errors) setErrors((current) => ({ ...current, [field]: undefined }));
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault();

    const found = validate(values);
    setErrors(found);

    if (Object.keys(found).length > 0) {
      requestAnimationFrame(() => formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus());
      return;
    }

    const record = addPatient({
      ...values,
      name: values.name.trim(),
      email: values.email.trim(),
      city: values.city.trim(),
      notes: values.notes.trim(),
    });

    navigate("/pacientes", { state: { createdId: record.id, createdName: record.name } });
  }

  return (
    <div className="patients-page">
      <section className="card patients" aria-labelledby="add-patient-title">
        <div className="patients__header">
          <div>
            <h1 className="card__title" id="add-patient-title">
              Adicionar paciente
            </h1>
            <p className="patients__count">Campos com * são obrigatórios.</p>
          </div>
        </div>

        <form className="patient-form" ref={formRef} onSubmit={handleSubmit} noValidate>
          <fieldset className="patient-form__group">
            <legend className="patient-form__legend">Dados pessoais</legend>

            <Field id="pf-name" label="Nome completo" required error={errors.name} wide>
              <input
                id="pf-name"
                className="patient-form__control"
                type="text"
                autoComplete="off"
                value={values.name}
                onChange={(event) => setField("name", event.target.value)}
                aria-invalid={errors.name ? true : undefined}
                aria-describedby={errors.name ? "pf-name-error" : undefined}
              />
            </Field>

            <Field id="pf-birth" label="Data de nascimento" required error={errors.birthDate}>
              <input
                id="pf-birth"
                className="patient-form__control"
                type="date"
                min="1900-01-01"
                max={todayIso()}
                value={values.birthDate}
                onChange={(event) => setField("birthDate", event.target.value)}
                aria-invalid={errors.birthDate ? true : undefined}
                aria-describedby={errors.birthDate ? "pf-birth-error" : undefined}
              />
            </Field>

            <Field id="pf-sex" label="Sexo" required error={errors.sex}>
              <select
                id="pf-sex"
                className="patient-form__control"
                value={values.sex}
                onChange={(event) => setField("sex", event.target.value as PatientInput["sex"])}
                aria-invalid={errors.sex ? true : undefined}
                aria-describedby={errors.sex ? "pf-sex-error" : undefined}
              >
                <option value="">Selecione</option>
                {SEX_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </Field>

            <Field id="pf-phone" label="Telefone" required error={errors.phone}>
              <input
                id="pf-phone"
                className="patient-form__control"
                type="tel"
                inputMode="numeric"
                placeholder="(84) 99999-9999"
                autoComplete="off"
                value={formatPhone(values.phone)}
                onChange={(event) => setField("phone", event.target.value.replace(/\D/g, "").slice(0, 11))}
                aria-invalid={errors.phone ? true : undefined}
                aria-describedby={errors.phone ? "pf-phone-error" : undefined}
              />
            </Field>

            <Field id="pf-email" label="E-mail" error={errors.email} optional>
              <input
                id="pf-email"
                className="patient-form__control"
                type="email"
                autoComplete="off"
                value={values.email}
                onChange={(event) => setField("email", event.target.value)}
                aria-invalid={errors.email ? true : undefined}
                aria-describedby={errors.email ? "pf-email-error" : undefined}
              />
            </Field>

            <Field id="pf-city" label="Cidade" required error={errors.city}>
              <input
                id="pf-city"
                className="patient-form__control"
                type="text"
                placeholder="Ex.: Natal - RN"
                autoComplete="off"
                value={values.city}
                onChange={(event) => setField("city", event.target.value)}
                aria-invalid={errors.city ? true : undefined}
                aria-describedby={errors.city ? "pf-city-error" : undefined}
              />
            </Field>
          </fieldset>

          <fieldset className="patient-form__group">
            <legend className="patient-form__legend">Dados clínicos iniciais</legend>

            <Field id="pf-notes" label="Observações iniciais" optional wide>
              <textarea
                id="pf-notes"
                className="patient-form__control patient-form__control--textarea"
                rows={4}
                maxLength={NOTES_MAX}
                placeholder="Queixa principal, diagnóstico, restrições, alergias..."
                value={values.notes}
                onChange={(event) => setField("notes", event.target.value)}
              />
              <p className="patient-form__hint">
                {values.notes.length}/{NOTES_MAX}. Aparece como “Resumo clínico” no Dashboard.
              </p>
            </Field>
          </fieldset>

          <div className="patient-form__footer">
            <Link to="/pacientes" className="patients__button patients__button--secondary">
              Cancelar
            </Link>
            <button type="submit" className="patients__button">
              Cadastrar paciente
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}

function Field({
  id,
  label,
  required,
  optional,
  error,
  wide,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  optional?: boolean;
  error?: string;
  wide?: boolean;
  children: ReactNode;
}) {
  return (
    <div className={`patient-form__field${wide ? " patient-form__field--wide" : ""}`}>
      <label htmlFor={id} className="patient-form__label">
        {label}{" "}
        {required && (
          <span className="patient-form__required" aria-hidden="true">
            *
          </span>
        )}
        {optional && <span className="patient-form__optional">(opcional)</span>}
      </label>
      {children}
      {error && (
        <p className="patient-form__error" id={`${id}-error`}>
          {error}
        </p>
      )}
    </div>
  );
}
