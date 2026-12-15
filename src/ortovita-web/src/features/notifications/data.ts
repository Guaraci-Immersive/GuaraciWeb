import type { AppNotification } from "./types";

// Dados de demonstração (relativos a agora, para a tela nunca abrir vazia).
// Substituir pela API/WebSocket de notificações.
const TEMPLATE: Array<Omit<AppNotification, "createdAt"> & { minutesAgo: number }> = [
  {
    id: "n1",
    kind: "appointment",
    title: "Consulta em 30 minutos",
    message: "Luciana Prado, às 14:30: avaliação inicial.",
    minutesAgo: 5,
    read: false,
    link: "/agenda",
  },
  {
    id: "n2",
    kind: "appointment",
    title: "Consulta cancelada",
    message: "João Pedro Alves cancelou a consulta de segunda-feira às 10:00.",
    minutesAgo: 95,
    read: false,
    link: "/agenda",
  },
  {
    id: "n3",
    kind: "patient",
    title: "Evolução pendente",
    message: "Carlos Lima: registre a evolução da última sessão no prontuário.",
    minutesAgo: 60 * 26,
    read: false,
    link: "/historico",
  },
  {
    id: "n4",
    kind: "patient",
    title: "Novo paciente cadastrado",
    message: "Rafaela Nunes foi adicionada à sua lista de pacientes.",
    minutesAgo: 60 * 30,
    read: true,
    link: "/pacientes",
  },
  {
    id: "n5",
    kind: "system",
    title: "Sessão ao vivo encerrada",
    message: "A transmissão com o dispositivo do paciente foi encerrada.",
    minutesAgo: 60 * 52,
    read: true,
  },
  {
    id: "n6",
    kind: "system",
    title: "Nova identidade visual",
    message: "O sistema agora usa as cores e a logo do Espaço Funcional Ortovita.",
    minutesAgo: 60 * 24 * 6,
    read: true,
  },
];

export function buildMockNotifications(now = new Date()): AppNotification[] {
  return TEMPLATE.map(({ minutesAgo, ...rest }) => ({
    ...rest,
    createdAt: new Date(now.getTime() - minutesAgo * 60_000).toISOString(),
  }));
}
