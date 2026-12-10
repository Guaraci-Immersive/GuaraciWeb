import { useState, type FormEvent } from "react";
import { Icon } from "@/shared/components/Icon/Icon";
import type { Note, TimelineEvent } from "../types";
import "./ConsultationMonitor.css";

interface ConsultationMonitorProps {
  timeline: TimelineEvent[];
  notes: Note[];
  onAddNote: (text: string) => void;
}

export function ConsultationMonitor({ timeline, notes, onAddNote }: ConsultationMonitorProps) {
  return (
    <section className="card consultation-monitor">
      <RealtimePanel timeline={timeline} />
      <NotesPanel notes={notes} onAddNote={onAddNote} />
    </section>
  );
}

function RealtimePanel({ timeline }: { timeline: TimelineEvent[] }) {
  return (
    <div className="realtime-panel" aria-labelledby="realtime-title">
      <div className="realtime-panel__header">
        <h2 className="card__title" id="realtime-title">
          Atividade em tempo real
        </h2>
      </div>

      <div className="realtime-timeline">
        {timeline.map((event) => (
          <div className="timeline-item" key={event.id}>
            <time className="timeline-item__time" dateTime={event.time}>
              {event.time}
            </time>

            {event.kind === "icon" ? (
              <span className="timeline-item__icon" aria-hidden="true">
                {event.icon}
              </span>
            ) : (
              <span className={`timeline-item__marker timeline-item__marker--${event.kind}`} aria-hidden="true" />
            )}

            <div className="timeline-item__content">
              <span>
                {event.label}
                {event.highlight && (
                  <>
                    {" "}
                    <strong>{event.highlight}</strong>
                  </>
                )}
              </span>

              {event.downloadable && (
                <button type="button" className="timeline-item__download" aria-label={`Baixar ${event.highlight}`}>
                  <Icon name="download" size={18} />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function NotesPanel({ notes, onAddNote }: { notes: Note[]; onAddNote: (text: string) => void }) {
  const [text, setText] = useState("");

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    onAddNote(text);
    setText("");
  }

  return (
    <div className="notes-panel" aria-labelledby="notes-title">
      <form className="notes-panel__form" onSubmit={handleSubmit}>
        <label htmlFor="note-input" className="sr-only">
          Nova anotação
        </label>
        <input
          type="text"
          id="note-input"
          name="note"
          className="notes-panel__input"
          placeholder="Digite uma anotação..."
          autoComplete="off"
          value={text}
          onChange={(event) => setText(event.target.value)}
        />
        <button type="submit" className="notes-panel__button">
          Adicionar
        </button>
      </form>

      <div className="notes-panel__content">
        <h2 className="card__title" id="notes-title">
          Anotações
        </h2>

        <div className="notes-list">
          {notes.map((note) => (
            <article className="note-item" key={note.id}>
              <time className="note-item__time" dateTime={note.time}>
                {note.time}
              </time>
              <p className="note-item__text">{note.text}</p>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
