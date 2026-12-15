import { useRef, useState, type ChangeEvent, type FormEvent, type ReactNode } from "react";
import { Icon } from "@/shared/components/Icon/Icon";
import { COUNCILS, type Council } from "./data";
import { fileToAvatar } from "./image";
import { useProfile } from "./ProfileContext";
import "./profile.css";

interface Draft {
  name: string;
  council: Council;
  registration: string;
  email: string;
  photo: string | null;
}

type DraftErrors = Partial<Record<"name" | "registration" | "email", string>>;
type PasswordErrors = Partial<Record<"current" | "next" | "confirm", string>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Perfil do profissional: dados básicos (com foto) e alteração de senha. */
export function ProfilePage() {
  const { profile, updateProfile } = useProfile();

  return (
    <div className="profile-page">
      <ProfileForm initial={profile} onSave={updateProfile} />
      <PasswordForm />
    </div>
  );
}

function ProfileForm({ initial, onSave }: { initial: Draft; onSave: (changes: Draft) => void }) {
  const [draft, setDraft] = useState<Draft>({
    name: initial.name,
    council: initial.council,
    registration: initial.registration,
    email: initial.email,
    photo: initial.photo,
  });
  const [errors, setErrors] = useState<DraftErrors>({});
  const [photoError, setPhotoError] = useState("");
  const [saved, setSaved] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const dirty =
    draft.name !== initial.name ||
    draft.council !== initial.council ||
    draft.registration !== initial.registration ||
    draft.email !== initial.email ||
    draft.photo !== initial.photo;

  function setField<K extends keyof Draft>(field: K, value: Draft[K]) {
    setDraft((current) => ({ ...current, [field]: value }));
    setSaved(false);
    if (field in errors) setErrors((current) => ({ ...current, [field]: undefined }));
  }

  async function handlePhoto(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = ""; // permite escolher o mesmo arquivo de novo
    if (!file) return;

    try {
      setField("photo", await fileToAvatar(file));
      setPhotoError("");
    } catch (error) {
      setPhotoError(error instanceof Error ? error.message : "Não foi possível usar esta imagem.");
    }
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault();

    const found: DraftErrors = {};
    if (draft.name.trim().length < 3) found.name = "Informe seu nome completo.";
    if (!draft.registration.trim()) found.registration = "Informe o número do registro profissional.";
    if (!EMAIL.test(draft.email.trim())) found.email = "Informe um e-mail válido.";
    setErrors(found);

    if (Object.keys(found).length > 0) {
      requestAnimationFrame(() => formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus());
      return;
    }

    onSave({
      ...draft,
      name: draft.name.trim(),
      registration: draft.registration.trim(),
      email: draft.email.trim(),
    });
    setSaved(true);
  }

  function discard() {
    setDraft({ ...initial });
    setErrors({});
    setPhotoError("");
    setSaved(false);
  }

  return (
    <section className="card profile" aria-labelledby="profile-title">
      <div className="profile__header">
        <h1 className="card__title" id="profile-title">
          Perfil
        </h1>
        <p className="profile__hint">Campos com * são obrigatórios.</p>
      </div>

      <form ref={formRef} className="profile-form" onSubmit={handleSubmit} noValidate>
        <div className="profile-photo">
          <div className="profile-photo__preview">
            {draft.photo ? <img src={draft.photo} alt="Foto do profissional" /> : <Icon name="user" size={44} />}
          </div>

          <div className="profile-photo__actions">
            <input
              ref={fileRef}
              id="profile-photo-input"
              type="file"
              accept="image/*"
              className="sr-only"
              onChange={handlePhoto}
            />
            <button type="button" className="profile__button profile__button--secondary" onClick={() => fileRef.current?.click()}>
              {draft.photo ? "Trocar foto" : "Adicionar foto"}
            </button>
            {draft.photo && (
              <button type="button" className="profile__link" onClick={() => setField("photo", null)}>
                Remover
              </button>
            )}
            {photoError && (
              <p className="profile-form__error" role="alert">
                {photoError}
              </p>
            )}
          </div>
        </div>

        <Field id="pr-name" label="Nome completo" required error={errors.name}>
          <input
            id="pr-name"
            className="profile-form__control"
            type="text"
            autoComplete="name"
            value={draft.name}
            onChange={(event) => setField("name", event.target.value)}
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={errors.name ? "pr-name-error" : undefined}
          />
        </Field>

        <div className="profile-form__row">
          <Field id="pr-council" label="Conselho">
            <select
              id="pr-council"
              className="profile-form__control"
              value={draft.council}
              onChange={(event) => setField("council", event.target.value as Council)}
            >
              {COUNCILS.map((council) => (
                <option key={council} value={council}>
                  {council}
                </option>
              ))}
            </select>
          </Field>

          <Field id="pr-registration" label="Registro profissional" required error={errors.registration}>
            <input
              id="pr-registration"
              className="profile-form__control"
              type="text"
              placeholder="Ex.: 12345/SP"
              autoComplete="off"
              value={draft.registration}
              onChange={(event) => setField("registration", event.target.value)}
              aria-invalid={errors.registration ? true : undefined}
              aria-describedby={errors.registration ? "pr-registration-error" : undefined}
            />
          </Field>
        </div>

        <Field id="pr-email" label="E-mail" required error={errors.email}>
          <input
            id="pr-email"
            className="profile-form__control"
            type="email"
            autoComplete="email"
            value={draft.email}
            onChange={(event) => setField("email", event.target.value)}
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={errors.email ? "pr-email-error" : undefined}
          />
        </Field>

        <div className="profile-form__footer">
          <span className="profile__notice" role="status" aria-live="polite">
            {saved ? "Alterações salvas." : ""}
          </span>
          <button type="button" className="profile__button profile__button--secondary" onClick={discard} disabled={!dirty}>
            Descartar
          </button>
          <button type="submit" className="profile__button" disabled={!dirty}>
            Salvar alterações
          </button>
        </div>
      </form>
    </section>
  );
}

function PasswordForm() {
  const [values, setValues] = useState({ current: "", next: "", confirm: "" });
  const [errors, setErrors] = useState<PasswordErrors>({});
  const [done, setDone] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  function setField(field: keyof typeof values, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
    setDone(false);
    if (errors[field]) setErrors((current) => ({ ...current, [field]: undefined }));
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault();

    const found: PasswordErrors = {};
    if (!values.current) found.current = "Informe a senha atual.";

    if (values.next.length < 8) {
      found.next = "A nova senha deve ter pelo menos 8 caracteres.";
    } else if (!/[A-Za-z]/.test(values.next) || !/\d/.test(values.next)) {
      found.next = "Use letras e números na nova senha.";
    } else if (values.next === values.current) {
      found.next = "A nova senha deve ser diferente da atual.";
    }

    if (values.confirm !== values.next) found.confirm = "A confirmação não confere com a nova senha.";
    setErrors(found);

    if (Object.keys(found).length > 0) {
      requestAnimationFrame(() => formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus());
      return;
    }

    // TODO: enviar ao backend quando existir o endpoint de troca de senha.
    setValues({ current: "", next: "", confirm: "" });
    setDone(true);
  }

  return (
    <section className="card profile" aria-labelledby="password-title">
      <div className="profile__header">
        <h2 className="card__title" id="password-title">
          Alterar senha
        </h2>
      </div>

      <form ref={formRef} className="profile-form" onSubmit={handleSubmit} noValidate>
        <Field id="pw-current" label="Senha atual" required error={errors.current}>
          <input
            id="pw-current"
            className="profile-form__control"
            type="password"
            autoComplete="current-password"
            value={values.current}
            onChange={(event) => setField("current", event.target.value)}
            aria-invalid={errors.current ? true : undefined}
            aria-describedby={errors.current ? "pw-current-error" : undefined}
          />
        </Field>

        <div className="profile-form__row">
          <Field id="pw-next" label="Nova senha" required error={errors.next} hint="Mínimo de 8 caracteres, com letras e números.">
            <input
              id="pw-next"
              className="profile-form__control"
              type="password"
              autoComplete="new-password"
              value={values.next}
              onChange={(event) => setField("next", event.target.value)}
              aria-invalid={errors.next ? true : undefined}
              aria-describedby={errors.next ? "pw-next-error" : undefined}
            />
          </Field>

          <Field id="pw-confirm" label="Confirmar nova senha" required error={errors.confirm}>
            <input
              id="pw-confirm"
              className="profile-form__control"
              type="password"
              autoComplete="new-password"
              value={values.confirm}
              onChange={(event) => setField("confirm", event.target.value)}
              aria-invalid={errors.confirm ? true : undefined}
              aria-describedby={errors.confirm ? "pw-confirm-error" : undefined}
            />
          </Field>
        </div>

        <div className="profile-form__footer">
          <span className="profile__notice profile__notice--info" role="status" aria-live="polite">
            {done ? "Senha validada. O envio ao servidor será ativado quando a API de login estiver pronta." : ""}
          </span>
          <button type="submit" className="profile__button">
            Alterar senha
          </button>
        </div>
      </form>
    </section>
  );
}

function Field({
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
  children: ReactNode;
}) {
  return (
    <div className="profile-form__field">
      <label htmlFor={id} className="profile-form__label">
        {label}{" "}
        {required && (
          <span className="profile-form__required" aria-hidden="true">
            *
          </span>
        )}
      </label>
      {children}
      {hint && !error && <p className="profile-form__hint">{hint}</p>}
      {error && (
        <p className="profile-form__error" id={`${id}-error`}>
          {error}
        </p>
      )}
    </div>
  );
}
