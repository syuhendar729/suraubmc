import { createClient } from "../supabase/server";
import type { HomeHeroRow, HomeProgramsRow, HomeOurProgramsRow, HomeCampaignsRow } from "./types";

export async function getHomeHero(): Promise<HomeHeroRow> {
  const supabase = await createClient();
  const { data, error } = await supabase.from("home_hero").select("*").eq("id", 1).single();
  if (error) throw error;
  return data;
}

export async function getHomePrograms(): Promise<HomeProgramsRow> {
  const supabase = await createClient();
  const { data, error } = await supabase.from("home_programs").select("*").eq("id", 1).single();
  if (error) throw error;
  return data;
}

export async function getHomeOurPrograms(): Promise<HomeOurProgramsRow> {
  const supabase = await createClient();
  const { data, error } = await supabase.from("home_our_programs").select("*").eq("id", 1).single();
  if (error) throw error;
  return data;
}

export async function getHomeCampaigns(): Promise<HomeCampaignsRow> {
  const supabase = await createClient();
  const { data, error } = await supabase.from("home_campaigns").select("*").eq("id", 1).single();
  if (error) throw error;
  return data;
}

export async function getAllHomeData() {
  const [hero, programs, ourPrograms, campaigns] = await Promise.all([
    getHomeHero(),
    getHomePrograms(),
    getHomeOurPrograms(),
    getHomeCampaigns(),
  ]);
  return { hero, programs, ourPrograms, campaigns };
}
