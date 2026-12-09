import {
  listingResultSchema,
  regenerateRequestSchema,
} from "@/schemas/ai-generation";
import { GeminiProvider } from "@/server/ai/GeminiProvider";
import { OpenRouterProvider } from "@/server/ai/OpenRouterProvider";
import { MockProvider } from "@/server/ai/MockProvider";
import { getAIFallbackProvider, getAIProvider } from "@/server/ai/providerFactory";
import {
  FallbackExhaustedError,
  runWithFallbackOrThrow,
} from "@/server/ai/runWithFallback";
import { jsonError, jsonOk, parseJsonBody } from "@/server/http/responses";

export const runtime = "nodejs";

type WithMetadata =
  | GeminiProvider
  | OpenRouterProvider
  | MockProvider;

function hasMetadata(p: unknown): p is WithMetadata & {
  regenerateListingWithMetadata: (...args: never[]) => Promise<{
    data: unknown;
    metadata: { inputTokens: number; outputTokens: number; costJpy: number; latencyMs: number };
  }>;
} {
  if (!p || typeof p !== "object") return false;
  return typeof (p as { regenerateListingWithMetadata?: unknown }).regenerateListingWithMetadata === "function";
}

function isMock(p: unknown): p is MockProvider {
  return p instanceof MockProvider;
}

export async function POST(request: Request): Promise<Response> {
  const parsed = await parseJsonBody(request, regenerateRequestSchema);
  if (!parsed.ok) return parsed.response;

  const provider = getAIProvider();
  const fallback = getAIFallbackProvider();

  try {
    let result: unknown;
    let providerName = provider.name;
    let providerModel = provider.model;
    let usage: { inputTokens: number; outputTokens: number; costJpy: number; latencyMs: number };
    let decisionJson: string | null = null;

    if (isMock(provider)) {
      result = await provider.regenerateListing(parsed.data);
      usage = { inputTokens: 0, outputTokens: 0, costJpy: 0, latencyMs: 0 };
    } else {
      const { result: wrapped, decision } = await runWithFallbackOrThrow({
        stage: "regenerate",
        primary: { name: provider.name, model: provider.model },
        fallback: fallback && fallback !== provider
          ? { name: fallback.name, model: fallback.model }
          : undefined,
        callPrimary: () => {
          if (!hasMetadata(provider)) {
            throw new Error("Primary provider does not support metadata");
          }
          return provider.regenerateListingWithMetadata(parsed.data as never);
        },
        callFallback: () => {
          if (!fallback || !hasMetadata(fallback)) {
            throw new Error("Fallback provider unavailable");
          }
          return fallback.regenerateListingWithMetadata(parsed.data as never);
        },
      });
      result = wrapped.data;
      usage = wrapped.metadata;
      providerName = decision.attempted === "fallback" && decision.fallback
        ? decision.fallback.provider
        : provider.name;
      providerModel = decision.attempted === "fallback" && decision.fallback
        ? decision.fallback.model
        : provider.model;
      decisionJson = JSON.stringify(decision);
    }

    const validation = listingResultSchema.safeParse(result);
    if (!validation.success) {
      return jsonError(502, "AI_SCHEMA_MISMATCH", "AI response failed validation", {
        issues: validation.error.issues,
      });
    }
    const headers: Record<string, string> = {
      "x-ai-usage": JSON.stringify(usage),
      "x-ai-provider": providerName,
      "x-ai-model": providerModel,
    };
    if (decisionJson) headers["x-ai-decision"] = decisionJson;
    return jsonOk(validation.data, 200, headers);
  } catch (err) {
    if (err instanceof FallbackExhaustedError) {
      const reason = err.decision.reason;
      if (reason === "rate_limit") {
        return jsonError(429, "AI_RATE_LIMIT", "Rate limit reached. Please try again later.", {
          decision: err.decision,
        });
      }
      if (reason === "server_error") {
        return jsonError(503, "AI_SERVICE_UNAVAILABLE", "AI service temporarily unavailable. Please try again.", {
          decision: err.decision,
        });
      }
      return jsonError(502, "AI_BOTH_FAILED", "AI service temporarily unavailable. Please try again.", {
        decision: err.decision,
      });
    }
    const message = err instanceof Error ? err.message : "Unknown error";
    return jsonError(502, "AI_PROVIDER_ERROR", message);
  }
}
