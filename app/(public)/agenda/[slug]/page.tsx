import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAgendaEventBySlug } from "../../../../lib/agenda/queries";
import {
  formatDateId,
  formatInfaq,
  formatTimeRange,
  getNextOccurrence,
  scheduleLabel,
} from "../../../../lib/agenda/schedule";
import { CalendarIcon, ClockIcon, PinIcon } from "../AgendaIcons";

export default async function AgendaDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const event = await getAgendaEventBySlug(slug);
  if (!event) notFound();

  const next = getNextOccurrence(event);
  const isRecurring = event.recurrence !== "none";
  const paragraphs = event.description.split(/\n{2,}/).filter((p) => p.trim());

  return (
    <div className="bg-surau-cream text-slate-900 min-h-screen py-16 px-4 md:px-12 lg:px-20">
      <div className="max-w-5xl mx-auto">
        <Link
          href="/agenda"
          className="text-surau-blue font-semibold text-sm inline-flex items-center gap-1 mb-8 hover:underline"
        >
          ← Kembali ke Agenda
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-10">
          <div className="md:col-span-2">
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-lg bg-surau-blue/10">
              {event.poster ? (
                <Image src={event.poster} alt={event.title} fill className="object-cover" sizes="(max-width: 768px) 100vw, 40vw" priority />
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-surau-blue to-blue-900 p-8 text-center">
                  <CalendarIcon className="w-12 h-12 text-surau-new-yellow" />
                  <span className="text-white font-extrabold text-xl leading-snug">{event.title}</span>
                </div>
              )}
            </div>
          </div>

          <div className="md:col-span-3">
            <div className="flex flex-wrap items-center gap-2 mb-4">
              {isRecurring && (
                <span className="bg-surau-new-yellow/20 text-yellow-700 font-bold text-xs px-4 py-1.5 rounded-full">
                  Kajian rutin
                </span>
              )}
              <span className="bg-surau-blue/10 text-surau-blue font-bold text-xs px-4 py-1.5 rounded-full">
                {event.min_infaq > 0 ? `Infaq minimal ${formatInfaq(event.min_infaq)}` : "Gratis"}
              </span>
            </div>

            <h1 className="text-3xl md:text-4xl font-extrabold leading-tight mb-6">{event.title}</h1>

            <div className="flex flex-col gap-3 mb-8 text-gray-700">
              <p className="flex items-start gap-3">
                <CalendarIcon className="w-5 h-5 mt-0.5 text-surau-blue shrink-0" />
                <span>
                  <span className="font-semibold">{scheduleLabel(event, next)}</span>
                  {isRecurring && (
                    <span className="block text-sm text-gray-500">
                      {next ? `Berikutnya: ${formatDateId(next)}` : "Jadwal ini sudah berakhir"}
                      {event.end_date && next ? ` (hingga ${formatDateId(event.end_date, false)})` : ""}
                    </span>
                  )}
                  {!isRecurring && !next && <span className="block text-sm text-gray-500">Kegiatan ini sudah berlalu</span>}
                </span>
              </p>
              <p className="flex items-center gap-3">
                <ClockIcon className="w-5 h-5 text-surau-blue shrink-0" />
                {formatTimeRange(event)}
              </p>
              {event.location && (
                <p className="flex items-center gap-3">
                  <PinIcon className="w-5 h-5 text-surau-blue shrink-0" />
                  {event.location}
                </p>
              )}
            </div>

            {paragraphs.length > 0 && (
              <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                <h2 className="font-bold text-lg mb-3">Tentang Kegiatan</h2>
                <div className="flex flex-col gap-3 text-gray-700 leading-relaxed">
                  {paragraphs.map((p, i) => (
                    <p key={i} className="whitespace-pre-line">{p}</p>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
