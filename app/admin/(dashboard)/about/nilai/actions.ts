"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "../../../../../lib/supabase/server";
import type { SixValuesRow } from "../../../../../lib/about/types";

export async function updateSixValues(row: SixValuesRow) {
  const supabase = await createClient();
  const { error } = await supabase
    .from("about_six_values")
    .update({
      header_eyebrow: row.header_eyebrow,
      header_title: row.header_title,
      header_description: row.header_description,
      values: row.values,
    })
    .eq("id", 1);

  if (error) {
    return { success: false, message: error.message };
  }

  revalidatePath("/about");
  revalidatePath("/admin/about/nilai");
  return { success: true, message: "Perubahan berhasil disimpan." };
}
