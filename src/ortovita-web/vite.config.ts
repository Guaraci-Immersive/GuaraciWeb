import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // sockjs-client espera a variável `global` do Node; no navegador ela é globalThis.
  define: { global: "globalThis" },
  resolve: {
    alias: { "@": "/src" },
  },
  server: { port: 5173 },
});
