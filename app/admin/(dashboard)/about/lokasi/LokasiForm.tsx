"use client";

import { useState, useTransition } from "react";
import type { LocationsRow, LocationItem } from "../../../../../lib/about/types";
import { FormField, FormSection, SaveBar } from "../../components/FormField";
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
      <FormSection title="Judul Section" description="Tampil di atas grid lokasi pada halaman About.">
        <FormField label="Label" hint='Teks kecil di atas judul, mis. "— LOKASI KAMI"' value={row.header_label} onChange={(v) => setRow({ ...row, header_label: v })} />
        <FormField label="Judul" value={row.header_title} onChange={(v) => setRow({ ...row, header_title: v })} />
        <FormField label="Deskripsi" value={row.header_description} onChange={(v) => setRow({ ...row, header_description: v })} textarea rows={2} />
      </FormSection>

      <div className="mb-6">
        <h2 className="font-bold text-slate-900 mb-1">Daftar Lokasi</h2>
        <p className="text-xs text-gray-400 mb-4">Kartu-kartu lokasi/kantor yang tampil dalam grid.</p>
        <div className="flex flex-col gap-4">
          {row.locations.map((loc, i) => (
            <div key={loc.id} className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex flex-col gap-3">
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
              <div>
                <label className="text-xs font-semibold text-gray-500 block mb-1">Ikon</label>
                <IconPicker value={loc.iconName} onChange={(v) => updateLocation(i, { iconName: v })} />
              </div>
              <FormField label="Nama Lokasi" value={loc.title} onChange={(v) => updateLocation(i, { title: v })} />
              <FormField label="Alamat" value={loc.address} onChange={(v) => updateLocation(i, { address: v })} textarea rows={2} />
              <FormField label="Catatan Singkat" hint="Kalimat pendek di bawah alamat, mis. jam operasional atau fungsi lokasi." value={loc.note} onChange={(v) => updateLocation(i, { note: v })} />
            </div>
          ))}
        </div>
        <button type="button" onClick={addLocation} className="mt-4 text-sm font-semibold text-surau-blue hover:underline">
          + Tambah lokasi
        </button>
      </div>

      <SaveBar isPending={isPending} message={message} />
    </form>
  );
}
