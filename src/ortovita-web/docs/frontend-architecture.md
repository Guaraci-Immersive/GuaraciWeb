# Arquitetura Front-end | Ortovita

## 1. Objetivo

Este documento descreve a arquitetura do front-end da plataforma de telemedicina, migrado de HTML, CSS e JavaScript para React e TypeScript.

A migração tem como objetivo facilitar a manutenção, a escalabilidade, a reutilização de componentes e o desenvolvimento das próximas funcionalidades, preservando a integração com o backend existente.

## 2. Stack tecnológica

| Tecnologia | Responsabilidade |
|---|---|
| React | Construção de interfaces e componentes reutilizáveis. |
| TypeScript | Tipagem estática e segurança durante o desenvolvimento. |
| Vite | Ambiente de desenvolvimento e build de produção. |
| React Router | Gerenciamento de rotas e navegação. |
| CSS puro | Estilização e manutenção da identidade visual. |
| Fetch API | Comunicação HTTP com o backend. |
| WebRTC | Comunicação audiovisual em tempo real. |
| SockJS | Transporte da comunicação em tempo real. |
| STOMP | Troca de mensagens e sinalização das sessões. |

A escolha dessa stack considera a complexidade das próximas funcionalidades, a facilidade de manutenção e a possibilidade de desenvolvimento paralelo entre os integrantes da equipe.

## 3. Arquitetura por funcionalidades

O projeto utiliza uma arquitetura modular baseada em funcionalidades (Feature-Based Architecture).

Cada funcionalidade possui seu próprio diretório, permitindo organizar páginas, componentes, serviços, hooks, tipos e dados de acordo com suas responsabilidades.

Elementos utilizados por diferentes funcionalidades ficam no diretório `shared`.

## 4. Estrutura de diretórios

```text
ortovita-web/
├── docs/
│   └── frontend-architecture.md
├── public/
│   └── assets/
│       └── logo/
├── src/
│   ├── app/
│   │   ├── App.tsx
│   │   └── router.tsx
│   ├── features/
│   │   ├── agenda/
│   │   ├── dashboard/
│   │   │   ├── components/
│   │   │   ├── data/
│   │   │   ├── types/
│   │   │   ├── hooks.ts
│   │   │   └── DashboardPage.tsx
│   │   ├── games/
│   │   ├── live/
│   │   │   └── services/
│   │   ├── notifications/
│   │   ├── patients/
│   │   │   └── services/
│   │   ├── profile/
│   │   │   └── services/
│   │   ├── records/
│   │   └── session/
│   ├── shared/
│   │   ├── components/
│   │   ├── config/
│   │   ├── layouts/
│   │   ├── services/
│   │   └── styles/
│   └── main.tsx
├── package.json
└── README.md
```

## 5. Responsabilidades dos módulos

### App

Responsável pela estrutura principal da aplicação e pela configuração das rotas.

- `App.tsx`: componente principal da aplicação.
- `router.tsx`: configuração das rotas.
- `main.tsx`: ponto de entrada da aplicação React.

### Features

| Módulo | Responsabilidade |
|---|---|
| dashboard | Dashboard, informações do paciente, consultas e monitoramento. |
| agenda | Estrutura inicial da agenda de atendimentos. |
| patients | Gerenciamento e cadastro de pacientes. |
| profile | Perfil profissional e serviços de autenticação. |
| records | Estrutura inicial dos prontuários. |
| notifications | Estrutura inicial das notificações. |
| games | Estrutura inicial da área de jogos. |
| live | Serviços de comunicação em tempo real. |
| session | Gerenciamento do estado compartilhado da sessão e do paciente atual. |

Os módulos ainda não implementados integralmente possuem estruturas iniciais para desenvolvimento nas próximas sprints.

### Shared

Responsável pelos recursos compartilhados entre funcionalidades.

- `components/`: componentes reutilizáveis.
- `config/`: configurações da marca e do ambiente.
- `layouts/`: estrutura visual compartilhada.
- `services/`: serviços comuns de comunicação HTTP.
- `styles/`: estilos globais, fontes e variáveis CSS.

## 6. Layout e navegação

A navegação é gerenciada pelo React Router.

O componente `AppLayout` centraliza a estrutura visual das páginas, incluindo:

- Sidebar fixa;
- Header compartilhado;
- Área de conteúdo das rotas por meio do `Outlet`.

Essa organização evita a duplicação da estrutura visual em cada página.

## 7. Gerenciamento de estado

O gerenciamento de estado utiliza os recursos nativos do React, incluindo hooks e Context API.

O `SessionContext.tsx` centraliza as informações relacionadas à sessão e ao paciente atual.

Estados específicos de cada funcionalidade devem permanecer em seus respectivos componentes ou hooks.

Não foram adicionadas bibliotecas externas de gerenciamento de estado nesta etapa, evitando complexidade desnecessária.

## 8. Integração com o backend

A comunicação com o backend Java/Spring Boot utiliza a Fetch API.

O arquivo `shared/services/http.ts` centraliza a comunicação HTTP, enquanto os serviços específicos permanecem dentro das respectivas funcionalidades.

| Arquivo | Responsabilidade |
|---|---|
| http.ts | Comunicação HTTP compartilhada. |
| patientsApi.ts | Operações relacionadas aos pacientes. |
| authApi.ts | Operações relacionadas à autenticação. |
| liveApi.ts | Operações relacionadas às sessões em tempo real. |
| LiveSession.ts | Gerenciamento da comunicação WebRTC e sinalização. |

As configurações de conexão são definidas por variáveis de ambiente.

```env
VITE_API_URL=http://localhost:8080/api/metaquest
VITE_WS_ENDPOINT=http://localhost:8080/ws-live
```

O arquivo `.env` deve permanecer fora do controle de versão. Informações sensíveis não devem ser armazenadas em variáveis expostas pelo Vite.

## 9. Comunicação em tempo real

A arquitetura mantém as tecnologias utilizadas anteriormente para comunicação em tempo real:

- WebRTC;
- SockJS;
- STOMP.

A lógica foi organizada principalmente no módulo `features/live`, separando os serviços de comunicação dos componentes responsáveis pela interface.

O fluxo de sessão também utiliza o módulo `features/session` para compartilhar informações entre componentes.

A validação completa com o backend real deverá ser realizada na etapa de integração.

## 10. Identidade visual

A identidade visual utiliza como referência a marca Espaço Funcional Ortovita.

As cores são centralizadas no arquivo:

```text
src/shared/styles/variables.css
```

A paleta base utiliza:

| Cor | Código |
|---|---|
| Verde-lima | #9AC31C |
| Verde | #52B47B |
| Azul-turquesa | #1AAFC0 |
| Cinza | #575757 |

Os componentes devem utilizar variáveis semânticas de CSS, evitando a repetição de valores fixos.

Os arquivos da logo ficam em `public/assets/logo/`.

A paleta foi derivada da logo disponibilizada e poderá ser ajustada conforme o manual oficial da marca.

## 11. Convenções de desenvolvimento

Para manter a consistência do projeto, recomenda-se:

- Utilizar TypeScript em novos componentes e serviços.
- Nomear componentes utilizando PascalCase.
- Organizar funcionalidades dentro de `features/`.
- Manter componentes compartilhados dentro de `shared/components/`.
- Separar a comunicação com APIs da camada visual.
- Manter estilos específicos próximos aos respectivos componentes.
- Utilizar variáveis CSS para cores e propriedades compartilhadas.
- Evitar duplicação de código.
- Criar componentes reutilizáveis quando necessário.
- Manter dados simulados separados dos serviços reais.
- Evitar dependências externas sem necessidade técnica.

## 12. Execução local

A partir do diretório `src/ortovita-web`:

### Instalação das dependências

```bash
npm install
```

### Configuração do ambiente

```bash
cp .env.example .env
```

Ajustar as variáveis de ambiente conforme a configuração do backend.

### Ambiente de desenvolvimento

```bash
npm run dev
```

### Verificação de tipagem

```bash
npm run typecheck
```

### Build de produção

```bash
npm run build
```

### Visualização do build

```bash
npm run preview
```

Os arquivos gerados pelo build ficam no diretório `dist/`.

## 13. Status da implementação

- Migração para React e TypeScript realizada.
- Ambiente de desenvolvimento configurado.
- Estrutura modular implementada.
- Dashboard migrado.
- Sidebar e Header compartilhados implementados.
- Rotas iniciais configuradas.
- Identidade visual Ortovita aplicada.
- Serviços de comunicação HTTP migrados.
- Lógica de sessão e WebRTC migrada.
- Build de produção executado com sucesso.

## 14. Pendências técnicas

- Validação da integração com o backend real.
- Validação completa da comunicação WebRTC.
- Desenvolvimento das funcionalidades previstas nas próximas sprints.
- Confirmação da disponibilidade e do licenciamento das fontes Nexa e Novecento Sans Wide.
- Recuperação ou substituição dos ícones utilizados na versão anterior.
- Validação da identidade visual conforme o manual oficial da marca.
- Substituição progressiva dos dados simulados por dados reais.
- Implementação de testes automatizados.

Os avisos relacionados às fontes não impediram a geração do build de produção.

## 15. Evolução da arquitetura

A arquitetura poderá evoluir conforme as necessidades do projeto.

Bibliotecas adicionais para gerenciamento de dados, formulários, validação, calendários e testes poderão ser avaliadas durante o desenvolvimento das próximas funcionalidades.

A inclusão de novas dependências deverá considerar a necessidade técnica, a manutenção e a compatibilidade com a estrutura existente.