import { useEffect, useRef, useState, type FormEvent } from "react";
import { formatSessionDate, nowForInput } from "../format";
import type { EvolutionErrors, EvolutionInput } from "../types";

interface EvolutionDialogProps {
  open: boolean;
  professional: string;
  onClose: () => void;
  onSubmit: (input: EvolutionInput) => void;
}

/** Modal (<dialog> nativo: foco preso, Esc fecha). O formulário só existe enquanto aberto, então reinicia a cada abertura. */
export function EvolutionDialog({ open, professional, onClose, onSubmit }: EvolutionDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      className="evolution-dialog"
      aria-labelledby="evolution-dialog-title"
      onClose={onClose}
      onClick={(event) => {
        // clique no fundo escurecido (fora do conteúdo) fecha o modal
        if (event.target === event.currentTarget) onClose();
      }}
    >
      {open && <EvolutionForm professional={professional} onCancel={onClose} onSubmit={onSubmit} />}
    </dialog>
  );
}

function validate(values: EvolutionInput): EvolutionErrors {
  const errors: EvolutionErrors = {};

  if (!values.sessionDate) {
    errors.sessionDate = "Informe a data e a hora da sessão.";
  } else if (values.sessionDate > nowForInput()) {
    errors.sessionDate = "A data da sessão não pode ser futura.";
  }

  if (!values.complaint.trim()) errors.complaint = "Descreva a queixa atual.";
  if (!values.procedure.trim()) errors.procedure = "Descreva a conduta aplicada.";
  if (!values.outcome.trim()) errors.outcome = "Descreva a evolução observada.";

  return errors;
}

function EvolutionForm({
  professional,
  onCancel,
  onSubmit,
}: {
  professional: string;
  onCancel: () => void;
  onSubmit: (input: EvolutionInput) => void;
}) {
  const [values, setValues] = useState<EvolutionInput>({
    sessionDate: nowForInput(),
    complaint: "",
    procedure: "",
    outcome: "",
    notes: "",
    attachments: [],
  });
  const [errors, setErrors] = useState<EvolutionErrors>({});
  const formRef = useRef<HTMLFormElement>(null);

  function setField<K extends keyof EvolutionInput>(field: K, value: EvolutionInput[K]) {
    setValues((current) => ({ ...current, [field]: value }));
    if (field in errors) setErrors((current) => ({ ...current, [field]: undefined }));
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault();

    const found = validate(values);
    setErrors(found);

    if (Object.keys(found).length > 0) {
      // leva o foco ao primeiro campo com erro
      requestAnimationFrame(() => formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus());
      return;
    }

    onSubmit({
      ...values,
      complaint: values.complaint.trim(),
      procedure: values.procedure.trim(),
      outcome: values.outcome.trim(),
      notes: values.notes.trim(),
    });
  }

  const { date, time } = formatSessionDate(values.sessionDate || nowForInput());

  return (
    <form className="evolution-form" ref={formRef} onSubmit={handleSubmit} noValidate>
      <header className="evolution-form__header">
        <h2 className="evolution-form__title" id="evolution-dialog-title">
          Nova evolução
        </h2>
        <button type="button" className="evolution-form__close" onClick={onCancel} aria-label="Fechar">
          ×
        </button>
      </header>

      <div className="evolution-form__body">
        <p className="evolution-form__professional">
          Profissional responsável: <strong>{professional}</strong>
        </p>

        <TextField
          id="evo-date"
          label="Data e hora da sessão"
          required
          error={errors.sessionDate}
          hint={values.sessionDate ? `${date} às ${time}` : undefined}
        >
          <input
            id="evo-date"
            type="datetime-local"
            className="evolution-form__control"
            value={values.sessionDate}
            max={nowForInput()}
            onChange={(event) => setField("sessionDate", event.target.value)}
            aria-invalid={errors.sessionDate ? true : undefined}
            aria-describedby={errors.sessionDate ? "evo-date-error" : undefined}
            required
          />
        </TextField>

        <TextAreaField
          id="evo-complaint"
          label="Queixa atual"
          value={values.complaint}
          error={errors.complaint}
          placeholder="O que o paciente relata hoje?"
          onChange={(value) => setField("complaint", value)}
        />

        <TextAreaField
          id="evo-procedure"
          label="Conduta aplicada"
          value={values.procedure}
          error={errors.procedure}
          placeholder="Técnicas, exercícios e recursos utilizados na sessão."
          onChange={(value) => setField("procedure", value)}
        />

        <TextAreaField
          id="evo-outcome"
          label="Evolução observada"
          value={values.outcome}
          error={errors.outcome}
          placeholder="Resposta do paciente e progresso em relação à sessão anterior."
          onChange={(value) => setField("outcome", value)}
        />

        <TextAreaField
          id="evo-notes"
          label="Observações"
          optional
          value={values.notes}
          placeholder="Orientações, intercorrências, retorno..."
          onChange={(value) => setField("notes", value)}
        />

        <div className="evolution-form__field">
          <label htmlFor="evo-files" className="evolution-form__label">
            Anexos <span className="evolution-form__optional">(opcional)</span>
          </label>
          <input
            id="evo-files"
            type="file"
            multiple
            className="evolution-form__control evolution-form__control--file"
            onChange={(event) => setField("attachments", Array.from(event.target.files ?? []).map((file) => file.name))}
          />
          <p className="evolution-form__hint">Por enquanto apenas o nome do arquivo é registrado; o envio depende do backend.</p>
        </div>
      </div>

      <footer className="evolution-form__footer">
        <button type="button" className="records__button records__button--secondary" onClick={onCancel}>
          Cancelar
        </button>
        <button type="submit" className="records__button">
          Salvar evolução
        </button>
      </footer>
    </form>
  );
}

function TextField({
  id,
  label,
  required,
  error,
  hint,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="evolution-form__field">
      <label htmlFor={id} className="evolution-form__label">
        {label} {required && <span className="evolution-form__required" aria-hidden="true">*</span>}
      </label>
      {children}
      {hint && !error && <p className="evolution-form__hint">{hint}</p>}
      {error && (
        <p className="evolution-form__error" id={`${id}-error`}>
          {error}
        </p>
      )}
    </div>
  );
}

function TextAreaField({
  id,
  label,
  value,
  error,
  placeholder,
  optional,
  onChange,
}: {
  id: string;
  label: string;
  value: string;
  error?: string;
  placeholder?: string;
  optional?: boolean;
  onChange: (value: string) => void;
}) {
  return (
    <div className="evolution-form__field">
      <label htmlFor={id} className="evolution-form__label">
        {label}{" "}
        {optional ? (
          <span className="evolution-form__optional">(opcional)</span>
        ) : (
          <span className="evolution-form__required" aria-hidden="true">
            *
          </span>
        )}
      </label>
      <textarea
        id={id}
        className="evolution-form__control evolution-form__control--textarea"
        rows={3}
        value={value}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        aria-required={!optional}
      />
      {error && (
        <p className="evolution-form__error" id={`${id}-error`}>
          {error}
        </p>
      )}
    </div>
  );
}
