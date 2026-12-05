"use client";

import { useState, useTransition } from "react";
import type { HomeCampaignsRow, CampaignItem } from "../../../../../lib/home/types";
import { FormField, FormSection, SaveBar } from "../../components/FormField";
import ImageUploader from "../../components/ImageUploader";
import { updateHomeCampaigns } from "./actions";

// "Rp 15.500.000" -> 15500000 (ambil angkanya saja)
function parseRupiah(text: string) {
  const digits = text.replace(/[^0-9]/g, "");
  return digits ? Number(digits) : 0;
}

// Progress (%) dihitung otomatis dari Terkumpul / Target
function calcProgress(collected: string, target: string) {
  const t = parseRupiah(target);
  if (t <= 0) return 0;
  return Math.min(100, Math.round((parseRupiah(collected) / t) * 100));
}

export default function CampaignsForm({ initial }: { initial: HomeCampaignsRow }) {
  const [row, setRow] = useState<HomeCampaignsRow>(initial);
  const [message, setMessage] = useState<{ success: boolean; text: string } | null>(null);
  const [isPending, startTransition] = useTransition();

  const updateItem = (index: number, patch: Partial<CampaignItem>) => {
    setRow((r) => ({
      ...r,
      items: r.items.map((it, i) => {
        if (i !== index) return it;
        const next = { ...it, ...patch };
        return { ...next, progress: calcProgress(next.collected, next.target) };
      }),
    }));
  };

  const updateTags = (index: number, tagsText: string) => {
    updateItem(index, { tags: tagsText.split(",").map((t) => t.trim()).filter(Boolean) });
  };

  const addItem = () => {
    setRow((r) => ({
      ...r,
      items: [
        ...r.items,
        {
          id: Date.now(),
          title: "",
          tags: [],
          description: "",
          collected: "Rp 0",
          target: "Rp 0",
          progress: 0,
          image: "/history.jpg",
          link: "/donation",
        },
      ],
    }));
  };

  const removeItem = (index: number) => {
    setRow((r) => ({ ...r, items: r.items.filter((_, i) => i !== index) }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    startTransition(async () => {
      const result = await updateHomeCampaigns(row);
      setMessage({ success: result.success, text: result.message });
    });
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-4xl">
      <FormSection title="Judul Section" description='Tampil sebagai header di atas daftar campaign donasi, mis. "Program Donasi".'>
        <FormField label="Judul" value={row.title} onChange={(v) => setRow({ ...row, title: v })} />
        <FormField label="Deskripsi" value={row.description} onChange={(v) => setRow({ ...row, description: v })} />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormField
            label='Teks "Lihat Semua"'
            value={row.view_all_text}
            onChange={(v) => setRow({ ...row, view_all_text: v })}
          />
          <FormField
            label='Link "Lihat Semua"'
            hint="Biasanya /donation"
            value={row.view_all_link}
            onChange={(v) => setRow({ ...row, view_all_link: v })}
          />
        </div>
      </FormSection>

      <div className="mb-6">
        <h2 className="font-bold text-slate-900 mb-4">Daftar Campaign</h2>
        <div className="flex flex-col gap-4">
          {row.items.map((item, i) => (
            <div key={item.id} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase text-gray-400">Campaign {i + 1}</span>
                <button type="button" onClick={() => removeItem(i)} className="text-red-500 hover:text-red-700 text-xs font-semibold">
                  Hapus
                </button>
              </div>
              <FormField label="Judul Campaign" value={item.title} onChange={(v) => updateItem(i, { title: v })} />
              <FormField
                label="Tag"
                hint="Pisahkan dengan koma, mis. Pembangunan, Masjid. Tag pertama tampil di atas gambar."
                value={item.tags.join(", ")}
                onChange={(v) => updateTags(i, v)}
              />
              <FormField label="Deskripsi" value={item.description} onChange={(v) => updateItem(i, { description: v })} textarea rows={2} />
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                <FormField label="Terkumpul" placeholder="Rp 1.000.000" value={item.collected} onChange={(v) => updateItem(i, { collected: v })} />
                <FormField label="Target" placeholder="Rp 5.000.000" value={item.target} onChange={(v) => updateItem(i, { target: v })} />
                <div>
                  <label className="text-sm font-semibold text-slate-700 block mb-1">Progress</label>
                  <div className="px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm text-slate-700">
                    {calcProgress(item.collected, item.target)}%
                  </div>
                  <p className="text-xs text-gray-400 mt-1">Otomatis dari Terkumpul ÷ Target.</p>
                </div>
              </div>
              <ImageUploader label="Gambar Campaign" value={item.image} onChange={(v) => updateItem(i, { image: v })} folder="home/campaigns" />
              <FormField label="Link Tombol Donasi" hint="Halaman tujuan tombol Donasi pada kartu ini. Kosongkan untuk memakai /donation." placeholder="/donation" value={item.link} onChange={(v) => updateItem(i, { link: v })} />
            </div>
          ))}
        </div>
        <button type="button" onClick={addItem} className="mt-4 text-sm font-semibold text-surau-blue hover:underline">
          + Tambah campaign
        </button>
      </div>

      <SaveBar isPending={isPending} message={message} />
    </form>
  );
}
