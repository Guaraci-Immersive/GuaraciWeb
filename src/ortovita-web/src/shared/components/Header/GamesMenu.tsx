import { NavLink } from "react-router-dom";
import { games } from "@/features/games/data";

/** Acesso rápido aos jogos terapêuticos (canto superior direito do cabeçalho). */
export function GamesMenu() {
  return (
    <nav className="games-menu" aria-label="Jogos terapêuticos">
      <span className="games-menu__label">Jogos</span>

      {games.map((game) =>
        game.externalUrl ? (
          <a
            key={game.id}
            className="games-menu__item"
            href={game.externalUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            {game.name}
          </a>
        ) : (
          <NavLink
            key={game.id}
            to={game.to ?? `/jogos/${game.id}`}
            className={({ isActive }) => `games-menu__item${isActive ? " games-menu__item--active" : ""}`}
          >
            {game.name}
          </NavLink>
        ),
      )}
    </nav>
  );
}
