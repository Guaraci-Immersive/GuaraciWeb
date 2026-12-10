export const env = {
  /** Base da API REST (inclui o prefixo /api/metaquest). */
  apiUrl: import.meta.env.VITE_API_URL ?? "http://localhost:8080/api/metaquest",
  /** Endpoint SockJS/STOMP da sinalização WebRTC. */
  wsEndpoint: import.meta.env.VITE_WS_ENDPOINT ?? "http://localhost:8080/ws-live",
} as const;
