"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "../../../../lib/supabase/server";
import type { ContactInfoRow } from "../../../../lib/contact/types";

export async function updateContactInfo(row: ContactInfoRow) {
  const supabase = await createClient();
  const { error } = await supabase.from("contact_info").update(row).eq("id", 1);

  if (error) {
    return { success: false, message: error.message };
  }

  revalidatePath("/contact");
  revalidatePath("/admin/contact");
  return { success: true, message: "Perubahan berhasil disimpan." };
}
