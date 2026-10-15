import Link from "next/link";
import { getAgendaEvents } from "../../../../lib/agenda/queries";
import AgendaTable from "./AgendaTable";

export default async function AgendaAdminPage() {
  const events = await getAgendaEvents();

  return (
    <div>
      <div className="flex items-center justify-between mb-1">
        <h1 className="text-2xl font-extrabold text-slate-900">Agenda</h1>
        <Link
          href="/admin/agenda/new"
          className="text-sm font-semibold text-white bg-surau-blue hover:bg-blue-800 px-4 py-2 rounded-xl transition-colors"
        >
          + Tambah Agenda
        </Link>
      </div>
      <p className="text-gray-500 text-sm mb-6">
        Kelola kegiatan dan kajian yang tayang di halaman /agenda ({events.length} agenda).
      </p>
      <div className="max-w-5xl">
        <AgendaTable events={events} />
      </div>
    </div>
  );
}
