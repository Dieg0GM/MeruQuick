/**
 * Cost estimation for AI provider calls.
 *
 * The benchmark in `scripts/ai-benchmark/` (H3.1) is the
 * source of truth for real prices. This module exists to
 * estimate cost from token counts so that `ai_usage_logs` and
 * the future billing screen can produce a number without
 * calling the provider.
 *
 * The rate table is editable: each entry is keyed by
 * `<provider>:<model>`. Adding a new (provider, model)
 * requires a new entry here, OR a fallback to 0 with a
 * warning. The benchmark writes the authoritative values to
 * `docs/benchmarks/ai-cost.md` and the team updates this
 * table from there.
 */

export interface ModelRate {
  inputPer1MUsd: number;
  outputPer1MUsd: number;
}

export interface CostEstimate {
  inputTokens: number;
  outputTokens: number;
  costUsd: number;
  costJpy: number;
}

export interface EstimateOptions {
  /**
   * USD to JPY rate. Defaults to a conservative 155
   * (approximate as of 2026). Override per-call for live FX.
   */
  usdToJpy?: number;
}

/**
 * Per (provider, model) rate table. Edit when the benchmark
 * reveals a change. Missing keys return 0 with a warning.
 *
 * Model identifiers must match the values in
 * `GEMINI_MODEL` / `OPENROUTER_MODEL` / `AI_FALLBACK_MODEL`.
 */
export const MODEL_RATES: Record<string, ModelRate> = {
  // Gemini 2.5 Flash (Google AI Studio / Vertex public pricing,
  // approximate as of 2026).
  "gemini:gemini-2.5-flash": { inputPer1MUsd: 0.3, outputPer1MUsd: 2.5 },
  "gemini:gemini-flash-latest": { inputPer1MUsd: 0.3, outputPer1MUsd: 2.5 },
  "gemini:gemini-flash-lite-latest": { inputPer1MUsd: 0.1, outputPer1MUsd: 0.4 },
  "gemini:gemini-2.5-pro": { inputPer1MUsd: 1.25, outputPer1MUsd: 10.0 },
  "gemini:gemini-pro-latest": { inputPer1MUsd: 1.25, outputPer1MUsd: 10.0 },
  "gemini:gemini-1.5-flash": { inputPer1MUsd: 0.075, outputPer1MUsd: 0.3 },
  "gemini:gemini-1.5-pro": { inputPer1MUsd: 1.25, outputPer1MUsd: 5.0 },

  // OpenRouter pass-through pricing (approximate, USD per 1M
  // tokens). These depend on the underlying vendor.
  "openrouter:anthropic/claude-3-5-sonnet-20241022": {
    inputPer1MUsd: 3.0,
    outputPer1MUsd: 15.0,
  },
  "openrouter:anthropic/claude-3-5-haiku-20241022": {
    inputPer1MUsd: 0.8,
    outputPer1MUsd: 4.0,
  },
  "openrouter:anthropic/claude-sonnet-4.6": {
    inputPer1MUsd: 3.0,
    outputPer1MUsd: 15.0,
  },
  "openrouter:openai/gpt-4o-mini": {
    inputPer1MUsd: 0.15,
    outputPer1MUsd: 0.6,
  },
  "openrouter:google/gemma-4-26b-a4b-it:free": {
    inputPer1MUsd: 0,
    outputPer1MUsd: 0,
  },
  "openrouter:google/gemma-4-31b-it:free": {
    inputPer1MUsd: 0,
    outputPer1MUsd: 0,
  },
};

const DEFAULT_USD_TO_JPY = 155;

export function rateKey(provider: string, model: string): string {
  return `${provider.toLowerCase()}:${model}`;
}

export function getModelRate(
  provider: string,
  model: string,
): ModelRate | undefined {
  return MODEL_RATES[rateKey(provider, model)];
}

export function estimateCost(
  provider: string,
  model: string,
  inputTokens: number,
  outputTokens: number,
  options: EstimateOptions = {},
): CostEstimate {
  if (inputTokens < 0 || !Number.isFinite(inputTokens)) {
    throw new Error(`estimateCost: inputTokens must be >= 0, got ${inputTokens}`);
  }
  if (outputTokens < 0 || !Number.isFinite(outputTokens)) {
    throw new Error(
      `estimateCost: outputTokens must be >= 0, got ${outputTokens}`,
    );
  }
  const usdToJpy = options.usdToJpy ?? DEFAULT_USD_TO_JPY;
  const rate = getModelRate(provider, model);
  if (!rate) {
    if (process.env.NODE_ENV === "development") {
      console.warn(
        `[cost] No rate for ${rateKey(provider, model)}, returning $0. Update MODEL_RATES.`,
      );
    }
    return { inputTokens, outputTokens, costUsd: 0, costJpy: 0 };
  }
  const costUsd =
    (inputTokens / 1_000_000) * rate.inputPer1MUsd +
    (outputTokens / 1_000_000) * rate.outputPer1MUsd;
  return {
    inputTokens,
    outputTokens,
    costUsd: roundUsd(costUsd),
    costJpy: roundJpy(costUsd * usdToJpy),
  };
}

function roundUsd(v: number): number {
  return Math.round(v * 1_000_000) / 1_000_000;
}
function roundJpy(v: number): number {
  return Math.round(v * 100) / 100;
}
