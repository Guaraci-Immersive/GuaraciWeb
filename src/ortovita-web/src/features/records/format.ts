/** "2024-05-12T14:30" -> { date: "12/05/2024", time: "14:30" } (sem fuso, como digitado). */
export function formatSessionDate(value: string): { date: string; time: string } {
  const [datePart = "", timePart = ""] = value.split("T");
  const [year, month, day] = datePart.split("-");
  return { date: `${day}/${month}/${year}`, time: timePart.slice(0, 5) };
}

/** Data/hora atual no formato do <input type="datetime-local">. */
export function nowForInput(): string {
  const now = new Date();
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}T${pad(now.getHours())}:${pad(now.getMinutes())}`;
}
