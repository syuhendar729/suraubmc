"use client";

import { useState, useTransition } from "react";
import type { ContactInfoRow } from "../../../../lib/contact/types";
import { FormField, FormSection, SaveBar } from "../components/FormField";
import { updateContactInfo } from "./actions";

export default function ContactForm({ initial }: { initial: ContactInfoRow }) {
  const [row, setRow] = useState<ContactInfoRow>(initial);
  const [message, setMessage] = useState<{ success: boolean; text: string } | null>(null);
  const [isPending, startTransition] = useTransition();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    startTransition(async () => {
      const result = await updateContactInfo(row);
      setMessage({ success: result.success, text: result.message });
    });
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl">
      <FormSection title="Kontak & Sosial Media" description="Tampil sebagai tombol besar di halaman Kontak, dan dipakai sebagai link WhatsApp pendaftaran BMC University.">
        <FormField
          label="Nomor WhatsApp"
          hint="Cukup angka dengan kode negara, tanpa tanda + dan tanpa spasi. Mis. 6281234567890"
          placeholder="6281234567890"
          value={row.whatsapp_number}
          onChange={(v) => setRow({ ...row, whatsapp_number: v })}
        />
        <FormField
          label="Username Instagram"
          hint="Tanpa @ dan tanpa link, cukup username-nya saja. Mis. bmc.surau"
          placeholder="bmc.surau"
          value={row.instagram_username}
          onChange={(v) => setRow({ ...row, instagram_username: v })}
        />
        <FormField
          label="Embed URL Google Maps"
          hint="Ambil dari Google Maps → Bagikan → Sematkan peta → salin nilai atribut src pada tag iframe."
          value={row.map_url}
          onChange={(v) => setRow({ ...row, map_url: v })}
          textarea
          rows={4}
          monospace
        />
      </FormSection>

      <SaveBar isPending={isPending} message={message} />
    </form>
  );
}
