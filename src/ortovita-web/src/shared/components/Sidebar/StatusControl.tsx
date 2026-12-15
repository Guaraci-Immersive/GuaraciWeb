import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { AVAILABILITY_LABEL, type Availability } from "@/features/profile/data";
import { useProfile } from "@/features/profile/ProfileContext";
import "./StatusControl.css";

const OPTIONS: Availability[] = ["online", "busy", "offline"];

/** Status de disponibilidade do profissional: botão + menu (Online / Ocupado / Offline). */
export function StatusControl() {
  const { profile, setAvailability } = useProfile();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  // Fecha ao clicar fora
  useEffect(() => {
    if (!open) return;

    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open]);

  // Ao abrir, foca a opção atual
  useEffect(() => {
    if (open) rootRef.current?.querySelector<HTMLElement>('[aria-checked="true"]')?.focus();
  }, [open]);

  function choose(availability: Availability) {
    setAvailability(availability);
    setOpen(false);
    buttonRef.current?.focus();
  }

  function handleMenuKeys(event: KeyboardEvent) {
    const items = Array.from(rootRef.current?.querySelectorAll<HTMLElement>('[role="menuitemradio"]') ?? []);
    const index = items.indexOf(document.activeElement as HTMLElement);

    if (event.key === "Escape") {
      event.preventDefault();
      setOpen(false);
      buttonRef.current?.focus();
    } else if (event.key === "ArrowDown") {
      event.preventDefault();
      items[(index + 1) % items.length]?.focus();
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      items[(index - 1 + items.length) % items.length]?.focus();
    }
  }

  const current = profile.availability;

  return (
    <div className="status-control" ref={rootRef}>
      <button
        type="button"
        ref={buttonRef}
        className="status-control__button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={`Status: ${AVAILABILITY_LABEL[current]}. Alterar disponibilidade`}
        onClick={() => setOpen((value) => !value)}
      >
        <span className={`status-indicator status-indicator--${current}`} aria-hidden="true"></span>
        <span className="status-control__label">{AVAILABILITY_LABEL[current]}</span>
        <span className="status-control__chevron" aria-hidden="true">
          ▾
        </span>
      </button>

      {open && (
        <div className="status-control__menu" role="menu" aria-label="Disponibilidade" onKeyDown={handleMenuKeys}>
          {OPTIONS.map((option) => (
            <button
              key={option}
              type="button"
              role="menuitemradio"
              aria-checked={option === current}
              tabIndex={option === current ? 0 : -1}
              className="status-control__option"
              onClick={() => choose(option)}
            >
              <span className={`status-indicator status-indicator--${option} status-indicator--flat`} aria-hidden="true"></span>
              <span>{AVAILABILITY_LABEL[option]}</span>
              {option === current && (
                <span className="status-control__check" aria-hidden="true">
                  ✓
                </span>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
