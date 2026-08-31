"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "../../../../../lib/supabase/server";
import type { HomeHeroRow } from "../../../../../lib/home/types";

export async function updateHomeHero(row: HomeHeroRow) {
  const supabase = await createClient();
  const { error } = await supabase.from("home_hero").update(row).eq("id", 1);

  if (error) {
    return { success: false, message: error.message };
  }

  revalidatePath("/");
  revalidatePath("/admin/home/hero");
  return { success: true, message: "Perubahan berhasil disimpan." };
}
