import { useEffect, useRef } from "react";
import "./LiveCard.css";

interface LiveCardProps {
  /** Há uma sessão em andamento: mostra o vídeo (preto até o stream chegar). */
  active?: boolean;
  /** Stream remoto (WebRTC). */
  stream?: MediaStream | null;
}

export function LiveCard({ active = false, stream = null }: LiveCardProps) {
  const showVideo = active || stream !== null;
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.srcObject = stream;
    if (stream) {
      video.play().catch((error) => console.warn("Não foi possível iniciar o vídeo automaticamente:", error));
    }
  }, [stream, showVideo]);

  return (
    <section className="card live-card" aria-labelledby="live-title">
      <div className="card__header">
        <div className="live-card__title-wrapper">
          <span className="live-status" aria-hidden="true"></span>
          <h2 className="card__title" id="live-title">
            LIVE
          </h2>
        </div>
      </div>

      <div
        className={`live-card__screen${showVideo ? " live-card__screen--connected" : ""}`}
        id="live-screen"
        aria-label="Área de transmissão da consulta"
      >
        {showVideo ? (
          <video ref={videoRef} className="live-card__video" autoPlay playsInline />
        ) : (
          <div className="live-card__offline">
            <div className="live-card__offline-icon" aria-hidden="true">
              ◉
            </div>
            <h3 className="live-card__offline-title">Sessão offline</h3>
            <p className="live-card__offline-description">
              Aguardando o paciente. A transmissão aparece aqui assim que o dispositivo se conectar.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
