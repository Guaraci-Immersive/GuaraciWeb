import { Icon } from "@/shared/components/Icon/Icon";
import { useSession } from "@/features/session/SessionContext";
import { GamesMenu } from "./GamesMenu";
import "./Header.css";

export function Header() {
  const { headerPatientName } = useSession();

  return (
    <header className="header">
      <div className="header__patient">
        <span className="header__patient-label">Paciente:</span>
        <strong className="header__patient-name" id="current-patient-name">
          {headerPatientName}
        </strong>
      </div>

      <GamesMenu />

      <div className="header__actions">
        <button type="button" className="header__action" aria-label="Notificações">
          <Icon name="bell" size={22} />
        </button>
      </div>
    </header>
  );
}
