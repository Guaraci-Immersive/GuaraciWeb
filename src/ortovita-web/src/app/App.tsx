import { RouterProvider } from "react-router-dom";
import { PatientsProvider } from "@/features/patients/PatientsContext";
import { SessionProvider } from "@/features/session/SessionContext";
import { router } from "./router";

export function App() {
  return (
    <SessionProvider>
      <PatientsProvider>
        <RouterProvider router={router} />
      </PatientsProvider>
    </SessionProvider>
  );
}
