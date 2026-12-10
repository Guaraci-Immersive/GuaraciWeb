import { formatSessionDate } from "../format";
import type { Evolution } from "../types";

export function EvolutionTimeline({ evolutions }: { evolutions: Evolution[] }) {
  if (evolutions.length === 0) {
    return <p className="records__empty">Nenhuma evolução registrada para este paciente.</p>;
  }

  return (
    <ol className="evolution-timeline">
      {evolutions.map((evolution) => {
        const { date, time } = formatSessionDate(evolution.sessionDate);

        return (
          <li className="evolution-item" key={evolution.id}>
            <div className="evolution-item__when">
              <time className="evolution-item__date" dateTime={evolution.sessionDate}>
                {date}
              </time>
              <span className="evolution-item__time">{time}</span>
            </div>

            <div className="evolution-item__rail" aria-hidden="true">
              <span className="evolution-item__marker"></span>
            </div>

            <article className="evolution-item__body">
              <header className="evolution-item__header">
                <span className="evolution-item__professional">{evolution.professional}</span>
              </header>

              <dl className="evolution-item__fields">
                <Field label="Queixa atual" value={evolution.complaint} />
                <Field label="Conduta aplicada" value={evolution.procedure} />
                <Field label="Evolução observada" value={evolution.outcome} />
                {evolution.notes && <Field label="Observações" value={evolution.notes} />}
              </dl>

              {evolution.attachments.length > 0 && (
                <ul className="evolution-item__attachments" aria-label="Anexos">
                  {evolution.attachments.map((name) => (
                    <li className="evolution-item__attachment" key={name}>
                      {name}
                    </li>
                  ))}
                </ul>
              )}
            </article>
          </li>
        );
      })}
    </ol>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div className="evolution-item__field">
      <dt>{label}</dt>
      <dd>{value}</dd>
    </div>
  );
}
