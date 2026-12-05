"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import type { BmcClass, BmcHighlight } from "../../../../../../lib/bmc/types";
import { bmcCategories } from "../../../../../(public)/program/baitul-tarbiyah/bmc-university/categories";
import { FormField, FormSection } from "../../../components/FormField";
import IconPicker from "../../../components/IconPicker";
import ImageUploader from "../../../components/ImageUploader";
import { saveClass } from "../actions";

function slugify(text: string) {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export default function ClassForm({ initial, isNew }: { initial: BmcClass; isNew: boolean }) {
  const router = useRouter();
  const [kelas, setKelas] = useState<BmcClass>(initial);
  const [message, setMessage] = useState<{ success: boolean; text: string } | null>(null);
  const [isPending, startTransition] = useTransition();

  const set = <K extends keyof BmcClass>(key: K, value: BmcClass[K]) =>
    setKelas((k) => ({ ...k, [key]: value }));

  const updateImage = (index: number, value: string) => {
    set("images", kelas.images.map((img, i) => (i === index ? value : img)));
  };
  const addImage = () => set("images", [...kelas.images, ""]);
  const removeImage = (index: number) => set("images", kelas.images.filter((_, i) => i !== index));

  const updateParagraph = (index: number, value: string) => {
    set("description", kelas.description.map((p, i) => (i === index ? value : p)));
  };
  const addParagraph = () => set("description", [...kelas.description, ""]);
  const removeParagraph = (index: number) => set("description", kelas.description.filter((_, i) => i !== index));

  const updateHighlight = (index: number, patch: Partial<BmcHighlight>) => {
    set("highlights", kelas.highlights.map((h, i) => (i === index ? { ...h, ...patch } : h)));
  };
  const addHighlight = () => set("highlights", [...kelas.highlights, { iconName: "sparkles", text: "" }]);
  const removeHighlight = (index: number) => set("highlights", kelas.highlights.filter((_, i) => i !== index));

  const updateInfaqOption = (index: number, value: number) => {
    set("infaq_options", kelas.infaq_options.map((n, i) => (i === index ? value : n)));
  };
  const addInfaqOption = () => {
    const last = kelas.infaq_options[kelas.infaq_options.length - 1] ?? kelas.min_infaq;
    set("infaq_options", [...kelas.infaq_options, last * 2]);
  };
  const removeInfaqOption = (index: number) =>
    set("infaq_options", kelas.infaq_options.filter((_, i) => i !== index));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    startTransition(async () => {
      const result = await saveClass(kelas, isNew);
      setMessage({ success: result.success, text: result.message });
      if (result.success) {
        router.push("/admin/bmc-university/classes");
        router.refresh();
      }
    });
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl">
      <FormSection title="Identitas Kelas">
        <FormField
          label="Judul Kelas"
          value={kelas.title}
          onChange={(v) => {
            set("title", v);
            if (isNew) set("id", slugify(v));
          }}
        />
        <div>
          <label className="text-sm font-semibold text-slate-700 block mb-1">ID / Slug URL</label>
          <p className="text-xs text-gray-400 mb-1.5">
            {isNew
              ? "Otomatis dibuat dari judul. Bisa diedit manual sebelum disimpan, tapi tidak bisa diubah lagi setelahnya."
              : "Tidak bisa diubah karena sudah dipakai sebagai URL halaman kelas ini."}
          </p>
          <input
            value={kelas.id}
            disabled={!isNew}
            onChange={(e) => set("id", slugify(e.target.value))}
            className="w-full px-4 py-2.5 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-surau-blue text-sm font-mono disabled:bg-gray-100 disabled:text-gray-400"
          />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-semibold text-slate-700 block mb-1">Kategori</label>
            <select
              value={kelas.category}
              onChange={(e) => set("category", e.target.value as BmcClass["category"])}
              className="w-full px-4 py-2.5 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-surau-blue text-sm bg-white"
            >
              {bmcCategories.map((c) => (
                <option key={c.id} value={c.id}>{c.title}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-sm font-semibold text-slate-700 block mb-1">Ikon</label>
            <IconPicker value={kelas.icon_name} onChange={(v) => set("icon_name", v)} />
          </div>
        </div>
        <FormField label="Deskripsi Singkat" hint="Tampil di kartu kelas pada halaman listing." value={kelas.short_description} onChange={(v) => set("short_description", v)} textarea rows={2} />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormField label="Jadwal" value={kelas.schedule} onChange={(v) => set("schedule", v)} />
          <FormField label="Lokasi" value={kelas.location} onChange={(v) => set("location", v)} />
        </div>
      </FormSection>

      <FormSection
        title="Infaq Pendaftaran"
        description="Nominal infaq yang ditampilkan di popup pendaftaran kelas ini. Nominal di bawah minimal akan otomatis dibuang saat disimpan."
      >
        <label className="flex items-start gap-3 p-4 rounded-xl border border-gray-200 bg-gray-50 cursor-pointer">
          <input
            type="checkbox"
            checked={!!kelas.allow_free}
            onChange={(e) => set("allow_free", e.target.checked)}
            className="mt-0.5 w-4 h-4 rounded border-gray-300 text-surau-blue focus:ring-surau-blue"
          />
          <span>
            <span className="text-sm font-semibold text-slate-700 block">Kelas ini bisa diikuti gratis (Rp0)</span>
            <span className="text-xs text-gray-400 block mt-0.5">
              Pendaftar akan melihat pilihan &quot;Gratis (Rp0)&quot;. Kalau dipilih, pendaftar langsung terdaftar tanpa
              perlu upload bukti bayar. Nominal minimal di bawah tetap berlaku untuk pendaftar yang ingin berinfaq.
            </span>
          </span>
        </label>
        <div>
          <label className="text-sm font-semibold text-slate-700 block mb-1">Nominal Minimal (Rp)</label>
          <p className="text-xs text-gray-400 mb-1.5">
            Tampil sebagai &quot;Infaq mulai Rp ...&quot; dan jadi batas bawah, termasuk untuk input nominal &quot;Lainnya&quot;.
          </p>
          <input
            type="number"
            min={1}
            value={kelas.min_infaq}
            onChange={(e) => set("min_infaq", Number(e.target.value))}
            className="w-full md:w-60 px-4 py-2.5 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-surau-blue text-sm"
          />
        </div>
        <div>
          <label className="text-sm font-semibold text-slate-700 block mb-1">Pilihan Nominal</label>
          <p className="text-xs text-gray-400 mb-1.5">Ditampilkan sebagai tombol pilihan cepat (pilihan pertama jadi default).</p>
          <div className="flex flex-col gap-2">
            {kelas.infaq_options.map((amount, i) => (
              <div key={i} className="flex items-center gap-2">
                <span className="text-sm text-gray-500">Rp</span>
                <input
                  type="number"
                  min={kelas.min_infaq}
                  value={amount}
                  onChange={(e) => updateInfaqOption(i, Number(e.target.value))}
                  className="w-full md:w-60 px-4 py-2.5 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-surau-blue text-sm"
                />
                <button type="button" onClick={() => removeInfaqOption(i)} className="text-red-500 hover:text-red-700 text-xs font-semibold px-2">
                  Hapus
                </button>
              </div>
            ))}
          </div>
          <button type="button" onClick={addInfaqOption} className="text-sm font-semibold text-surau-blue hover:underline mt-3">
            + Tambah pilihan nominal
          </button>
        </div>
      </FormSection>

      <FormSection title="Galeri Gambar" description="Gambar pertama juga dipakai sebagai thumbnail di halaman listing.">
        <div className="flex flex-col gap-3">
          {kelas.images.map((img, i) => (
            <div key={i} className="flex items-start gap-2">
              <div className="flex-1">
                <ImageUploader value={img} onChange={(v) => updateImage(i, v)} folder="bmc-university/classes" />
              </div>
              <button type="button" onClick={() => removeImage(i)} className="text-red-500 hover:text-red-700 text-xs font-semibold mt-2">
                Hapus
              </button>
            </div>
          ))}
        </div>
        <button type="button" onClick={addImage} className="text-sm font-semibold text-surau-blue hover:underline self-start">
          + Tambah gambar
        </button>
      </FormSection>

      <FormSection title="Deskripsi Lengkap" description="Tiap baris menjadi satu paragraf di halaman detail kelas.">
        <div className="flex flex-col gap-3">
          {kelas.description.map((paragraph, i) => (
            <div key={i} className="flex gap-2 items-start">
              <textarea
                value={paragraph}
                onChange={(e) => updateParagraph(i, e.target.value)}
                rows={3}
                className="flex-1 px-4 py-2.5 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-surau-blue text-sm"
              />
              <button type="button" onClick={() => removeParagraph(i)} className="text-red-500 hover:text-red-700 text-xs font-semibold px-2 py-1">
                Hapus
              </button>
            </div>
          ))}
        </div>
        <button type="button" onClick={addParagraph} className="text-sm font-semibold text-surau-blue hover:underline self-start">
          + Tambah paragraf
        </button>
      </FormSection>

      <FormSection title="Poin Highlight" description="Daftar poin singkat dengan ikon, tampil di bawah deskripsi lengkap.">
        <div className="flex flex-col gap-2">
          {kelas.highlights.map((item, i) => (
            <div key={i} className="flex gap-2 items-center">
              <div className="w-40 shrink-0">
                <IconPicker value={item.iconName} onChange={(v) => updateHighlight(i, { iconName: v })} />
              </div>
              <input
                value={item.text}
                onChange={(e) => updateHighlight(i, { text: e.target.value })}
                className="flex-1 px-3 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-surau-blue text-sm"
              />
              <button type="button" onClick={() => removeHighlight(i)} className="text-red-500 hover:text-red-700 text-xs font-semibold px-2">
                Hapus
              </button>
            </div>
          ))}
        </div>
        <button type="button" onClick={addHighlight} className="text-xs font-semibold text-surau-blue hover:underline self-start">
          + Tambah highlight
        </button>
      </FormSection>

      <div className="flex items-center gap-4">
        <button
          type="submit"
          disabled={isPending}
          className="bg-surau-blue hover:bg-blue-800 disabled:opacity-60 text-white font-bold px-6 py-2.5 rounded-xl transition-colors"
        >
          {isPending ? "Menyimpan..." : "Simpan Kelas"}
        </button>
        {message && !message.success && <span className="text-sm font-semibold text-red-600">{message.text}</span>}
      </div>
    </form>
  );
}
