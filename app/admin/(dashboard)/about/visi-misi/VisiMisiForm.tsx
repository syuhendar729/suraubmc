"use client";

import { useState, useTransition } from "react";
import type { VisionMissionRow, VisionCard } from "../../../../../lib/about/types";
import { FormField, FormSection, SaveBar } from "../../components/FormField";
import IconPicker from "../../components/IconPicker";
import { updateVisionMission } from "./actions";

export default function VisiMisiForm({ initial }: { initial: VisionMissionRow }) {
  const [row, setRow] = useState<VisionMissionRow>(initial);
  const [message, setMessage] = useState<{ success: boolean; text: string } | null>(null);
  const [isPending, startTransition] = useTransition();

  const updateCard = (index: number, patch: Partial<VisionCard>) => {
    setRow((r) => ({
      ...r,
      cards: r.cards.map((c, i) => (i === index ? { ...c, ...patch } : c)),
    }));
  };

  const addCard = () => {
    setRow((r) => ({
      ...r,
      cards: [
        ...r.cards,
        { id: Date.now(), title: "", description: "", iconName: "mosque" },
      ],
    }));
  };

  const removeCard = (index: number) => {
    setRow((r) => ({ ...r, cards: r.cards.filter((_, i) => i !== index) }));
  };

  const updateMission = (index: number, value: string) => {
    setRow((r) => ({
      ...r,
      missions: r.missions.map((m, i) => (i === index ? value : m)),
    }));
  };

  const addMission = () => {
    setRow((r) => ({ ...r, missions: [...r.missions, ""] }));
  };

  const removeMission = (index: number) => {
    setRow((r) => ({ ...r, missions: r.missions.filter((_, i) => i !== index) }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    startTransition(async () => {
      const result = await updateVisionMission(row);
      setMessage({ success: result.success, text: result.message });
    });
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-4xl">
      <FormSection title="Judul Section" description='Tampil di atas pernyataan visi pada halaman About.'>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormField label="Label" hint='Teks kecil di atas judul, mis. "— VISI & MISI"' value={row.header_label} onChange={(v) => setRow({ ...row, header_label: v })} />
          <FormField label="Judul" value={row.header_title} onChange={(v) => setRow({ ...row, header_title: v })} />
        </div>
      </FormSection>

      <div className="mb-6">
        <h2 className="font-bold text-slate-900 mb-1">Kartu Visi</h2>
        <p className="text-xs text-gray-400 mb-4">3 kartu nilai inti yang tampil di bawah pernyataan visi.</p>
        <div className="flex flex-col gap-4">
          {row.cards.map((card, i) => (
            <div key={card.id} className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase text-gray-400">Kartu {i + 1}</span>
                <button
                  type="button"
                  onClick={() => removeCard(i)}
                  className="text-red-500 hover:text-red-700 text-xs font-semibold"
                >
                  Hapus
                </button>
              </div>
              <div>
                <label className="text-xs font-semibold text-gray-500 block mb-1">Ikon</label>
                <IconPicker value={card.iconName} onChange={(v) => updateCard(i, { iconName: v })} />
              </div>
              <FormField label="Judul" value={card.title} onChange={(v) => updateCard(i, { title: v })} />
              <FormField label="Deskripsi" value={card.description} onChange={(v) => updateCard(i, { description: v })} textarea />
            </div>
          ))}
        </div>
        <button type="button" onClick={addCard} className="mt-4 text-sm font-semibold text-surau-blue hover:underline">
          + Tambah kartu
        </button>
      </div>

      <div className="mb-6">
        <h2 className="font-bold text-slate-900 mb-1">Poin Misi</h2>
        <p className="text-xs text-gray-400 mb-4">Daftar langkah misi yang tampil sebagai list bernomor.</p>
        <div className="flex flex-col gap-3">
          {row.missions.map((mission, i) => (
            <div key={i} className="flex gap-2 items-start">
              <textarea
                value={mission}
                onChange={(e) => updateMission(i, e.target.value)}
                rows={2}
                className="flex-1 px-4 py-2.5 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-surau-blue text-sm"
              />
              <button
                type="button"
                onClick={() => removeMission(i)}
                className="text-red-500 hover:text-red-700 text-xs font-semibold px-2 py-1"
              >
                Hapus
              </button>
            </div>
          ))}
        </div>
        <button type="button" onClick={addMission} className="mt-3 text-sm font-semibold text-surau-blue hover:underline">
          + Tambah misi
        </button>
      </div>

      <SaveBar isPending={isPending} message={message} />
    </form>
  );
}
