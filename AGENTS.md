# AGENTS.md — Mover-Jogar (front-end)

Guia para agentes de código que trabalham neste repositório. Leia-o inteiro antes de gerar ou alterar qualquer arquivo.

## 1. O que é o sistema

Interface web da plataforma de jogos sérios para fisioterapia (também chamada de Guaraci / Lapidar Telemedicina nos arquivos). É o painel do fisioterapeuta. Hoje ele:

- lê o email do fisioterapeuta da query string (`?email=...`) e o guarda no `localStorage` (`fisioEmail`);
- consulta os pacientes do fisioterapeuta no backend via REST (`/api/metaquest`);
- inicia a transmissão ao vivo de um paciente pelo ID e recebe o vídeo por WebRTC, com sinalização via SockJS/STOMP (`/ws-live`);
- exibe dados do paciente, consultas, atividade em tempo real, anotações e perfil, em boa parte ainda **fixos no HTML ou no JavaScript**.

O desenvolvimento é feito **apenas em HTML, CSS e JavaScript**.

Para detalhes do projeto, consulte [src/GuaraciWeb/lapidar/README.md](src/GuaraciWeb/lapidar/README.md).

### Redirecionamento para links de jogos

O redirecionamento de um serviço externo para o link de um jogo é atribuição do **backend**. Não há tarefa de front-end definida para ele. Não crie telas, rotas ou redirecionamentos para isso sem o usuário confirmar o que o front-end deve fazer.

## 2. Regra principal: nada existente é alterado

- Funcionalidade nova é **aditiva**: os fluxos atuais (carregamento do paciente, entrada na sessão, live, perfil, timeline) continuam como estão.
- **Não modifique, renomeie, mova ou apague arquivos existentes** sem autorização do usuário.
- Toda funcionalidade nova vai em **arquivos novos** (`js/`, `css/`).
- Ligar um arquivo novo à aplicação exige mudar um existente (`<link>` ou marcação em `index.html`, inicialização em `main.js`, requisição nova em `api.js`). Nesses casos, **pare e peça autorização**, mostrando o trecho que será alterado e o motivo. Autorizada a mudança, limite-se a ela.
- Não "aproveite" para corrigir os problemas conhecidos da seção 9.

## 3. Stack

| Item | Versão / origem |
|---|---|
| Marcação | HTML5, página única `index.html` (`lang="pt-BR"`) |
| Estilo | CSS3 puro, um arquivo por área, variáveis em `css/variables.css` |
| Lógica | JavaScript puro com ES Modules (`import` / `export`) |
| HTTP | Fetch API |
| Tempo real | SockJS `1.6.1` e STOMP.js `2.3.3` (CDN jsDelivr, já presentes em `index.html`) |
| Vídeo | WebRTC nativo (`RTCPeerConnection`), STUN `stun.l.google.com:19302` |
| Persistência local | `localStorage` |
| Build | Nenhum: sem bundler, transpilador ou `package.json` |
| Testes | Nenhum configurado |
| Execução | Servidor HTTP estático local |

Não adicione framework (React, Vue, Angular), biblioteca (jQuery, Axios, Bootstrap, Tailwind), TypeScript, pré-processador CSS, bundler, `package.json` ou novo script de CDN sem autorização. SockJS e STOMP são as únicas bibliotecas externas e permanecem como estão.

## 4. Padrão de arquitetura

Aplicação estática em módulos, dentro de `src/GuaraciWeb/lapidar/`:

```text
index.html ──> js/main.js ──> módulos de tela ──> js/api.js ──HTTP──> backend
                                    │
                                    └──> js/live.js ──SockJS/STOMP + WebRTC──> backend
```

| Caminho | Responsabilidade |
|---|---|
| `index.html` | Estrutura e conteúdo inicial. Carrega os CSS, os scripts de CDN e `js/main.js`. |
| `js/main.js` | Inicialização: chama o `initialize...` de cada módulo no `DOMContentLoaded`. |
| `js/api.js` | Requisições HTTP à API (`API_BASE_URL` e função `request`). |
| `js/patient.js` | Nome e ID do paciente atual; o campo de ID aceita só dígitos. |
| `js/session.js` | Formulário "Entrar na sessão" e mensagens de status. |
| `js/live.js` | Transmissão ao vivo: STOMP, WebRTC e área de vídeo. |
| `js/realtime.js` | Timeline "Atividade em tempo real" (hoje com eventos fixos). |
| `js/profile.js` | Perfil do profissional (hoje com dados fixos). |
| `css/` | `fonts`, `reset`, `variables`, `global`, `layout` e um arquivo por área. |
| `assets/` | Ícones e logo em PNG. |
| `fonts/` | Fontes Nexa e Novecento Sans Wide, **não versionadas** (nomes no README). |

## 5. Skills disponíveis

Não há skills neste repositório. Siga as seções 4, 6, 7 e 8 deste arquivo e o padrão do código existente.

## 6. Convenções de código

Regras para todo código novo:

- **Sem comentários** e sem código morto, imports não usados ou `console.log`. `console.error` e `console.warn` são aceitos no tratamento de falhas.
- Indentação de 4 espaços, aspas duplas e ponto e vírgula, como nos arquivos existentes.
- Nomes de arquivos em minúsculas e sem espaços.
- Textos visíveis ao usuário em português do Brasil.

### HTML

- Elementos semânticos (`section`, `article`, `nav`, `button`, `form`).
- `id` para o que o JavaScript busca; classes para estilo.
- Acessibilidade: `label` em todo campo, `alt` em imagens (vazio nas decorativas), `aria-label` em botões só com ícone, `aria-live` em mensagens dinâmicas, `type` explícito em botões.
- Sem `style` ou `onclick` inline.

### CSS

- Classes no padrão BEM já usado: `bloco__elemento--modificador`.
- Cores, espaçamentos, raios, sombras, fontes e transições vêm das variáveis de `css/variables.css`. Se faltar uma variável, peça autorização para criá-la.
- Breakpoints do layout: `1200px`, `900px` e `680px`. Confira a tela nos três.
- Não use `!important`.

### JavaScript

- ES Modules, `const` / `let`, `async` / `await`.
- Cada módulo de tela exporta uma função `initialize<Nome>()`, que retorna sem erro se os elementos não existirem.
- Registre eventos com `addEventListener`.
- Requisições HTTP novas passam por `js/api.js`; não chame `fetch` direto em módulo de tela nem repita a URL base.
- Toda chamada assíncrona trata erro e mostra um estado compreensível na tela (carregando, vazio, falha).
- Ao entrar de novo na sessão ou ao sair dela, encerre conexões, timers e listeners criados.

## 7. Onde criar cada parte de uma funcionalidade nova

| O quê | Onde | Como |
|---|---|---|
| Lógica de tela | `js/<funcionalidade>.js` | Arquivo novo, exportando `initialize<Nome>()`. |
| Estilos | `css/<funcionalidade>.css` | Arquivo novo, BEM e variáveis existentes. |
| Marcação | `index.html` | Requer autorização. |
| Inicialização | `js/main.js` | Requer autorização. |
| Requisição à API | `js/api.js` | Requer autorização. Função exportada que usa `request`. |
| Ícones | `assets/icons/` | PNG, nome em minúsculas com hífen. |

Os caminhos são relativos a `src/GuaraciWeb/lapidar/`.

## 8. Contrato com o backend e segurança

Base REST: `http://localhost:8080/api/metaquest`. WebSocket: `http://localhost:8080/ws-live`.

| Chamada | Uso |
|---|---|
| `POST /login` com `{email, senha}` | Autenticação. Não devolve token. |
| `POST /cadastrar` com `{nome, fisioId}` | Cadastro de paciente. |
| `GET /{emailDoFisio}/meus-pacientes` | Lista de pacientes do fisioterapeuta. |
| `POST /live/{pacienteId}/entrar` | Inicia a transmissão. |
| STOMP `/topic/signal/{pacienteId}` | Recebe `OFFER` e `ICE_CANDIDATE`. |
| STOMP `/app/signal/{pacienteId}` | Envia `ANSWER` e `ICE_CANDIDATE`. |

O código do backend não está neste repositório. Não invente endpoints nem campos; se o formato de uma requisição ou resposta não estiver definido, **pergunte ao usuário antes de implementar**. O front-end não fala MQTT.

Requisitos de segurança:

1. Dados da API, da URL ou digitados pelo usuário entram na página com `textContent` ou `createElement`, nunca interpolados em `innerHTML`.
2. Valores usados em caminhos de URL passam por `encodeURIComponent`.
3. Nunca redirecione (`location`, `window.open`, `href`) para uma URL vinda da query string ou da requisição sem validá-la contra uma lista de destinos permitidos.
4. Não guarde senha, token ou dados clínicos no `localStorage`.
5. Não registre no console dados pessoais do paciente.
6. Nenhum segredo ou chave no código: tudo no front-end é público.
7. O email no `localStorage` é só contexto de tela, não é autenticação.

## 9. Problemas conhecidos (fora do escopo)

Não corrija sem o usuário pedir:

- `js/patient.js`: `buscarMeusPacientes`, `entrarNaTransmissao` e `getPatients` usam `API_URL` e `patients`, que não existem no módulo. Não importe essas funções.
- A URL da API está repetida em `js/api.js` e `js/live.js`; `live.js` chama `fetch` direto.
- `js/api.js`: passar `options.headers` para `request` descarta o `Content-Type`.
- `js/realtime.js`: `escapeHtml` não escapa aspas, então não serve para valores de atributo.
- Há dados de paciente, consultas, anotações, timeline e perfil fixos no código.
- Não há tela de login.
- O código existente tem `console.log` e comentários.

## 10. Como executar

```bash
cd src/GuaraciWeb/lapidar
python -m http.server 8000
```

Abra `http://localhost:8000/?email=<email-do-fisioterapeuta>`. Não abra o `index.html` por `file://`, pois os ES Modules não carregam. O backend precisa estar na porta `8080`.

Não há testes automatizados: a verificação é manual, no navegador, com o console e a aba Network abertos.

## 11. Checklist antes de concluir

1. Algum arquivo existente foi modificado? Se sim, havia autorização explícita?
2. A solução usa apenas HTML, CSS e JavaScript, sem dependência nova?
3. O código novo segue a seção 6 e usa as variáveis de `css/variables.css`?
4. Dados externos são inseridos na página sem risco de XSS?
5. Há estados de carregamento, vazio e erro?
6. A tela foi conferida no navegador, sem erros no console, nos três breakpoints? Se não foi possível verificar, diga isso.
7. O código novo está sem comentários, imports não usados ou código morto?
