export const env = {
  apiUrl: import.meta.env.VITE_API_URL ?? "http://localhost:8080",
  wsEndpoint: import.meta.env.VITE_WS_ENDPOINT ?? "http://localhost:8080/ws",
} as const;
