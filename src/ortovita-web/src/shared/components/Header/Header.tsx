import { Icon } from "@/shared/components/Icon/Icon";
import { Link } from "react-router-dom";
import { NotificationBadge } from "@/features/notifications/NotificationBadge";
import { useNotifications } from "@/features/notifications/NotificationsContext";
import { useSession } from "@/features/session/SessionContext";
import { GamesMenu } from "./GamesMenu";
import "./Header.css";

export function Header() {
  const { headerPatientName } = useSession();
  const { unreadCount } = useNotifications();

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
        <Link
          to="/notificacoes"
          className="header__action notification-bell"
          aria-label={unreadCount > 0 ? `Notificações (${unreadCount} não lidas)` : "Notificações"}
        >
          <Icon name="bell" size={22} />
          <NotificationBadge />
        </Link>
      </div>
    </header>
  );
}
