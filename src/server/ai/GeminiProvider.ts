import { getMarketplaceProfile } from "@/lib/marketplaces/profiles";
import { estimateCost } from "@/lib/utils/cost";
import type {
  AnalyzeRequest,
  AnalyzeResult,
} from "@/schemas/ai-analysis";
import type {
  GenerateRequest,
  ListingResult,
  RegenerateRequest,
} from "@/schemas/ai-generation";

import type { AIProvider } from "./AIProvider";
import { loadImageAsBase64 } from "./loadImage";
import {
  normalizeListingOutput,
  parseAndValidate,
  ParseAndValidateError,
} from "./parseAndValidate";
import {
  buildAnalyzePrompt,
  buildGeneratePrompt,
  buildRegeneratePrompt,
  buildTranslatePrompt,
} from "./prompts";
import type { ProviderCallResult } from "./providerCallResult";
import { analyzeResultSchema } from "@/schemas/ai-analysis";
import { listingResultSchema } from "@/schemas/ai-generation";

/**
 * Google Gemini provider.
 *
 * H3.0 shipped the typed stub (constructor + env checks +
 * method signatures). H3.1 fills in the real API calls.
 *
 * Wire format (`v1beta`):
 *   POST {API_ROOT}/models/{model}:generateContent?key={apiKey}
 *   { contents: [{ role: "user", parts: [text, ...images] }],
 *     generationConfig: { responseMimeType: "application/json",
 *                         temperature: 0.2 } }
 *
 * Response carries `usageMetadata.promptTokenCount` and
 * `candidatesTokenCount` which feed `estimateCost`.
 *
 * D-002: model id is read from env, never hardcoded.
 * D-004: every response is Zod-validated via
 *   `parseAndValidate`. A schema mismatch is a hard error.
 * D-008: all calls are server-side; the client never sees
 *   the API key.
 * D-016: prompts are in Japanese.
 * D-017: the prompt itself requests the "AIは真贋を判定で
 *   きません" disclaimer in `warnings` / `description`.
 * D-022: profile limits are applied after parsing as a
 *   defensive trim (the prompt already asks the model).
 */
const API_ROOT = "https://generativelanguage.googleapis.com/v1beta";

const DEFAULT_TIMEOUT_MS = 30_000;

export class GeminiProvider implements AIProvider {
  readonly name = "gemini";
  readonly model: string;
  private readonly apiKey: string;

  constructor(model: string = process.env.GEMINI_MODEL ?? "") {
    if (!model) {
      throw new Error(
        "GeminiProvider: GEMINI_MODEL is not set. Set it in .env.local before using the Gemini provider (see D-002 and D-025).",
      );
    }
    this.model = model;
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error(
        "GeminiProvider: GEMINI_API_KEY is not set. Set it in .env.local.",
      );
    }
    this.apiKey = apiKey;
  }

  async analyzeImages(request: AnalyzeRequest): Promise<AnalyzeResult> {
    const r = await this.analyzeImagesWithMetadata(request);
    return r.data;
  }

  async analyzeImagesWithMetadata(
    request: AnalyzeRequest,
  ): Promise<ProviderCallResult<AnalyzeResult>> {
    const profile = getMarketplaceProfile(request.marketplaceProfile);
    const prompt = buildAnalyzePrompt({
      request,
      profile,
      imageCount: request.storagePaths.length,
    });
    const images = await Promise.all(
      request.storagePaths.map((p) => loadImageAsBase64(p)),
    );
    const parts: GeminiPart[] = [{ text: prompt.system + "\n\n" + prompt.user }];
    for (const img of images) {
      parts.push({ inlineData: { mimeType: img.mimeType, data: img.base64 } });
    }
    return this.call<AnalyzeResult>(parts, analyzeResultSchema, "analyze");
  }

  async generateListing(request: GenerateRequest): Promise<ListingResult> {
    const r = await this.generateListingWithMetadata(request);
    return r.data;
  }

  async generateListingWithMetadata(
    request: GenerateRequest,
  ): Promise<ProviderCallResult<ListingResult>> {
    const profile = getMarketplaceProfile(request.marketplaceProfile);
    const prompt = buildGeneratePrompt({ request, profile });
    return this.call<ListingResult>(
      [{ text: prompt.system + "\n\n" + prompt.user }],
      listingResultSchema,
      "generate",
    );
  }

  async regenerateListing(
    request: RegenerateRequest,
  ): Promise<ListingResult> {
    const r = await this.regenerateListingWithMetadata(request);
    return r.data;
  }

  async regenerateListingWithMetadata(
    request: RegenerateRequest,
  ): Promise<ProviderCallResult<ListingResult>> {
    const profile = getMarketplaceProfile(request.marketplaceProfile);
    const prompt = buildRegeneratePrompt({ request, profile });
    return this.call<ListingResult>(
      [{ text: prompt.system + "\n\n" + prompt.user }],
      listingResultSchema,
      "regenerate",
    );
  }

  async translateListing(
    listing: ListingResult,
    targetLang: string,
  ): Promise<ListingResult> {
    const r = await this.translateListingWithMetadata(listing, targetLang);
    return r.data;
  }

  async translateListingWithMetadata(
    listing: ListingResult,
    targetLang: string,
  ): Promise<ProviderCallResult<ListingResult>> {
    const prompt = buildTranslatePrompt({
      listing,
      targetLanguage: targetLang,
      targetLanguageName: targetLang,
    });
    return this.call<ListingResult>(
      [{ text: prompt.system + "\n\n" + prompt.user }],
      listingResultSchema,
      "translate",
    );
  }

  private async call<T>(
    parts: GeminiPart[],
    schema: typeof analyzeResultSchema | typeof listingResultSchema,
    context: string,
  ): Promise<ProviderCallResult<T>> {
    const start = Date.now();
    const url = `${API_ROOT}/models/${encodeURIComponent(this.model)}:generateContent?key=${encodeURIComponent(this.apiKey)}`;
    const body = {
      contents: [{ role: "user", parts }],
      generationConfig: {
        responseMimeType: "application/json",
        temperature: 0.2,
      },
    };
    const timeoutMs = readTimeoutMs();
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    let response: Response;
    try {
      response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
        signal: controller.signal,
      });
    } catch (err) {
      clearTimeout(timer);
      const reason =
        err instanceof Error && err.name === "AbortError"
          ? `timeout after ${timeoutMs}ms`
          : err instanceof Error
            ? err.message
            : String(err);
      throw new Error(`GeminiProvider(${context}) request failed: ${reason}`);
    }
    clearTimeout(timer);

    if (!response.ok) {
      const text = await response.text().catch(() => "");
      throw new Error(
        `GeminiProvider(${context}) HTTP ${response.status}: ${text.slice(0, 500)}`,
      );
    }

    const json = (await response.json()) as GeminiResponse;
    const text = json.candidates?.[0]?.content?.parts?.[0]?.text ?? "";
    const usage = json.usageMetadata ?? {};
    const inputTokens = usage.promptTokenCount ?? 0;
    const outputTokens = usage.candidatesTokenCount ?? 0;
    const cost = estimateCost("gemini", this.model, inputTokens, outputTokens);
    const latencyMs = Date.now() - start;

    let data: T;
    try {
      data = await parseAndValidate<T>(text, {
        schema: schema as never,
        normalize: schema === listingResultSchema ? normalizeListingOutput : undefined,
        context: `GeminiProvider(${context})`,
      });
    } catch (err) {
      if (err instanceof ParseAndValidateError) {
        logParseError("gemini", context, err);
      }
      throw err;
    }
    return {
      data,
      metadata: {
        inputTokens,
        outputTokens,
        costJpy: cost.costJpy,
        latencyMs,
      },
    };
  }
}

function logParseError(
  provider: string,
  operation: string,
  error: ParseAndValidateError,
): void {
  process.stderr.write(
    `[ai-parse-error] ${JSON.stringify({
      provider,
      operation,
      stage: error.stage,
      context: error.context,
      issues: error.issues,
      rawLength: error.rawLength,
      rawPreview: error.rawPreview,
    })}\n`,
  );
}

interface GeminiPart {
  text?: string;
  inlineData?: { mimeType: string; data: string };
}

interface GeminiResponse {
  candidates?: Array<{
    content?: { parts?: Array<{ text?: string }> };
    finishReason?: string;
  }>;
  usageMetadata?: {
    promptTokenCount?: number;
    candidatesTokenCount?: number;
    totalTokenCount?: number;
  };
}

function readTimeoutMs(): number {
  const raw = process.env.AI_TIMEOUT_MS;
  const parsed = raw ? Number(raw) : NaN;
  return Number.isFinite(parsed) && parsed > 0 ? parsed : DEFAULT_TIMEOUT_MS;
}
