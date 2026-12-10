import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

// Estilos globais primeiro (ordem da versão anterior: fontes → reset → variáveis → global → layout);
// os CSS de cada componente são carregados depois, junto com o App.
import "./shared/styles/fonts.css";
import "./shared/styles/reset.css";
import "./shared/styles/variables.css";
import "./shared/styles/global.css";
import "./shared/styles/layout.css";

import { App } from "./app/App";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
