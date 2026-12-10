import { useEffect, useRef, useState, type FormEvent } from "react";

const MAX_LENGTH = 800;

interface BioDialogProps {
  open: boolean;
  patientName: string;
  bio: string;
  onClose: () => void;
  onSave: (bio: string) => void;
}

/** Modal para visualizar/editar o resumo clínico (<dialog> nativo: foco preso, Esc fecha). */
export function BioDialog({ open, patientName, bio, onClose, onSave }: BioDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
      // autoFocus do React roda antes do <dialog> abrir, então o foco é dado aqui
      dialog.querySelector("textarea")?.focus();
    }
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      className="bio-dialog"
      aria-labelledby="bio-dialog-title"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      {/* Só existe aberto: o texto reinicia com a bio atual a cada abertura. */}
      {open && <BioForm patientName={patientName} initialBio={bio} onCancel={onClose} onSave={onSave} />}
    </dialog>
  );
}

function BioForm({
  patientName,
  initialBio,
  onCancel,
  onSave,
}: {
  patientName: string;
  initialBio: string;
  onCancel: () => void;
  onSave: (bio: string) => void;
}) {
  const [text, setText] = useState(initialBio);

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    onSave(text.trim());
  }

  return (
    <form className="bio-form" onSubmit={handleSubmit}>
      <header className="bio-form__header">
        <h2 className="bio-form__title" id="bio-dialog-title">
          Resumo clínico
        </h2>
        <button type="button" className="bio-form__close" onClick={onCancel} aria-label="Fechar">
          ×
        </button>
      </header>

      <div className="bio-form__body">
        <p className="bio-form__patient">
          Paciente: <strong>{patientName}</strong>
        </p>

        <label htmlFor="bio-text" className="bio-form__label">
          Resumo do quadro do paciente
        </label>
        <textarea
          id="bio-text"
          className="bio-form__textarea"
          rows={7}
          maxLength={MAX_LENGTH}
          value={text}
          placeholder="Diagnóstico, evolução, pontos de atenção, plano de tratamento..."
          onChange={(event) => setText(event.target.value)}
        />
        <p className="bio-form__counter" aria-live="polite">
          {text.length}/{MAX_LENGTH}
        </p>
        <p className="bio-form__hint">Os dados cadastrais ainda não são editáveis nesta tela.</p>
      </div>

      <footer className="bio-form__footer">
        <button type="button" className="bio-form__button bio-form__button--secondary" onClick={onCancel}>
          Cancelar
        </button>
        <button type="submit" className="bio-form__button">
          Salvar
        </button>
      </footer>
    </form>
  );
}
