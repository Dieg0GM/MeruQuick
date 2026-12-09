"use client";

import { useEffect, useState } from "react";

import { getSupabaseBrowserClient } from "@/lib/supabase/client";
import { isSupabaseConfigured } from "@/lib/supabase/env";

type Status = "idle" | "loading" | "ready" | "skipped" | "error";

export interface UseAnonymousBootstrapResult {
  status: Status;
  userId: string | null;
  error: string | null;
}

/**
 * Triggers Supabase Anonymous Auth on first visit when no session exists.
 * Designed to be mounted once at the root of the app.
 */
export function useAnonymousBootstrap(): UseAnonymousBootstrapResult {
  const [status, setStatus] = useState<Status>(() =>
    isSupabaseConfigured() ? "loading" : "skipped",
  );
  const [userId, setUserId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (status === "skipped") return;
    if (typeof window === "undefined") return;

    let cancelled = false;
    const supabase = getSupabaseBrowserClient();

    async function bootstrap() {
      const { data, error: sessionError } =
        await supabase.auth.getSession();
      if (cancelled) return;
      if (sessionError) {
        setError(sessionError.message);
        setStatus("error");
        return;
      }
      if (data.session?.user) {
        setUserId(data.session.user.id);
        setStatus("ready");
        return;
      }
      const { data: signed, error: signInError } =
        await supabase.auth.signInAnonymously();
      if (cancelled) return;
      if (signInError) {
        setError(signInError.message);
        setStatus("error");
        return;
      }
      setUserId(signed.session?.user.id ?? null);
      setStatus("ready");
    }

    void bootstrap();

    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
      if (cancelled) return;
      setUserId(session?.user.id ?? null);
    });

    return () => {
      cancelled = true;
      sub.subscription.unsubscribe();
    };
  }, [status]);

  return { status, userId, error };
}
