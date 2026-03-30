import { createClient, type SupabaseClient } from "@supabase/supabase-js";

let _supabase: SupabaseClient | null = null;

export function getServiceSupabase(): SupabaseClient {
  if (!_supabase) {
    _supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_SUPABASE_SERVICE_KEY!
    );
  }
  return _supabase;
}

// Backward-compatible lazy proxy
export const supabase = new Proxy({} as SupabaseClient, {
  get(_, prop) {
    return (getServiceSupabase() as any)[prop];
  },
});
