import type { AIProvider } from "./AIProvider";
import { GeminiProvider } from "./GeminiProvider";
import { MockProvider } from "./MockProvider";
import { OpenRouterProvider } from "./OpenRouterProvider";

/**
 * Returns the AI provider selected via env.
 *
 * H3.0 supports `mock`, `gemini` and `openrouter`. Unknown
 * values fall back to mock and log in dev.
 *
 * D-002: the model id is read from the env (never
 * hardcoded). D-025: the env value is empty until the
 * benchmark in H3.1 picks a default.
 *
 * D-041: when the fallback provider matches an existing
 * primary provider (e.g. `AI_FALLBACK_PROVIDER=openrouter`
 * and `OPENROUTER_MODEL` is set), the same model is reused
 * unless `AI_FALLBACK_MODEL` is set explicitly.
 */
export function getAIProvider(): AIProvider {
  const configured = process.env.AI_PROVIDER?.toLowerCase() ?? "mock";
  switch (configured) {
    case "mock":
      return new MockProvider();
    case "gemini":
      return new GeminiProvider();
    case "openrouter":
      return new OpenRouterProvider();
    default:
      if (process.env.NODE_ENV === "development") {
        console.warn(
          `[ai] Unknown AI_PROVIDER "${configured}", falling back to mock.`,
        );
      }
      return new MockProvider();
  }
}

/**
 * Returns the configured fallback provider, or `null` if
 * none. Mirrors D-041: when the fallback provider matches
 * the primary provider family, the matching env model is
 * reused unless `AI_FALLBACK_MODEL` is set explicitly.
 */
export function getAIFallbackProvider(): AIProvider | null {
  const configured = process.env.AI_FALLBACK_PROVIDER?.toLowerCase().trim();
  if (!configured) return null;
  const explicit = process.env.AI_FALLBACK_MODEL?.trim();
  switch (configured) {
    case "gemini": {
      const model = explicit ?? process.env.GEMINI_MODEL?.trim() ?? "";
      if (!model) {
        throw new Error(
          "getAIFallbackProvider: AI_FALLBACK_PROVIDER=gemini but neither AI_FALLBACK_MODEL nor GEMINI_MODEL is set.",
        );
      }
      if (!explicit && process.env.NODE_ENV === "development") {
        console.warn(
          "[ai] AI_FALLBACK_MODEL is empty, reusing GEMINI_MODEL (D-041).",
        );
      }
      return new GeminiProvider(model);
    }
    case "openrouter": {
      const model = explicit ?? process.env.OPENROUTER_MODEL?.trim() ?? "";
      if (!model) {
        throw new Error(
          "getAIFallbackProvider: AI_FALLBACK_PROVIDER=openrouter but neither AI_FALLBACK_MODEL nor OPENROUTER_MODEL is set.",
        );
      }
      if (!explicit && process.env.NODE_ENV === "development") {
        console.warn(
          "[ai] AI_FALLBACK_MODEL is empty, reusing OPENROUTER_MODEL (D-041).",
        );
      }
      return new OpenRouterProvider(model);
    }
    case "mock": {
      return new MockProvider();
    }
    default:
      if (process.env.NODE_ENV === "development") {
        console.warn(
          `[ai] Unknown AI_FALLBACK_PROVIDER "${configured}", ignoring.`,
        );
      }
      return null;
  }
}
