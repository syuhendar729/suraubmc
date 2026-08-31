"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "../../../../../lib/supabase/server";
import type { HomeOurProgramsRow, OurProgramItem } from "../../../../../lib/home/types";

export async function updateHomeOurPrograms(row: HomeOurProgramsRow) {
  const supabase = await createClient();
  const { error } = await supabase
    .from("home_our_programs")
    .update({
      title: row.title,
      description: row.description,
      filters: row.filters,
      items: row.items,
    })
    .eq("id", 1);

  if (error) {
    return { success: false, message: error.message };
  }

  revalidatePath("/");
  revalidatePath("/admin/home/our-programs");
  return { success: true, message: "Perubahan berhasil disimpan." };
}

export async function saveOurProgramItem(item: OurProgramItem) {
  const supabase = await createClient();
  const { data: current, error: fetchError } = await supabase
    .from("home_our_programs")
    .select("items")
    .eq("id", 1)
    .single();

  if (fetchError) {
    return { success: false, message: fetchError.message };
  }

  const items: OurProgramItem[] = current.items ?? [];
  const exists = items.some((it) => it.id === item.id);
  const nextItems = exists
    ? items.map((it) => (it.id === item.id ? item : it))
    : [...items, item];

  const { error } = await supabase.from("home_our_programs").update({ items: nextItems }).eq("id", 1);

  if (error) {
    return { success: false, message: error.message };
  }

  revalidatePath("/");
  revalidatePath("/admin/home/our-programs");
  return { success: true, message: "Program berhasil disimpan." };
}

export async function deleteOurProgramItem(itemId: number) {
  const supabase = await createClient();
  const { data: current, error: fetchError } = await supabase
    .from("home_our_programs")
    .select("items")
    .eq("id", 1)
    .single();

  if (fetchError) {
    return { success: false, message: fetchError.message };
  }

  const items: OurProgramItem[] = current.items ?? [];
  const nextItems = items.filter((it) => it.id !== itemId);

  const { error } = await supabase.from("home_our_programs").update({ items: nextItems }).eq("id", 1);

  if (error) {
    return { success: false, message: error.message };
  }

  revalidatePath("/");
  revalidatePath("/admin/home/our-programs");
  return { success: true, message: "Program berhasil dihapus." };
}
