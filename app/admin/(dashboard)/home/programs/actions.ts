"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "../../../../../lib/supabase/server";
import type { HomeProgramsRow } from "../../../../../lib/home/types";

export async function updateHomePrograms(row: HomeProgramsRow) {
  const supabase = await createClient();
  const { error } = await supabase
    .from("home_programs")
    .update({ title: row.title, description: row.description, items: row.items })
    .eq("id", 1);

  if (error) {
    return { success: false, message: error.message };
  }

  revalidatePath("/");
  revalidatePath("/admin/home/programs");
  return { success: true, message: "Perubahan berhasil disimpan." };
}
