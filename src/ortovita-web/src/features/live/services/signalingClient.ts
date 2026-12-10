import { Client, type IMessage, type StompSubscription } from "@stomp/stompjs";
import SockJS from "sockjs-client";
import { env } from "@/shared/config/env";

/**
 * Cliente STOMP sobre SockJS para a sinalização WebRTC
 * (SignalingController do backend Spring Boot).
 *
 * Mantém o mesmo transporte da versão anterior (SockJS + STOMP) usando
 * @stomp/stompjs, sucessor tipado da biblioteca stompjs 2.x.
 * Os destinos (topics) devem ser passados pelo módulo que consome o cliente.
 */
export class SignalingClient {
  private client: Client | null = null;

  connect(onConnect?: () => void, onError?: (reason: string) => void): void {
    this.client = new Client({
      webSocketFactory: () => new SockJS(env.wsEndpoint),
      reconnectDelay: 5000,
      onConnect: () => onConnect?.(),
      onStompError: (frame) => onError?.(frame.headers["message"] ?? "Erro STOMP"),
      onWebSocketError: () => onError?.("Falha na conexão WebSocket"),
    });
    this.client.activate();
  }

  subscribe(destination: string, handler: (message: IMessage) => void): StompSubscription | undefined {
    return this.client?.subscribe(destination, handler);
  }

  send(destination: string, body: unknown): void {
    this.client?.publish({ destination, body: JSON.stringify(body) });
  }

  async disconnect(): Promise<void> {
    await this.client?.deactivate();
    this.client = null;
  }
}
