"use client";

import { useState, useTransition } from "react";
import type { HomeProgramsRow, ProgramItem } from "../../../../../lib/home/types";
import { FormField, FormSection, SaveBar } from "../../components/FormField";
import HomeIconPicker from "../../components/HomeIconPicker";
import { updateHomePrograms } from "./actions";

export default function ProgramsForm({ initial }: { initial: HomeProgramsRow }) {
  const [row, setRow] = useState<HomeProgramsRow>(initial);
  const [message, setMessage] = useState<{ success: boolean; text: string } | null>(null);
  const [isPending, startTransition] = useTransition();

  const updateItem = (index: number, patch: Partial<ProgramItem>) => {
    setRow((r) => ({
      ...r,
      items: r.items.map((it, i) => (i === index ? { ...it, ...patch } : it)),
    }));
  };

  const addItem = () => {
    setRow((r) => ({
      ...r,
      items: [...r.items, { id: Date.now(), title: "", desc: "", iconName: "education" }],
    }));
  };

  const removeItem = (index: number) => {
    setRow((r) => ({ ...r, items: r.items.filter((_, i) => i !== index) }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    startTransition(async () => {
      const result = await updateHomePrograms(row);
      setMessage({ success: result.success, text: result.message });
    });
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-4xl">
      <FormSection title="Judul Section" description='Tampil di atas 3 kartu "Visi Utama" pada halaman beranda.'>
        <FormField label="Judul" value={row.title} onChange={(v) => setRow({ ...row, title: v })} />
        <FormField label="Deskripsi" value={row.description} onChange={(v) => setRow({ ...row, description: v })} textarea rows={2} />
      </FormSection>

      <div className="mb-6">
        <h2 className="font-bold text-slate-900 mb-1">Kartu Visi Utama</h2>
        <p className="text-xs text-gray-400 mb-4">Biasanya berisi 3 kartu ringkas nilai utama Surau BMC.</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {row.items.map((item, i) => (
            <div key={item.id} className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase text-gray-400">Kartu {i + 1}</span>
                <button type="button" onClick={() => removeItem(i)} className="text-red-500 hover:text-red-700 text-xs font-semibold">
                  Hapus
                </button>
              </div>
              <div>
                <label className="text-xs font-semibold text-gray-500 block mb-1">Ikon</label>
                <HomeIconPicker value={item.iconName} onChange={(v) => updateItem(i, { iconName: v })} />
              </div>
              <FormField label="Judul" value={item.title} onChange={(v) => updateItem(i, { title: v })} />
              <FormField label="Deskripsi" value={item.desc} onChange={(v) => updateItem(i, { desc: v })} textarea />
            </div>
          ))}
        </div>
        <button type="button" onClick={addItem} className="mt-4 text-sm font-semibold text-surau-blue hover:underline">
          + Tambah kartu
        </button>
      </div>

      <SaveBar isPending={isPending} message={message} />
    </form>
  );
}
