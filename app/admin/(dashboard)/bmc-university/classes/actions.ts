"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "../../../../../lib/supabase/server";
import type { BmcClass } from "../../../../../lib/bmc/types";

export async function saveClass(kelas: BmcClass, isNew: boolean) {
  const supabase = await createClient();

  if (isNew) {
    const { error } = await supabase.from("bmc_classes").insert(kelas);
    if (error) {
      return { success: false, message: error.message };
    }
  } else {
    const { error } = await supabase
      .from("bmc_classes")
      .update({
        category: kelas.category,
        title: kelas.title,
        icon_name: kelas.icon_name,
        images: kelas.images,
        schedule: kelas.schedule,
        location: kelas.location,
        short_description: kelas.short_description,
        description: kelas.description,
        highlights: kelas.highlights,
      })
      .eq("id", kelas.id);
    if (error) {
      return { success: false, message: error.message };
    }
  }

  revalidatePath("/program/baitul-tarbiyah/bmc-university");
  revalidatePath(`/program/baitul-tarbiyah/bmc-university/${kelas.id}`);
  revalidatePath("/admin/bmc-university/classes");
  return { success: true, message: "Kelas berhasil disimpan." };
}

export async function deleteClass(id: string) {
  const supabase = await createClient();
  const { error } = await supabase.from("bmc_classes").delete().eq("id", id);

  if (error) {
    return { success: false, message: error.message };
  }

  revalidatePath("/program/baitul-tarbiyah/bmc-university");
  revalidatePath("/admin/bmc-university/classes");
  return { success: true, message: "Kelas berhasil dihapus." };
}
