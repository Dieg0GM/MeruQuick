"use client";

import { useAnonymousBootstrap } from "@/features/auth/useAnonymousBootstrap";

/**
 * Mounted once at the top of the app tree. Triggers
 * Supabase Anonymous Auth if no session is present. Renders nothing.
 */
export function SessionBootstrap() {
  useAnonymousBootstrap();
  return null;
}
