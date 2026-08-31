"use client";

import { useState, useTransition } from "react";
import type { HomeOurProgramsRow, OurProgramFilter } from "../../../../../lib/home/types";
import { FormField, FormSection, SaveBar } from "../../components/FormField";
import { updateHomeOurPrograms } from "./actions";

export default function HeaderFiltersForm({ initial }: { initial: HomeOurProgramsRow }) {
  const [row, setRow] = useState<HomeOurProgramsRow>(initial);
  const [message, setMessage] = useState<{ success: boolean; text: string } | null>(null);
  const [isPending, startTransition] = useTransition();

  const updateFilter = (index: number, patch: Partial<OurProgramFilter>) => {
    setRow((r) => ({
      ...r,
      filters: r.filters.map((f, i) => (i === index ? { ...f, ...patch } : f)),
    }));
  };

  const addFilter = () => {
    setRow((r) => ({ ...r, filters: [...r.filters, { id: "", title: "", desc: "" }] }));
  };

  const removeFilter = (index: number) => {
    setRow((r) => ({ ...r, filters: r.filters.filter((_, i) => i !== index) }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    startTransition(async () => {
      const result = await updateHomeOurPrograms(row);
      setMessage({ success: result.success, text: result.message });
    });
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-4xl">
      <FormSection title="Judul Section" description='Tampil sebagai header di atas daftar program pada beranda, mis. "Program Kami".'>
        <FormField label="Judul" value={row.title} onChange={(v) => setRow({ ...row, title: v })} />
        <FormField label="Deskripsi" value={row.description} onChange={(v) => setRow({ ...row, description: v })} textarea rows={2} />
      </FormSection>

      <FormSection
        title="Filter Kategori"
        description='ID filter dipakai untuk mencocokkan field "Kategori" pada tiap program. Filter pertama biasanya id "semua".'
      >
        <div className="flex flex-col gap-3">
          {row.filters.map((filter, i) => (
            <div key={i} className="border border-gray-200 rounded-xl p-4 grid grid-cols-1 md:grid-cols-4 gap-3 items-start">
              <div>
                <label className="text-xs font-semibold text-gray-500 block mb-1">ID</label>
                <input
                  value={filter.id}
                  onChange={(e) => updateFilter(i, { id: e.target.value })}
                  placeholder="mis. tarbiyah"
                  className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-surau-blue text-sm"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-gray-500 block mb-1">Judul Filter</label>
                <input
                  value={filter.title}
                  onChange={(e) => updateFilter(i, { title: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-surau-blue text-sm"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-gray-500 block mb-1">Deskripsi Singkat</label>
                <input
                  value={filter.desc}
                  onChange={(e) => updateFilter(i, { desc: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-surau-blue text-sm"
                />
              </div>
              <button
                type="button"
                onClick={() => removeFilter(i)}
                className="text-red-500 hover:text-red-700 text-xs font-semibold justify-self-start md:justify-self-end md:mt-6"
              >
                Hapus
              </button>
            </div>
          ))}
        </div>
        <button type="button" onClick={addFilter} className="text-sm font-semibold text-surau-blue hover:underline self-start">
          + Tambah filter
        </button>
      </FormSection>

      <SaveBar isPending={isPending} message={message} />
    </form>
  );
}
