/// <reference types="vite/client" />

/** Variáveis de ambiente do front-end (documentadas em .env.example). */
interface ImportMetaEnv {
  readonly VITE_API_URL?: string;
  readonly VITE_WS_ENDPOINT?: string;
  readonly VITE_GAMES_BASE_URL?: string;
  readonly VITE_API_WITH_CREDENTIALS?: string;
  readonly VITE_AUTH_BYPASS?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
