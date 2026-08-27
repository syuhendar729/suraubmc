"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "../../../../../lib/supabase/server";
import type { FivePillarsRow } from "../../../../../lib/about/types";

export async function updateFivePillars(row: FivePillarsRow) {
  const supabase = await createClient();
  const { error } = await supabase
    .from("about_five_pillars")
    .update({
      header_label: row.header_label,
      header_title: row.header_title,
      header_description: row.header_description,
      pillars: row.pillars,
    })
    .eq("id", 1);

  if (error) {
    return { success: false, message: error.message };
  }

  revalidatePath("/about");
  revalidatePath("/admin/about/pilar");
  return { success: true, message: "Perubahan berhasil disimpan." };
}
