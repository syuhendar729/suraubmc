"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "../../../../lib/supabase/server";
import type { AgendaEvent } from "../../../../lib/agenda/types";

const RECURRENCES = ["none", "daily", "weekly", "biweekly"];

export async function saveAgenda(event: AgendaEvent, isNew: boolean) {
  if (!event.title.trim() || !event.slug) {
    return { success: false, message: "Judul wajib diisi." };
  }
  if (!event.start_date || !event.start_time) {
    return { success: false, message: "Tanggal dan jam mulai wajib diisi." };
  }
  if (!RECURRENCES.includes(event.recurrence)) {
    return { success: false, message: "Jenis jadwal tidak valid." };
  }
  if (event.end_time && event.end_time <= event.start_time) {
    return { success: false, message: "Jam selesai harus setelah jam mulai." };
  }
  const recurring = event.recurrence !== "none";
  if (recurring && event.end_date && event.end_date < event.start_date) {
    return { success: false, message: "Tanggal berakhir tidak boleh sebelum tanggal mulai." };
  }
  if (!Number.isFinite(event.min_infaq) || event.min_infaq < 0) {
    return { success: false, message: "Infaq minimal tidak valid." };
  }

  const payload = {
    title: event.title.trim(),
    poster: event.poster,
    description: event.description,
    location: event.location,
    start_date: event.start_date,
    start_time: event.start_time,
    end_time: event.end_time || null,
    recurrence: event.recurrence,
    end_date: recurring && event.end_date ? event.end_date : null,
    min_infaq: Math.round(event.min_infaq),
  };

  const supabase = await createClient();
  const { error } = isNew
    ? await supabase.from("agenda_events").insert({ slug: event.slug, ...payload })
    : await supabase
        .from("agenda_events")
        .update({ ...payload, updated_at: new Date().toISOString() })
        .eq("slug", event.slug);
  if (error) {
    return { success: false, message: error.message };
  }

  revalidatePath("/agenda");
  revalidatePath(`/agenda/${event.slug}`);
  revalidatePath("/admin/agenda");
  return { success: true, message: "Agenda berhasil disimpan." };
}

export async function deleteAgenda(slug: string) {
  const supabase = await createClient();
  const { error } = await supabase.from("agenda_events").delete().eq("slug", slug);
  if (error) {
    return { success: false, message: error.message };
  }

  revalidatePath("/agenda");
  revalidatePath("/admin/agenda");
  return { success: true, message: "Agenda berhasil dihapus." };
}
