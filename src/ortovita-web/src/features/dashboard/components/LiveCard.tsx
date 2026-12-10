import { useEffect, useRef } from "react";
import "./LiveCard.css";

interface LiveCardProps {
  /** Stream remoto (WebRTC). Sem stream, exibe o estado offline. */
  stream?: MediaStream | null;
}

export function LiveCard({ stream = null }: LiveCardProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) videoRef.current.srcObject = stream;
  }, [stream]);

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
        className={`live-card__screen${stream ? " live-card__screen--connected" : ""}`}
        id="live-screen"
        aria-label="Área de transmissão da consulta"
      >
        {stream ? (
          <video ref={videoRef} className="live-card__video" autoPlay playsInline />
        ) : (
          <div className="live-card__offline">
            <div className="live-card__offline-icon" aria-hidden="true">
              ◉
            </div>
            <h3 className="live-card__offline-title">Sessão offline</h3>
            <p className="live-card__offline-description">
              Insira o ID do paciente e entre na sessão para iniciar o atendimento.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
