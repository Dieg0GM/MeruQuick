import { cookies } from "next/headers";
import { createServerClient } from "@supabase/ssr";
import type { SupabaseClient } from "@supabase/supabase-js";

import { getClientEnv } from "./env";

export async function getSupabaseServerClient(): Promise<SupabaseClient> {
  const { url, anonKey } = getClientEnv();
  const cookieStore = await cookies();
  return createServerClient(url, anonKey, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          for (const { name, value, options } of cookiesToSet) {
            cookieStore.set(name, value, options);
          }
        } catch {
          // Called from a Server Component without ability to set cookies.
          // Safe to ignore when middleware is configured to refresh sessions.
        }
      },
    },
  });
}
