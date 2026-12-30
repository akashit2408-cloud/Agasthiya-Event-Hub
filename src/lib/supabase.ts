import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

const hasValidSupabaseUrl = supabaseUrl?.startsWith("http://") || supabaseUrl?.startsWith("https://")

if (!hasValidSupabaseUrl || !supabaseAnonKey) {
  console.error("Missing or invalid Supabase environment variables. Check NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY.")
}

export const isSupabaseConfigured = Boolean(hasValidSupabaseUrl && supabaseAnonKey)

const resolvedSupabaseUrl = hasValidSupabaseUrl && supabaseUrl ? supabaseUrl : "https://placeholder.supabase.co"
const resolvedSupabaseAnonKey = supabaseAnonKey || "placeholder-anon-key"

const REQUEST_TIMEOUT_MS = 10000

export const supabase = createClient(resolvedSupabaseUrl, resolvedSupabaseAnonKey, {
  global: {
    fetch: async (url, options = {}) => {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

      const externalSignal = options.signal;
      const onExternalAbort = () => controller.abort();
      if (externalSignal) {
        if (externalSignal.aborted) {
          controller.abort();
        } else {
          externalSignal.addEventListener("abort", onExternalAbort, { once: true });
        }
      }

      try {
        return await fetch(url, {
          ...options,
          cache: "no-store",
          signal: controller.signal,
        });
      } finally {
        clearTimeout(timeoutId);
        if (externalSignal) {
          externalSignal.removeEventListener("abort", onExternalAbort);
        }
      }
    }
  }
});
