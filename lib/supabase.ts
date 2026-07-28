import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const supabaseConfigError =
  !supabaseUrl || !supabaseAnonKey
    ? "Missing NEXT_PUBLIC_SUPABASE_URL or NEXT_PUBLIC_SUPABASE_ANON_KEY."
    : !/^https?:\/\//.test(supabaseUrl)
      ? "NEXT_PUBLIC_SUPABASE_URL must be a full Supabase project URL such as https://your-project.supabase.co."
      : null;

export const supabase = createClient(supabaseConfigError ? "https://placeholder.supabase.co" : supabaseUrl, supabaseAnonKey || "placeholder", {
  auth: {
    persistSession: false,
    autoRefreshToken: false
  },
  global: {
    fetch: async (input, init) => {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 2500);

      try {
        return await fetch(input, { ...init, signal: controller.signal });
      } finally {
        clearTimeout(timeout);
      }
    }
  }
});
