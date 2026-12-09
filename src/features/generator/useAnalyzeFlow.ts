"use client";

import { useCallback, useState } from "react";

import { ApiError, postJson } from "@/lib/api/client";
import type {
  AnalyzeRequest,
  AnalyzeResult,
} from "@/schemas/ai-analysis";
import type { ProductFormData } from "@/schemas/product";

type Status = "idle" | "loading" | "success" | "error";

export interface UseAnalyzeFlowResult {
  status: Status;
  data: AnalyzeResult | null;
  error: string | null;
  run: (args: {
    storagePaths: string[];
    formData: ProductFormData;
    marketplaceProfile: string;
  }) => Promise<AnalyzeResult | null>;
  reset: () => void;
}

function friendlyAnalyzeError(code: string): string | null {
  if (code === "AI_RATE_LIMIT") return "errorAnalyzeRateLimit";
  if (code === "AI_SERVICE_UNAVAILABLE") return "errorAnalyzeServiceUnavailable";
  if (code === "AI_BOTH_FAILED") return "errorAnalyzeUnavailable";
  return null;
}

export function useAnalyzeFlow(): UseAnalyzeFlowResult {
  const [status, setStatus] = useState<Status>("idle");
  const [data, setData] = useState<AnalyzeResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const run = useCallback(
    async (args: {
      storagePaths: string[];
      formData: ProductFormData;
      marketplaceProfile: string;
    }) => {
      setStatus("loading");
      setError(null);
      try {
        const body: AnalyzeRequest = {
          storagePaths: args.storagePaths,
          formData: args.formData,
          marketplaceProfile: args.marketplaceProfile,
        };
        const result = await postJson<AnalyzeResult, AnalyzeRequest>(
          "/api/ai/analyze",
          body,
        );
        setData(result);
        setStatus("success");
        return result;
      } catch (err) {
        let message: string;
        if (err instanceof ApiError) {
          message = friendlyAnalyzeError(err.code) ?? err.message;
        } else if (err instanceof Error) {
          message = err.message;
        } else {
          message = "Unknown error";
        }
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
