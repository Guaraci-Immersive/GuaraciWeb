import { NavLink } from "react-router-dom";
import { doctorProfile } from "@/features/profile/data";
import { brand } from "@/shared/config/brand";
import "./Sidebar.css";

interface NavItem {
  to: string;
  label: string;
  icon: string;
  end?: boolean;
  /** Atalho que aponta para a mesma rota de outro item: nunca fica marcado como ativo. */
  neverActive?: boolean;
}

interface NavGroup {
  title?: string;
  items: NavItem[];
}

const icon = (name: string) => `/assets/icons/${name}.png`;

const navigation: NavGroup[] = [
  { items: [{ to: "/", label: "Dashboard", icon: icon("casa-ativo"), end: true }] },
  {
    title: "CONSULTAS",
    items: [
      { to: "/agenda", label: "Agenda", icon: icon("calendario-branco") },
      { to: "/historico", label: "Histórico", icon: icon("lista-branco") },
      { to: "/pacientes", label: "Pacientes", icon: icon("perfil-branco"), end: true, neverActive: true },
    ],
  },
  {
    title: "PACIENTES",
    items: [
      { to: "/pacientes", label: "Meus Pacientes", icon: icon("meus-pacientes"), end: true },
      { to: "/pacientes/novo", label: "Adicionar Paciente", icon: icon("paciente-add") },
    ],
  },
  {
    title: "CONFIGURAÇÕES",
    items: [
      { to: "/perfil", label: "Perfil", icon: icon("do-utilizador-branco") },
      { to: "/notificacoes", label: "Notificações", icon: icon("notificacao-branco") },
    ],
  },
];

export function Sidebar() {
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
                  className={({ isActive }) => `navigation__item${isActive && !item.neverActive ? " navigation__item--active" : ""}`}
                >
                  <span className="navigation__icon" aria-hidden="true">
                    <img src={item.icon} alt="" />
                  </span>
                  <span className="navigation__label">{item.label}</span>
                </NavLink>
              ))}
            </div>
          ))}

          <div className="navigation__group">
            {/* TODO: encerrar a sessão do usuário quando a autenticação existir. */}
            <button type="button" className="navigation__item">
              <span className="navigation__icon" aria-hidden="true">
                ↪
              </span>
              <span className="navigation__label">Sair</span>
            </button>
          </div>
        </nav>

        <section className="doctor-profile" aria-label="Perfil do médico">
          <div className="doctor-profile__main">
            <div className="doctor-profile__avatar" aria-label="Ícone do perfil do médico">
              <img src="/assets/icons/do-utilizador-branco.png" alt="" aria-hidden="true" />
            </div>

            <div className="doctor-profile__information">
              <strong className="doctor-profile__name">{doctorProfile.name}</strong>
              <span className="doctor-profile__crm">{doctorProfile.crm}</span>
            </div>
          </div>

          <div className="doctor-profile__status">
            <span className="status-indicator status-indicator--online" aria-hidden="true"></span>
            <span>{doctorProfile.status}</span>
          </div>

          <button
            type="button"
            className="doctor-profile__edit"
            aria-label="Editar perfil"
            onClick={() => console.log("Perfil selecionado para edição:", doctorProfile)}
          >
            <span aria-hidden="true">↗</span>
            <span>Editar perfil</span>
          </button>
        </section>
      </div>
    </aside>
  );
}
