export interface Game {
  id: string;
  name: string;
  /** Rota interna da aplicação. */
  to?: string;
  /** Link externo (se o jogo for hospedado fora); abre em nova aba. */
  externalUrl?: string;
}

/**
 * TODO (FRONT-03): substituir pelos nomes e links/rotas reais dos 3 jogos.
 * Enquanto isso, cada botão abre uma rota placeholder (/jogos/jogo-N).
 * Para um jogo externo, troque `to` por `externalUrl`.
 */
export const games: Game[] = [
  { id: "jogo-1", name: "Jogo 1", to: "/jogos/jogo-1" },
  { id: "jogo-2", name: "Jogo 2", to: "/jogos/jogo-2" },
  { id: "jogo-3", name: "Jogo 3", to: "/jogos/jogo-3" },
];
