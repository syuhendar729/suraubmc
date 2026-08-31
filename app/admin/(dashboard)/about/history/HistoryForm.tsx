"use client";

import { useState, useTransition } from "react";
import type { HistoryRow } from "../../../../../lib/about/types";
import { FormField, FormSection, SaveBar } from "../../components/FormField";
import ImageUploader from "../../components/ImageUploader";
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
      <FormSection title="Judul Section" description="Tampil di section Sejarah pada halaman About.">
        <FormField
          label="Label"
          hint='Teks kecil di atas judul, mis. "— TENTANG KAMI"'
          value={row.header_label}
          onChange={(v) => setRow({ ...row, header_label: v })}
        />
        <FormField label="Judul" value={row.header_title} onChange={(v) => setRow({ ...row, header_title: v })} />
      </FormSection>

      <FormSection title="Paragraf Sejarah" description="Setiap baris menjadi satu paragraf terpisah di halaman.">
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
          className="text-sm font-semibold text-surau-blue hover:underline self-start"
        >
          + Tambah paragraf
        </button>
      </FormSection>

      <FormSection title="Gambar Sejarah">
        <ImageUploader
          value={row.image_src}
          onChange={(v) => setRow({ ...row, image_src: v })}
          folder="about/history"
        />
        <FormField
          label="Alt Text Gambar"
          hint="Deskripsi singkat gambar untuk aksesibilitas & SEO."
          value={row.image_alt}
          onChange={(v) => setRow({ ...row, image_alt: v })}
        />
      </FormSection>

      <SaveBar isPending={isPending} message={message} />
    </form>
  );
}
