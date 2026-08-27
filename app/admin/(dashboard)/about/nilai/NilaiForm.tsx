"use client";

import { useState, useTransition } from "react";
import type { SixValuesRow, SixValue } from "../../../../../lib/about/types";
import { updateSixValues } from "./actions";

export default function NilaiForm({ initial }: { initial: SixValuesRow }) {
  const [row, setRow] = useState<SixValuesRow>(initial);
  const [message, setMessage] = useState<{ success: boolean; text: string } | null>(null);
  const [isPending, startTransition] = useTransition();

  const updateValue = (index: number, patch: Partial<SixValue>) => {
    setRow((r) => ({
      ...r,
      values: r.values.map((v, i) => (i === index ? { ...v, ...patch } : v)),
    }));
  };

  const addValue = () => {
    setRow((r) => ({
      ...r,
      values: [...r.values, { id: Date.now(), title: "", description: "" }],
    }));
  };

  const removeValue = (index: number) => {
    setRow((r) => ({ ...r, values: r.values.filter((_, i) => i !== index) }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    startTransition(async () => {
      const result = await updateSixValues(row);
      setMessage({ success: result.success, text: result.message });
    });
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-4xl">
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-6 flex flex-col gap-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="text-sm font-semibold text-slate-700 block mb-1.5">Eyebrow</label>
            <input
              value={row.header_eyebrow}
              onChange={(e) => setRow({ ...row, header_eyebrow: e.target.value })}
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
          <div>
            <label className="text-sm font-semibold text-slate-700 block mb-1.5">Deskripsi</label>
            <input
              value={row.header_description}
              onChange={(e) => setRow({ ...row, header_description: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-surau-blue"
            />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-6">
        <h2 className="font-bold text-slate-900 mb-4">Enam Nilai</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {row.values.map((value, i) => (
            <div key={value.id} className="border border-gray-200 rounded-xl p-4 flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase text-gray-400">Nilai {i + 1}</span>
                <button
                  type="button"
                  onClick={() => removeValue(i)}
                  className="text-red-500 hover:text-red-700 text-xs font-semibold"
                >
                  Hapus
                </button>
              </div>
              <input
                value={value.title}
                onChange={(e) => updateValue(i, { title: e.target.value })}
                placeholder="Judul nilai"
                className="w-full px-4 py-2.5 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-surau-blue text-sm"
              />
              <textarea
                value={value.description}
                onChange={(e) => updateValue(i, { description: e.target.value })}
                placeholder="Deskripsi"
                rows={2}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-surau-blue text-sm"
              />
            </div>
          ))}
        </div>
        <button type="button" onClick={addValue} className="mt-4 text-sm font-semibold text-surau-blue hover:underline">
          + Tambah nilai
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
