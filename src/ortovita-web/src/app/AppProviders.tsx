import type { ReactNode } from "react";
import { NotificationsProvider } from "@/features/notifications/NotificationsContext";
import { PatientsProvider } from "@/features/patients/PatientsContext";
import { ProfileProvider } from "@/features/profile/ProfileContext";
import { SessionProvider } from "@/features/session/SessionContext";

/**
 * Providers de dados da área logada. Ficam dentro da guarda de autenticação para montarem
 * depois do login (e carregarem os dados do profissional) e serem descartados no logout.
 */
export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <ProfileProvider>
      <NotificationsProvider>
        <SessionProvider>
          <PatientsProvider>{children}</PatientsProvider>
        </SessionProvider>
      </NotificationsProvider>
    </ProfileProvider>
  );
}
