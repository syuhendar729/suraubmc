"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "../../../../../lib/supabase/server";
import type { HistoryRow } from "../../../../../lib/about/types";

export async function updateHistory(row: HistoryRow) {
  const supabase = await createClient();
  const { error } = await supabase
    .from("about_history")
    .update({
      header_label: row.header_label,
      header_title: row.header_title,
      content: row.content,
      image_src: row.image_src,
      image_alt: row.image_alt,
    })
    .eq("id", 1);

  if (error) {
    return { success: false, message: error.message };
  }

  revalidatePath("/about");
  revalidatePath("/admin/about/history");
  return { success: true, message: "Perubahan berhasil disimpan." };
}
