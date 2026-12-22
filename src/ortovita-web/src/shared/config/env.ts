/**
 * Configuração por ambiente (variáveis VITE_*, definidas em .env / no servidor de build).
 * Não há valores padrão de propósito: nenhum endereço fixo fica no código-fonte.
 */
const clean = (value: string | undefined) => (value ?? "").trim().replace(/\/+$/, "");

export const env = {
  /** Base da API REST (Spring Boot), já com o prefixo, ex.: https://api.exemplo.com.br/api/metaquest */
  apiUrl: clean(import.meta.env.VITE_API_URL),
  /** Endpoint SockJS/STOMP do Dashboard LIVE. */
  wsEndpoint: clean(import.meta.env.VITE_WS_ENDPOINT),
  /** URL base dos Jogos Web; cada jogo fica em {base}/{slug}. */
  gamesBaseUrl: clean(import.meta.env.VITE_GAMES_BASE_URL),
  /** true quando a sessão do backend é por cookie (envia credenciais nas requisições). */
  apiWithCredentials: import.meta.env.VITE_API_WITH_CREDENTIALS === "true",
  /** Pula o login. Só vale em desenvolvimento (`npm run dev`); é ignorado no build de produção. */
  authBypass: import.meta.env.DEV && import.meta.env.VITE_AUTH_BYPASS === "true",
} as const;

const required = {
  VITE_API_URL: env.apiUrl,
  VITE_WS_ENDPOINT: env.wsEndpoint,
  VITE_GAMES_BASE_URL: env.gamesBaseUrl,
} as const;

export const missingEnv = Object.entries(required)
  .filter(([, value]) => !value)
  .map(([name]) => name);

if (missingEnv.length > 0) {
  console.error(`[config] Variáveis de ambiente ausentes: ${missingEnv.join(", ")}. Copie .env.example para .env e preencha.`);
}
