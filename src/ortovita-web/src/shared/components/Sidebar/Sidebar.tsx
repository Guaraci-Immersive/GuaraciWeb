import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "@/features/auth/AuthContext";
import { NotificationBadge } from "@/features/notifications/NotificationBadge";
import { useProfile } from "@/features/profile/ProfileContext";
import { Icon, type IconName } from "@/shared/components/Icon/Icon";
import { brand } from "@/shared/config/brand";
import { StatusControl } from "./StatusControl";
import "./Sidebar.css";

interface NavItem {
  to: string;
  label: string;
  icon: IconName;
  end?: boolean;
  /** Mostra o contador de notificações não lidas. */
  badge?: boolean;
}

interface NavGroup {
  title?: string;
  items: NavItem[];
}

const navigation: NavGroup[] = [
  { items: [{ to: "/", label: "Dashboard", icon: "home", end: true }] },
  {
    title: "CONSULTAS",
    items: [
      { to: "/agenda", label: "Agenda", icon: "calendar" },
      { to: "/historico", label: "Histórico", icon: "list" },
    ],
  },
  {
    title: "PACIENTES",
    items: [
      { to: "/pacientes", label: "Meus Pacientes", icon: "users", end: true },
      { to: "/pacientes/novo", label: "Adicionar Paciente", icon: "user-plus" },
    ],
  },
  {
    title: "CONFIGURAÇÕES",
    items: [
      { to: "/perfil", label: "Perfil", icon: "user" },
      { to: "/notificacoes", label: "Notificações", icon: "bell", badge: true },
    ],
  },
];

export function Sidebar() {
  const { profile, registrationLabel } = useProfile();
  const { logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    navigate("/login", { replace: true });
    logout();
  }

  return (
    <aside className="sidebar" id="sidebar">
      <div className="sidebar__content">
        <div className="sidebar__brand">
          <NavLink to="/" className="brand" aria-label={brand.clinicName}>
            {/* Logo completa; na sidebar recolhida (<=900px) usa só o símbolo. */}
            <picture>
              <source media="(max-width: 900px)" srcSet={brand.symbol} />
              <img src={brand.logo} alt={brand.clinicName} className="brand__logo" />
            </picture>
          </NavLink>
        </div>

        <nav className="sidebar__navigation" aria-label="Navegação principal">
          {navigation.map((group, index) => (
            <div className="navigation__group" key={group.title ?? index}>
              {group.title && <span className="navigation__title">{group.title}</span>}

              {group.items.map((item) => (
                <NavLink
                  key={`${group.title}-${item.label}`}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) => `navigation__item${isActive ? " navigation__item--active" : ""}`}
                >
                  <span className="navigation__icon" aria-hidden="true">
                    <Icon name={item.icon} size={20} />
                  </span>
                  <span className="navigation__label">{item.label}</span>
                  {item.badge && <NotificationBadge inline />}
                </NavLink>
              ))}
            </div>
          ))}

          <div className="navigation__group">
            <button type="button" className="navigation__item" onClick={handleLogout}>
              <span className="navigation__icon" aria-hidden="true">
                ↪
              </span>
              <span className="navigation__label">Sair</span>
            </button>
          </div>
        </nav>

        <section className="doctor-profile" aria-label="Perfil do profissional">
          <NavLink to="/perfil" className="doctor-profile__main" aria-label={`Abrir perfil de ${profile.name}`}>
            <div className="doctor-profile__avatar">
              {profile.photo ? <img src={profile.photo} alt="" /> : <Icon name="user" size={22} />}
            </div>

            <div className="doctor-profile__information">
              <strong className="doctor-profile__name">{profile.name}</strong>
              <span className="doctor-profile__crm">{registrationLabel}</span>
            </div>
          </NavLink>

          <StatusControl />

          <NavLink to="/perfil" className="doctor-profile__edit" aria-label="Editar perfil">
            <span aria-hidden="true">↗</span>
            <span>Editar perfil</span>
          </NavLink>
        </section>
      </div>
    </aside>
  );
}
