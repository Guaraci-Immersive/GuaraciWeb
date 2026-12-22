import { Client, type IMessage } from "@stomp/stompjs";
import { env } from "@/shared/config/env";
import { enterTransmission, type Transmission } from "./liveApi";

const rtcConfig: RTCConfiguration = {
  iceServers: [{ urls: "stun:stun.l.google.com:19302" }],
};

type Signal =
  | { type: "OFFER"; sdp: string }
  | { type: "ANSWER"; sdp: string }
  | { type: "ICE_CANDIDATE"; candidate: string; sdpMid: string | null; sdpMLineIndex: number | null };

interface LiveSessionHandlers {
  /** Chamado quando o vídeo remoto chega. */
  onStream: (stream: MediaStream) => void;
  /** Chamado quando a conexão WebRTC cai (failed/disconnected/closed). */
  onClosed: () => void;
}

/**
 * Uma sessão de transmissão (portada de js/live.js):
 * cria o RTCPeerConnection, conecta no WebSocket (SockJS + STOMP),
 * troca OFFER/ANSWER/ICE em /app/signal/{id} e /topic/signal/{id}
 * e avisa o backend com POST /live/{id}/entrar.
 */
export class LiveSession {
  private client: Client | null = null;
  private pc: RTCPeerConnection | null = null;
  private pendingIceCandidates: RTCIceCandidateInit[] = [];
  private hasRemoteDescription = false;
  private stopped = false;

  constructor(
    private readonly patientId: string,
    private readonly handlers: LiveSessionHandlers,
  ) {}

  async start(): Promise<Transmission> {
    this.pc = this.createPeerConnection();
    await this.connectWebSocket();
    return enterTransmission(this.patientId);
  }

  stop(): void {
    this.stopped = true;

    void this.client?.deactivate();
    this.client = null;

    this.pc?.close();
    this.pc = null;

    this.pendingIceCandidates = [];
    this.hasRemoteDescription = false;
  }

  private send(signal: Signal): void {
    this.client?.publish({
      destination: `/app/signal/${this.patientId}`,
      body: JSON.stringify(signal),
    });
  }

  private createPeerConnection(): RTCPeerConnection {
    const pc = new RTCPeerConnection(rtcConfig);

    pc.ontrack = (event) => {
      const [stream] = event.streams;
      if (stream) this.handlers.onStream(stream);
    };

    pc.onicecandidate = (event) => {
      if (!event.candidate || !this.client) return;

      this.send({
        type: "ICE_CANDIDATE",
        candidate: event.candidate.candidate,
        sdpMid: event.candidate.sdpMid,
        sdpMLineIndex: event.candidate.sdpMLineIndex,
      });
    };

    pc.onconnectionstatechange = () => {
      console.log("Estado da conexão WebRTC:", pc.connectionState);

      const lost = ["failed", "disconnected", "closed"].includes(pc.connectionState);
      if (lost && !this.stopped) this.handlers.onClosed();
    };

    return pc;
  }

  private async connectWebSocket(): Promise<void> {
    // SockJS só é carregado quando uma sessão LIVE começa (fora dela, nenhuma página o executa).
    const { default: SockJS } = await import("sockjs-client");

    return new Promise((resolve, reject) => {
      const client = new Client({
        webSocketFactory: () => new SockJS(env.wsEndpoint),
        reconnectDelay: 0, // sem reconexão automática, como na versão anterior
        onConnect: () => {
          client.subscribe(`/topic/signal/${this.patientId}`, (message) => {
            this.handleSignal(message).catch((error) => console.error("Erro ao processar sinal:", error));
          });
          resolve();
        },
        onStompError: (frame) => reject(new Error(frame.headers["message"] ?? "Erro STOMP")),
        onWebSocketError: () => reject(new Error("Falha na conexão WebSocket")),
        // O SockJS sinaliza "servidor fora do ar" como fechamento, não como erro.
        // Depois que a promise já resolveu, este reject não tem efeito.
        onWebSocketClose: () => reject(new Error("Conexão WebSocket encerrada")),
      });

      this.client = client;
      client.activate();
    });
  }

  private async handleSignal(message: IMessage): Promise<void> {
    const pc = this.pc;
    if (!pc) return;

    const signal = JSON.parse(message.body) as Signal;

    if (signal.type === "OFFER") {
      await pc.setRemoteDescription({ type: "offer", sdp: signal.sdp });
      this.hasRemoteDescription = true;

      for (const candidate of this.pendingIceCandidates) {
        await pc.addIceCandidate(candidate);
      }
      this.pendingIceCandidates = [];

      const answer = await pc.createAnswer();
      await pc.setLocalDescription(answer);

      this.send({ type: "ANSWER", sdp: answer.sdp ?? "" });
      return;
    }

    if (signal.type === "ICE_CANDIDATE") {
      const candidate: RTCIceCandidateInit = {
        candidate: signal.candidate,
        sdpMid: signal.sdpMid,
        sdpMLineIndex: signal.sdpMLineIndex,
      };

      // Candidatos que chegam antes do OFFER ficam na fila
      if (!this.hasRemoteDescription) {
        this.pendingIceCandidates.push(candidate);
        return;
      }

      await pc.addIceCandidate(candidate);
    }
  }
}
