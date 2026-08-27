"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "../../../../../lib/supabase/server";
import type { VisionMissionRow } from "../../../../../lib/about/types";

export async function updateVisionMission(row: VisionMissionRow) {
  const supabase = await createClient();
  const { error } = await supabase
    .from("about_vision_mission")
    .update({
      header_label: row.header_label,
      header_title: row.header_title,
      cards: row.cards,
      missions: row.missions,
    })
    .eq("id", 1);

  if (error) {
    return { success: false, message: error.message };
  }

  revalidatePath("/about");
  revalidatePath("/admin/about/visi-misi");
  return { success: true, message: "Perubahan berhasil disimpan." };
}
