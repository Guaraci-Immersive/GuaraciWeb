import { useMemo, useState } from "react";
import { usePatients } from "@/features/patients/PatientsContext";
import { useOpenPatient } from "@/features/patients/useOpenPatient";
import { buildMockAppointments } from "./data";
import { addDays, dateKey, formatWeekRange, startOfWeek } from "./dates";
import { STATUS_LABEL, type Appointment } from "./types";
import "./AgendaPage.css";

/** Agenda: visão semanal com paciente, horário e status de cada consulta. */
export function AgendaPage() {
  const { patients } = usePatients();
  const openPatient = useOpenPatient();
  const today = useMemo(() => new Date(), []);

  // TODO: trocar pelos agendamentos da API.
  const [appointments] = useState<Appointment[]>(() => buildMockAppointments(patients));
  const [monday, setMonday] = useState(() => startOfWeek(today));

  const days = Array.from({ length: 7 }, (_, index) => addDays(monday, index));
  const todayKey = dateKey(today);
  const isCurrentWeek = dateKey(monday) === dateKey(startOfWeek(today));

  const byDay = useMemo(() => {
    const map = new Map<string, Appointment[]>();
    for (const appointment of appointments) {
      const key = appointment.dateTime.slice(0, 10);
      map.set(key, [...(map.get(key) ?? []), appointment].sort((a, b) => a.dateTime.localeCompare(b.dateTime)));
    }
    return map;
  }, [appointments]);

  const weekTotal = days.reduce((sum, day) => sum + (byDay.get(dateKey(day))?.length ?? 0), 0);

  return (
    <div className="agenda-page">
      <section className="card agenda" aria-labelledby="agenda-title">
        <div className="agenda__header">
          <div>
            <h1 className="card__title" id="agenda-title">
              Agenda
            </h1>
            <p className="agenda__summary" role="status" aria-live="polite">
              {formatWeekRange(monday)} · {weekTotal} {weekTotal === 1 ? "consulta" : "consultas"}
            </p>
          </div>

          <div className="agenda__nav" role="group" aria-label="Navegar entre semanas">
            <button type="button" className="agenda__button agenda__button--icon" onClick={() => setMonday(addDays(monday, -7))} aria-label="Semana anterior">
              ‹
            </button>
            <button type="button" className="agenda__button" onClick={() => setMonday(startOfWeek(today))} disabled={isCurrentWeek}>
              Hoje
            </button>
            <button type="button" className="agenda__button agenda__button--icon" onClick={() => setMonday(addDays(monday, 7))} aria-label="Próxima semana">
              ›
            </button>
          </div>
        </div>

        <ol className="agenda__week">
          {days.map((day) => {
            const key = dateKey(day);
            const items = byDay.get(key) ?? [];
            const isToday = key === todayKey;

            return (
              <li className={`agenda-day${isToday ? " agenda-day--today" : ""}`} key={key}>
                <header className="agenda-day__header">
                  <span className="agenda-day__weekday">
                    {day.toLocaleDateString("pt-BR", { weekday: "short" }).replace(".", "")}
                  </span>
                  <span className="agenda-day__date">
                    {day.toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit" })}
                  </span>
                  {isToday && <span className="agenda-day__today">Hoje</span>}
                </header>

                {items.length === 0 ? (
                  <p className="agenda-day__empty">Sem consultas</p>
                ) : (
                  <ul className="agenda-day__list">
                    {items.map((appointment) => (
                      <li className={`appointment appointment--${appointment.status}`} key={appointment.id}>
                        <div className="appointment__top">
                          <time className="appointment__time" dateTime={appointment.dateTime}>
                            {appointment.dateTime.slice(11, 16)}
                          </time>
                          <span className={`status-badge status-badge--${appointment.status}`}>
                            {STATUS_LABEL[appointment.status]}
                          </span>
                        </div>

                        <button
                          type="button"
                          className="appointment__patient"
                          onClick={() => openPatient(appointment.patientId, "/")}
                          title="Abrir dashboard do paciente"
                        >
                          {appointment.patientName}
                        </button>
                        <span className="appointment__type">{appointment.type}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            );
          })}
        </ol>
      </section>
    </div>
  );
}
