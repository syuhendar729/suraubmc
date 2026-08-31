import { createClient } from "../supabase/server";
import type { ContactInfoRow } from "./types";

export async function getContactInfo(): Promise<ContactInfoRow> {
  const supabase = await createClient();
  const { data, error } = await supabase.from("contact_info").select("*").eq("id", 1).single();
  if (error) throw error;
  return data;
}
