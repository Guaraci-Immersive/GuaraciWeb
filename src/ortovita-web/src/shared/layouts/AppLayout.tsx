import { Outlet } from "react-router-dom";
import { Header } from "@/shared/components/Header/Header";
import { Sidebar } from "@/shared/components/Sidebar/Sidebar";

/** Layout compartilhado: sidebar fixa + header; a rota ativa renderiza no <Outlet />. */
export function AppLayout() {
  return (
    <div className="app">
      <Sidebar />
      <main className="main">
        <Header />
        <Outlet />
      </main>
    </div>
  );
}
