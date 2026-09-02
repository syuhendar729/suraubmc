"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "../../../../../lib/supabase/server";
import type { BmcPaymentInfo } from "../../../../../lib/bmc/types";

export async function updateBmcPaymentInfo(row: BmcPaymentInfo) {
  const supabase = await createClient();
  const { error } = await supabase.from("bmc_university_payment_info").update(row).eq("id", 1);

  if (error) {
    return { success: false, message: error.message };
  }

  revalidatePath("/program/baitul-tarbiyah/bmc-university");
  revalidatePath("/admin/bmc-university/payment-info");
  return { success: true, message: "Perubahan berhasil disimpan." };
}
