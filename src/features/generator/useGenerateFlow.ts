"use client";

import { useCallback, useState } from "react";

import { ApiError, postJson } from "@/lib/api/client";
import type { AnalyzeResult } from "@/schemas/ai-analysis";
import type {
  GenerateRequest,
  ListingResult,
  Style,
} from "@/schemas/ai-generation";

type Status = "idle" | "loading" | "success" | "error";

export interface UseGenerateFlowResult {
  status: Status;
  data: ListingResult | null;
  error: string | null;
  run: (args: {
    analysis: AnalyzeResult;
    style: Style;
    language: string;
    marketplaceProfile: string;
  }) => Promise<ListingResult | null>;
  reset: () => void;
}

export function useGenerateFlow(): UseGenerateFlowResult {
  const [status, setStatus] = useState<Status>("idle");
  const [data, setData] = useState<ListingResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const run = useCallback(
    async (args: {
      analysis: AnalyzeResult;
      style: Style;
      language: string;
      marketplaceProfile: string;
    }) => {
      setStatus("loading");
      setError(null);
      try {
        const body: GenerateRequest = {
          analysis: args.analysis,
          style: args.style,
          language: args.language,
          marketplaceProfile: args.marketplaceProfile,
        };
        const result = await postJson<ListingResult, GenerateRequest>(
          "/api/ai/generate",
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
