"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "../../../../../lib/supabase/server";

export async function getProofSignedUrl(path: string) {
  const supabase = await createClient();
  const { data, error } = await supabase.storage.from("bukti-infaq").createSignedUrl(path, 300);

  if (error || !data) {
    return { success: false as const, message: error?.message || "Gagal membuat link bukti transfer." };
  }

  return { success: true as const, url: data.signedUrl };
}

export async function setRegistrationStatus(id: number, status: "pending" | "verified") {
  const supabase = await createClient();
  const { error } = await supabase.from("bmc_registrations").update({ status }).eq("id", id);

  if (error) {
    return { success: false, message: error.message };
  }

  revalidatePath("/admin/bmc-university/registrations");
  return { success: true, message: "Status berhasil diubah." };
}
