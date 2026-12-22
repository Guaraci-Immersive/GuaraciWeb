import { createBrowserRouter } from "react-router-dom";
import { AgendaPage } from "@/features/agenda/AgendaPage";
import { LoginPage } from "@/features/auth/LoginPage";
import { RequireAuth } from "@/features/auth/RequireAuth";
import { DashboardPage } from "@/features/dashboard/DashboardPage";
import { NotificationsPage } from "@/features/notifications/NotificationsPage";
import { AddPatientPage } from "@/features/patients/AddPatientPage";
import { PatientsPage } from "@/features/patients/PatientsPage";
import { ProfilePage } from "@/features/profile/ProfilePage";
import { RecordsPage } from "@/features/records/RecordsPage";
import { AppLayout } from "@/shared/layouts/AppLayout";
import { NotFoundPage } from "@/shared/pages/NotFoundPage";
import { AppProviders } from "./AppProviders";

/**
 * Mapa de rotas
 *  Públicas:    /login
 *  Protegidas:  /               Dashboard LIVE
 *               /historico      Prontuário e evolução
 *               /agenda, /pacientes, /pacientes/novo, /perfil, /notificacoes
 *  Fallback:    *               404
 * Os jogos não são rotas da SPA: abrem em VITE_GAMES_BASE_URL (ver features/games/data.ts).
 */
export const router = createBrowserRouter([
  { path: "/login", element: <LoginPage /> },
  {
    element: <RequireAuth />,
    children: [
      {
        element: (
          <AppProviders>
            <AppLayout />
          </AppProviders>
        ),
        children: [
          { path: "/", element: <DashboardPage /> },
          { path: "/historico", element: <RecordsPage /> },
          { path: "/agenda", element: <AgendaPage /> },
          { path: "/pacientes", element: <PatientsPage /> },
          { path: "/pacientes/novo", element: <AddPatientPage /> },
          { path: "/perfil", element: <ProfilePage /> },
          { path: "/notificacoes", element: <NotificationsPage /> },
        ],
      },
    ],
  },
  { path: "*", element: <NotFoundPage /> },
]);
