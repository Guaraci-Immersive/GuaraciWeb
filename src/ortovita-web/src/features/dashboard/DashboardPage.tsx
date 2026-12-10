import { useSession } from "@/features/session/SessionContext";
import { ConsultationMonitor } from "./components/ConsultationMonitor";
import { ConsultationsCard } from "./components/ConsultationsCard";
import { LiveCard } from "./components/LiveCard";
import { PatientCard } from "./components/PatientCard";
import { useDashboardData } from "./hooks";

export function DashboardPage() {
  const { patient, liveActive, stream, updatePatientBio } = useSession();
  const { consultations, timeline, notes, addNote } = useDashboardData();

  return (
    <div className="dashboard">
      <div className="dashboard__top">
        <PatientCard patient={patient} onSaveBio={updatePatientBio} />
        <LiveCard active={liveActive} stream={stream} />
      </div>

      <ConsultationsCard consultations={consultations} />
      <ConsultationMonitor timeline={timeline} notes={notes} onAddNote={addNote} />
    </div>
  );
}
