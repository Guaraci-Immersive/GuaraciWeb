const pad = (n: number) => String(n).padStart(2, "0");

/** Segunda-feira da semana de `date`, à meia-noite. */
export function startOfWeek(date: Date): Date {
  const result = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const sinceMonday = (result.getDay() + 6) % 7;
  result.setDate(result.getDate() - sinceMonday);
  return result;
}

export function addDays(date: Date, days: number): Date {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
}

/** AAAA-MM-DD (local) */
export function dateKey(date: Date): string {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

/** AAAA-MM-DDTHH:mm (local) */
export function toDateTime(date: Date, hours: number, minutes: number): string {
  return `${dateKey(date)}T${pad(hours)}:${pad(minutes)}`;
}

export function formatWeekRange(monday: Date): string {
  const sunday = addDays(monday, 6);
  const sameMonth = monday.getMonth() === sunday.getMonth();

  const start = monday.toLocaleDateString("pt-BR", sameMonth ? { day: "numeric" } : { day: "numeric", month: "short" });
  const end = sunday.toLocaleDateString("pt-BR", { day: "numeric", month: "long", year: "numeric" });
  return `${start} a ${end}`;
}
