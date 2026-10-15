import { createClient } from "../supabase/server";
import type { AgendaEvent } from "./types";

export async function getAgendaEvents(): Promise<AgendaEvent[]> {
  const supabase = await createClient();
  const { data, error } = await supabase.from("agenda_events").select("*").order("start_date", { ascending: true });
  if (error) throw error;
  return data;
}

export async function getAgendaEventBySlug(slug: string): Promise<AgendaEvent | null> {
  const supabase = await createClient();
  const { data, error } = await supabase.from("agenda_events").select("*").eq("slug", slug).maybeSingle();
  if (error) throw error;
  return data;
}
