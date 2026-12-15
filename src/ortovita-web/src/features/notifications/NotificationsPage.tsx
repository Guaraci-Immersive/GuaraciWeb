import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useNotifications } from "./NotificationsContext";
import { KIND_LABEL, type AppNotification } from "./types";
import "./notifications.css";

const relative = new Intl.RelativeTimeFormat("pt-BR", { numeric: "auto" });

function timeAgo(iso: string, now = Date.now()): string {
  const minutes = Math.round((new Date(iso).getTime() - now) / 60_000); // negativo = passado
  if (Math.abs(minutes) < 1) return "agora";
  if (Math.abs(minutes) < 60) return relative.format(minutes, "minute");
  const hours = Math.round(minutes / 60);
  if (Math.abs(hours) < 24) return relative.format(hours, "hour");
  return relative.format(Math.round(hours / 24), "day");
}

type Filter = "all" | "unread";

/** Central de notificações: alertas do sistema e das consultas, com lida/não lida. */
export function NotificationsPage() {
  const { notifications, unreadCount, setRead, markAllRead } = useNotifications();
  const navigate = useNavigate();
  const [filter, setFilter] = useState<Filter>("all");

  const visible = filter === "unread" ? notifications.filter((item) => !item.read) : notifications;

  function open(notification: AppNotification) {
    setRead(notification.id, true);
    if (notification.link) navigate(notification.link);
  }

  return (
    <div className="notifications-page">
      <section className="card notifications" aria-labelledby="notifications-title">
        <div className="notifications__header">
          <div>
            <h1 className="card__title" id="notifications-title">
              Notificações
            </h1>
            <p className="notifications__summary" role="status" aria-live="polite">
              {unreadCount === 0
                ? "Tudo em dia, sem notificações não lidas."
                : `${unreadCount} ${unreadCount === 1 ? "não lida" : "não lidas"}`}
            </p>
          </div>

          <button type="button" className="notifications__button" onClick={markAllRead} disabled={unreadCount === 0}>
            Marcar todas como lidas
          </button>
        </div>

        <div className="notifications__filters" role="group" aria-label="Filtrar notificações">
          <button
            type="button"
            className="notifications__filter"
            aria-pressed={filter === "all"}
            onClick={() => setFilter("all")}
          >
            Todas ({notifications.length})
          </button>
          <button
            type="button"
            className="notifications__filter"
            aria-pressed={filter === "unread"}
            onClick={() => setFilter("unread")}
          >
            Não lidas ({unreadCount})
          </button>
        </div>

        {visible.length === 0 ? (
          <p className="notifications__empty">
            {notifications.length === 0 ? "Você ainda não recebeu notificações." : "Nenhuma notificação não lida."}
          </p>
        ) : (
          <ul className="notification-list">
            {visible.map((notification) => (
              <li
                key={notification.id}
                className={`notification-item${notification.read ? "" : " notification-item--unread"}`}
              >
                <span className="notification-item__dot" aria-hidden="true"></span>

                <button
                  type="button"
                  className="notification-item__main"
                  onClick={() => open(notification)}
                >
                  <span className="notification-item__top">
                    <strong className="notification-item__title">{notification.title}</strong>
                    <span className="notification-item__kind">{KIND_LABEL[notification.kind]}</span>
                  </span>
                  <span className="notification-item__message">{notification.message}</span>
                  <time className="notification-item__time" dateTime={notification.createdAt}>
                    {timeAgo(notification.createdAt)}
                  </time>
                  {!notification.read && <span className="sr-only"> (não lida)</span>}
                </button>

                <button
                  type="button"
                  className="notification-item__toggle"
                  onClick={() => setRead(notification.id, !notification.read)}
                >
                  {notification.read ? "Marcar como não lida" : "Marcar como lida"}
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
