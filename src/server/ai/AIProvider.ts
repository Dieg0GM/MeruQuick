import type { AnalyzeRequest, AnalyzeResult } from "@/schemas/ai-analysis";
import type {
  GenerateRequest,
  ListingResult,
  RegenerateRequest,
} from "@/schemas/ai-generation";

/**
 * Vendor-neutral interface for AI providers. The factory in
 * `providerFactory.ts` returns the active implementation
 * (mocked in Phase 2, real Gemini / OpenRouter in Phase 3).
 *
 * Implementations MUST return values that pass the Zod schemas.
 * Anything that fails validation is a bug in the provider; the
 * API routes surface it as a 502.
 */
export interface AIProvider {
  /** Stable identifier for logs (e.g. "mock", "gemini"). */
  readonly name: string;

  /**
   * Concrete model identifier used by this provider. Read
   * from the env (`GEMINI_MODEL`, `OPENROUTER_MODEL`,
   * `AI_FALLBACK_MODEL`). For `MockProvider` this is a
   * placeholder string.
   */
  readonly model: string;

  analyzeImages(request: AnalyzeRequest): Promise<AnalyzeResult>;

  generateListing(request: GenerateRequest): Promise<ListingResult>;

  regenerateListing(request: RegenerateRequest): Promise<ListingResult>;

  /**
   * Optional translation. Returns the listing translated to the
   * target language. Only providers that support translation
   * implement this; the API route checks before calling.
   */
  translateListing?(
    listing: ListingResult,
    targetLang: string,
  ): Promise<ListingResult>;
}
