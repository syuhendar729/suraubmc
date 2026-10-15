"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import type { AgendaEvent, AgendaRecurrence } from "../../../../../lib/agenda/types";
import { hhmm, recurrenceLabels, weekdayId } from "../../../../../lib/agenda/schedule";
import { FormField, FormSection } from "../../components/FormField";
import ImageUploader from "../../components/ImageUploader";
import { saveAgenda } from "../actions";

function slugify(text: string) {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

const inputClass =
  "w-full px-4 py-2.5 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-surau-blue text-sm";

export default function AgendaForm({ initial, isNew }: { initial: AgendaEvent; isNew: boolean }) {
  const router = useRouter();
  const [event, setEvent] = useState<AgendaEvent>(initial);
  const [message, setMessage] = useState<{ success: boolean; text: string } | null>(null);
  const [isPending, startTransition] = useTransition();

  const set = <K extends keyof AgendaEvent>(key: K, value: AgendaEvent[K]) =>
    setEvent((e) => ({ ...e, [key]: value }));

  const recurring = event.recurrence !== "none";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    startTransition(async () => {
      const result = await saveAgenda(event, isNew);
      setMessage({ success: result.success, text: result.message });
      if (result.success) {
        router.push("/admin/agenda");
        router.refresh();
      }
    });
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-3xl">
      <FormSection title="Informasi Kegiatan">
        <FormField
          label="Judul Kegiatan"
          value={event.title}
          onChange={(v) => {
            set("title", v);
            if (isNew) set("slug", slugify(v));
          }}
        />
        <div>
          <label className="text-sm font-semibold text-slate-700 block mb-1">Slug URL</label>
          <p className="text-xs text-gray-400 mb-1.5">
            {isNew
              ? "Otomatis dibuat dari judul, bisa diedit sebelum disimpan."
              : "Tidak bisa diubah karena sudah dipakai sebagai URL agenda ini."}
          </p>
          <input
            value={event.slug}
            disabled={!isNew}
            onChange={(e) => set("slug", slugify(e.target.value))}
            className={`${inputClass} font-mono disabled:bg-gray-100 disabled:text-gray-400`}
          />
        </div>
        <ImageUploader label="Poster" value={event.poster} onChange={(v) => set("poster", v)} folder="agenda" />
        <p className="text-xs text-gray-400 -mt-2">Opsional. Kalau kosong, kartu menampilkan latar biru dengan judul kegiatan. Rasio terbaik 4:5 (portrait).</p>
        <FormField label="Lokasi" value={event.location} onChange={(v) => set("location", v)} />
        <FormField
          label="Deskripsi"
          hint="Tampil di halaman detail agenda. Pisahkan paragraf dengan satu baris kosong."
          value={event.description}
          onChange={(v) => set("description", v)}
          textarea
          rows={5}
        />
      </FormSection>

      <FormSection
        title="Jadwal"
        description="Untuk kajian rutin, pilih jenis pengulangan. Hari pelaksanaannya mengikuti tanggal mulai."
      >
        <div>
          <label className="text-sm font-semibold text-slate-700 block mb-1">Jenis Jadwal</label>
          <select
            value={event.recurrence}
            onChange={(e) => set("recurrence", e.target.value as AgendaRecurrence)}
            className={`${inputClass} bg-white`}
          >
            {(Object.keys(recurrenceLabels) as AgendaRecurrence[]).map((key) => (
              <option key={key} value={key}>{recurrenceLabels[key]}</option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-semibold text-slate-700 block mb-1">
              {recurring ? "Tanggal Mulai" : "Tanggal Kegiatan"}
            </label>
            <p className="text-xs text-gray-400 mb-1.5">
              {recurring && event.start_date
                ? `Pengulangan jatuh pada hari ${weekdayId(event.start_date)}${event.recurrence === "daily" ? " dan seterusnya, tiap hari" : ""}.`
                : event.start_date
                  ? `Hari ${weekdayId(event.start_date)}.`
                  : "Pilih tanggal."}
            </p>
            <input
              type="date"
              required
              value={event.start_date}
              onChange={(e) => set("start_date", e.target.value)}
              className={inputClass}
            />
          </div>
          {recurring && (
            <div>
              <label className="text-sm font-semibold text-slate-700 block mb-1">Berulang Sampai (opsional)</label>
              <p className="text-xs text-gray-400 mb-1.5">Kosongkan jika tanpa batas akhir.</p>
              <input
                type="date"
                value={event.end_date ?? ""}
                min={event.start_date}
                onChange={(e) => set("end_date", e.target.value || null)}
                className={inputClass}
              />
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-semibold text-slate-700 block mb-1">Jam Mulai (WIB)</label>
            <input
              type="time"
              required
              value={hhmm(event.start_time)}
              onChange={(e) => set("start_time", e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label className="text-sm font-semibold text-slate-700 block mb-1">Jam Selesai (WIB, opsional)</label>
            <input
              type="time"
              value={event.end_time ? hhmm(event.end_time) : ""}
              onChange={(e) => set("end_time", e.target.value || null)}
              className={inputClass}
            />
          </div>
        </div>
      </FormSection>

      <FormSection title="Infaq">
        <div>
          <label className="text-sm font-semibold text-slate-700 block mb-1">Infaq Minimal (Rp)</label>
          <p className="text-xs text-gray-400 mb-1.5">Isi 0 jika kegiatan gratis. Kartu akan menampilkan &quot;Gratis&quot;.</p>
          <input
            type="number"
            min={0}
            value={event.min_infaq}
            onChange={(e) => set("min_infaq", Number(e.target.value))}
            className={`${inputClass} md:w-60`}
          />
        </div>
      </FormSection>

      <div className="flex items-center gap-4">
        <button
          type="submit"
          disabled={isPending}
          className="bg-surau-blue hover:bg-blue-800 disabled:opacity-60 text-white font-bold px-6 py-2.5 rounded-xl transition-colors"
        >
          {isPending ? "Menyimpan..." : "Simpan Agenda"}
        </button>
        {message && !message.success && <span className="text-sm font-semibold text-red-600">{message.text}</span>}
      </div>
    </form>
  );
}
