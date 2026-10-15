export type AgendaRecurrence = "none" | "daily" | "weekly" | "biweekly";

export interface AgendaEvent {
  id: number;
  slug: string;
  title: string;
  poster: string;
  description: string;
  location: string;
  start_date: string; // YYYY-MM-DD
  start_time: string; // HH:MM:SS
  end_time: string | null;
  recurrence: AgendaRecurrence;
  end_date: string | null;
  min_infaq: number;
  created_at: string;
  updated_at: string;
}

export type AgendaRange = "today" | "week" | "month" | "all";

export interface AgendaOccurrence {
  event: AgendaEvent;
  date: string; // YYYY-MM-DD: kemunculan terdekat dalam rentang filter
}
