"use client";

import { useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Image from "next/image";
import type { AgendaEvent } from "../../../../lib/agenda/types";
import { formatDateId, formatInfaq, formatTimeRange, getNextOccurrence, recurrenceLabels, scheduleLabel } from "../../../../lib/agenda/schedule";
import { deleteAgenda } from "./actions";

export default function AgendaTable({ events }: { events: AgendaEvent[] }) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const handleDelete = (slug: string, title: string) => {
    if (!confirm(`Hapus agenda "${title}"?`)) return;
    startTransition(async () => {
      await deleteAgenda(slug);
      router.refresh();
    });
  };

  return (
    <div className="flex flex-col gap-3">
      {events.map((event) => {
        const next = getNextOccurrence(event);
        return (
          <div key={event.id} className="flex items-center gap-4 bg-white border border-gray-100 rounded-xl p-3 shadow-sm">
            <div className="relative w-14 h-[4.5rem] rounded-lg overflow-hidden bg-gray-100 shrink-0">
              {event.poster && <Image src={event.poster} alt={event.title} fill className="object-cover" sizes="56px" />}
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-slate-900 text-sm truncate">{event.title}</p>
              <p className="text-xs text-gray-500">
                {scheduleLabel(event, next)} &middot; {formatTimeRange(event)}
              </p>
              <p className="text-xs text-gray-400">
                {recurrenceLabels[event.recurrence]} &middot; {formatInfaq(event.min_infaq)}
                {next ? ` · Berikutnya ${formatDateId(next, false)}` : ""}
              </p>
            </div>
            <span
              className={`text-[11px] font-bold px-2.5 py-1 rounded-full shrink-0 ${
                next ? "bg-emerald-50 text-emerald-700" : "bg-gray-100 text-gray-500"
              }`}
            >
              {next ? "Akan datang" : "Selesai"}
            </span>
            <Link href={`/admin/agenda/${event.slug}`} className="text-xs font-semibold text-surau-blue hover:underline shrink-0">
              Edit
            </Link>
            <button
              type="button"
              disabled={isPending}
              onClick={() => handleDelete(event.slug, event.title)}
              className="text-xs font-semibold text-red-500 hover:text-red-700 shrink-0 disabled:opacity-50"
            >
              Hapus
            </button>
          </div>
        );
      })}
      {events.length === 0 && <p className="text-sm text-gray-400 text-center py-6">Belum ada agenda.</p>}
    </div>
  );
}
