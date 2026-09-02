"use client";

import { useState, useTransition } from "react";
import type { BmcPaymentInfo } from "../../../../../lib/bmc/types";
import { FormField, FormSection, SaveBar } from "../../components/FormField";
import ImageUploader from "../../components/ImageUploader";
import { updateBmcPaymentInfo } from "./actions";

export default function PaymentInfoForm({ initial }: { initial: BmcPaymentInfo }) {
  const [row, setRow] = useState<BmcPaymentInfo>(initial);
  const [message, setMessage] = useState<{ success: boolean; text: string } | null>(null);
  const [isPending, startTransition] = useTransition();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    startTransition(async () => {
      const result = await updateBmcPaymentInfo(row);
      setMessage({ success: result.success, text: result.message });
    });
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl">
      <FormSection
        title="Info Pembayaran Infaq"
        description="Ditampilkan di popup pendaftaran kelas saat peserta memilih metode QRIS atau BSI."
      >
        <ImageUploader label="Gambar QRIS" value={row.qris_image} onChange={(v) => setRow({ ...row, qris_image: v })} folder="bmc-university/payment" />
        <FormField label="Nomor Rekening BSI" value={row.bsi_account_number} onChange={(v) => setRow({ ...row, bsi_account_number: v })} />
        <FormField label="Nama Pemilik Rekening BSI" value={row.bsi_account_name} onChange={(v) => setRow({ ...row, bsi_account_name: v })} />
      </FormSection>

      <SaveBar isPending={isPending} message={message} />
    </form>
  );
}
