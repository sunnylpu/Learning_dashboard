import { getSupabaseClient } from "@/lib/supabase";
import type { Course } from "@/types";

export async function getCourses(): Promise<Course[]> {
  const supabase = getSupabaseClient();

  const { data, error } = await supabase
    .from("courses")
    .select("*")
    .order("created_at", { ascending: true });

  if (error) {
    throw new Error(`Failed to fetch courses: ${error.message}`);
  }

  return data ?? [];
}
