"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import type { OurProgramItem, OurProgramFilter } from "../../../../../../../lib/home/types";
import { FormField, FormSection } from "../../../../components/FormField";
import ImageUploader from "../../../../components/ImageUploader";
import { saveOurProgramItem } from "../../actions";

export default function ItemForm({
  initial,
  filters,
}: {
  initial: OurProgramItem;
  filters: OurProgramFilter[];
}) {
  const router = useRouter();
  const [item, setItem] = useState<OurProgramItem>(initial);
  const [message, setMessage] = useState<{ success: boolean; text: string } | null>(null);
  const [isPending, startTransition] = useTransition();

  const set = <K extends keyof OurProgramItem>(key: K, value: OurProgramItem[K]) =>
    setItem((it) => ({ ...it, [key]: value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    startTransition(async () => {
      const result = await saveOurProgramItem(item);
      setMessage({ success: result.success, text: result.message });
      if (result.success) {
        router.push("/admin/home/our-programs");
        router.refresh();
      }
    });
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl">
      <FormSection title="Detail Program">
        <FormField label="Judul Program" value={item.title} onChange={(v) => set("title", v)} />

        <div>
          <label className="text-sm font-semibold text-slate-700 block mb-1">Kategori</label>
          <p className="text-xs text-gray-400 mb-1.5">Menentukan filter mana yang menampilkan program ini di beranda.</p>
          <select
            value={item.category}
            onChange={(e) => set("category", e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-surau-blue text-sm bg-white"
          >
            {filters.filter((f) => f.id !== "semua").map((f) => (
              <option key={f.id} value={f.id}>{f.title}</option>
            ))}
          </select>
        </div>

        <FormField label="Deskripsi" value={item.desc} onChange={(v) => set("desc", v)} textarea />

        <ImageUploader label="Gambar Program" value={item.image} onChange={(v) => set("image", v)} folder="home/our-programs" />

        <FormField
          label="Link"
          hint="Halaman tujuan saat kartu program diklik."
          value={item.link}
          onChange={(v) => set("link", v)}
        />
      </FormSection>

      <div className="flex items-center gap-4">
        <button
          type="submit"
          disabled={isPending}
          className="bg-surau-blue hover:bg-blue-800 disabled:opacity-60 text-white font-bold px-6 py-2.5 rounded-xl transition-colors"
        >
          {isPending ? "Menyimpan..." : "Simpan Program"}
        </button>
        {message && !message.success && (
          <span className="text-sm font-semibold text-red-600">{message.text}</span>
        )}
      </div>
    </form>
  );
}
