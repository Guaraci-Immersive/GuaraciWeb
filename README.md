# Ortovita Telemedicina | Front-end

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

## Estrutura (feature-based)

```
src/
  app/                  App, rotas (router.tsx)
  features/
    dashboard/          DashboardPage, components/, hooks.ts, types/, data/ (mocks)
    session/            SessionContext (paciente atual + "Entrar na sessão")
    live/services/      LiveSession.ts (WebRTC + SockJS/STOMP), liveApi.ts
    patients/services/  patientsApi.ts (meus-pacientes, cadastrar)
    profile/services/   authApi.ts (login)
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

## Origem do código portado (js/ da versão HTML)
| Arquivo antigo | Agora |
|---|---|
| `api.js` | `shared/services/http.ts` + `features/*/services/*Api.ts` |
| `live.js` | `features/live/services/LiveSession.ts` + `LiveCard.tsx` |
| `session.js`, `main.js` | `features/session/SessionContext.tsx` + `Header.tsx` |
| `patient.js` | `SessionContext.tsx` (carrega 1º paciente) + `patientsApi.ts` |
| `profile.js` | `features/profile/data.ts` + `Sidebar.tsx` |
| `realtime.js` | `features/dashboard/components/ConsultationMonitor.tsx` |

O e-mail do fisioterapeuta vem de `?email=...` na URL (salvo em `localStorage` como `fisioEmail`), como antes.

## Prontuário e evolução (FRONT-F05)
Tela `/historico` (menu Histórico; também aberta pelo "Ver todas" do dashboard) em `src/features/records/`.
Os campos da ficha (data/hora, queixa atual, conduta aplicada, evolução observada, observações, anexos) são uma
**proposta inicial**: validar com backend/produto a ficha oficial e ajustar `types.ts` e `components/EvolutionDialog.tsx`.
Os registros ficam em memória (`hooks.ts`); ao integrar com a API, trocar só esse arquivo.

## Menu de jogos (FRONT-03)
O cabeçalho tem 3 botões de acesso rápido aos jogos (`shared/components/Header/GamesMenu.tsx`).
Nomes e rotas ficam em `src/features/games/data.ts` (hoje placeholders `/jogos/jogo-1..3`).
Para apontar para um link externo, troque `to` por `externalUrl` no jogo correspondente.

## Resumo clínico / bio (FRONT-F04)
Bloco "Resumo clínico" no card "Dados do paciente" (`ClinicalBio.tsx`): limita o texto a 3 linhas (2 em notebooks baixos)
com "Ver mais/Ver menos", e mostra um aviso discreto quando não há resumo. O botão **Editar** abre um modal para
editar o resumo (`BioDialog.tsx`); hoje só em memória (`updatePatientBio` no `SessionContext`).
Pendente com backend/produto: de onde vem o resumo (gerado a partir do histórico ou digitado) e o endpoint para salvá-lo.
