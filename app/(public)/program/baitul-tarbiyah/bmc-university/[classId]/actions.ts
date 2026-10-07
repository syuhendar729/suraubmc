"use server";

import { createClient } from "../../../../../../lib/supabase/server";

const MAX_FILE_SIZE = 1024 * 1024; // 1MB
const ALLOWED_TYPES = ["image/png", "image/jpeg", "image/webp"];

export type RegisterState = {
  success: boolean;
  message: string;
} | null;

export async function registerForClass(
  _prevState: RegisterState,
  formData: FormData
): Promise<RegisterState> {
  const classId = String(formData.get("class_id") || "");
  const name = String(formData.get("name") || "").trim();
  const phone = String(formData.get("phone") || "").trim();
  const infaqAmountRaw = String(formData.get("infaq_amount") || "");
  const reason = String(formData.get("reason") || "").trim();
  const paymentMethod = String(formData.get("payment_method") || "");
  const senderAccountName = String(formData.get("sender_account_name") || "").trim();
  const proofImage = formData.get("proof_image");

  if (!classId || !name || !phone || !reason || !senderAccountName) {
    return { success: false, message: "Mohon lengkapi semua field wajib." };
  }

  const infaqAmount = Number(infaqAmountRaw);
  if (!Number.isFinite(infaqAmount) || infaqAmount <= 0) {
    return { success: false, message: "Nominal infaq tidak valid." };
  }

  if (paymentMethod !== "qris" && paymentMethod !== "bsi") {
    return { success: false, message: "Metode pembayaran tidak valid." };
  }

  if (!(proofImage instanceof File) || proofImage.size === 0) {
    return { success: false, message: "Bukti kirim infaq wajib diunggah." };
  }

  if (proofImage.size > MAX_FILE_SIZE) {
    return { success: false, message: "Ukuran gambar bukti transfer maksimal 1MB." };
  }

  if (!ALLOWED_TYPES.includes(proofImage.type)) {
    return { success: false, message: "Format gambar harus PNG, JPEG, atau WEBP." };
  }

  const supabase = await createClient();

  const { data: kelas, error: kelasError } = await supabase
    .from("bmc_classes")
    .select("min_infaq")
    .eq("id", classId)
    .maybeSingle();
  if (kelasError || !kelas) {
    return { success: false, message: "Kelas tidak ditemukan." };
  }
  if (infaqAmount < kelas.min_infaq) {
    return {
      success: false,
      message: `Nominal infaq minimal Rp ${Number(kelas.min_infaq).toLocaleString("id-ID")}.`,
    };
  }

  const ext = proofImage.name.split(".").pop() || "jpg";
  const path = `${classId}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;

  const { error: uploadError } = await supabase.storage
    .from("bukti-infaq")
    .upload(path, proofImage, { contentType: proofImage.type, upsert: false });

  if (uploadError) {
    return { success: false, message: `Gagal mengunggah bukti: ${uploadError.message}` };
  }

  const { error: insertError } = await supabase.from("bmc_registrations").insert({
    class_id: classId,
    name,
    phone,
    infaq_amount: infaqAmount,
    reason,
    payment_method: paymentMethod,
    proof_image_path: path,
    sender_account_name: senderAccountName,
  });

  if (insertError) {
    return { success: false, message: `Gagal menyimpan pendaftaran: ${insertError.message}` };
  }

  return { success: true, message: "Pendaftaran berhasil dikirim! Admin akan segera memverifikasi." };
}
