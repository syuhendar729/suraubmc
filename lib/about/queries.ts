import { createClient } from "../supabase/server";
import type {
  VisionMissionRow,
  SixValuesRow,
  FivePillarsRow,
  LocationsRow,
  HistoryRow,
} from "./types";

export async function getVisionMission(): Promise<VisionMissionRow> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("about_vision_mission")
    .select("*")
    .eq("id", 1)
    .single();
  if (error) throw error;
  return data;
}

export async function getSixValues(): Promise<SixValuesRow> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("about_six_values")
    .select("*")
    .eq("id", 1)
    .single();
  if (error) throw error;
  return data;
}

export async function getFivePillars(): Promise<FivePillarsRow> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("about_five_pillars")
    .select("*")
    .eq("id", 1)
    .single();
  if (error) throw error;
  return data;
}

export async function getLocations(): Promise<LocationsRow> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("about_locations")
    .select("*")
    .eq("id", 1)
    .single();
  if (error) throw error;
  return data;
}

export async function getHistory(): Promise<HistoryRow> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("about_history")
    .select("*")
    .eq("id", 1)
    .single();
  if (error) throw error;
  return data;
}

export async function getAllAboutData() {
  const [visionMission, sixValues, fivePillars, locations, history] =
    await Promise.all([
      getVisionMission(),
      getSixValues(),
      getFivePillars(),
      getLocations(),
      getHistory(),
    ]);
  return { visionMission, sixValues, fivePillars, locations, history };
}
