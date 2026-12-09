/**
 * Executes the benchmark matrix defined in `config.ts` and
 * captures the metrics required by D-025 and `docs/benchmarks
 * /ai-cost.md`.
 */
import path from "node:path";
import { fileURLToPath } from "node:url";

import type { ProviderCallResult } from "../../src/server/ai/providerCallResult";
import { GeminiProvider } from "../../src/server/ai/GeminiProvider";
import { OpenRouterProvider } from "../../src/server/ai/OpenRouterProvider";
import type {
  AnalyzeResult,
} from "../../src/schemas/ai-analysis";
import type {
  GenerateRequest,
  ListingResult,
  RegenerateRequest,
} from "../../src/schemas/ai-generation";
import { MockProvider } from "../../src/server/ai/MockProvider";

import type { BenchmarkConfig } from "./config";

const FIXTURE_DIR = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "fixtures",
  "images",
);

export interface StageResult {
  provider: string;
  model: string;
  imageCount: number;
  stage: "analyze" | "generate";
  latencyMs: number;
  inputTokens: number;
  outputTokens: number;
  costJpy: number;
  zodValid: boolean;
  error?: string;
}

export interface PublicationResult {
  provider: string;
  model: string;
  imageCount: number;
  analyze: StageResult;
  generate: StageResult;
  totalCostJpy: number;
  totalLatencyMs: number;
  bothZodValid: boolean;
}

function fixturePaths(n: number): string[] {
  const out: string[] = [];
  for (let i = 1; i <= n; i++) {
    out.push(path.join(FIXTURE_DIR, `product-${i}.jpg`));
  }
  return out;
}

function buildProvider(
  provider: string,
  model: string,
): {
  p:
    | GeminiProvider
    | OpenRouterProvider
    | MockProvider
    | (typeof GeminiProvider.prototype & typeof OpenRouterProvider.prototype);
} {
  if (provider === "gemini") return { p: new GeminiProvider(model) };
  if (provider === "openrouter") return { p: new OpenRouterProvider(model) };
  throw new Error(`Unknown provider: ${provider}`);
}

interface ProviderWithMetadata {
  name: string;
  model: string;
  analyzeImagesWithMetadata(
    request: import("../../src/schemas/ai-analysis").AnalyzeRequest,
  ): Promise<ProviderCallResult<AnalyzeResult>>;
  generateListingWithMetadata(
    request: GenerateRequest,
  ): Promise<ProviderCallResult<ListingResult>>;
}

function asMetadataCapable(
  provider: GeminiProvider | OpenRouterProvider | MockProvider,
): ProviderWithMetadata {
  const p = provider as unknown as ProviderWithMetadata;
  if (typeof p.analyzeImagesWithMetadata !== "function") {
    throw new Error(
      `Provider ${provider.name} does not expose analyzeImagesWithMetadata.`,
    );
  }
  return p;
}

function buildAnalyzeRequest(
  config: BenchmarkConfig,
  imageCount: number,
): import("../../src/schemas/ai-analysis").AnalyzeRequest {
  return {
    storagePaths: fixturePaths(imageCount),
    formData: config.formData,
    marketplaceProfile: config.marketplaceProfile,
  };
}

function buildGenerateRequest(
  config: BenchmarkConfig,
  analysis: AnalyzeResult,
): GenerateRequest {
  return {
    analysis,
    style: config.style,
    language: "ja",
    marketplaceProfile: config.marketplaceProfile,
  };
}

function isValidRegenerateRequest(
  _v: RegenerateRequest,
): _v is RegenerateRequest {
  return true;
}

void isValidRegenerateRequest;

export async function runPublication(
  config: BenchmarkConfig,
  providerName: string,
  model: string,
  imageCount: number,
  onProgress?: (msg: string) => void,
): Promise<PublicationResult> {
  const { p } = buildProvider(providerName, model);
  const provider = asMetadataCapable(p);
  const log = onProgress ?? ((): void => {});

  log(`→ ${providerName}/${model} × ${imageCount}imgs: analyze`);
  const analyzeStart = Date.now();
  const analyzeRes = await provider
    .analyzeImagesWithMetadata(buildAnalyzeRequest(config, imageCount))
    .then(
      (r) => r,
      (err: unknown) => {
        const msg = err instanceof Error ? err.message : String(err);
        return { error: msg } as const;
      },
    );

  let analysis: AnalyzeResult | null = null;
  let analyzeStage: StageResult;
  if ("error" in analyzeRes) {
    analyzeStage = {
      provider: providerName,
      model,
      imageCount,
      stage: "analyze",
      latencyMs: Date.now() - analyzeStart,
      inputTokens: 0,
      outputTokens: 0,
      costJpy: 0,
      zodValid: false,
      error: analyzeRes.error,
    };
  } else {
    analysis = analyzeRes.data;
    analyzeStage = {
      provider: providerName,
      model,
      imageCount,
      stage: "analyze",
      latencyMs: analyzeRes.metadata.latencyMs,
      inputTokens: analyzeRes.metadata.inputTokens,
      outputTokens: analyzeRes.metadata.outputTokens,
      costJpy: analyzeRes.metadata.costJpy,
      zodValid: true,
    };
  }

  log(`→ ${providerName}/${model} × ${imageCount}imgs: generate`);
  const generateStart = Date.now();
  let generateStage: StageResult;
  if (analysis === null) {
    generateStage = {
      provider: providerName,
      model,
      imageCount,
      stage: "generate",
      latencyMs: 0,
      inputTokens: 0,
      outputTokens: 0,
      costJpy: 0,
      zodValid: false,
      error: "skipped: analyze failed",
    };
  } else {
    const genRes = await provider
      .generateListingWithMetadata(buildGenerateRequest(config, analysis))
      .then(
        (r) => r,
        (err: unknown) => {
          const msg = err instanceof Error ? err.message : String(err);
          return { error: msg } as const;
        },
      );
    if ("error" in genRes) {
      generateStage = {
        provider: providerName,
        model,
        imageCount,
        stage: "generate",
        latencyMs: Date.now() - generateStart,
        inputTokens: 0,
        outputTokens: 0,
        costJpy: 0,
        zodValid: false,
        error: genRes.error,
      };
    } else {
      generateStage = {
        provider: providerName,
        model,
        imageCount,
        stage: "generate",
        latencyMs: genRes.metadata.latencyMs,
        inputTokens: genRes.metadata.inputTokens,
        outputTokens: genRes.metadata.outputTokens,
        costJpy: genRes.metadata.costJpy,
        zodValid: true,
      };
    }
  }

  return {
    provider: providerName,
    model,
    imageCount,
    analyze: analyzeStage,
    generate: generateStage,
    totalCostJpy: analyzeStage.costJpy + generateStage.costJpy,
    totalLatencyMs: analyzeStage.latencyMs + generateStage.latencyMs,
    bothZodValid: analyzeStage.zodValid && generateStage.zodValid,
  };
}

export async function runMatrix(
  config: BenchmarkConfig,
  onProgress?: (msg: string) => void,
): Promise<PublicationResult[]> {
  const out: PublicationResult[] = [];
  for (const [providerName, models] of Object.entries(config.providers)) {
    for (const model of models) {
      for (const n of config.imageCounts) {
        try {
          const r = await runPublication(
            config,
            providerName,
            model,
            n,
            onProgress,
          );
          out.push(r);
        } catch (err) {
          const msg = err instanceof Error ? err.message : String(err);
          out.push({
            provider: providerName,
            model,
            imageCount: n,
            analyze: {
              provider: providerName,
              model,
              imageCount: n,
              stage: "analyze",
              latencyMs: 0,
              inputTokens: 0,
              outputTokens: 0,
              costJpy: 0,
              zodValid: false,
              error: msg,
            },
            generate: {
              provider: providerName,
              model,
              imageCount: n,
              stage: "generate",
              latencyMs: 0,
              inputTokens: 0,
              outputTokens: 0,
              costJpy: 0,
              zodValid: false,
              error: "skipped: analyze failed",
            },
            totalCostJpy: 0,
            totalLatencyMs: 0,
            bothZodValid: false,
          });
        }
      }
    }
  }
  return out;
}
