"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "../../../../../lib/supabase/server";
import type { HomeCampaignsRow } from "../../../../../lib/home/types";

export async function updateHomeCampaigns(row: HomeCampaignsRow) {
  const supabase = await createClient();
  const { error } = await supabase
    .from("home_campaigns")
    .update({
      title: row.title,
      description: row.description,
      view_all_text: row.view_all_text,
      view_all_link: row.view_all_link,
      items: row.items.map((item) => ({ ...item, link: item.link.trim() || "/donation" })),
    })
    .eq("id", 1);

  if (error) {
    return { success: false, message: error.message };
  }

  revalidatePath("/");
  revalidatePath("/admin/home/campaigns");
  return { success: true, message: "Perubahan berhasil disimpan." };
}
