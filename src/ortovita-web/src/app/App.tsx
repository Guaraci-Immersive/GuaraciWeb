import { RouterProvider } from "react-router-dom";
import { SessionProvider } from "@/features/session/SessionContext";
import { router } from "./router";

export function App() {
  return (
    <SessionProvider>
      <RouterProvider router={router} />
    </SessionProvider>
  );
}
