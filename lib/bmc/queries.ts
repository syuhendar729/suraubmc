import { createClient } from "../supabase/server";
import type { BmcClass, BmcPaymentInfo, BmcRegistration } from "./types";

export async function getBmcClasses(): Promise<BmcClass[]> {
  const supabase = await createClient();
  const { data, error } = await supabase.from("bmc_classes").select("*").order("created_at");
  if (error) throw error;
  return data;
}

export async function getBmcClass(id: string): Promise<BmcClass | null> {
  const supabase = await createClient();
  const { data, error } = await supabase.from("bmc_classes").select("*").eq("id", id).maybeSingle();
  if (error) throw error;
  return data;
}

export async function getBmcRegistrations(classId: string): Promise<BmcRegistration[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("bmc_registrations")
    .select("*")
    .eq("class_id", classId)
    .order("created_at", { ascending: false });
  if (error) throw error;
  return data;
}

export async function getBmcPaymentInfo(): Promise<BmcPaymentInfo> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("bmc_university_payment_info")
    .select("*")
    .eq("id", 1)
    .single();
  if (error) throw error;
  return data;
}
