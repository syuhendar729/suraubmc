import Image from "next/image";
import Link from "next/link";
import { getAgendaEvents } from "../../../lib/agenda/queries";
import { getUpcoming, formatInfaq, formatTimeRange, scheduleLabel, recurrenceLabels } from "../../../lib/agenda/schedule";
import type { AgendaRange } from "../../../lib/agenda/types";
import { CalendarIcon, ClockIcon } from "./AgendaIcons";

const filters: { value: AgendaRange; label: string; empty: string }[] = [
  { value: "today", label: "Hari ini", empty: "Tidak ada agenda hari ini." },
  { value: "week", label: "Pekan ini", empty: "Tidak ada agenda pekan ini." },
  { value: "month", label: "Bulan ini", empty: "Tidak ada agenda bulan ini." },
  { value: "all", label: "Semua", empty: "Belum ada agenda yang akan datang." },
];

export default async function AgendaPage({
  searchParams,
}: {
  searchParams: Promise<{ range?: string }>;
}) {
  const { range: rangeParam } = await searchParams;
  const active = filters.find((f) => f.value === rangeParam) ?? filters[1];

  const events = await getAgendaEvents();
  const upcoming = getUpcoming(events, active.value);

  return (
    <div className="min-h-screen bg-surau-cream">
      <section className="bg-blue-fade pt-14 pb-24 md:pt-20 md:pb-32 px-6 text-center">
        <span className="text-surau-new-yellow font-bold tracking-widest text-sm uppercase mb-3 block">
          — Kegiatan Surau BMC
        </span>
        <h1 className="text-4xl md:text-5xl font-extrabold text-white leading-tight">Agenda</h1>
        <p className="text-white/80 mt-3 max-w-xl mx-auto">
          Jadwal kajian dan kegiatan yang akan datang. Yuk hadir dan ramaikan bersama!
        </p>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-10 md:py-14">
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {filters.map((f) => (
            <Link
              key={f.value}
              href={`/agenda?range=${f.value}`}
              scroll={false}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-colors ${
                f.value === active.value
                  ? "bg-surau-blue text-white shadow-md"
                  : "bg-white text-surau-blue border border-surau-blue/20 hover:bg-surau-blue/10"
              }`}
            >
              {f.label}
            </Link>
          ))}
        </div>

        {upcoming.length === 0 ? (
          <p className="text-center text-gray-500 py-16">{active.empty}</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {upcoming.map(({ event, date }) => (
              <Link
                key={event.id}
                href={`/agenda/${event.slug}`}
                className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow flex flex-col"
              >
                <div className="relative aspect-[4/5] bg-surau-blue/10 overflow-hidden">
                  {event.poster ? (
                    <Image
                      src={event.poster}
                      alt={event.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
                    />
                  ) : (
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-surau-blue to-blue-900 p-6 text-center">
                      <CalendarIcon className="w-10 h-10 text-surau-new-yellow" />
                      <span className="text-white font-extrabold text-lg leading-snug">{event.title}</span>
                    </div>
                  )}
                  {event.recurrence !== "none" && (
                    <span className="absolute left-3 bottom-3 bg-surau-new-yellow text-surau-blue text-xs font-bold px-3 py-1 rounded-md shadow">
                      {recurrenceLabels[event.recurrence]}
                    </span>
                  )}
                </div>

                <div className="p-4 flex flex-col gap-2 flex-1">
                  <h2 className="font-bold text-slate-900 leading-snug line-clamp-2">{event.title}</h2>
                  <p className="flex items-start gap-2 text-sm text-gray-600">
                    <CalendarIcon className="w-4 h-4 mt-0.5 text-surau-blue shrink-0" />
                    <span>
                      {scheduleLabel(event, date)}
                      {event.recurrence !== "none" && (
                        <span className="block text-xs text-gray-400">Berikutnya: {formatNextShort(date)}</span>
                      )}
                    </span>
                  </p>
                  <p className="flex items-center gap-2 text-sm text-gray-600">
                    <ClockIcon className="w-4 h-4 text-surau-blue shrink-0" />
                    {formatTimeRange(event)}
                  </p>
                </div>

                <div className="border-t border-gray-100 px-4 py-3 text-sm">
                  {event.min_infaq > 0 ? (
                    <span className="text-gray-500">
                      Infaq minimal <strong className="text-surau-blue">{formatInfaq(event.min_infaq)}</strong>
                    </span>
                  ) : (
                    <strong className="text-emerald-600">Gratis</strong>
                  )}
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

function formatNextShort(date: string) {
  return new Intl.DateTimeFormat("id-ID", { timeZone: "UTC", weekday: "short", day: "numeric", month: "short" }).format(
    new Date(`${date}T00:00:00Z`),
  );
}
