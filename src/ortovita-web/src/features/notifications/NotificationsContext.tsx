import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import { buildMockNotifications } from "./data";
import type { AppNotification } from "./types";

interface NotificationsContextValue {
  /** Mais recentes primeiro. */
  notifications: AppNotification[];
  unreadCount: number;
  setRead: (id: string, read: boolean) => void;
  markAllRead: () => void;
}

const NotificationsContext = createContext<NotificationsContextValue | null>(null);

export function NotificationsProvider({ children }: { children: ReactNode }) {
  // TODO: carregar da API e receber novas por WebSocket.
  const [notifications, setNotifications] = useState<AppNotification[]>(() =>
    buildMockNotifications().sort((a, b) => b.createdAt.localeCompare(a.createdAt)),
  );

  const setRead = useCallback((id: string, read: boolean) => {
    setNotifications((current) => current.map((item) => (item.id === id ? { ...item, read } : item)));
  }, []);

  const markAllRead = useCallback(() => {
    setNotifications((current) => current.map((item) => ({ ...item, read: true })));
  }, []);

  const value = useMemo(
    () => ({
      notifications,
      unreadCount: notifications.filter((item) => !item.read).length,
      setRead,
      markAllRead,
    }),
    [notifications, setRead, markAllRead],
  );

  return <NotificationsContext.Provider value={value}>{children}</NotificationsContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useNotifications(): NotificationsContextValue {
  const context = useContext(NotificationsContext);
  if (!context) throw new Error("useNotifications deve ser usado dentro de <NotificationsProvider>");
  return context;
}
