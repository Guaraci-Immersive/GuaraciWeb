import { useNotifications } from "./NotificationsContext";
import "./NotificationBadge.css";

/** Contador de não lidas (some quando é zero). `inline` = dentro do menu lateral. */
export function NotificationBadge({ inline = false }: { inline?: boolean }) {
  const { unreadCount } = useNotifications();
  if (unreadCount === 0) return null;

  return (
    <span className={`notification-badge${inline ? " notification-badge--inline" : ""}`} aria-hidden="true">
      {unreadCount > 9 ? "9+" : unreadCount}
    </span>
  );
}
