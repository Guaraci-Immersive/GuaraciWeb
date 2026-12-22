import { games, getGameUrl } from "@/features/games/data";
import "./GamesMenu.css";

/**
 * Acesso rápido aos jogos terapêuticos. Os jogos são aplicações web dedicadas, em outra URL
 * (VITE_GAMES_BASE_URL), então abrem em nova aba: o profissional não perde a sessão LIVE.
 */
export function GamesMenu() {
  return (
    <nav className="games-menu" aria-label="Jogos terapêuticos">
      <span className="games-menu__label">Jogos</span>

      {games.map((game) => {
        const url = getGameUrl(game);

        return url ? (
          <a key={game.id} className="games-menu__item" href={url} target="_blank" rel="noopener noreferrer">
            {game.name}
          </a>
        ) : (
          <span
            key={game.id}
            className="games-menu__item games-menu__item--disabled"
            aria-disabled="true"
            title="URL dos jogos não configurada (VITE_GAMES_BASE_URL)"
          >
            {game.name}
          </span>
        );
      })}
    </nav>
  );
}
