import Link from "next/link";
import { notFound } from "next/navigation";
import { getAgendaEventBySlug } from "../../../../../lib/agenda/queries";
import { nowInJakarta } from "../../../../../lib/agenda/schedule";
import type { AgendaEvent } from "../../../../../lib/agenda/types";
import AgendaForm from "./AgendaForm";

export default async function AgendaDetailAdminPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const isNew = slug === "new";

  const now = new Date().toISOString();
  const event: AgendaEvent | null = isNew
    ? {
        id: 0,
        slug: "",
        title: "",
        poster: "",
        description: "",
        location: "Surau BMC",
        start_date: nowInJakarta().date,
        start_time: "19:30:00",
        end_time: null,
        recurrence: "none",
        end_date: null,
        min_infaq: 0,
        created_at: now,
        updated_at: now,
      }
    : await getAgendaEventBySlug(slug);

  if (!event) {
    notFound();
  }

  return (
    <div>
      <Link
        href="/admin/agenda"
        className="text-surau-blue font-semibold text-sm inline-flex items-center gap-1 mb-6 hover:underline"
      >
        ← Kembali ke Agenda
      </Link>
      <h1 className="text-2xl font-extrabold text-slate-900 mb-1">{isNew ? "Tambah Agenda" : "Edit Agenda"}</h1>
      <p className="text-gray-500 text-sm mb-6">
        {isNew ? "Buat kegiatan atau kajian baru untuk halaman Agenda." : "Ubah jadwal dan info kegiatan ini."}
      </p>
      <AgendaForm initial={event} isNew={isNew} />
    </div>
  );
}
