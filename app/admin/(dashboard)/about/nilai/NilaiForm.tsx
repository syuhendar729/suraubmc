"use client";

import { useState, useTransition } from "react";
import type { SixValuesRow, SixValue } from "../../../../../lib/about/types";
import { FormField, FormSection, SaveBar } from "../../components/FormField";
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
      <FormSection title="Judul Section" description='Tampil di atas grid enam nilai "Shaleh Bermanfaat".'>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <FormField label="Eyebrow" hint='Label kecil di atas judul, mis. "CORE VALUE"' value={row.header_eyebrow} onChange={(v) => setRow({ ...row, header_eyebrow: v })} />
          <FormField label="Judul" value={row.header_title} onChange={(v) => setRow({ ...row, header_title: v })} />
          <FormField label="Deskripsi" value={row.header_description} onChange={(v) => setRow({ ...row, header_description: v })} />
        </div>
      </FormSection>

      <div className="mb-6">
        <h2 className="font-bold text-slate-900 mb-1">Enam Nilai</h2>
        <p className="text-xs text-gray-400 mb-4">Kartu-kartu nilai yang tampil dalam grid.</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {row.values.map((value, i) => (
            <div key={value.id} className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex flex-col gap-3">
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
              <FormField label="Judul" value={value.title} onChange={(v) => updateValue(i, { title: v })} />
              <FormField label="Deskripsi" value={value.description} onChange={(v) => updateValue(i, { description: v })} textarea />
            </div>
          ))}
        </div>
        <button type="button" onClick={addValue} className="mt-4 text-sm font-semibold text-surau-blue hover:underline">
          + Tambah nilai
        </button>
      </div>

      <SaveBar isPending={isPending} message={message} />
    </form>
  );
}
