# Lapidar Telemedicina — Front-end

React + TypeScript + Vite + React Router + CSS puro.
Identidade visual: **Espaço Funcional Ortovita**.

## Rodando localmente

```bash
npm install
cp .env.example .env     # ajuste VITE_API_URL e VITE_WS_ENDPOINT
npm run dev              # http://localhost:5173
npm run build            # tsc + build de produção em /dist
```

### Antes de rodar, copie os arquivos estáticos da versão anterior
| Origem (versão HTML) | Destino |
|---|---|
| `assets/icons/*.png` | `public/assets/icons/` |
| `fonts/*` (Nexa, Novecento Sans Wide) | `public/fonts/` |
| `js/*` (live, WebRTC, etc.) | portar para `src/features/live/` (ver abaixo) |

## Estrutura (feature-based)

```
src/
  app/                  App, rotas (router.tsx)
  features/
    dashboard/          DashboardPage, components/, hooks.ts, types/, data/ (mocks)
    session/            SessionContext (paciente atual + "Entrar na sessão")
    live/services/      signalingClient.ts (SockJS + STOMP)
    agenda/ patients/ records/ profile/ notifications/ games/   (placeholders)
  shared/
    components/         Sidebar, Header, PlaceholderPage
    layouts/            AppLayout (sidebar fixa + header + <Outlet/>)
    config/             brand.ts, env.ts
    services/           http.ts (Fetch API)
    styles/             variables.css (TEMA), reset, global, layout, fonts
public/assets/logo/     logo oficial (completa + símbolo)
```

## Tema / paleta

Todas as cores ficam em `src/shared/styles/variables.css`.
- Bloco **PALETA DA MARCA** (`--brand-*`): valores da logo (`#9AC31C`, `#52B47B`, `#1AAFC0`, `#575757`) e variações escurecidas para contraste AA com texto branco.
- Bloco **TOKENS SEMÂNTICOS** (`--color-primary`, `--color-sidebar`, `--color-success`...): é o que os componentes usam. Nenhum componente tem cor da marca fixa no CSS.

Para ajustar a paleta ao manual de marca, edite apenas o bloco `--brand-*`.

## Logo
- `ortovita-logo.svg`: logo completa, recortada (o original tem margem transparente no canvas 1080×1080).
- `ortovita-symbol.svg`: só o símbolo; usado quando a sidebar recolhe (≤ 900px).
- `Espaco_Funcional_Ortovita_logo.svg`: arquivo original, preservado.
