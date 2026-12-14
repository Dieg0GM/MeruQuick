import { randomUUID } from "node:crypto";

import { analyzeRequestSchema, analyzeResultSchema } from "@/schemas/ai-analysis";
import { GeminiProvider } from "@/server/ai/GeminiProvider";
import { OpenRouterProvider } from "@/server/ai/OpenRouterProvider";
import { MockProvider } from "@/server/ai/MockProvider";
import { getAIFallbackProvider, getAIProvider } from "@/server/ai/providerFactory";
import { FallbackExhaustedError, runWithFallbackOrThrow } from "@/server/ai/runWithFallback";
import { jsonError, jsonOk, parseJsonBody } from "@/server/http/responses";

export const runtime = "nodejs";

type WithMetadata =
  | GeminiProvider
  | OpenRouterProvider
  | MockProvider;

function hasMetadata(p: unknown): p is WithMetadata & {
  analyzeImagesWithMetadata: (...args: never[]) => Promise<{
    data: unknown;
    metadata: { inputTokens: number; outputTokens: number; costJpy: number; latencyMs: number };
  }>;
} {
  if (!p || typeof p !== "object") return false;
  return typeof (p as { analyzeImagesWithMetadata?: unknown }).analyzeImagesWithMetadata === "function";
}

function isMock(p: unknown): p is MockProvider {
  return p instanceof MockProvider;
}

function banner(label: string, requestId: string): void {
  process.stdout.write(`[ai-analyze] ${label} [${requestId}]\n`);
}

function isAllowedApiImagePath(p: string): boolean {
  if (p.startsWith("data:image/")) return true;
  if (p.startsWith("https://")) return true;
  if (process.env.NODE_ENV !== "production" && p.startsWith("http://")) return true;
  return false;
}

export async function POST(request: Request): Promise<Response> {
  const requestId = randomUUID().slice(0, 8);
  banner("REQUEST", requestId);

  const parsed = await parseJsonBody(request, analyzeRequestSchema);
  if (!parsed.ok) {
    banner(`request body schema failed`, requestId);
    return parsed.response;
  }

  if (!parsed.data.storagePaths.every(isAllowedApiImagePath)) {
    banner(`invalid storagePaths rejected`, requestId);
    return jsonError(
      400,
      "INVALID_IMAGE_PATH",
      "Only image data URLs or HTTPS image URLs are allowed.",
    );
  }

  const isProd = process.env.NODE_ENV === "production";

  try {
    const provider = getAIProvider();
    const fallback = getAIFallbackProvider();
    const hasDistinctFallback =
      fallback !== null &&
      !(fallback.name === provider.name && fallback.model === provider.model);
    const imageCount = parsed.data.storagePaths.length;
    banner(
      `provider=${provider.name}/${provider.model} fallback=${hasDistinctFallback ? `${fallback.name}/${fallback.model}` : "(none)"} images=${imageCount}`,
      requestId,
    );

    let result: unknown;
    let providerName = provider.name;
    let providerModel = provider.model;
    let usage: { inputTokens: number; outputTokens: number; costJpy: number; latencyMs: number };
    let decisionJson: string | null = null;

    if (isMock(provider)) {
      result = await provider.analyzeImages(parsed.data);
      usage = { inputTokens: 0, outputTokens: 0, costJpy: 0, latencyMs: 0 };
    } else {
      const { result: wrapped, decision } = await runWithFallbackOrThrow({
        stage: "analyze",
        primary: { name: provider.name, model: provider.model },
        fallback: hasDistinctFallback
          ? { name: fallback.name, model: fallback.model }
          : undefined,
        callPrimary: async () => {
          banner(`CALLING PRIMARY (${provider.name})`, requestId);
          if (!hasMetadata(provider)) {
            throw new Error("Primary provider does not support metadata");
          }
          const t0 = Date.now();
          const r = await provider.analyzeImagesWithMetadata(parsed.data as never);
          banner(
            `SUCCESS PRIMARY (${(Date.now() - t0)}ms, in=${r.metadata.inputTokens} out=${r.metadata.outputTokens})`,
            requestId,
          );
          return r;
        },
        callFallback: async () => {
          if (!fallback) throw new Error("Fallback provider unavailable");
          banner(`CALLING FALLBACK (${fallback.name})`, requestId);
          if (!hasMetadata(fallback)) {
            throw new Error("Fallback provider does not support metadata");
          }
          const t0 = Date.now();
          const r = await fallback.analyzeImagesWithMetadata(parsed.data as never);
          banner(
            `SUCCESS FALLBACK (${(Date.now() - t0)}ms, in=${r.metadata.inputTokens} out=${r.metadata.outputTokens})`,
            requestId,
          );
          return r;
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

    const validation = analyzeResultSchema.safeParse(result);
    if (!validation.success) {
      banner(
        `ZOD FAILED: ${JSON.stringify(validation.error.issues).slice(0, 200)}`,
        requestId,
      );
      return jsonError(
        502,
        "AI_SCHEMA_MISMATCH",
        "AI response failed validation",
        isProd ? undefined : { issues: validation.error.issues },
      );
    }
    const headers: Record<string, string> = {
      "x-ai-usage": JSON.stringify(usage),
      "x-ai-provider": providerName,
      "x-ai-model": providerModel,
    };
    if (decisionJson && !isProd) headers["x-ai-decision"] = decisionJson;
    banner("RESPONSE OK", requestId);
    return jsonOk(validation.data, 200, headers);
  } catch (err) {
    banner("EXCEPTION CAUGHT", requestId);
    const name = err instanceof Error ? err.constructor.name : "UnknownError";
    const message = err instanceof Error ? err.message : String(err);
    process.stdout.write(`[ai-analyze]   name    = ${name}\n`);
    process.stdout.write(`[ai-analyze]   message = ${message}\n`);
    if (err instanceof Error && err.stack) {
      for (const line of err.stack.split("\n")) {
        process.stdout.write(`[ai-analyze]   ${line}\n`);
      }
    }
    if (err instanceof FallbackExhaustedError) {
      const reason = err.decision.reason;
      const extra = isProd ? undefined : { decision: err.decision };
      if (reason === "rate_limit") {
        banner("RESPONSE 429 (AI_RATE_LIMIT)", requestId);
        return jsonError(429, "AI_RATE_LIMIT", "Rate limit reached. Please try again later.", extra);
      }
      if (reason === "server_error") {
        banner("RESPONSE 503 (AI_SERVICE_UNAVAILABLE)", requestId);
        return jsonError(503, "AI_SERVICE_UNAVAILABLE", "AI service temporarily unavailable. Please try again.", extra);
      }
      banner("RESPONSE 502 (AI_BOTH_FAILED)", requestId);
      return jsonError(502, "AI_BOTH_FAILED", "AI service temporarily unavailable. Please try again.", extra);
    }
    banner("RESPONSE 502 (AI_PROVIDER_ERROR)", requestId);
    return jsonError(
      502,
      "AI_PROVIDER_ERROR",
      isProd ? "AI analysis failed. Please try again." : message,
    );
  }
}
