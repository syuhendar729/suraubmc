"use client";

import { useState, useTransition } from "react";
import type { FivePillarsRow, Pillar } from "../../../../../lib/about/types";
import { FormField, FormSection, SaveBar } from "../../components/FormField";
import IconPicker from "../../components/IconPicker";
import { updateFivePillars } from "./actions";

export default function PilarForm({ initial }: { initial: FivePillarsRow }) {
  const [row, setRow] = useState<FivePillarsRow>(initial);
  const [message, setMessage] = useState<{ success: boolean; text: string } | null>(null);
  const [isPending, startTransition] = useTransition();

  const updatePillar = (index: number, patch: Partial<Pillar>) => {
    setRow((r) => ({
      ...r,
      pillars: r.pillars.map((p, i) => (i === index ? { ...p, ...patch } : p)),
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    startTransition(async () => {
      const result = await updateFivePillars(row);
      setMessage({ success: result.success, text: result.message });
    });
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-4xl">
      <FormSection title="Judul Section" description='Tampil di atas diagram "5 Pilar" pada halaman About.'>
        <FormField label="Label" hint='Teks kecil di atas judul, mis. "— SISTEM PILAR KEMAKMURAN"' value={row.header_label} onChange={(v) => setRow({ ...row, header_label: v })} />
        <FormField label="Judul" value={row.header_title} onChange={(v) => setRow({ ...row, header_title: v })} />
        <FormField label="Deskripsi" value={row.header_description} onChange={(v) => setRow({ ...row, header_description: v })} textarea rows={2} />
      </FormSection>

      <div className="mb-6">
        <h2 className="font-bold text-slate-900 mb-1">5 Pilar</h2>
        <p className="text-xs text-gray-400 mb-4">
          Jumlah pilar sudah tetap (5 Baitul) — hanya judul, ikon, dan deskripsinya yang bisa diubah.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {row.pillars.map((pillar, i) => (
            <div key={pillar.id} className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex flex-col gap-3">
              <span className="text-xs font-bold uppercase text-gray-400">Pilar {i + 1}</span>
              <div>
                <label className="text-xs font-semibold text-gray-500 block mb-1">Ikon</label>
                <IconPicker value={pillar.iconName} onChange={(v) => updatePillar(i, { iconName: v })} />
              </div>
              <FormField
                label="Judul Pilar"
                hint="Mis. Baitullah, Baitul Tarbiyah, Baitulmaal, dst."
                value={pillar.title}
                onChange={(v) => updatePillar(i, { title: v })}
              />
              <FormField label="Deskripsi" value={pillar.description} onChange={(v) => updatePillar(i, { description: v })} textarea />
            </div>
          ))}
        </div>
      </div>

      <SaveBar isPending={isPending} message={message} />
    </form>
  );
}
