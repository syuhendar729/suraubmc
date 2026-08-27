"use client";

import { useState, useTransition } from "react";
import type { FivePillarsRow, Pillar } from "../../../../../lib/about/types";
import PillarEditor from "./PillarEditor";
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

  const addPillar = () => {
    setRow((r) => ({
      ...r,
      pillars: [
        ...r.pillars,
        {
          id: `pilar-${Date.now()}`,
          shortName: "",
          iconName: "mosque",
          title: "",
          description: "",
          instagramLink: "#",
          address: "-",
          stats: [],
          checklist: [],
        },
      ],
    }));
  };

  const removePillar = (index: number) => {
    setRow((r) => ({ ...r, pillars: r.pillars.filter((_, i) => i !== index) }));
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
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-6 flex flex-col gap-4">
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
        <div>
          <label className="text-sm font-semibold text-slate-700 block mb-1.5">Deskripsi</label>
          <textarea
            value={row.header_description}
            onChange={(e) => setRow({ ...row, header_description: e.target.value })}
            rows={2}
            className="w-full px-4 py-2.5 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-surau-blue"
          />
        </div>
      </div>

      <div className="mb-6">
        <h2 className="font-bold text-slate-900 mb-4">Daftar Pilar</h2>
        <div className="flex flex-col gap-4">
          {row.pillars.map((pillar, i) => (
            <PillarEditor
              key={pillar.id}
              pillar={pillar}
              onChange={(patch) => updatePillar(i, patch)}
              onRemove={() => removePillar(i)}
            />
          ))}
        </div>
        <button type="button" onClick={addPillar} className="mt-4 text-sm font-semibold text-surau-blue hover:underline">
          + Tambah pilar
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
