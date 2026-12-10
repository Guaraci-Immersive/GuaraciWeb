import { useState } from "react";
import type { Patient } from "@/features/session/types";
import { Icon } from "@/shared/components/Icon/Icon";
import { BioDialog } from "./BioDialog";
import { ClinicalBio } from "./ClinicalBio";
import "./PatientCard.css";

interface PatientCardProps {
  patient: Patient;
  onSaveBio: (bio: string) => void;
}

export function PatientCard({ patient, onSaveBio }: PatientCardProps) {
  const [editing, setEditing] = useState(false);

  const details = [
    { icon: <Icon name="user" size={16} />, text: `${patient.age} anos, ${patient.gender}` },
    { icon: "◷", text: patient.birthDate },
    { icon: "☎", text: patient.phone },
    { icon: "✉", text: patient.email },
    { icon: "●", text: patient.city },
  ];

  return (
    <section className="card patient-card" aria-labelledby="patient-data-title">
      <div className="card__header">
        <h2 className="card__title" id="patient-data-title">
          Dados do paciente
        </h2>
        <button type="button" className="card__action" onClick={() => setEditing(true)}>
          Editar
        </button>
      </div>

      <div className="patient-card__body">
        <div className="patient-card__avatar" aria-label="Ícone do paciente">
          <span className="patient-card__initials">{patient.initials}</span>
        </div>

        <div className="patient-card__information">
          <h3 className="patient-card__name">{patient.name}</h3>

          <ul className="patient-card__details">
            {details.map(({ icon, text }) => (
              <li className="patient-card__detail" key={text}>
                <span className="patient-card__detail-icon" aria-hidden="true">
                  {icon}
                </span>
                <span>{text}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <ClinicalBio key={patient.bio} bio={patient.bio} />

      <div className="patient-card__insurance">
        <InsuranceItem label="Convênio:" value={patient.insurance.provider} />
        <InsuranceItem label="Plano:" value={patient.insurance.plan} />
        <InsuranceItem label="Nº Carteirinha:" value={patient.insurance.cardNumber} />
      </div>

      <BioDialog
        open={editing}
        patientName={patient.name}
        bio={patient.bio}
        onClose={() => setEditing(false)}
        onSave={(bio) => {
          onSaveBio(bio);
          setEditing(false);
        }}
      />
    </section>
  );
}

function InsuranceItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="patient-card__insurance-item">
      <span className="patient-card__insurance-label">{label}</span>
      <strong className="patient-card__insurance-value">{value}</strong>
    </div>
  );
}
