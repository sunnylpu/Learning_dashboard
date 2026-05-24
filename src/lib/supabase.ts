import { createClient } from "@supabase/supabase-js";

function getSupabaseClient() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || supabaseUrl === "your_supabase_project_url") {
    throw new Error(
      "Missing NEXT_PUBLIC_SUPABASE_URL. Please set it in .env.local."
    );
  }

  if (!supabaseAnonKey || supabaseAnonKey === "your_supabase_anon_key") {
    throw new Error(
      "Missing NEXT_PUBLIC_SUPABASE_ANON_KEY. Please set it in .env.local."
    );
  }

  return createClient(supabaseUrl, supabaseAnonKey);
}

export { getSupabaseClient };
