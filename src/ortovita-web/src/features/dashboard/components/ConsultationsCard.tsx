import { Link } from "react-router-dom";
import type { Consultation } from "../types";
import "./ConsultationsCard.css";

export function ConsultationsCard({ consultations }: { consultations: Consultation[] }) {
  return (
    <section className="card consultations-card" aria-labelledby="consultations-title">
      <div className="card__header">
        <h2 className="card__title" id="consultations-title">
          Últimas consultas
        </h2>
        <Link to="/historico" className="card__action">
          Ver todas
        </Link>
      </div>

      <div className="consultations-list" id="consultations-list">
        {consultations.map((consultation) => (
          <article className="consultation-item" key={consultation.id}>
            <div className="consultation-item__icon" aria-hidden="true">
              ▣
            </div>
            <div className="consultation-item__content">
              <strong className="consultation-item__date">{consultation.dateTime}</strong>
              <span className="consultation-item__type">{consultation.type}</span>
            </div>
            <span className="consultation-item__status">{consultation.status}</span>
          </article>
        ))}
      </div>
    </section>
  );
}
