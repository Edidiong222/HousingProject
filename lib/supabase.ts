import { createClient } from "@supabase/supabase-js";

// Always access process.env directly for Next.js build-time inlining
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();

/**
 * Validates whether required Supabase environment variables exist and are formatted correctly.
 */
export const supabaseConfigError = (() => {
  if (!supabaseUrl || !supabaseAnonKey) {
    return "Missing NEXT_PUBLIC_SUPABASE_URL or NEXT_PUBLIC_SUPABASE_ANON_KEY in your environment variables.";
  }
  if (!/^https?:\/\//i.test(supabaseUrl)) {
    return "NEXT_PUBLIC_SUPABASE_URL must be a full URL starting with https:// (e.g., https://your-project.supabase.co).";
  }
  if (supabaseUrl.includes("placeholder") || supabaseUrl.includes("your-project")) {
    return "NEXT_PUBLIC_SUPABASE_URL is using placeholder text. Please replace it with your real Supabase project URL.";
  }
  return null;
})();

// Log warning in development to make debugging clear in browser & terminal
if (supabaseConfigError && process.env.NODE_ENV !== "production") {
  console.warn("⚠️ Supabase Configuration Warning:", supabaseConfigError);
}


console.log("ENV TEST:", {
  url: process.env.NEXT_PUBLIC_SUPABASE_URL,
  key: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ? "EXISTS" : "MISSING",
});

// Initialize Supabase client
export const supabase = createClient(
  supabaseConfigError ? "https://placeholder.supabase.co" : supabaseUrl!,
  supabaseConfigError ? "placeholder-key" : supabaseAnonKey!,
  {
    auth: {
      persistSession: true, // Keep sessions across page refreshes
      autoRefreshToken: true,
    },
    global: {
      fetch: async (input, init) => {
        const controller = new AbortController();
        // Increased timeout to 8 seconds to prevent false timeouts on cold starts
        const timeout = setTimeout(() => controller.abort(), 8000);

        try {
          return await fetch(input, { ...init, signal: controller.signal });
        } catch (error: any) {
          if (error.name === "AbortError") {
            throw new Error("Supabase request timed out after 8 seconds. Please check your network or URL.");
          }
          throw error;
        } finally {
          clearTimeout(timeout);
        }
      },
    },
  }
);