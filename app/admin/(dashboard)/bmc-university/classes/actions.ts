"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "../../../../../lib/supabase/server";
import type { BmcClass } from "../../../../../lib/bmc/types";

export async function saveClass(kelas: BmcClass, isNew: boolean) {
  const supabase = await createClient();

  kelas.allow_free = Boolean(kelas.allow_free);
  if (!Number.isFinite(kelas.min_infaq) || kelas.min_infaq <= 0) {
    return { success: false, message: "Nominal minimal infaq harus lebih dari 0." };
  }
  kelas.infaq_options = Array.from(
    new Set(kelas.infaq_options.filter((n) => Number.isFinite(n) && n >= kelas.min_infaq))
  ).sort((a, b) => a - b);
  if (kelas.infaq_options.length === 0) kelas.infaq_options = [kelas.min_infaq];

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
        min_infaq: kelas.min_infaq,
        infaq_options: kelas.infaq_options,
        allow_free: kelas.allow_free,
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
