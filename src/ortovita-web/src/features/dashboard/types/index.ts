export interface Consultation {
  id: string;
  dateTime: string;
  type: string;
  status: string;
}

export type TimelineEventKind = "success" | "primary" | "icon";

export interface TimelineEvent {
  id: string;
  time: string;
  kind: TimelineEventKind;
  /** Glifo usado quando kind === "icon". */
  icon?: string;
  label: string;
  /** Trecho em destaque (ex.: nome do arquivo). */
  highlight?: string;
  downloadable?: boolean;
}

export interface Note {
  id: string;
  time: string;
  text: string;
}
