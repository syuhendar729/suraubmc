"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "../../../../../lib/supabase/server";
import type { LocationsRow } from "../../../../../lib/about/types";

export async function updateLocations(row: LocationsRow) {
  const supabase = await createClient();
  const { error } = await supabase
    .from("about_locations")
    .update({
      header_label: row.header_label,
      header_title: row.header_title,
      header_description: row.header_description,
      locations: row.locations,
    })
    .eq("id", 1);

  if (error) {
    return { success: false, message: error.message };
  }

  revalidatePath("/about");
  revalidatePath("/admin/about/lokasi");
  return { success: true, message: "Perubahan berhasil disimpan." };
}
