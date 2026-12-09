import { describe, expect, it, vi, beforeEach } from "vitest";

import { MockProvider } from "./MockProvider";
import {
  classifyError,
  FallbackExhaustedError,
  runWithFallback,
  runWithFallbackOrThrow,
} from "./runWithFallback";
import type { ProviderCallResult } from "./providerCallResult";

function ok<T>(data: T, inTok = 10, outTok = 5): ProviderCallResult<T> {
  return {
    data,
    metadata: {
      inputTokens: inTok,
      outputTokens: outTok,
      costJpy: 0.1,
      latencyMs: 50,
    },
  };
}

beforeEach(() => {
  delete process.env.AI_FORCE_PRIMARY_FAIL;
});

describe("classifyError", () => {
  it("classifies timeouts", () => {
    expect(classifyError(new Error("request failed: timeout after 30000ms"))).toBe("timeout");
  });
  it("classifies 429", () => {
    expect(classifyError(new Error("GeminiProvider HTTP 429: ..."))).toBe("rate_limit");
  });
  it("classifies 402 quota", () => {
    expect(classifyError(new Error("OpenRouter HTTP 402: out of credits"))).toBe("quota");
  });
  it("classifies 5xx", () => {
    expect(classifyError(new Error("HTTP 503: service unavailable"))).toBe("server_error");
    expect(classifyError(new Error("HTTP 502: bad gateway"))).toBe("server_error");
  });
  it("classifies 404 / model_unavailable", () => {
    expect(classifyError(new Error("HTTP 404: model not found"))).toBe("model_unavailable");
    expect(classifyError(new Error("no longer available to new users"))).toBe("model_unavailable");
    expect(classifyError(new Error("no endpoints found for claude-3.5-haiku"))).toBe(
      "model_unavailable",
    );
  });
  it("classifies auth errors", () => {
    expect(classifyError(new Error("HTTP 401: invalid api key"))).toBe("auth_error");
    expect(classifyError(new Error("HTTP 403: forbidden"))).toBe("auth_error");
  });
  it("classifies schema errors", () => {
    expect(classifyError(new Error("AI output did not match schema"))).toBe("schema_mismatch");
  });
  it("falls back to unknown", () => {
    expect(classifyError(new Error("something else entirely"))).toBe("unknown");
    expect(classifyError("string error")).toBe("unknown");
    expect(classifyError(null)).toBe("unknown");
  });
});

describe("runWithFallback", () => {
  it("returns primary result when primary succeeds", async () => {
    const callPrimary = vi.fn(async () => ok("primary"));
    const callFallback = vi.fn(async () => ok("fallback"));
    const { result, decision } = await runWithFallback({
      stage: "analyze",
      primary: { name: "gemini", model: "m1" },
      fallback: { name: "openrouter", model: "m2" },
      callPrimary,
      callFallback,
    });
    expect(result.data).toBe("primary");
    expect(decision.attempted).toBe("primary");
    expect(decision.reason).toBe("primary_ok");
    expect(callPrimary).toHaveBeenCalledTimes(1);
    expect(callFallback).not.toHaveBeenCalled();
  });

  it("falls back on 429", async () => {
    const callPrimary = vi.fn(async () => {
      throw new Error("GeminiProvider HTTP 429: rate limit");
    });
    const callFallback = vi.fn(async () => ok("from-fallback"));
    const { result, decision } = await runWithFallback({
      stage: "generate",
      primary: { name: "gemini", model: "gemini-flash-latest" },
      fallback: { name: "openrouter", model: "gemma-4-26b-a4b-it:free" },
      callPrimary,
      callFallback,
    });
    expect(result.data).toBe("from-fallback");
    expect(decision.attempted).toBe("fallback");
    expect(decision.reason).toBe("rate_limit");
    expect(decision.fallback?.provider).toBe("openrouter");
    expect(decision.tokens.fallbackIn).toBe(10);
    expect(callPrimary).toHaveBeenCalledTimes(1);
    expect(callFallback).toHaveBeenCalledTimes(1);
  });

  it("falls back on timeout", async () => {
    const callPrimary = vi.fn(async () => {
      throw new Error("GeminiProvider request failed: timeout after 30000ms");
    });
    const callFallback = vi.fn(async () => ok("from-fallback"));
    const { decision } = await runWithFallback({
      stage: "analyze",
      primary: { name: "gemini", model: "m" },
      fallback: { name: "openrouter", model: "m" },
      callPrimary,
      callFallback,
    });
    expect(decision.reason).toBe("timeout");
    expect(decision.attempted).toBe("fallback");
  });

  it("falls back on schema mismatch", async () => {
    const callPrimary = vi.fn(async () => {
      throw new Error("OpenRouterProvider(analyze) AI output did not match schema. (raw was 200 chars)");
    });
    const callFallback = vi.fn(async () => ok("from-fallback"));
    const { decision } = await runWithFallback({
      stage: "analyze",
      primary: { name: "openrouter", model: "x" },
      fallback: { name: "gemini", model: "y" },
      callPrimary,
      callFallback,
    });
    expect(decision.reason).toBe("schema_mismatch");
  });

  it("forces fallback when AI_FORCE_PRIMARY_FAIL=1", async () => {
    process.env.AI_FORCE_PRIMARY_FAIL = "1";
    const callPrimary = vi.fn(async () => ok("primary"));
    const callFallback = vi.fn(async () => ok("forced-fallback"));
    const { result, decision } = await runWithFallback({
      stage: "analyze",
      primary: { name: "gemini", model: "m" },
      fallback: { name: "openrouter", model: "m" },
      callPrimary,
      callFallback,
    });
    expect(result.data).toBe("forced-fallback");
    expect(decision.attempted).toBe("fallback");
    expect(decision.reason).toBe("forced_test");
    expect(decision.primaryErrorMessage).toContain("forced");
    // Forced mode: primary is NOT called (skip = no wasted
    // credits), fallback handles everything.
    expect(callPrimary).toHaveBeenCalledTimes(0);
    expect(callFallback).toHaveBeenCalledTimes(1);
  });

  it("throws when no fallback configured and primary fails", async () => {
    const callPrimary = vi.fn(async () => {
      throw new Error("HTTP 500: server error");
    });
    await expect(
      runWithFallback({
        stage: "analyze",
        primary: { name: "gemini", model: "m" },
        callPrimary,
        callFallback: callPrimary,
      }),
    ).rejects.toThrow(/server error/);
  });
});

describe("runWithFallbackOrThrow", () => {
  it("wraps double failure in FallbackExhaustedError", async () => {
    const callPrimary = vi.fn(async () => {
      throw new Error("HTTP 500: primary server error");
    });
    const callFallback = vi.fn(async () => {
      throw new Error("HTTP 502: fallback also broken");
    });
    try {
      await runWithFallbackOrThrow({
        stage: "analyze",
        primary: { name: "gemini", model: "m1" },
        fallback: { name: "openrouter", model: "m2" },
        callPrimary,
        callFallback,
      });
      expect.fail("should have thrown");
    } catch (err) {
      expect(err).toBeInstanceOf(FallbackExhaustedError);
      if (!(err instanceof FallbackExhaustedError)) return;
      expect(err.decision.attempted).toBe("fallback");
      expect(err.decision.reason).toBe("server_error");
      expect(err.decision.primaryErrorMessage).toBe(
        "HTTP 500: primary server error",
      );
      expect((err.primaryError as Error).message).toBe(
        "HTTP 500: primary server error",
      );
      expect((err.fallbackError as Error).message).toBe(
        "HTTP 502: fallback also broken",
      );
      expect(err.decision.primary.provider).toBe("gemini");
      expect(err.decision.fallback?.provider).toBe("openrouter");
      expect(err.message).toContain("primary");
      expect(err.message).toContain("fallback");
      expect(err.message).not.toContain("see logs");
    }
  });
});

describe("integration with MockProvider (no real call)", () => {
  it("primary succeeds without invoking fallback even when fallback is mock", async () => {
    const mock = new MockProvider();
    const fallback = new MockProvider();
    const { result, decision } = await runWithFallback({
      stage: "analyze",
      primary: { name: mock.name, model: mock.model },
      fallback: { name: fallback.name, model: fallback.model },
      callPrimary: async () => ({
        data: await mock.analyzeImages({
          storagePaths: ["blob:1"],
          formData: {},
          marketplaceProfile: "generic",
        }),
        metadata: { inputTokens: 0, outputTokens: 0, costJpy: 0, latencyMs: 0 },
      }),
      callFallback: async () => {
        throw new Error("fallback should not be called");
      },
    });
    expect(result.data.detectedProduct).toBeDefined();
    expect(decision.attempted).toBe("primary");
  });
});
