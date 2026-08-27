"use client";

import { useState, useTransition } from "react";
import type { HistoryRow } from "../../../../../lib/about/types";
import { updateHistory } from "./actions";

export default function HistoryForm({ initial }: { initial: HistoryRow }) {
  const [row, setRow] = useState<HistoryRow>(initial);
  const [message, setMessage] = useState<{ success: boolean; text: string } | null>(null);
  const [isPending, startTransition] = useTransition();

  const updateParagraph = (index: number, value: string) => {
    setRow((r) => ({
      ...r,
      content: r.content.map((p, i) => (i === index ? value : p)),
    }));
  };

  const addParagraph = () => {
    setRow((r) => ({ ...r, content: [...r.content, ""] }));
  };

  const removeParagraph = (index: number) => {
    setRow((r) => ({ ...r, content: r.content.filter((_, i) => i !== index) }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    startTransition(async () => {
      const result = await updateHistory(row);
      setMessage({ success: result.success, text: result.message });
    });
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-3xl">
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-6 flex flex-col gap-5">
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

        <div>
          <label className="text-sm font-semibold text-slate-700 block mb-1.5">Paragraf Sejarah</label>
          <div className="flex flex-col gap-3">
            {row.content.map((paragraph, i) => (
              <div key={i} className="flex gap-2 items-start">
                <textarea
                  value={paragraph}
                  onChange={(e) => updateParagraph(i, e.target.value)}
                  rows={3}
                  className="flex-1 px-4 py-2.5 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-surau-blue text-sm"
                />
                <button
                  type="button"
                  onClick={() => removeParagraph(i)}
                  className="text-red-500 hover:text-red-700 text-xs font-semibold px-2 py-1"
                >
                  Hapus
                </button>
              </div>
            ))}
          </div>
          <button
            type="button"
            onClick={addParagraph}
            className="mt-3 text-sm font-semibold text-surau-blue hover:underline"
          >
            + Tambah paragraf
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-semibold text-slate-700 block mb-1.5">Path Gambar</label>
            <input
              value={row.image_src}
              onChange={(e) => setRow({ ...row, image_src: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-surau-blue"
              placeholder="/history.jpg"
            />
          </div>
          <div>
            <label className="text-sm font-semibold text-slate-700 block mb-1.5">Alt Text Gambar</label>
            <input
              value={row.image_alt}
              onChange={(e) => setRow({ ...row, image_alt: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-surau-blue"
            />
          </div>
        </div>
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
