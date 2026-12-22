import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { supabaseKey, supabaseUrl } from "@/lib/notes-config";

let client: SupabaseClient | undefined;

export function getSupabase(): SupabaseClient {
  client ??= createClient(supabaseUrl, supabaseKey);
  return client;
}
