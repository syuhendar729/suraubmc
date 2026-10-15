// Logika jadwal agenda. Semua tanggal berupa string "YYYY-MM-DD" dan dihitung
// di zona waktu WIB (Asia/Jakarta) supaya hasilnya sama di server maupun browser.

import type { AgendaEvent, AgendaOccurrence, AgendaRange, AgendaRecurrence } from "./types";

const TIME_ZONE = "Asia/Jakarta";
const DAY_MS = 86_400_000;

const STEP_DAYS: Record<AgendaRecurrence, number> = { none: 0, daily: 1, weekly: 7, biweekly: 14 };

export const recurrenceLabels: Record<AgendaRecurrence, string> = {
  none: "Sekali (tanggal tertentu)",
  daily: "Setiap hari",
  weekly: "Setiap pekan",
  biweekly: "Setiap 2 pekan",
};

const toMs = (date: string) => Date.parse(`${date}T00:00:00Z`);
const fromMs = (ms: number) => new Date(ms).toISOString().slice(0, 10);

export function addDays(date: string, days: number) {
  return fromMs(toMs(date) + days * DAY_MS);
}

/** Tanggal dan jam saat ini di WIB. */
export function nowInJakarta(): { date: string; time: string } {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(new Date());
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "00";
  return { date: `${get("year")}-${get("month")}-${get("day")}`, time: `${get("hour")}:${get("minute")}` };
}

/** Awal dan akhir (inklusif) rentang filter; end null = tanpa batas. */
export function getRangeBounds(range: AgendaRange, today: string): { from: string; to: string | null } {
  if (range === "today") return { from: today, to: today };
  if (range === "week") {
    // Pekan Senin-Minggu
    const dow = new Date(toMs(today)).getUTCDay(); // 0 = Minggu
    const sinceMonday = (dow + 6) % 7;
    return { from: today, to: addDays(today, 6 - sinceMonday) };
  }
  if (range === "month") {
    const [y, m] = today.split("-").map(Number);
    return { from: today, to: fromMs(Date.UTC(y, m, 0)) }; // hari ke-0 bulan berikutnya = akhir bulan ini
  }
  return { from: today, to: null };
}

export const hhmm = (time: string) => time.slice(0, 5);

function hasEnded(event: AgendaEvent, date: string, now: { date: string; time: string }) {
  if (date !== now.date) return false;
  return hhmm(event.end_time ?? event.start_time) < now.time;
}

/** Kemunculan pertama pada/setelah `from` (tidak lewat `to`, tidak lewat end_date). */
function firstOccurrence(event: AgendaEvent, from: string, to: string | null): string | null {
  const step = STEP_DAYS[event.recurrence];
  let candidate: string;
  if (step === 0) {
    candidate = event.start_date;
    if (candidate < from) return null;
  } else {
    const anchor = event.start_date;
    if (from <= anchor) {
      candidate = anchor;
    } else {
      const diffDays = Math.round((toMs(from) - toMs(anchor)) / DAY_MS);
      candidate = addDays(anchor, Math.ceil(diffDays / step) * step);
    }
  }
  if (to && candidate > to) return null;
  if (event.end_date && candidate > event.end_date) return null;
  return candidate;
}

/**
 * Agenda yang akan datang pada rentang filter, satu kartu per event
 * (kajian berulang hanya muncul sekali, pada kemunculan terdekatnya).
 */
export function getUpcoming(events: AgendaEvent[], range: AgendaRange): AgendaOccurrence[] {
  const now = nowInJakarta();
  const { from, to } = getRangeBounds(range, now.date);

  const result: AgendaOccurrence[] = [];
  for (const event of events) {
    let date = firstOccurrence(event, from, to);
    if (date && hasEnded(event, date, now)) {
      // Hari ini sudah selesai: lihat kemunculan berikutnya (kalau berulang).
      date = event.recurrence === "none" ? null : firstOccurrence(event, addDays(date, 1), to);
    }
    if (date) result.push({ event, date });
  }

  return result.sort(
    (a, b) => a.date.localeCompare(b.date) || a.event.start_time.localeCompare(b.event.start_time),
  );
}

/** Kemunculan terdekat dari hari ini, tanpa batas rentang (null jika sudah berlalu semua). */
export function getNextOccurrence(event: AgendaEvent): string | null {
  return getUpcoming([event], "all")[0]?.date ?? null;
}

export function formatDateId(date: string, withWeekday = true) {
  return new Intl.DateTimeFormat("id-ID", {
    timeZone: "UTC",
    weekday: withWeekday ? "long" : undefined,
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(toMs(date)));
}

export function weekdayId(date: string) {
  return new Intl.DateTimeFormat("id-ID", { timeZone: "UTC", weekday: "long" }).format(new Date(toMs(date)));
}

export function formatTimeRange(event: Pick<AgendaEvent, "start_time" | "end_time">) {
  const start = hhmm(event.start_time);
  return event.end_time ? `${start} - ${hhmm(event.end_time)} WIB` : `${start} WIB`;
}

/** Keterangan hari untuk kartu: "Setiap hari", "Setiap Sabtu", "Setiap 2 pekan (Ahad)" atau tanggal. */
export function scheduleLabel(event: AgendaEvent, nextDate: string | null) {
  if (event.recurrence === "daily") return "Setiap hari";
  if (event.recurrence === "weekly") return `Setiap ${weekdayId(event.start_date)}`;
  if (event.recurrence === "biweekly") return `Setiap 2 pekan sekali, ${weekdayId(event.start_date)}`;
  return nextDate ? formatDateId(nextDate) : formatDateId(event.start_date);
}

export function formatInfaq(minInfaq: number) {
  return minInfaq > 0 ? `Rp ${minInfaq.toLocaleString("id-ID")}` : "Gratis";
}
