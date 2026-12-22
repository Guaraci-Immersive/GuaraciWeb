import { env } from "@/shared/config/env";

export interface Game {
  id: string;
  name: string;
  /** Caminho do jogo sob a URL base (VITE_GAMES_BASE_URL): {base}/{slug}. */
  slug: string;
}

/**
 * TODO: confirmar com o time os nomes e slugs finais do jogo 2 e do jogo 3
 * (o do jogo 1 é /fisiowall).
 */
export const games: Game[] = [
  { id: "fisiowall", name: "FisioWall", slug: "fisiowall" },
  { id: "jogo-2", name: "Jogo 2", slug: "jogo-2" },
  { id: "jogo-3", name: "Jogo 3", slug: "jogo-3" },
];

/** URL completa do jogo, ou null se VITE_GAMES_BASE_URL não estiver configurada. */
export function getGameUrl(game: Game): string | null {
  return env.gamesBaseUrl ? `${env.gamesBaseUrl}/${game.slug}` : null;
}
