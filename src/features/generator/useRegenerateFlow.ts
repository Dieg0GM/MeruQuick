"use client";

import { useCallback, useState } from "react";

import { ApiError, postJson } from "@/lib/api/client";
import type { AnalyzeResult } from "@/schemas/ai-analysis";
import type {
  ListingResult,
  RegenerateRequest,
  RegenerateTarget,
  Style,
} from "@/schemas/ai-generation";

type Status = "idle" | "loading" | "success" | "error";

export interface UseRegenerateFlowResult {
  status: Status;
  data: ListingResult | null;
  error: string | null;
  run: (args: {
    analysis: AnalyzeResult;
    currentListing: ListingResult;
    target: RegenerateTarget;
    style: Style;
    language: string;
    marketplaceProfile: string;
  }) => Promise<ListingResult | null>;
  reset: () => void;
}

export function useRegenerateFlow(): UseRegenerateFlowResult {
  const [status, setStatus] = useState<Status>("idle");
  const [data, setData] = useState<ListingResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const run = useCallback(
    async (args: {
      analysis: AnalyzeResult;
      currentListing: ListingResult;
      target: RegenerateTarget;
      style: Style;
      language: string;
      marketplaceProfile: string;
    }) => {
      setStatus("loading");
      setError(null);
      try {
        const body: RegenerateRequest = {
          analysis: args.analysis,
          currentListing: args.currentListing,
          target: args.target,
          style: args.style,
          language: args.language,
          marketplaceProfile: args.marketplaceProfile,
        };
        const result = await postJson<ListingResult, RegenerateRequest>(
          "/api/ai/regenerate",
          body,
        );
        setData(result);
        setStatus("success");
        return result;
      } catch (err) {
        const message =
          err instanceof ApiError
            ? err.message
            : err instanceof Error
              ? err.message
              : "Unknown error";
        setError(message);
        setStatus("error");
        return null;
      }
    },
    [],
  );

  const reset = useCallback(() => {
    setStatus("idle");
    setData(null);
    setError(null);
  }, []);

  return { status, data, error, run, reset };
}
