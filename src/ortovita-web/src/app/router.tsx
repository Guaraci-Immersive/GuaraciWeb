import { createBrowserRouter } from "react-router-dom";
import { AgendaPage } from "@/features/agenda/AgendaPage";
import { DashboardPage } from "@/features/dashboard/DashboardPage";
import { GamesPage } from "@/features/games/GamesPage";
import { NotificationsPage } from "@/features/notifications/NotificationsPage";
import { AddPatientPage } from "@/features/patients/AddPatientPage";
import { PatientsPage } from "@/features/patients/PatientsPage";
import { ProfilePage } from "@/features/profile/ProfilePage";
import { RecordsPage } from "@/features/records/RecordsPage";
import { AppLayout } from "@/shared/layouts/AppLayout";

export const router = createBrowserRouter([
  {
    element: <AppLayout />,
    children: [
      { path: "/", element: <DashboardPage /> },
      { path: "/agenda", element: <AgendaPage /> },
      { path: "/historico", element: <RecordsPage /> },
      { path: "/pacientes", element: <PatientsPage /> },
      { path: "/pacientes/novo", element: <AddPatientPage /> },
      { path: "/perfil", element: <ProfilePage /> },
      { path: "/notificacoes", element: <NotificationsPage /> },
      { path: "/jogos", element: <GamesPage /> },
      { path: "/jogos/:gameId", element: <GamesPage /> },
    ],
  },
]);
