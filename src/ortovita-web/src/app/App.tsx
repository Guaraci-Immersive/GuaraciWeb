import { RouterProvider } from "react-router-dom";
import { NotificationsProvider } from "@/features/notifications/NotificationsContext";
import { PatientsProvider } from "@/features/patients/PatientsContext";
import { ProfileProvider } from "@/features/profile/ProfileContext";
import { SessionProvider } from "@/features/session/SessionContext";
import { router } from "./router";

export function App() {
  return (
    <ProfileProvider>
      <NotificationsProvider>
        <SessionProvider>
          <PatientsProvider>
            <RouterProvider router={router} />
          </PatientsProvider>
        </SessionProvider>
      </NotificationsProvider>
    </ProfileProvider>
  );
}
