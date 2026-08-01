/**
 * Metadata attached to every real-provider call. The
 * benchmark (`scripts/ai-benchmark/`) consumes this to
 * compute cost, latency and Zod validation rate.
 *
 * MockProvider returns zeros for every field; the API
 * routes currently do not read it but H3.3 will surface it
 * via response headers and `ai_usage_logs`.
 */
export interface ProviderCallMetadata {
  inputTokens: number;
  outputTokens: number;
  costJpy: number;
  latencyMs: number;
}

export interface ProviderCallResult<T> {
  data: T;
  metadata: ProviderCallMetadata;
}

export const ZERO_METADATA: ProviderCallMetadata = {
  inputTokens: 0,
  outputTokens: 0,
  costJpy: 0,
  latencyMs: 0,
};
