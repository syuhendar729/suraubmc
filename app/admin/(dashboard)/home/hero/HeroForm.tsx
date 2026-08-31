"use client";

import { useState, useTransition } from "react";
import type { HomeHeroRow } from "../../../../../lib/home/types";
import { FormField, FormSection, SaveBar } from "../../components/FormField";
import ImageUploader from "../../components/ImageUploader";
import { updateHomeHero } from "./actions";

export default function HeroForm({ initial }: { initial: HomeHeroRow }) {
  const [row, setRow] = useState<HomeHeroRow>(initial);
  const [message, setMessage] = useState<{ success: boolean; text: string } | null>(null);
  const [isPending, startTransition] = useTransition();

  const set = <K extends keyof HomeHeroRow>(key: K, value: HomeHeroRow[K]) =>
    setRow((r) => ({ ...r, [key]: value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    startTransition(async () => {
      const result = await updateHomeHero(row);
      setMessage({ success: result.success, text: result.message });
    });
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-3xl flex flex-col gap-6">
      <FormSection
        title="Hero Kiri (Kartu Biru Besar)"
        description="Kartu utama di sisi kiri, paling atas halaman beranda — biasanya berisi pesan utama & foto kegiatan."
      >
        <FormField
          label="Judul"
          hint="Judul besar yang tampil di kartu biru."
          value={row.hero_left_title}
          onChange={(v) => set("hero_left_title", v)}
          textarea
        />
        <FormField
          label="Deskripsi"
          hint="Kalimat penjelas di bawah judul."
          value={row.hero_left_description}
          onChange={(v) => set("hero_left_description", v)}
          textarea
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormField
            label="Teks Tombol"
            hint='Tulisan pada tombol, mis. "Selengkapnya →"'
            value={row.hero_left_button_text}
            onChange={(v) => set("hero_left_button_text", v)}
          />
          <FormField
            label="Link Tombol"
            hint="Halaman tujuan saat tombol diklik, mis. /about#sejarah"
            value={row.hero_left_button_link}
            onChange={(v) => set("hero_left_button_link", v)}
          />
        </div>
        <ImageUploader
          label="Gambar Kegiatan"
          value={row.hero_left_image}
          onChange={(v) => set("hero_left_image", v)}
          folder="home/hero"
        />
      </FormSection>

      <FormSection
        title="Hero Kanan (Kartu Hijau)"
        description="Kartu ajakan menghubungi kami, di sisi kanan hero."
      >
        <FormField
          label="Judul"
          value={row.hero_right_title}
          onChange={(v) => set("hero_right_title", v)}
          textarea
        />
        <FormField
          label="Deskripsi"
          value={row.hero_right_description}
          onChange={(v) => set("hero_right_description", v)}
          textarea
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormField
            label="Teks Tombol"
            value={row.hero_right_button_text}
            onChange={(v) => set("hero_right_button_text", v)}
          />
          <FormField
            label="Link Tombol"
            hint='Biasanya /contact'
            value={row.hero_right_button_link}
            onChange={(v) => set("hero_right_button_link", v)}
          />
        </div>
      </FormSection>

      <SaveBar isPending={isPending} message={message} />
    </form>
  );
}
