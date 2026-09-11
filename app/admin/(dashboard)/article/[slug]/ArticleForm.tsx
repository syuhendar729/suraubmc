"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import type { Article } from "../../../../../lib/articles/types";
import { FormField, FormSection } from "../../components/FormField";
import ImageUploader from "../../components/ImageUploader";
import MarkdownEditor from "../MarkdownEditor";
import { saveArticle } from "../actions";

function slugify(text: string) {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export default function ArticleForm({ initial, isNew }: { initial: Article; isNew: boolean }) {
  const router = useRouter();
  const [article, setArticle] = useState<Article>(initial);
  const [message, setMessage] = useState<{ success: boolean; text: string } | null>(null);
  const [isPending, startTransition] = useTransition();

  const set = <K extends keyof Article>(key: K, value: Article[K]) =>
    setArticle((a) => ({ ...a, [key]: value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    startTransition(async () => {
      const result = await saveArticle(article, isNew);
      setMessage({ success: result.success, text: result.message });
      if (result.success) {
        router.push("/admin/article");
        router.refresh();
      }
    });
  };

  return (
    <form onSubmit={handleSubmit} className="w-full">
      <FormSection title="Informasi Artikel">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <FormField
            label="Judul"
            value={article.title}
            onChange={(v) => {
              set("title", v);
              if (isNew) set("slug", slugify(v));
            }}
          />
          <div>
            <label className="text-sm font-semibold text-slate-700 block mb-1">Slug URL</label>
            <p className="text-xs text-gray-400 mb-1.5">
              {isNew
                ? "Otomatis dibuat dari judul, bisa diedit sebelum disimpan."
                : "Tidak bisa diubah karena sudah dipakai sebagai URL artikel ini."}
            </p>
            <input
              value={article.slug}
              disabled={!isNew}
              onChange={(e) => set("slug", slugify(e.target.value))}
              className="w-full px-4 py-2.5 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-surau-blue text-sm font-mono disabled:bg-gray-100 disabled:text-gray-400"
            />
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <FormField label="Ringkasan" hint="Tampil di kartu daftar artikel dan sebagai kutipan pembuka di halaman detail." value={article.summary} onChange={(v) => set("summary", v)} textarea rows={3} />
          <FormField label="Penulis" value={article.author} onChange={(v) => set("author", v)} />
        </div>
        <ImageUploader label="Gambar Sampul" value={article.cover_image} onChange={(v) => set("cover_image", v)} folder="articles" />
      </FormSection>

      <FormSection title="Isi Artikel" description="Mendukung format markdown: heading, bold, italic, list, link, dan gambar (pakai tombol unggah di toolbar).">
        <MarkdownEditor value={article.content} onChange={(v) => set("content", v)} />
      </FormSection>

      <div className="flex items-center gap-4">
        <button
          type="submit"
          disabled={isPending}
          className="bg-surau-blue hover:bg-blue-800 disabled:opacity-60 text-white font-bold px-6 py-2.5 rounded-xl transition-colors"
        >
          {isPending ? "Menyimpan..." : "Simpan Artikel"}
        </button>
        {message && !message.success && <span className="text-sm font-semibold text-red-600">{message.text}</span>}
      </div>
    </form>
  );
}
