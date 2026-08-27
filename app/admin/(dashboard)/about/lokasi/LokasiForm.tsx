"use client";

import { useState, useTransition } from "react";
import type { LocationsRow, LocationItem } from "../../../../../lib/about/types";
import IconPicker from "../../components/IconPicker";
import { updateLocations } from "./actions";

export default function LokasiForm({ initial }: { initial: LocationsRow }) {
  const [row, setRow] = useState<LocationsRow>(initial);
  const [message, setMessage] = useState<{ success: boolean; text: string } | null>(null);
  const [isPending, startTransition] = useTransition();

  const updateLocation = (index: number, patch: Partial<LocationItem>) => {
    setRow((r) => ({
      ...r,
      locations: r.locations.map((l, i) => (i === index ? { ...l, ...patch } : l)),
    }));
  };

  const addLocation = () => {
    setRow((r) => ({
      ...r,
      locations: [
        ...r.locations,
        { id: Date.now(), title: "", address: "", note: "", iconName: "pin" },
      ],
    }));
  };

  const removeLocation = (index: number) => {
    setRow((r) => ({ ...r, locations: r.locations.filter((_, i) => i !== index) }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    startTransition(async () => {
      const result = await updateLocations(row);
      setMessage({ success: result.success, text: result.message });
    });
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-4xl">
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-6 flex flex-col gap-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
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
        <h2 className="font-bold text-slate-900 mb-4">Daftar Lokasi</h2>
        <div className="flex flex-col gap-4">
          {row.locations.map((loc, i) => (
            <div key={loc.id} className="border border-gray-200 rounded-xl p-4 flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase text-gray-400">Lokasi {i + 1}</span>
                <button
                  type="button"
                  onClick={() => removeLocation(i)}
                  className="text-red-500 hover:text-red-700 text-xs font-semibold"
                >
                  Hapus
                </button>
              </div>
              <IconPicker value={loc.iconName} onChange={(v) => updateLocation(i, { iconName: v })} />
              <input
                value={loc.title}
                onChange={(e) => updateLocation(i, { title: e.target.value })}
                placeholder="Nama lokasi"
                className="w-full px-4 py-2.5 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-surau-blue text-sm"
              />
              <textarea
                value={loc.address}
                onChange={(e) => updateLocation(i, { address: e.target.value })}
                placeholder="Alamat"
                rows={2}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-surau-blue text-sm"
              />
              <input
                value={loc.note}
                onChange={(e) => updateLocation(i, { note: e.target.value })}
                placeholder="Catatan singkat"
                className="w-full px-4 py-2.5 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-surau-blue text-sm"
              />
            </div>
          ))}
        </div>
        <button type="button" onClick={addLocation} className="mt-4 text-sm font-semibold text-surau-blue hover:underline">
          + Tambah lokasi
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
