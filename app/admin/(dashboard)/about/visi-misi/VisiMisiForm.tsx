"use client";

import { useState, useTransition } from "react";
import type { VisionMissionRow, VisionCard } from "../../../../../lib/about/types";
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
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-6 flex flex-col gap-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-semibold text-slate-700 block mb-1.5">Label</label>
            <input
              value={row.header_label}
              onChange={(e) => setRow({ ...row, header_label: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-surau-blue"
            />
          </div>
          <div>
            <label className="text-sm font-semibold text-slate-700 block mb-1.5">Judul</label>
            <input
              value={row.header_title}
              onChange={(e) => setRow({ ...row, header_title: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-surau-blue"
            />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-6">
        <h2 className="font-bold text-slate-900 mb-4">Kartu Visi</h2>
        <div className="flex flex-col gap-4">
          {row.cards.map((card, i) => (
            <div key={card.id} className="border border-gray-200 rounded-xl p-4 flex flex-col gap-3">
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
              <IconPicker value={card.iconName} onChange={(v) => updateCard(i, { iconName: v })} />
              <input
                value={card.title}
                onChange={(e) => updateCard(i, { title: e.target.value })}
                placeholder="Judul kartu"
                className="w-full px-4 py-2.5 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-surau-blue text-sm"
              />
              <textarea
                value={card.description}
                onChange={(e) => updateCard(i, { description: e.target.value })}
                placeholder="Deskripsi"
                rows={2}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-surau-blue text-sm"
              />
            </div>
          ))}
        </div>
        <button type="button" onClick={addCard} className="mt-4 text-sm font-semibold text-surau-blue hover:underline">
          + Tambah kartu
        </button>
      </div>

      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-6">
        <h2 className="font-bold text-slate-900 mb-4">Poin Misi</h2>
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

      <div className="flex items-center gap-4">
        <button
          type="submit"
          disabled={isPending}
          className="bg-surau-blue hover:bg-blue-800 disabled:opacity-60 text-white font-bold px-6 py-2.5 rounded-xl transition-colors"
        >
          {isPending ? "Menyimpan..." : "Simpan Perubahan"}
        </button>
        {message && (
          <span className={`text-sm font-semibold ${message.success ? "text-green-600" : "text-red-600"}`}>
            {message.text}
          </span>
        )}
      </div>
    </form>
  );
}
