import type { AIProvider } from "./AIProvider";
import { MockProvider } from "./MockProvider";

/**
 * Returns the AI provider selected via env. Phase 2 only ships
 * the mock; Phase 3 adds `gemini` and `openrouter`. Unknown
 * values fall back to mock and log in dev.
 */
export function getAIProvider(): AIProvider {
  const configured = process.env.AI_PROVIDER?.toLowerCase() ?? "mock";
  switch (configured) {
    case "mock":
      return new MockProvider();
    // case "gemini": return new GeminiProvider();     // Phase 3
    // case "openrouter": return new OpenRouterProvider(); // Phase 3
    default:
      if (process.env.NODE_ENV === "development") {
        console.warn(
          `[ai] Unknown AI_PROVIDER "${configured}", falling back to mock.`,
        );
      }
      return new MockProvider();
  }
}
