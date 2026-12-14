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
 * OpenRouter provider. Multi-model chat-completions
 * gateway: the `model` id is `<vendor>/<model>`
 * (`anthropic/claude-3-5-sonnet-20241022`, `openai/gpt-4o-mini`,
 * etc.) and OpenRouter proxies to the underlying vendor.
 *
 * Wire format:
 *   POST https://openrouter.ai/api/v1/chat/completions
 *   Authorization: Bearer {apiKey}
 *   { model, messages: [{role, content}], response_format: {
 *       type: "json_object" }, temperature: 0.2 }
 *
 * For multimodal content the `content` is an array mixing
 * text parts and `image_url` parts (data URL or remote URL).
 *
 * D-002: model id is read from env, never hardcoded.
 * D-004: every response is Zod-validated via
 *   `parseAndValidate`.
 * D-008: server-side only.
 * D-016: prompts in Japanese.
 * D-017: the prompt requests the "AIは真贋を判定できません"
 *   disclaimer.
 * D-022: profile limits applied after parsing.
 */
const API_URL = "https://openrouter.ai/api/v1/chat/completions";
const DEFAULT_TIMEOUT_MS = 30_000;

export class OpenRouterProvider implements AIProvider {
  readonly name = "openrouter";
  readonly model: string;
  private readonly apiKey: string;

  constructor(model: string = process.env.OPENROUTER_MODEL ?? "") {
    if (!model) {
      throw new Error(
        "OpenRouterProvider: OPENROUTER_MODEL is not set. Set it in .env.local before using the OpenRouter provider (see D-002 and D-025).",
      );
    }
    this.model = model;
    const apiKey = process.env.OPENROUTER_API_KEY;
    if (!apiKey) {
      throw new Error(
        "OpenRouterProvider: OPENROUTER_API_KEY is not set. Set it in .env.local.",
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
      request.storagePaths.map(async (p) => {
        const img = await loadImageAsBase64(p);
        return {
          type: "image_url" as const,
          image_url: { url: `data:${img.mimeType};base64,${img.base64}` },
        };
      }),
    );
    const userContent: Array<unknown> = [
      { type: "text", text: prompt.user },
      ...images,
    ];
    return this.call<AnalyzeResult>(
      [
        { role: "system", content: prompt.system },
        { role: "user", content: userContent },
      ],
      analyzeResultSchema,
      "analyze",
    );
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
      [
        { role: "system", content: prompt.system },
        { role: "user", content: prompt.user },
      ],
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
      [
        { role: "system", content: prompt.system },
        { role: "user", content: prompt.user },
      ],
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
      [
        { role: "system", content: prompt.system },
        { role: "user", content: prompt.user },
      ],
      listingResultSchema,
      "translate",
    );
  }

  private async call<T>(
    messages: Array<{ role: string; content: unknown }>,
    schema: typeof analyzeResultSchema | typeof listingResultSchema,
    context: string,
  ): Promise<ProviderCallResult<T>> {
    const start = Date.now();
    const body = {
      model: this.model,
      messages,
      response_format: { type: "json_object" },
      temperature: 0.2,
    };
    const timeoutMs = readTimeoutMs();
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    let response: Response;
    try {
      response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${this.apiKey}`,
        },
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
      throw new Error(
        `OpenRouterProvider(${context}) request failed: ${reason}`,
      );
    }
    clearTimeout(timer);

    if (!response.ok) {
      const text = await response.text().catch(() => "");
      throw new Error(
        `OpenRouterProvider(${context}) HTTP ${response.status}: ${text.slice(0, 500)}`,
      );
    }

    const json = (await response.json()) as OpenRouterResponse;
    const text = json.choices?.[0]?.message?.content ?? "";
    const usage = json.usage ?? {};
    const inputTokens = usage.prompt_tokens ?? 0;
    const outputTokens = usage.completion_tokens ?? 0;
    const cost = estimateCost(
      "openrouter",
      this.model,
      inputTokens,
      outputTokens,
    );
    const latencyMs = Date.now() - start;

    let data: T;
    try {
      data = await parseAndValidate<T>(text, {
        schema: schema as never,
        normalize: schema === listingResultSchema ? normalizeListingOutput : undefined,
        context: `OpenRouterProvider(${context})`,
      });
    } catch (err) {
      if (err instanceof ParseAndValidateError) {
        logParseError("openrouter", context, err);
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

interface OpenRouterResponse {
  id?: string;
  model?: string;
  choices?: Array<{
    message?: { role?: string; content?: string };
    finish_reason?: string;
  }>;
  usage?: {
    prompt_tokens?: number;
    completion_tokens?: number;
    total_tokens?: number;
  };
}

function readTimeoutMs(): number {
  const raw = process.env.AI_TIMEOUT_MS;
  const parsed = raw ? Number(raw) : NaN;
  return Number.isFinite(parsed) && parsed > 0 ? parsed : DEFAULT_TIMEOUT_MS;
}
