import { useLayoutEffect, useRef, useState } from "react";

/**
 * Resumo clínico do paciente. Texto longo é limitado a poucas linhas, com
 * "Ver mais / Ver menos" (o botão só aparece se o texto realmente for cortado).
 */
export function ClinicalBio({ bio }: { bio: string }) {
  const textRef = useRef<HTMLParagraphElement>(null);
  const [expanded, setExpanded] = useState(false);
  const [truncated, setTruncated] = useState(false);

  useLayoutEffect(() => {
    const element = textRef.current;
    if (!element) return;

    const measure = () => {
      // Expandido não há corte para medir: mantém o último valor.
      if (!expanded) setTruncated(element.scrollHeight > element.clientHeight + 1);
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, [bio, expanded]);

  return (
    <section className="patient-bio" aria-labelledby="patient-bio-title">
      <h3 className="patient-bio__title" id="patient-bio-title">
        Resumo clínico
      </h3>

      {bio ? (
        <>
          <p
            ref={textRef}
            id="patient-bio-text"
            className={`patient-bio__text${expanded ? " patient-bio__text--expanded" : ""}`}
          >
            {bio}
          </p>

          {(truncated || expanded) && (
            <button
              type="button"
              className="patient-bio__toggle"
              aria-expanded={expanded}
              aria-controls="patient-bio-text"
              onClick={() => setExpanded((current) => !current)}
            >
              {expanded ? "Ver menos" : "Ver mais"}
            </button>
          )}
        </>
      ) : (
        <p className="patient-bio__empty">
          Sem resumo clínico por enquanto. Ele aparece aqui quando houver histórico, ou adicione um em Editar.
        </p>
      )}
    </section>
  );
}
